# Frontend-Auth-Refresh-Token

Next.js 16.5 (App Router) + React 19 + Tailwind CSS 4 frontend for the `Backend-Auth-Refresh-Token` Express API.

## Run

```bash
cp .env.example .env.local   # API_URL=http://localhost:3000
npm install
npm run dev                  # http://localhost:3001
```

Start the backend first (it runs on port 3000).

## How auth works

Two httpOnly cookies, both set by the backend on login:

| Cookie | Lifetime | Sent to | Used for |
|---|---|---|---|
| `accessToken` | 2 min | every `/api/*` request | proving who you are |
| `refreshToken` | 3 min (development setting) | only `/api/auth/*` | getting a new access token |

```
Browser (localhost:3001)               Next.js rewrite           Express (localhost:3000)
POST /api/auth/login            ──►   /api/* → :3000/api/*  ──►  sets accessToken + refreshToken
GET  /api/user                  ──►   Cookie: accessToken   ──►  200 users

…2 minutes later, accessToken has expired…

GET  /api/user                  ──►   (no accessToken)      ──►  401
POST /api/auth/refresh          ──►   Cookie: refreshToken  ──►  sets a new accessToken
     + X-CSRF-Protection: 1
GET  /api/user  (retried)       ──►   Cookie: accessToken   ──►  200 users

POST /api/auth/logout           ──►                         ──►  revokes the refresh family and clears both cookies
     + X-CSRF-Protection: 1
```

- All of the refresh logic lives in `src/lib/api-client.ts` — features just call `apiClient()`.
- On a 401 it calls `/auth/refresh` once and retries. If the refresh also fails
  (refresh token missing/expired), the 401 is returned and the page sends you to `/login`.
- Requests that 401 at the same moment share a single refresh call.
- `/auth/*` calls never trigger a refresh (a 401 from login just means wrong password).
- `next.config.ts` forwards `/api/*` to the backend, so the browser sees one site → no CORS,
  and the `refreshToken` cookie's `Path=/api/auth` matches `localhost:3001/api/auth/refresh`.

## Structure

```
src/
├── app/                              # Routing only (Next.js App Router)
│   ├── layout.tsx                    # Root layout (html, body, font)
│   ├── page.tsx                      # / → redirects to /users
│   ├── (auth)/                       # Route group: centered card layout
│   │   ├── layout.tsx
│   │   ├── login/page.tsx            # /login
│   │   └── register/page.tsx         # /register
│   └── (dashboard)/                  # Route group: header + logout layout
│       ├── layout.tsx
│       └── users/page.tsx            # /users
├── features/                         # One folder per feature
│   ├── auth/
│   │   ├── api.ts                    # login(), register(), logout() — HTTP calls only
│   │   ├── hooks/                    # useLogin, useRegister, useLogout — state + navigation
│   │   ├── components/               # LoginForm, RegisterForm, LogoutButton — UI only
│   │   └── types.ts
│   └── users/
│       ├── api.ts                    # getUsers()
│       ├── hooks/use-users.ts        # loads users, 401 → /login
│       ├── components/users-list.tsx
│       └── types.ts
├── components/ui/                    # Shared UI: Button, Input
└── lib/api-client.ts                 # Shared fetch helper (cookies: include)
```

Flow for every action: **component → hook → feature api → lib/api-client → /api rewrite → Express**.
