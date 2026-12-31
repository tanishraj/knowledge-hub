import {
  DeleteObjectCommand,
  GetObjectCommand,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { AppError } from "../errors.js";

// The application depends on put/delete/getUrl, not on AWS command objects.
export function createS3Storage({ config, client, signUrl = getSignedUrl }) {
  const s3 = client ?? new S3Client({
    endpoint: config.endpoint,
    region: config.region,
    credentials: config.credentials,
    forcePathStyle: true,
    maxAttempts: 3,
    requestHandler: {
      connectionTimeout: 3000,
      requestTimeout: 15000,
      throwOnRequestTimeout: true,
    },
  });

  async function perform(operation) {
    try {
      return await operation();
    } catch (cause) {
      throw new AppError("File storage is temporarily unavailable.", 502, "STORAGE_ERROR", { cause });
    }
  }

  return {
    put({ key, body, contentType }) {
      return perform(() => s3.send(new PutObjectCommand({
        Bucket: config.bucket,
        Key: key,
        Body: body,
        ContentType: contentType,
      })));
    },
    delete(key) {
      return perform(() => s3.send(new DeleteObjectCommand({
        Bucket: config.bucket,
        Key: key,
      })));
    },
    getUrl(key) {
      return perform(() => signUrl(s3, new GetObjectCommand({
        Bucket: config.bucket,
        Key: key,
      }), { expiresIn: config.expiresIn }));
    },
    close() {
      s3.destroy();
    },
  };
}
