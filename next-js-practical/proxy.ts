import { NextRequest, NextResponse } from "next/server";

export default function proxy(req: NextRequest, res: NextResponse) {
  console.log({
    req,
    res,
  });
}
