import "dotenv/config";

export function loadStorageConfig(env = process.env) {
  const required = ["IDRIVE_ENDPOINT", "IDRIVE_ACCESS_KEY", "IDRIVE_SECRET_KEY", "IDRIVE_BUCKET_NAME"];
  const missing = required.filter((name) => !env[name]?.trim());
  if (missing.length) {
    throw new Error(`Missing storage configuration: ${missing.join(", ")}`);
  }

  let endpoint;
  try {
    endpoint = new URL(env.IDRIVE_ENDPOINT);
  } catch {
    // Report the variable, never the supplied URL (which may contain credentials).
  }
  if (!endpoint || endpoint.protocol !== "https:" || endpoint.username || endpoint.password) {
    throw new Error("IDRIVE_ENDPOINT must be an HTTPS URL without credentials (for example, https://s3.example.com).");
  }
  const expiresIn = Number(env.IDRIVE_SIGNED_URL_TTL_SECONDS ?? 900);
  if (!Number.isInteger(expiresIn) || expiresIn < 60 || expiresIn > 604800) {
    throw new Error("IDRIVE_SIGNED_URL_TTL_SECONDS must be between 60 and 604800.");
  }

  return {
    endpoint: endpoint.href,
    region: env.IDRIVE_REGION?.trim() || "us-east-1",
    credentials: {
      accessKeyId: env.IDRIVE_ACCESS_KEY,
      secretAccessKey: env.IDRIVE_SECRET_KEY,
    },
    bucket: env.IDRIVE_BUCKET_NAME.trim(),
    expiresIn,
  };
}
