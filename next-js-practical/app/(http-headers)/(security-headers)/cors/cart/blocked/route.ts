export function OPTIONS() {
  return new Response(null, { status: 204 });
}

export function POST() {
  return Response.json(
    { message: "Sample cart request accepted. Nothing was saved." },
    { headers: { "Cache-Control": "no-store" } },
  );
}
