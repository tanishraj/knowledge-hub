import { apiClient, type ApiErrorBody } from "@/lib/api-client";
import type { UsersResponse } from "./types";

// Protected route: works only because the browser sends the accessToken cookie.
// No cookie / expired token -> backend answers 401.
export function getUsers() {
  return apiClient<UsersResponse & ApiErrorBody>("/user");
}
