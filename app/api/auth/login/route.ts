// app/api/auth/login/route.ts
import { NextResponse } from "next/server";
import { users } from "@/lib/db";

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const { email, password } = body as { email?: string; password?: string };
    if (!email || !password) return NextResponse.json({ message: "email and password required" }, { status: 400 });

    const found = users.find(u => u.email === email && u.password === password);
    if (!found) return NextResponse.json({ message: "invalid credentials" }, { status: 401 });

    const safe = { id: found.id, name: found.name, email: found.email, role: found.role };
    return NextResponse.json(safe);
  } catch {
    return NextResponse.json({ message: "server error" }, { status: 500 });
  }
}
