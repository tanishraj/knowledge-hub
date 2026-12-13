import { NextRequest, NextResponse } from "next/server";

// Handle GET request
export async function GET() {
  const users = [
    { id: 1, name: "Alice" },
    { id: 2, name: "Bob" },
  ];
  return NextResponse.json({ users }, { status: 200 });
}

// Handle POST request
export async function POST(req: NextRequest) {
  const body = await req.json();

  // Example: save `body` to a database here
  return NextResponse.json(
    { message: "User created", user: body },
    { status: 201 },
  );
}
