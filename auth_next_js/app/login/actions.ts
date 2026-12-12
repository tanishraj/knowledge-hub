"use server";

import { createSession, deleteSession, Session } from "@/lib/auth";
import { findUser } from "@/lib/users";
import { redirect } from "next/navigation";

export async function login(formData: FormData) {
  const email = String(formData.get("email"));
  const password = String(formData.get("password"));
  const user = findUser(email, password);

  console.log(user);

  if (!user) redirect("/login?error=1");

  const sessionDetails: Session = {
    userId: user.id,
    name: user.name,
    role: user.role,
  };

  // If user credentials matches we will create session
  await createSession(sessionDetails);
  redirect("/dashboard");
}

export async function logout() {
  await deleteSession();
  redirect("/login");
}
