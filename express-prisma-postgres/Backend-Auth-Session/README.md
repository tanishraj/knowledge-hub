# Backend-Auth-Session

An Express 5 and Prisma 7 example of **server-side session authentication** backed by PostgreSQL. The browser stores a random session token in an HttpOnly cookie. The server stores its SHA-256 hash and checks the database on every protected request.

This project uses JavaScript ES modules and a feature-based folder structure. It is separate from the JWT access/refresh-token example in `../Backend-Auth-Refresh-Token`.

## Implemented features

| Feature | Current behavior |
| --- | --- |
| Registration | Validates input, rejects duplicate email addresses, and hashes passwords with Argon2. |
| Login | Verifies credentials, creates an independent database session, and sets the `sessionToken` cookie. |
| Protected API | `GET /api/user` requires a valid, unexpired, unrevoked database session. |
| Session storage | Stores the current token hash, user ID, creation time, expiry, revocation time, and last rotation time. A related history table maps every issued hash to its session. Raw tokens are not stored. |
| Cookie settings | HttpOnly, SameSite=Lax, path `/`, and Secure when `NODE_ENV=production`. Login and successful rotation set the cookie to the fixed absolute deadline. |
| Sliding expiry | Authenticated requests carrying the current token can extend the inactivity deadline. Grace-token requests do not extend it. |
| Absolute expiry | Activity cannot extend a session beyond its configured maximum age. |
| Renewal throttling | Saves an expiry extension only after the renewal interval, with one final extension allowed to the absolute deadline. |
| Concurrent renewal protection | Conditional updates prevent an older renewal from overwriting a newer expiry or renewing a revoked session. |
| Token rotation | A conditional update selects one winner. A transaction replaces the current hash, assigns the retiring token's grace deadline, and creates replacement history together. |
| Grace period | Recently replaced tokens can authenticate briefly, subject to session expiry and revocation. They cannot renew, rotate, extend grace, or receive a replacement cookie. |
| Parallel-request cookie handling | Only the rotation winner sends a replacement cookie; other requests cannot overwrite it with the previous token. |
| Logout | Resolves any issued token through history and revokes its permanent session ID before clearing the cookie. Current and grace tokens are invalidated together; independent sessions remain active. Repeated logout is supported. |
| Session cleanup | A standalone script deletes revoked, idle-expired, or absolute-expired sessions. PostgreSQL cascades deletion to their token histories and preserves users. |
| CSRF request check | Login, registration, and logout require `X-CSRF-Protection: 1`. |
| Authentication rate limiting | Independent login quotas per IP and email, plus a registration quota per IP, return JSON 429 responses with retry information. |
| Validation | Zod validates request bodies before they reach the service. |
| Error handling | Expected application errors have consistent HTTP responses; unexpected errors return a generic 500 response. |
| Database setup | Versioned Prisma migrations and a generated Prisma Client using the PostgreSQL adapter. |

**Current limits:** registration accepts passwords of 8–15 characters; this policy is still due for improvement. `/api/user` lists all users for any authenticated user; there is no administrator or role-based authorization.

**Not implemented yet:** automatic scheduling of the cleanup script and a committed automated integration-test suite. The old JWT helpers, refresh endpoint, and current `RefreshToken` model have been removed. Historical migrations still contain the original table creation and its later removal. Session-token rotation does not introduce a refresh token.

## Current session timeouts

The active settings in `src/modules/auth/auth.session.js` are deliberately short for local testing:

| Setting | Active value |
| --- | --- |
| Idle timeout | 30 seconds |
| Absolute lifetime | 2 minutes from session creation |
| Renewal interval | 5 seconds |
| Rotation interval | 30 seconds |
| Rotation grace period | 5 seconds |

The file also contains a commented example using a 30-minute idle timeout, seven-day absolute lifetime, five-minute renewal interval, and 15-minute rotation interval. Those values are **not currently active**. These are example policies, not universal security defaults; choose deployment values according to the application's data and usage.

Activity for sliding expiry means a request authenticated with the current token, including background polling. A previous token accepted through grace does not renew the session. Reading a page or moving the mouse alone does not contact the server. Because renewal is spaced out, inactivity expiry can occur up to approximately one renewal interval earlier than a full idle window after the last eligible request. The absolute deadline can shorten it further.

Renewal and rotation happen during API requests, not through background timers. `createAt` anchors the absolute deadline and never moves during renewal or rotation. `lastRotatedAt` controls when a current token becomes eligible for replacement. Keep the grace duration shorter than the rotation interval.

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

Do not delete old migrations or reset a database simply to start the API. The current tables are `User`, `Session`, and `SessionToken`, plus Prisma's migration metadata table. The token-history migration backfills mappings for hashes present in existing session rows. Previously discarded hashes cannot be recovered.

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

Open the URL printed by the command. Inspect `User`, `Session`, and `SessionToken`; session records contain hashes and deadlines, not raw session tokens. The session creation column is currently named `createAt` in the schema and service. `Session.tokenHash` identifies the current credential, while `SessionToken` retains issued hashes, their session IDs, and optional `graceExpiresAt` deadlines.

## API walkthrough

Base URL: `http://localhost:3002`.

| Method | Path | Required inputs | Typical success |
| --- | --- | --- | --- |
| POST | `/api/auth/register` | JSON body and CSRF header | 201 with safe user details |
| POST | `/api/auth/login` | JSON body and CSRF header | 200 with safe user details and a session cookie |
| GET | `/api/user` | Session cookie | 200 with the user list |
| POST | `/api/auth/logout` | CSRF header; session cookie when present | 200; revokes the matching session and clears the cookie |

There is no `/api/auth/refresh` endpoint. Session renewal and eligible token rotation happen during authenticated requests.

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

Call the protected endpoint. Save returned cookies too, so a rotated token replaces the previous cookie in the jar:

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
2. Successful login generates a random 32-byte token and atomically creates a session and its initial token-history record containing the same SHA-256 hash.
3. The controller sends the raw token through the HttpOnly cookie, with an expiry equal to the session's fixed absolute deadline. The JSON response contains safe user details.
4. Protected routes hash the supplied cookie and first look for a session whose current hash matches. A missing match can fall back to token-history grace validation.
5. Missing, revoked, idle-expired, absolute-expired, and out-of-grace credentials are rejected. A previous token needs an explicit future grace deadline; null does not grant old tokens unlimited access.
6. Eligible current-token requests extend idle expiry through a conditional update that checks the token hash and stored expiry. Grace requests do not renew the session.
7. When rotation is due, a transaction conditionally changes the current hash and `lastRotatedAt`, sets the retiring token's grace deadline, and inserts the replacement's history record. A losing request can finish through grace validation.
8. Only the successful rotation request returns a raw replacement to the middleware, which sets the new cookie. Ordinary and grace responses do not reissue the session cookie.
9. Logout uses token history to identify the permanent session ID, marks that session revoked, and clears the cookie. A saved copy of any token from that session fails subsequent authentication checks. Requests already authenticated before logout may finish.

The CSRF header is a browser request-security check, not a secret or a substitute for authentication. Plain HTML forms cannot supply it. Cross-origin browser JavaScript must pass CORS preflight. This backend currently has no cross-origin CORS allowlist; a frontend hosted on another origin will need an explicit trusted-origin configuration before credentialed requests can work. Postman and curl do not enforce browser CORS.

## Token rotation and parallel requests

Expiry renewal extends the server-side idle deadline; rotation replaces the browser credential. Neither operation moves the original absolute deadline.

For a session whose current token is A, parallel requests behave as follows:

1. Several requests arrive carrying A before the browser receives a replacement.
2. One request wins a conditional update matching the session ID, current hash, previous rotation timestamp, active expiry, and unrevoked status.
3. Its PostgreSQL transaction changes the current hash to B, sets A's grace deadline, and creates B's token-history record. A failure rolls back those writes together.
4. The winner returns B through `Set-Cookie`. Other requests carrying A can succeed through grace validation and send no replacement cookie.
5. Once grace expires, A is rejected for protected APIs. Its history mapping remains available for logout until the parent session is deleted.

| Record | After A rotates to B |
| --- | --- |
| `Session.tokenHash` | Hash of B |
| A's `SessionToken` | Same session ID; a fixed `graceExpiresAt` |
| B's `SessionToken` | Same session ID; `graceExpiresAt` is null |
| Browser cookie | B after the winning response is received |

The grace timestamp is captured **after the conditional update succeeds**, so waiting for that update's database lock does not consume the configured grace interval. The deadline is capped at absolute expiry, and every grace request still checks idle expiry and revocation. Subsequent database work, commit time, and network delivery can consume part of the remaining grace window. Repeated old-token requests never extend it and never receive the raw replacement.

Logout revokes the shared session rather than one hash. If logout updates first, rotation's `revokedAt: null` condition fails. If rotation commits first, logout can still resolve A through history and revoke the session now using B. A delayed winning response may set a cookie after logout, but that credential belongs to a revoked session and cannot restore access.

**Recovery limitation:** if the response carrying B is lost, a client retaining only A may work during grace and then need to log in again. The application stores only hashes and does not recover or disclose B through old-token requests. A grace period handles bounded request overlap, not every network failure.

## Session cleanup

Run the maintenance script from the backend folder when you want to remove ended sessions:

```bash
node scripts/cleanup-sessions.js
```

It loads `.env`, uses the configured session policy, and permanently deletes a `Session` if any of these conditions matches:

- `revokedAt` is populated.
- Its idle deadline, `expiresAt`, has passed.
- Its creation time plus `absoluteTimeoutMs` has passed.

The `SessionToken.session` relation uses `onDelete: Cascade`, so PostgreSQL removes that session's token-history records automatically. Users and active sessions remain. Do not separately prune old-token history from a session that is still active: logout relies on those mappings even after grace ends.

Confirm `DATABASE_URL` points to the intended database before running the script. With the active test policy, sessions older than two minutes qualify for absolute-expiry cleanup. Expiry and revocation are enforced during authentication even if this script has not run; cleanup reclaims ended-session records.

The script is manual: no cron job or application scheduler is configured. Schedule it separately when appropriate for the deployment. If session records are needed for audit, define a retention period before using immediate deletion; the current script does not retain ended sessions for an additional period.

## Project structure

```text
Backend-Auth-Session/
├── prisma/
│   ├── schema.prisma
│   ├── models/
│   │   ├── user.prisma
│   │   ├── session.prisma
│   │   └── session-token.prisma
│   └── migrations/
├── prisma7.config.js
├── generated/prisma/             # Generated; ignored by Git
├── scripts/
│   └── cleanup-sessions.js       # Manual ended-session and token-history cleanup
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
| Requests using a saved token fail after rotation | Use the replacement cookie. Old tokens are accepted only within their fixed grace deadline and while the parent session is active. |
| Session cookie is present but requests return 401 | The cookie lasts until absolute expiry; the database can reject it earlier because of idle expiry or logout. Cookie presence alone is not proof of authentication. |
| Cookie absent over local HTTP | Use `NODE_ENV=development`; production cookies require HTTPS. |
| Browser requests fail but Postman works | Check browser CORS and credentials settings. No cross-origin frontend configuration is currently implemented. |

## Verification and next steps

`npm test` is currently a placeholder that exits with an error; there is no committed automated authentication test suite. The validation described below was performed with a temporary test harness, not a new npm script or checked-in test file.

### PostgreSQL and HTTP validation performed on 2026-12-31

Ten integration checks passed against the actual Express application and PostgreSQL. All existing migrations were deployed into a newly created, isolated local test database. A temporary test account was used, and the database and all test records were removed afterward. Existing application data and source files were left unchanged.

| Check | Observed result |
| --- | --- |
| Registration and CSRF enforcement | Missing-header registration rejected with 403; valid registration succeeded. |
| Login and initial token history | Session, initial history record, and cookie created successfully. |
| Six parallel requests after natural rotation became due | All returned 200; exactly one replacement cookie and one replacement-history record were issued. |
| Old token inside grace | Accepted without expiry renewal, grace extension, extra rotation, or a session `Set-Cookie` header. |
| Old token after grace | Rejected with 401 while the replacement remained valid. |
| Logout using a retired token | Revoked the replacement too; repeated logout succeeded. |
| Grace timing after a real 1.5-second row-lock wait | Deadline started after the conditional update succeeded rather than before the wait. |
| Controlled overlap with rotation updating first | Rotation and logout returned 200; every issued credential was subsequently rejected. |
| Controlled overlap with logout updating first | Logout returned 200, rotation returned 401, and no credential remained usable. |
| Uncontrolled simultaneous rotation/logout requests | Logout completed and all available credentials were subsequently rejected. |

The initial parallel test used the active timings without changing application code: login, keep-alive requests at approximately 10 and 20 seconds, then six concurrent requests at approximately 31 seconds. Additional isolated fixtures and PostgreSQL row locks forced both logout/rotation write orderings. These are point-in-time results, not a guarantee for future changes or every network condition.

### Manual regression checks

1. Log in with a local test account and retain token A privately.
2. Keep the session active while waiting for rotation; with the active settings, do not simply remain idle for 30 seconds, because that can expire the session before rotation is reached.
3. Send concurrent protected requests carrying the same A cookie. Requests completing authentication within grace should succeed; exactly one response should issue B.
4. Verify A works inside grace without a session cookie response, then fails after grace. B should remain valid while the session is active.
5. Log out using A, including after its grace deadline. Subsequent requests with A or B must return 401.
6. Overlap logout with a rotation-due request. The in-flight protected request may return 200 or 401 depending on ordering; after logout completes, subsequent authentication with any issued token must fail.
7. Check that original session creation/absolute expiry never changes, and that revoked or expired sessions are rejected even when a grace timestamp is still in the future.

Use independent explicit cookies when testing old tokens; a shared Postman cookie jar can substitute the newest value. Multiple curl processes should not write concurrently to one cookie-jar file. Do not log or commit raw session tokens.

Other useful regression scenarios include malformed/missing tokens, idle/absolute expiry, renewal thresholds, transaction rollback on history-write failure, cleanup cascades, and independent login/registration rate-limit enforcement.

Login and registration rate limiting is implemented. A shared counter store remains a deployment follow-up when running multiple server processes.

Other follow-ups include improving the password-length policy, choosing cleanup retention and scheduling, committing a repeatable integration-test suite, deciding user-list permissions, and validating deployment-specific HTTPS, CORS, and proxy settings. Keep the sibling `Backend-Auth-Refresh-Token` and `Frontend-Auth-Refresh-Token` examples separate from this session-based backend.
