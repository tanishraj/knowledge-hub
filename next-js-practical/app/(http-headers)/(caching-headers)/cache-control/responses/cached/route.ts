import { connection } from "next/server";

export async function GET() {
  await connection();

  return Response.json(
    {
      generatedAt: new Date().toISOString(),
      responseId: crypto.randomUUID(),
    },
    { headers: { "Cache-Control": "private, max-age=15" } },
  );
}
