import { authEmail } from "@/lib/auth";
import { NextRequest, NextResponse } from "next/server";

interface AppError {
  message: string;
}

function isAppError(error: unknown): error is AppError {
  return typeof error === "object" && error !== null && "message" in error;
}

export async function POST(req: NextRequest) {
  try {
    const { email, name, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 }
      );
    }

    const { user, cookie } = await authEmail.register({ email, name, password });
    return NextResponse.json({ user }, { headers: { "Set-Cookie": cookie } });
  } catch (err: unknown) {
    const message = isAppError(err) ? err.message : "An unknown error occurred";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
