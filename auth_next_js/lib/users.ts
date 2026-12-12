import { Role } from "./permissions";

// FAKE USER DB
export const USERS = [
  {
    id: "1",
    name: "Alice",
    email: "admin@acme.com",
    password: "admin123",
    role: "admin" as Role,
  },
  {
    id: "2",
    name: "Bob",
    email: "manager@acme.com",
    password: "manager123",
    role: "manager" as Role,
  },
  {
    id: "3",
    name: "Carol",
    email: "user@acme.com",
    password: "user123",
    role: "user" as Role,
  },
  {
    id: "4",
    name: "Tanish",
    email: "tanish@acme.com",
    password: "tanish123",
    role: "user" as Role,
  },
];

export function findUser(email: string, password: string) {
  return USERS.find((u) => u.email === email && u.password === password);
}
