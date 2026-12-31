import assert from "node:assert/strict";
import { test } from "node:test";
import { loadStorageConfig } from "../src/config/storage.js";
import { createS3Storage } from "../src/lib/storage/s3-storage.js";

const env = {
  IDRIVE_ENDPOINT: "https://s3.example.com",
  IDRIVE_REGION: "ap-southeast-1",
  IDRIVE_ACCESS_KEY: "test-access-key",
  IDRIVE_SECRET_KEY: "test-secret-key",
  IDRIVE_BUCKET_NAME: "test-bucket",
};
const config = loadStorageConfig(env);

test("storage configuration fails fast for missing values and invalid TTL or endpoint", () => {
  assert.throws(() => loadStorageConfig({}), /Missing storage configuration/);
  assert.throws(() => loadStorageConfig({ ...env, IDRIVE_ENDPOINT: "http://example.com" }), /HTTPS/);
  assert.throws(() => loadStorageConfig({ ...env, IDRIVE_SIGNED_URL_TTL_SECONDS: "0" }), /between/);
  assert.throws(() => loadStorageConfig({ ...env, IDRIVE_SIGNED_URL_TTL_SECONDS: "604801" }), /between/);
  assert.equal(config.expiresIn, 900);
});

test("malformed storage endpoints report the configuration variable without exposing its value", () => {
  for (const endpoint of ["s3.example.com", "https://", "https://user:secret@", "not a URL"]) {
    assert.throws(() => loadStorageConfig({ ...env, IDRIVE_ENDPOINT: endpoint }), {
      message: "IDRIVE_ENDPOINT must be an HTTPS URL without credentials (for example, https://s3.example.com).",
    });
  }
});

test("storage adapter sends the correct upload/delete commands and signs reads", async () => {
  const commands = [];
  const client = { async send(command) { commands.push(command); } };
  const storage = createS3Storage({
    config, client,
    async signUrl(receivedClient, command, options) {
      assert.equal(receivedClient, client);
      assert.equal(command.constructor.name, "GetObjectCommand");
      assert.deepEqual(command.input, { Bucket: "test-bucket", Key: "avatars/a.png" });
      assert.equal(options.expiresIn, 900);
      return "https://signed.example.com";
    },
  });
  const body = Buffer.from("image");
  await storage.put({ key: "avatars/a.png", body, contentType: "image/png" });
  await storage.delete("avatars/a.png");
  assert.equal(commands[0].constructor.name, "PutObjectCommand");
  assert.deepEqual(commands[0].input, {
    Bucket: "test-bucket", Key: "avatars/a.png", Body: body, ContentType: "image/png",
  });
  assert.equal(commands[1].constructor.name, "DeleteObjectCommand");
  assert.equal(await storage.getUrl("avatars/a.png"), "https://signed.example.com");
});

test("SDK failures are wrapped without exposing provider errors", async () => {
  const cause = new Error("sensitive provider response");
  const storage = createS3Storage({ config, client: { async send() { throw cause; } } });
  await assert.rejects(storage.put({ key: "avatars/a.png", body: Buffer.from("image"), contentType: "image/png" }), (error) => {
    assert.equal(error.status, 502);
    assert.equal(error.code, "STORAGE_ERROR");
    assert.equal(error.cause, cause);
    assert.doesNotMatch(error.message, /sensitive/);
    return true;
  });
});

test("real presigning supports private path-style objects without bucket requests", async () => {
  const storage = createS3Storage({ config });
  const url = new URL(await storage.getUrl("avatars/a.png"));
  assert.equal(url.origin, "https://s3.example.com");
  assert.equal(url.pathname, "/test-bucket/avatars/a.png");
  assert.equal(url.searchParams.get("X-Amz-Expires"), "900");
  assert.ok(url.searchParams.has("X-Amz-Signature"));
  storage.close();
});
