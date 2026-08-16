import { NextResponse } from "next/server";

export async function GET() {
  const data = await fetch("");
  return NextResponse.json(data);
}
