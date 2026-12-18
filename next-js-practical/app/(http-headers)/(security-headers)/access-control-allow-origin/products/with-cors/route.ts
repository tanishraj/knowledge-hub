export function GET() {
  return Response.json(
    { name: "Desk lamp", price: 29 },
    {
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Cache-Control": "no-store",
      },
    },
  );
}
