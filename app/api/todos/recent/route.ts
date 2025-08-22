import { NextResponse } from "next/server";
import { authEmail } from "@/lib/auth";
import Todo from "@/models/todo";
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
    const cookieHeader = req.headers.get("cookie") || "";
    const match = cookieHeader.match(/(^|;)\s*token=([^;]+)/); // single backslash
    const token = match ? match[2] : null;

    if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const user = await authEmail.getUserFromToken(token);
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    await connectDB();
    const todos = await Todo.find({ userId: user._id })
      .populate("categoryId",["name","color"]) // only fetch `cat` and `color` fields
      .sort({ createdAt: -1 })
      .limit(5);

    return NextResponse.json({ todos });
  } catch (err: unknown) {
    const message = isAppError(err) ? err.message : "An unknown error occurred";
    return NextResponse.json({ error: message || "Something went wrong" }, { status: 500 });  }
}
