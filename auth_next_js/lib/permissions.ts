export type Role = "user" | "manager" | "admin";

const PERMISSIONS = {
  "dashboard:view": ["user", "manager", "admin"],
  "reports:view": ["manager", "admin"],
  "users:manage": ["admin"],
  "login:view": ["user", "manager", "admin"],
};

export type Permission = keyof typeof PERMISSIONS;

export function hasPermission(role: Role, permission: Permission) {
  return (PERMISSIONS[permission] as readonly Role[]).includes(role);
}
