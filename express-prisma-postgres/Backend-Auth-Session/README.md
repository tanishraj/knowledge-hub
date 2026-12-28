# Backend-Auth-Session

Starting copy of [Backend-Auth-Refresh-Token](../Backend-Auth-Refresh-Token) for building a traditional server-side session authentication example.

**The conversion has not been implemented yet.** This folder currently contains the same JWT access-token and refresh-token workflows as the source example.

## Local setup

This copy contains source code and migrations. Dependencies, generated Prisma Client files, real environment files, and local editor/agent settings were not copied.

```bash
npm ci
cp .env.example .env
```

Use a separate local PostgreSQL database for this example so that upcoming session-model migrations do not change the refresh-token example's tables. The example configuration uses port `3002` and database `backend_auth_session`.

Until the session conversion is implemented, configure `JWT_SECRET` and `JWT_REFRESH_SECRET` with two different random values. Generate each value locally with:

```bash
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Once the local database and `.env` are configured:

```bash
npx prisma migrate dev --config prisma7.config.js
npx prisma generate --config prisma7.config.js
node server.js
```

## Planned conversion

Replace access/refresh JWT authentication with a random session identifier in an HttpOnly cookie and server-side session validation on protected requests. Keep the existing feature modules and controller/service split.

The renamed [Frontend-Auth-Refresh-Token](../Frontend-Auth-Refresh-Token) remains paired with the refresh-token backend on port `3000`.
