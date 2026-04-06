import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

const VALID_EMAIL = process.env.ADMIN_EMAIL ?? "admin@axelstudio.com";
const VALID_PASSWORD = process.env.ADMIN_PASSWORD ?? "axel2026";
const SESSION_TOKEN = process.env.SESSION_TOKEN ?? "axel-studio-dev-token";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { email, password } = body as { email: string; password: string };

  if (email !== VALID_EMAIL || password !== VALID_PASSWORD) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }

  const cookieStore = await cookies();
  cookieStore.set("axel_session", SESSION_TOKEN, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });

  return NextResponse.json({ ok: true });
}
