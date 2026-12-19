export function GET(request: Request) {
  return Response.json(
    {
      servedBy: "/rewrites/internal-api/products",
      query: Object.fromEntries(new URL(request.url).searchParams),
      products: [{ id: 1, name: "Desk lamp", price: 29 }],
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
