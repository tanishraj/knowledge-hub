import { apiClient, type ApiErrorBody } from "@/lib/api-client";
import type { AuthResponse, LoginInput, RegisterInput } from "./types";

type Result = AuthResponse & ApiErrorBody;

// Backend sets the accessToken cookie in the response.
export function login(input: LoginInput) {
  return apiClient<Result>("/auth/login", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export function register({ name, ...rest }: RegisterInput) {
  return apiClient<Result>("/auth/register", {
    method: "POST",
    // name is optional on the backend, so leave it out when empty
    body: JSON.stringify(name ? { name, ...rest } : rest),
  });
}

// Backend revokes the refresh-token family and clears both auth cookies.
export function logout() {
  return apiClient<Result>("/auth/logout", {
    method: "POST",
    headers: { "X-CSRF-Protection": "1" },
  });
}
