import { NextResponse } from "next/server";
import { authEmail } from "@/lib/auth";
import Note from "@/models/note";
import { connectDB } from "@/lib/db";
import {} from "@/models/category";

interface AppError {
  message: string;
}

function isAppError(error: unknown): error is AppError {
  return typeof error === "object" && error !== null && "message" in error;
}

export async function GET(req: Request) {
  try {    
    // Extract token from cookie
    const cookieHeader = req.headers.get("cookie") || "";
    const match = cookieHeader.match(/(^|;)\s*token=([^;]+)/); // single backslash
    const token = match ? match[2] : null;

    if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    // Get user from token
    const user = await authEmail.getUserFromToken(token);
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    await connectDB();
    const notes = await Note.find({ userId: user._id })
      .populate("categoryId",["name","color"]) // only fetch `cat` and `color` fields
      .sort({ createdAt: -1 })
      .limit(5);

    return NextResponse.json({ notes });
  } catch (err: unknown) {
    const message = isAppError(err) ? err.message : "An unknown error occurred";
    return NextResponse.json({ error: message || "Something went wrong" }, { status: 500 });
  }
}
