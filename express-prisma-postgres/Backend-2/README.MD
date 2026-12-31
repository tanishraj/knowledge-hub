## Avatar uploads and application architecture

Run this backend on Node.js 22.12+ or 24+. Install dependencies with `npm ci`,
copy `.env.example` to `.env` for a new setup, and fill in the database and
IDrive e2 configuration. Existing `.env` files do not need to be replaced.
Run `npm start` to start the API and `npm test` for automated tests.

`IDRIVE_ENDPOINT` must include `https://`, for example
`IDRIVE_ENDPOINT=https://s3.ap-southeast-1.idrivee2.com`.

The request flow is:

```text
server.js (configuration and dependency construction)
  → app.js / user.routes.js (HTTP routing)
  → upload.js (multipart parsing, limits, and content-type detection)
  → user.controller.js (HTTP input and response mapping)
  → user.service.js (validation, database writes, and upload compensation)
      → Prisma user model
      → storage interface: put({ key, body, contentType }), delete(key), getUrl(key)
          → lib/storage/s3-storage.js (IDrive e2 / AWS SDK implementation)
```

`createApp` and `createUserService` accept their dependencies. Tests exercise real
HTTP parsing and routing with an in-memory database stand-in and fake storage.
The storage adapter also has tests for SDK commands and real local URL signing;
tests never contact the real database or bucket.

The original `middleware/s3-upload.js` is replaced by the storage adapter.
Storage operations belong to the application flow instead of HTTP middleware,
so another transport or a background worker can reuse them later.

### API

`POST /create-user` accepts multipart fields `name`, `email`, and optional
`avatar`. JSON requests with only `name` and `email` also work.

```sh
curl http://localhost:3030/create-user \
  -F 'name=Alice' \
  -F 'email=alice@example.com' \
  -F 'avatar=@./avatar.png'
```

Avatars may be JPEG, PNG, WebP, or AVIF, up to 5 MiB. The middleware checks
both the declared MIME type and detected binary file type. This detects format
mismatches; it does not fully decode images or perform malware scanning.
Requests allow one file and two text fields; text fields are limited to 16 KiB.

Objects use generated `avatars/<uuid>.<extension>` keys. The existing nullable
Prisma `avatar` column stores the key, so no database migration is required.
Both creation and listing return a short-lived signed download URL in `avatar`.
Keep the bucket private; the backend credential needs object read, write, and
delete permissions for its avatar prefix. It does not need to list buckets.

Signed URLs expire after `IDRIVE_SIGNED_URL_TTL_SECONDS` (default 900 seconds).
Fetch the user list again to obtain fresh URLs; do not persist signed URLs as
permanent avatar identifiers. Existing local avatar filenames are returned as
relative `/uploads/<filename>` URLs, and the static route remains available.

`GET /users?limit=20&after=123` returns:

```json
{
  "data": {
    "users": [],
    "nextCursor": null
  }
}
```

Listing defaults to 20 users and accepts a maximum of 100. Pass the previous
`nextCursor` as `after` for the next page; `null` means there are no more results.

Errors return `{ "error": { "code", "message", "requestId" } }` with an
appropriate HTTP status. The request ID is also sent in `X-Request-Id`.
Oversized avatars return 413, invalid input returns 400, duplicate emails return
409, and storage failures return 502. Internal provider errors are logged,
not returned to clients. Storage configuration is validated during startup.
The SDK uses bounded retries and enforced request timeouts. On SIGTERM or
SIGINT, the server drains active requests before closing storage and database
connections, with a 60-second shutdown deadline.

### Scaling and consistency

Small avatars currently use a bounded memory buffer per request, with no shared
disk requirement for new uploads. Scale application instances behind a load
balancer, and enforce upload concurrency and rate limits at the gateway based
on the memory available per instance. Legacy local avatars still require their
original disk; migrate those objects before relying on stateless replicas.

S3 and PostgreSQL do not share a transaction. Validation happens before any
upload. If upload, signing, or database creation fails, the module attempts to
delete the generated key and preserves the original error. Cleanup failures
record the object key for reconciliation. A crash or ambiguous database timeout
can still leave inconsistent state; before stronger durability is required, add
a persisted upload-intent record and a reconciliation worker that checks database
references before deleting objects. Do not apply an age-based deletion rule to
the live avatar prefix.

For larger files or significantly higher upload volume, add a direct-to-storage
upload flow with an upload-intent record, a constrained signed upload request,
and a completion/validation step. That bypasses backend buffering while keeping
storage-specific logic in the adapter. The current routes retain their existing
access model; signed download URLs do not add user authentication.

## Commands to setup Express + Prisma + Postgres DB

Run the below command to setup complete BE.

```
npm init -y
npm i express
npm pkg set type=module
npm install -D prisma@7
npm install @prisma/adapter-pg@7 @prisma/client@7 pg dotenv
npx prisma init
```

## Add a model

Model becomes a table in postgres DB.

```
model user {
id Int @id @default(autoincrement())
name String
email String @unique
avatar String
}
```

## Migrate the schema to a SQL file

- Creates a migration file containing SQL for the required changes.
- Applies that SQL to your configured development database.

```
npx prisma migrate dev --name user
```

## Generate Client Schema

```
npx prisma generate
```

## Create `prisma.js` file inside `lib` folder

```
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../../generated/prisma/client.js";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is missing in env.");
}

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({ adapter });

export { prisma };
```


```
Endpoint: s3.ap-southeast-1.idrivee2.com
    Region Code: ap-southeast-1
    Access key ID: <your-access-key-id>
    Secret Access Key: <your-secret-access-key>
```
