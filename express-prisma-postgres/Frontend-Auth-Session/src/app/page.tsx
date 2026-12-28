import { redirect } from "next/navigation";

// /users sends you to /login if you are not signed in.
export default function Home() {
  redirect("/users");
}
