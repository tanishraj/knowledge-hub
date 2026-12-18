export function GET() {
  return Response.json(
    { name: "Desk lamp", price: 29 },
    { headers: { "Cache-Control": "no-store" } },
  );
}
