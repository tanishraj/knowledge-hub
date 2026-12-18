import { connection } from "next/server";

export async function GET() {
  await connection();

  return Response.json(
    {
      generatedAt: new Date().toISOString(),
      responseId: crypto.randomUUID(),
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
