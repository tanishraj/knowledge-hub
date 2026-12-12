import { NextRequest, NextResponse } from "next/server";
import { hasPermission, type Permission } from "./lib/permissions";
import { verifyToken } from "./lib/auth";
import { forbidden } from "next/navigation";

const RULES: [string, Permission][] = [
  ["/admin", "users:manage"],
  ["/reports", "reports:view"],
  ["/dashboard", "dashboard:view"],
];

export async function proxy(req: NextRequest) {
  console.log("Proxy executed");
  const session = await verifyToken(req.cookies.get("session")?.value);

  if (!session) return NextResponse.redirect(new URL("/login", req.url));

  const rule = RULES.find(([path]) => req.nextUrl.pathname.startsWith(path));

  if (rule && !hasPermission(session.role, rule[1])) {
    return NextResponse.redirect(forbidden());
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path", "/admin/:path", "/reports/:path"],
};
