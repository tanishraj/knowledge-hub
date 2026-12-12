import { cookies } from "next/headers";
import { hasPermission, Permission, Role } from "./permissions";
import { jwtVerify, SignJWT } from "jose";
import { redirect, forbidden } from "next/navigation";

export type Session = {
  userId: string;
  name: string;
  role: Role;
};

// Create Signature Key
const key = new TextEncoder().encode(process.env.SESSION_SECRET);

// Create a signed token
export async function signToken(session: Session) {
  return await new SignJWT(session)
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("1d")
    .sign(key);
}

// Login: Save toke in secure cookie
export async function createSession(session: Session) {
  console.log("Creating session");
  (await cookies()).set("session", await signToken(session), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24,
    path: "/",
  });
}

// Logout: Delete Session
export async function deleteSession() {
  (await cookies()).delete("session");
}

// Read and verify a token (return null if its fake or expired)
export async function verifyToken(token?: string) {
  if (!token) return null;

  try {
    const { payload } = await jwtVerify<Session>(token, key);
    return payload;
  } catch {
    return null;
  }
}

// Verify: Verify logged in users, or redicrect them to login page
export async function requireUser() {
  const cookiesValue = (await cookies()).get("session")?.value;
  const session = await verifyToken(cookiesValue);

  if (!session) redirect("/login");
  return session;
}

// Check Permission, or show the 403 page
export async function requirePermission(permission: Permission) {
  const session = await requireUser();
  if (!hasPermission(session.role, permission)) forbidden();

  return session;
}
