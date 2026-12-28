// Shared fetch helper used by every feature's api.ts.
//
// How the auth cookies travel (all httpOnly — JS never sees the tokens):
// 1. POST /api/auth/login    -> backend sets two cookies:
//                               accessToken  (2 min, sent to every /api route)
//                               refreshToken (7 days, sent ONLY to /api/auth/* routes)
// 2. Any later request        -> the browser adds `Cookie: accessToken=...` by itself.
// 3. Access token expired     -> request gets 401
//                               -> we call POST /api/auth/refresh (browser sends refreshToken)
//                               -> backend sets a fresh accessToken cookie
//                               -> we retry the original request once.
// 4. POST /api/auth/logout   -> backend clears both cookies.
//
// `/api/*` is forwarded to the Express backend by the rewrite in next.config.ts.

export type ApiResponse<T> = {
  ok: boolean;
  status: number;
  data: T;
};

// Error body sent by the backend: { message } or { message, error: [{ field, message }] }
export type ApiErrorBody = {
  message?: string;
  error?: { field: string; message: string }[];
};

function request(path: string, options: RequestInit = {}) {
  return fetch(`/api${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", ...options.headers },
    // Send and accept cookies. (Default for same-site requests, written out to make it obvious.)
    credentials: "include",
  });
}

// If several requests get a 401 at the same time, they all wait for ONE refresh call.
let refreshPromise: Promise<boolean> | null = null;

function refreshAccessToken() {
  refreshPromise ??= request("/auth/refresh", {
    method: "POST",
    // The backend rejects refresh calls without this header (basic CSRF protection:
    // a plain <form> on another site can't add custom headers).
    headers: { "X-CSRF-Protection": "1" },
  })
    .then((res) => res.ok)
    .catch(() => false)
    .finally(() => (refreshPromise = null));

  return refreshPromise;
}

export async function apiClient<T>(path: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
  let res = await request(path, options);

  // Access token missing/expired -> get a new one and retry once.
  // Skip /auth/* routes: a 401 from login means "wrong password", not "token expired".
  if (res.status === 401 && !path.startsWith("/auth/")) {
    const refreshed = await refreshAccessToken();
    if (refreshed) res = await request(path, options);
  }

  // .catch: some error responses (e.g. a 500 page) are HTML, not JSON.
  const data = await res.json().catch(() => ({}));
  return { ok: res.ok, status: res.status, data };
}

export function getErrorMessage(body: ApiErrorBody) {
  return body.error?.[0]?.message ?? body.message ?? "Something went wrong";
}
