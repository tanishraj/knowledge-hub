# Backend-Auth-Refresh-Token

Express + Prisma + PostgreSQL authentication using JWT access tokens and database-backed refresh-token rotation.

The matching frontend is [Frontend-Auth-Refresh-Token](../Frontend-Auth-Refresh-Token).
The separate [Backend-Auth-Session](../Backend-Auth-Session) folder is the starting copy for the upcoming session-based example.

## Authentication model

- Short-lived access JWTs authenticate protected requests.
- Refresh-token hashes, expiry, consumption, and revocation are stored in PostgreSQL.
- Refresh rotates the credential while preserving the original refresh deadline.
- Logout revokes the current login's refresh-token family and clears both cookies.
- Existing access JWTs remain valid until their expiry.

The current development configuration uses a two-minute access token and a three-minute refresh token. Lifetimes are configured in `src/modules/auth/auth.token.js`.

## Local setup

```bash
npm ci
cp .env.example .env
```

Configure `DATABASE_URL` for an existing local PostgreSQL database and set two different random values for `JWT_SECRET` and `JWT_REFRESH_SECRET`. Generate each secret locally with:

```bash
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Then create the tables and client:

```bash
npx prisma migrate dev --config prisma7.config.js
npx prisma generate --config prisma7.config.js
node server.js
```

## Routes

| Method | Route | Purpose |
| --- | --- | --- |
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Set access and refresh cookies |
| POST | `/api/auth/refresh` | Rotate the refresh token and issue access |
| POST | `/api/auth/logout` | Revoke the refresh family and clear cookies |
| GET | `/api/user` | List users; requires an access token |

Refresh and logout requests require the `X-CSRF-Protection: 1` header. The frontend sends it automatically.
