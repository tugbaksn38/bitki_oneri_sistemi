// app/api/oner/route.ts
import { NextResponse } from "next/server";
import { bitkiOner, AnketVerisi } from "@/lib/uzmanSistem";

export async function POST(request: Request) {
  const body: AnketVerisi = await request.json();
  const oneri = bitkiOner(body);
  return NextResponse.json({ oneri });
}