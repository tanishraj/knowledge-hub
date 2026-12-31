export function GET() {
  // Deliberately omit Access-Control-Allow-Origin for the negative CORS demo.
  return Response.json(
    [{ id: 1, name: "Demo user" }],
    { headers: { "Cache-Control": "no-store" } },
  );
}
