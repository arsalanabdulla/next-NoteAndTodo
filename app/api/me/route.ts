import { NextResponse } from "next/server";
import { authEmail } from "@/lib/auth";

export async function GET(req: Request) {
  try {
    // Get token from cookie
    const cookieHeader = req.headers.get("cookie") || "";
    const match = cookieHeader.match(/(^|;)\s*token=([^;]+)/); // single backslash
    const token = match ? match[2] : null;

    if (!token) return NextResponse.json({ user: null }, { status: 401 });

    const user = await authEmail.getUserFromToken(token);
    if (!user) return NextResponse.json({ user: null }, { status: 401 });

    return NextResponse.json({ user });
  } catch (err) {
    console.error("Me route error:", err);
    return NextResponse.json({ user: null }, { status: 401 });
  }
}
