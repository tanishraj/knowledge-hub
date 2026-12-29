# Backend-Auth-Session

An Express 5 and Prisma 7 example of **server-side session authentication** backed by PostgreSQL. The browser stores a random session token in an HttpOnly cookie. The server stores its SHA-256 hash and checks the database on every protected request.

This project uses JavaScript ES modules and a feature-based folder structure. It is separate from the JWT access/refresh-token example in `../Backend-Auth-Refresh-Token`.

## Implemented features

| Feature | Current behavior |
| --- | --- |
| Registration | Validates input, rejects duplicate email addresses, and hashes passwords with Argon2. |
| Login | Verifies credentials, creates an independent database session, and sets the `sessionToken` cookie. |
| Protected API | `GET /api/user` requires a valid, unexpired, unrevoked database session. |
| Session storage | Stores a token hash, user ID, creation time, expiry, and optional revocation time. The raw token is not stored in the database. |
| Cookie settings | HttpOnly, SameSite=Lax, path `/`, and Secure when `NODE_ENV=production`. |
| Sliding expiry | Authenticated API requests can extend the inactivity deadline. |
| Absolute expiry | Activity cannot extend a session beyond its configured maximum age. |
| Renewal throttling | Saves an expiry extension only after the renewal interval, with one final extension allowed to the absolute deadline. |
| Concurrent renewal protection | Conditional updates prevent an older renewal from overwriting a newer expiry or renewing a revoked session. |
| Logout | Revokes the supplied session and clears its cookie; other sessions remain independent. Repeated logout is supported. |
| CSRF request check | Login, registration, and logout require `X-CSRF-Protection: 1`. |
| Authentication rate limiting | Independent login quotas per IP and email, plus a registration quota per IP, return JSON 429 responses with retry information. |
| Validation | Zod validates request bodies before they reach the service. |
| Error handling | Expected application errors have consistent HTTP responses; unexpected errors return a generic 500 response. |
| Database setup | Versioned Prisma migrations and a generated Prisma Client using the PostgreSQL adapter. |

**Current limits:** registration accepts passwords of 8–15 characters; this policy is still due for improvement. `/api/user` lists all users for any authenticated user; there is no administrator or role-based authorization.

**Not implemented yet:** scheduled session-record cleanup and an automated integration-test suite. The old JWT helpers, refresh endpoint, and current `RefreshToken` model have been removed. Historical migrations still contain the original table creation and its later removal.

## Current session timeouts

The active settings in `src/modules/auth/auth.session.js` are deliberately short for local testing:

| Setting | Active value |
| --- | --- |
| Idle timeout | 30 seconds |
| Absolute lifetime | 2 minutes from session creation |
| Renewal interval | 5 seconds |

The file also contains a commented example using a 30-minute idle timeout, seven-day absolute lifetime, and five-minute renewal interval. Those values are **not currently active**.

Activity means an authenticated request passing through `requireAuth`, including background polling. Reading a page or moving the mouse alone does not contact the server. Because renewal is spaced out, inactivity expiry can occur up to approximately one renewal interval earlier than a full idle window after the last request. The absolute deadline can shorten it further.

## Local setup from scratch: macOS

These instructions use Homebrew, Node.js 24, and PostgreSQL 18. PostgreSQL 18 is an example local server version, not an instruction to upgrade an existing database. If a working PostgreSQL server already uses port 5432, reuse it and skip installing/starting another server.

### 1. Install the Apple command-line tools

Open Terminal and check:

```bash
xcode-select -p
```

If the tools are missing, run:

```bash
xcode-select --install
```

Complete the installer before continuing. These tools include Git and build tools that may be needed by native dependencies.

### 2. Install Homebrew

Check whether it is already installed:

```bash
brew --version
```

If it is missing, run the installer from the [official Homebrew website](https://brew.sh/):

```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

Follow the installer's displayed **Next steps** to add Homebrew to your shell. The commands differ between Apple Silicon and Intel Macs. Open a new terminal and verify `brew --version` again.

### 3. Install Node.js and PostgreSQL

```bash
brew install node@24 postgresql@18
```

Make these versions available in the current terminal:

```bash
export PATH="$(brew --prefix node@24)/bin:$(brew --prefix postgresql@18)/bin:$PATH"
```

To retain that PATH in future zsh terminals, add the same `export PATH=...` line to `~/.zshrc`. Then verify:

```bash
node --version
npm --version
psql --version
```

The Node.js result should start with `v24.`. npm is installed with Node.js. This choice meets the project lockfile's Prisma engine requirements. See the official [Node.js Homebrew formula](https://formulae.brew.sh/formula/node@24), [PostgreSQL Homebrew formula](https://formulae.brew.sh/formula/postgresql@18), and [Prisma system requirements](https://www.prisma.io/docs/orm/v7/reference/system-requirements).

### 4. Start PostgreSQL

For the Homebrew installation above:

```bash
brew services start postgresql@18
brew services list
pg_isready -h localhost -p 5432
```

The readiness check should report that PostgreSQL is accepting connections. Keep this service running while developing.

If PostgreSQL was installed with Postgres.app or another installer, start that installation instead. The [PostgreSQL macOS download page](https://www.postgresql.org/download/macosx/) lists alternative installers. For Windows or Linux, install the server and command-line client using the [official platform instructions](https://www.postgresql.org/download/), then continue with the database SQL and project commands below using your administrator role.

### 5. Create a dedicated development role and database

On a fresh Homebrew cluster, connect through the local socket as your macOS user:

```bash
psql -d postgres
```

If you use another PostgreSQL installation, connect with its administrator credentials instead, for example `psql -h localhost -U postgres -d postgres`.

At the `psql` prompt, enter these commands one at a time:

```sql
CREATE ROLE hub_session_app LOGIN CREATEDB;
\password hub_session_app
CREATE DATABASE backend_auth_session OWNER hub_session_app;
\q
```

`\password` prompts you to choose and confirm a password without placing it in the SQL command history. Keep that password for the next steps.

- A **role** is the database login used by this project.
- `backend_auth_session` is the dedicated database for this example.
- `CREATEDB` lets Prisma's development migration command create its temporary shadow database. It is a local development permission, not a recommendation for a production application role. [Prisma shadow-database documentation](https://www.prisma.io/docs/orm/v7/prisma-migrate/understanding-prisma-migrate/shadow-database).

If the role or database already exists, reuse the intended development resources instead of rerunning the creation statements. Ensure the role can connect and owns the project database/schema objects it must migrate.

Test the application's database login:

```bash
psql -h localhost -p 5432 -U hub_session_app -d backend_auth_session -W
```

Enter the password you chose. Then run:

```sql
SELECT current_user, current_database();
\q
```

Expect `hub_session_app` and `backend_auth_session`. Prisma Studio is a database viewer/editor; the PostgreSQL server and database must exist independently.

### 6. Get the repository and enter this project

For a new checkout of the branch currently containing this example:

```bash
git clone --branch feat/next-js-practical https://github.com/tanishraj/knowledge-hub.git
cd knowledge-hub/express-prisma-postgres/Backend-Auth-Session
```

If the repository is already on your computer, skip cloning and open a terminal in `express-prisma-postgres/Backend-Auth-Session`. Use the branch containing this example if its location changes later.

Run the remaining npm and Prisma commands from this backend folder, where `package.json` and `prisma7.config.js` are located.

### 7. Install the project dependencies

```bash
npm ci
```

This installs the dependencies recorded in `package-lock.json`. Use `npm install <package>` when intentionally adding a dependency; use `npm ci` for a checkout whose package and lock files already agree.

### 8. Configure the environment

If `.env` does not already exist, copy the template:

```bash
cp .env.example .env
```

Edit `.env` in your editor:

```dotenv
NODE_ENV=development
PORT=3002
DATABASE_URL="postgresql://hub_session_app:YOUR_URL_ENCODED_PASSWORD@localhost:5432/backend_auth_session?schema=public"
```

Replace `YOUR_URL_ENCODED_PASSWORD` with your chosen password. Percent-encode special characters in the username/password portion of the connection URI; for example, `@` becomes `%40` and `#` becomes `%23`. Keep the actual credentials private. `.env` is ignored by Git; `.env.example` contains placeholders only.

- `NODE_ENV=development` permits the session cookie over local HTTP.
- `PORT=3002` is this example's API port.
- `DATABASE_URL` tells Prisma which PostgreSQL role and database to use.

No JWT signing secrets are needed. Do not point this example at the refresh-token backend's database: these projects maintain different schemas and migration histories.

### 9. Apply migrations and generate Prisma Client

```bash
npx prisma migrate dev --config prisma7.config.js
npx prisma generate --config prisma7.config.js
```

Check the datasource printed by Prisma: it should identify `backend_auth_session` on your local PostgreSQL server.

The first command applies the existing migration history to your development database. The second generates the JavaScript database client into `generated/prisma`. Prisma 7 does not automatically run generation as part of `migrate dev`. [Prisma migration command documentation](https://www.prisma.io/docs/cli/v7/migrate/dev).

For later intentional schema changes, create a named migration and generate again:

```bash
npx prisma migrate dev --config prisma7.config.js --name describe_your_change
npx prisma generate --config prisma7.config.js
```

Do not delete old migrations or reset a database simply to start the API. The current tables are `User` and `Session`, plus Prisma's migration metadata table.

### 10. Start the API

Run directly with Node.js:

```bash
node server.js
```

Expected startup messages include:

```text
Database connection successful
Server started on port 3002
```

Leave this terminal running and use another terminal or Postman for API requests. Stop the API with `Ctrl+C`.

For automatic restart while editing, Node.js 24 provides:

```bash
node --watch server.js
```

The existing `npm start` script runs `npx nodemon server.js`. Nodemon is not declared in this project's dependencies, so a clean checkout may prompt to download it. The direct Node commands above avoid that extra dependency.

`GET /` has no route and returns 404; use the API routes below to verify the application.

### 11. Inspect the database, if needed

In another terminal in this backend folder:

```bash
npx prisma studio --config prisma7.config.js
```

Open the URL printed by the command. Inspect `User` and `Session`; the latter contains hashes and deadlines, not raw session tokens. The session creation column is currently named `createAt` in the schema and service.

## API walkthrough

Base URL: `http://localhost:3002`.

| Method | Path | Required inputs | Typical success |
| --- | --- | --- | --- |
| POST | `/api/auth/register` | JSON body and CSRF header | 201 with safe user details |
| POST | `/api/auth/login` | JSON body and CSRF header | 200 with safe user details and a session cookie |
| GET | `/api/user` | Session cookie | 200 with the user list |
| POST | `/api/auth/logout` | CSRF header; session cookie when present | 200; revokes the matching session and clears the cookie |

There is no `/api/auth/refresh` endpoint. Session renewal happens during authenticated requests.

### Use Postman

1. Create a POST request to `/api/auth/register`.
2. Add `X-CSRF-Protection: 1` in Headers.
3. Choose Body → raw → JSON, using the registration body below.
4. Send the request, then call `/api/auth/login` with the same header and login body.
5. Inspect Postman's cookie jar for `localhost`: it should contain `sessionToken`.
6. Call `GET /api/user` on the same hostname. Postman sends its stored cookie automatically.
7. Call `POST /api/auth/logout` with the CSRF header. Verify that `revokedAt` is populated and the cookie is cleared.

Use `localhost` consistently. Cookies set for it are not shared with `127.0.0.1`. The active short timeouts may require logging in again during manual testing.

### Or use curl

Create a private temporary cookie file in your test terminal:

```bash
SESSION_COOKIE_JAR="$(mktemp)"
```

Register a demonstration user; use a different email if this one already exists:

```bash
curl -i -X POST http://localhost:3002/api/auth/register \
  -H 'Content-Type: application/json' \
  -H 'X-CSRF-Protection: 1' \
  --data '{"name":"Demo User","email":"demo@example.com","password":"DemoPass123!"}'
```

Registration creates the user but does not log them in. Login stores the cookie in the temporary cookie jar:

```bash
curl -i -X POST http://localhost:3002/api/auth/login \
  -H 'Content-Type: application/json' \
  -H 'X-CSRF-Protection: 1' \
  -c "$SESSION_COOKIE_JAR" \
  --data '{"email":"demo@example.com","password":"DemoPass123!"}'
```

Call the protected endpoint. Save returned cookies too, so renewed expiry is retained:

```bash
curl -i http://localhost:3002/api/user \
  -b "$SESSION_COOKIE_JAR" \
  -c "$SESSION_COOKIE_JAR"
```

Logout:

```bash
curl -i -X POST http://localhost:3002/api/auth/logout \
  -H 'X-CSRF-Protection: 1' \
  -b "$SESSION_COOKIE_JAR" \
  -c "$SESSION_COOKIE_JAR"
```

Call `/api/user` again with the same jar: expect 401. Remove the temporary cookie jar when finished:

```bash
rm "$SESSION_COOKIE_JAR"
```

Common error responses are 400 for validation, 401 for invalid credentials/sessions, 403 for a missing/invalid CSRF header, 409 for a duplicate registered email, and 429 when a rate limit is exhausted.

## Login and registration rate limits

`src/modules/auth/auth.ratelimit.js` defines three independent limiters using `express-rate-limit`:

| Policy | Limit | Counter key |
| --- | --- | --- |
| Login per IP | 30 requests per 15 minutes | Client IP, using the library's default IPv6 handling |
| Login per account | 10 requests per 15 minutes | Validated email, lowercased for the counter |
| Registration per IP | 5 requests per hour | Client IP, using the library's default IPv6 handling |

Successful and failed requests both count. Email lowercasing only groups the rate-limit counter; it does not change the authentication service's database lookup.

Login runs the CSRF check, IP limiter, body validation, account limiter, and controller in that order. Registration runs the CSRF check, IP limiter, validation, and controller. Requests failing CSRF are rejected before counting. Malformed bodies that pass CSRF consume the IP allowance, but do not reach the login account limiter. Logout is not subject to these quotas.

Responses expose named policies through `RateLimit` and `RateLimit-Policy` headers using `standardHeaders: "draft-8"`. Blocked requests receive HTTP 429, a JSON `message`, and `Retry-After`. Legacy `X-RateLimit-*` headers are disabled.

To verify the account quota, submit ten validly formatted login requests with the same email and an incorrect password, including the CSRF header. Expect 401 responses until the eleventh request returns 429. To verify the IP quota, use different emails from the same IP; the thirty-first login request should return 429 if the IP counter was initially empty. Registration's sixth request from an initially empty IP counter should return 429; duplicate-email attempts count too. Login and registration have separate counters.

The default counters are held in the current Node process's memory. Restarting clears them; multiple server instances need a shared store to enforce the same quotas. Configure Express's proxy trust for the actual deployment topology before relying on client IPs behind a reverse proxy. Account quotas and shared-IP quotas can temporarily affect legitimate users, so tune the thresholds for the application. See the [library configuration reference](https://express-rate-limit.mintlify.app/reference/configuration) and [store guidance](https://express-rate-limit.mintlify.app/overview).

## How authentication works

1. Registration stores an Argon2 password hash.
2. Successful login generates a random 32-byte token and saves its SHA-256 hash in a new session row.
3. The controller sends the raw token only through the HttpOnly cookie, alongside safe user details in the JSON response.
4. Protected routes hash the supplied cookie and look up its database session.
5. Missing, revoked, idle-expired, and absolute-expired sessions are rejected.
6. An eligible active session receives a conditional expiry update. Other requests validate it without writing a new deadline.
7. The middleware sends the cookie with the accepted expiry. Its value stays the same; this is renewal, not token rotation.
8. Logout marks the current session revoked before clearing the cookie. A saved copy of the revoked token also fails subsequent authentication checks. Requests already authenticated before logout may finish.

The CSRF header is a browser request-security check, not a secret or a substitute for authentication. Plain HTML forms cannot supply it. Cross-origin browser JavaScript must pass CORS preflight. This backend currently has no cross-origin CORS allowlist; a frontend hosted on another origin will need an explicit trusted-origin configuration before credentialed requests can work. Postman and curl do not enforce browser CORS.

## Project structure

```text
Backend-Auth-Session/
├── prisma/
│   ├── schema.prisma
│   ├── models/
│   │   ├── user.prisma
│   │   └── session.prisma
│   └── migrations/
├── prisma7.config.js
├── generated/prisma/             # Generated; ignored by Git
├── src/
│   ├── app.js
│   ├── config/                   # Prisma adapter and database startup check
│   ├── errors/                   # AppError
│   ├── middleware/               # CSRF, validation, and error handling
│   └── modules/
│       ├── auth/                 # Routes, controller, service, session helpers,
│       │                         # authentication middleware, validation schemas,
│       │                         # and login/registration rate limiters
│       └── user/                 # Routes, controller, service
├── server.js
├── .env.example
└── package.json
```

Controllers handle HTTP and cookies. Services handle application workflows and database access. Session helpers generate/hash tokens and hold session configuration. Authentication middleware connects the cookie to service validation and attaches `req.auth`.

## Troubleshooting

| Symptom | What to check |
| --- | --- |
| `brew`, `node`, or `psql` not found | Follow Homebrew's shell setup and the PATH instructions above; reopen the terminal. |
| PostgreSQL rejects connections / Prisma P1001 | Start the intended database service; confirm the host and port with `pg_isready`. |
| Role does not exist / password failure / Prisma P1000 | Verify the role, password, and URI encoding using a direct `psql` connection first. |
| Prisma P1010 / permission denied | Confirm the configured role can access the named database and owns the objects it must migrate. The sample `USER` and `PASSWORD` are placeholders. |
| Shadow database creation fails / P3014 | The development role needs `CREATEDB`, or a separately configured shadow database. The dedicated role above includes that permission. |
| Generated client import fails | Run `npx prisma generate --config prisma7.config.js`. |
| API port already in use | Stop the other process or choose another `PORT`, then adjust request URLs. |
| Login/register/logout returns 403 | Send `X-CSRF-Protection: 1`. |
| Login or registration returns 429 | A quota has been exhausted. Inspect `Retry-After` and wait; restarting resets only the current development process's in-memory counters. |
| Protected endpoint returns 401 | Login again; check the cookie, consistent hostname, revocation, and active timeout settings. |
| Cookie absent over local HTTP | Use `NODE_ENV=development`; production cookies require HTTPS. |
| Browser requests fail but Postman works | Check browser CORS and credentials settings. No cross-origin frontend configuration is currently implemented. |

## Verification and next steps

`npm test` is currently a placeholder that exits with an error; there is no committed automated authentication test suite. Use the API walkthrough for manual checks. Useful regression scenarios are malformed/missing tokens, expiry, renewal intervals, concurrent renewal, repeated logout, revoked-token reuse, CSRF rejection, and independent login/registration rate-limit enforcement.

Login and registration rate limiting is implemented. A shared counter store remains a deployment follow-up when running multiple server processes.

Other follow-ups include improving the password-length policy, adding session-record retention/cleanup, deciding user-list permissions, and validating deployment-specific HTTPS, CORS, and proxy settings. Keep the sibling `Backend-Auth-Refresh-Token` and `Frontend-Auth-Refresh-Token` examples separate from this session-based backend.
