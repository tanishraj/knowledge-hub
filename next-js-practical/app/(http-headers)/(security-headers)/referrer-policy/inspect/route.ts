export function GET(request: Request) {
  return Response.json(
    { referer: request.headers.get("referer") },
    { headers: { "Cache-Control": "no-store" } },
  );
}
