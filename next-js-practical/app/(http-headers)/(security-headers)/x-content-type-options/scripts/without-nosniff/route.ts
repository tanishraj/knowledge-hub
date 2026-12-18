export function GET() {
  return new Response('console.log("The MIME-type demo script executed.");', {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
