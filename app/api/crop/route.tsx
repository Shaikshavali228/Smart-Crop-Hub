import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();

  const flaskRes = await fetch("http://127.0.0.1:5000/api/crop", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const data = await flaskRes.json();
  return NextResponse.json(data);
}
