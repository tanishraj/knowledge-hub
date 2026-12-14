import { connection } from "next/server";
import { activities } from "../../_lib/db";

export async function GET() {
  await connection();

  return Response.json(activities, {
    headers: { "Cache-Control": "no-store" },
  });
}
