export function GET() {
  return Response.json([{ id: 1, name: "Demo user" }], {
    headers: {
      "Access-Control-Allow-Origin": "http://localhost:3000",
      "Cache-Control": "no-store",
    },
  });
}
