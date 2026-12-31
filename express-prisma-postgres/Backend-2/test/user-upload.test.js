import assert from "node:assert/strict";
import { once } from "node:events";
import { test } from "node:test";
import { createApp } from "../src/app.js";
import { AppError } from "../src/lib/errors.js";
import { createUserService } from "../src/modules/user/user.service.js";

const png = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aF1kAAAAASUVORK5CYII=", "base64");

async function setup(t, options = {}) {
  const calls = { puts: [], deletes: [], creates: [], finds: [], logs: [] };
  const storage = {
    async put(file) {
      calls.puts.push(file);
      if (options.putError) throw options.putError;
    },
    async delete(key) {
      calls.deletes.push(key);
      if (options.deleteError) throw options.deleteError;
    },
    async getUrl(key) {
      if (options.signError) throw options.signError;
      return `https://storage.example/${key}?signed=true`;
    },
  };
  const users = {
    async create({ data }) {
      calls.creates.push(data);
      if (options.createError) throw options.createError;
      return { id: 1, ...data };
    },
    async findMany(query) {
      calls.finds.push(query);
      return (options.rows ?? [])
        .filter((user) => user.id > (query.where?.id.gt ?? 0))
        .slice(0, query.take);
    },
  };
  const logger = { error: (entry) => calls.logs.push(entry) };
  const userService = createUserService({ users, storage, logger });
  const server = createApp({ userService, logger }).listen(0, "127.0.0.1");
  t.after(() => new Promise((resolve, reject) => {
    server.close((error) => error ? reject(error) : resolve());
    server.closeAllConnections();
  }));
  await once(server, "listening");
  const url = `http://127.0.0.1:${server.address().port}`;
  return { calls, request: (path, init) => fetch(`${url}${path}`, init) };
}

function form({ name = " Alice ", email = " alice@example.com ", body = png, type = "image/png", field = "avatar" } = {}) {
  const data = new FormData();
  data.set("name", name);
  data.set("email", email);
  data.set(field, new Blob([body], { type }), "untrusted-name.png");
  return data;
}

test("multipart upload stores a generated key and returns a signed URL", async (t) => {
  const { request, calls } = await setup(t);
  const response = await request("/create-user", { method: "POST", body: form() });
  assert.equal(response.status, 201, await response.clone().text());
  const user = await response.json();
  assert.match(calls.creates[0].avatar, /^avatars\/[\da-f-]{36}\.png$/);
  assert.equal(user.name, "Alice");
  assert.equal(user.email, "alice@example.com");
  assert.match(user.avatar, /\?signed=true$/);
  assert.equal(calls.puts[0].contentType, "image/png");
  assert.deepEqual(calls.puts[0].body, png);
  assert.deepEqual(calls.deletes, []);
  assert.ok(response.headers.get("x-request-id"));
});

test("JSON creation without an avatar makes no storage request", async (t) => {
  const { request, calls } = await setup(t);
  const response = await request("/create-user", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ name: "Alice", email: "alice@example.com" }),
  });
  assert.equal(response.status, 201);
  assert.equal((await response.json()).avatar, null);
  assert.deepEqual(calls.puts, []);
});

test("invalid user fields are rejected before uploading", async (t) => {
  const { request, calls } = await setup(t);
  const response = await request("/create-user", { method: "POST", body: form({ name: " " }) });
  assert.equal(response.status, 400);
  assert.equal((await response.json()).error.code, "INVALID_USER");
  assert.deepEqual(calls.puts, []);
  assert.deepEqual(calls.creates, []);
});

for (const [description, options] of [
  ["spoofed image contents", { body: Buffer.from("not an image") }],
  ["mismatched image type", { type: "image/jpeg" }],
  ["unsupported image type", { type: "image/svg+xml" }],
  ["empty file", { body: Buffer.alloc(0) }],
]) {
  test(`rejects ${description} before storage`, async (t) => {
    const { request, calls } = await setup(t);
    const response = await request("/create-user", { method: "POST", body: form(options) });
    assert.equal(response.status, 400);
    assert.equal((await response.json()).error.code, "INVALID_AVATAR");
    assert.deepEqual(calls.puts, []);
  });
}

test("oversized files receive 413 without storage or database writes", async (t) => {
  const { request, calls } = await setup(t);
  const response = await request("/create-user", {
    method: "POST", body: form({ body: Buffer.alloc(5 * 1024 * 1024 + 1) }),
  });
  assert.equal(response.status, 413);
  assert.equal((await response.json()).error.code, "LIMIT_FILE_SIZE");
  assert.deepEqual(calls.puts, []);
  assert.deepEqual(calls.creates, []);
});

test("unexpected file field is rejected", async (t) => {
  const { request, calls } = await setup(t);
  const response = await request("/create-user", { method: "POST", body: form({ field: "photo" }) });
  assert.equal(response.status, 400);
  assert.deepEqual(calls.puts, []);
});

test("a duplicate email deletes the new object and returns 409", async (t) => {
  const { request, calls } = await setup(t, { createError: Object.assign(new Error("duplicate"), { code: "P2002" }) });
  const response = await request("/create-user", { method: "POST", body: form() });
  assert.equal(response.status, 409);
  assert.equal((await response.json()).error.code, "EMAIL_EXISTS");
  assert.deepEqual(calls.deletes, [calls.puts[0].key]);
});

test("cleanup failure preserves the original database error and records the orphan key", async (t) => {
  const { request, calls } = await setup(t, {
    createError: Object.assign(new Error("duplicate"), { code: "P2002" }),
    deleteError: new Error("offline"),
  });
  const response = await request("/create-user", { method: "POST", body: form() });
  assert.equal(response.status, 409);
  assert.equal(calls.logs[0].key, calls.puts[0].key);
});

for (const stage of ["putError", "signError"]) {
  test(`${stage} prevents database insertion and attempts cleanup`, async (t) => {
    const { request, calls } = await setup(t, {
      [stage]: new AppError("File storage is temporarily unavailable.", 502, "STORAGE_ERROR"),
    });
    const response = await request("/create-user", { method: "POST", body: form() });
    assert.equal(response.status, 502);
    assert.deepEqual(calls.creates, []);
    assert.deepEqual(calls.deletes, [calls.puts[0].key]);
  });
}

test("listing is bounded, signs S3 avatars, and retains local avatars", async (t) => {
  const { request, calls } = await setup(t, { rows: [
    { id: 1, avatar: "avatars/old.png" },
    { id: 2, avatar: "legacy image.jpg" },
    { id: 3, avatar: null },
  ] });
  const first = await (await request("/users?limit=2")).json();
  assert.equal(first.data.nextCursor, 2);
  assert.match(first.data.users[0].avatar, /\?signed=true$/);
  assert.equal(first.data.users[1].avatar, "/uploads/legacy%20image.jpg");
  const last = await (await request("/users?limit=2&after=2")).json();
  assert.equal(last.data.nextCursor, null);
  assert.deepEqual(last.data.users, [{ id: 3, avatar: null }]);
  assert.equal(calls.finds[0].take, 3);
  assert.deepEqual(calls.finds[1].where, { id: { gt: 2 } });
});

test("invalid pagination never reaches the database", async (t) => {
  const { request, calls } = await setup(t);
  for (const query of ["limit=101", "limit=0", "after=-1", "after=2147483648", "after=hello", "limit=1&limit=2"]) {
    assert.equal((await request(`/users?${query}`)).status, 400);
  }
  assert.deepEqual(calls.finds, []);
});

test("malformed JSON returns a consistent error with a request ID", async (t) => {
  const { request } = await setup(t);
  const response = await request("/create-user", {
    method: "POST", headers: { "content-type": "application/json" }, body: "{",
  });
  assert.equal(response.status, 400);
  const { error } = await response.json();
  assert.equal(error.code, "INVALID_JSON");
  assert.equal(error.requestId, response.headers.get("x-request-id"));
});

test("database failures delete uploaded objects and hide internal details", async (t) => {
  const { request, calls } = await setup(t, { createError: new Error("private database error") });
  const response = await request("/create-user", { method: "POST", body: form() });
  assert.equal(response.status, 500);
  assert.equal((await response.json()).error.message, "An unexpected error occurred.");
  assert.deepEqual(calls.deletes, [calls.puts[0].key]);
});

test("multiple files are rejected before storage", async (t) => {
  const { request, calls } = await setup(t);
  const data = form();
  data.append("avatar", new Blob([png], { type: "image/png" }), "second.png");
  const response = await request("/create-user", { method: "POST", body: data });
  assert.equal(response.status, 400);
  assert.deepEqual(calls.puts, []);
});

test("unknown routes use the JSON error format", async (t) => {
  const { request } = await setup(t);
  const response = await request("/missing");
  assert.equal(response.status, 404);
  assert.equal((await response.json()).error.code, "NOT_FOUND");
});
