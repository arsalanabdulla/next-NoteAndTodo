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
    // Extract token from cookie
    const cookieHeader = req.headers.get("cookie") || "";
    const match = cookieHeader.match(/(^|;)\s*token=([^;]+)/); // single backslash
    const token = match ? match[2] : null;

    if (!token)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    // Get user from token
    const user = await authEmail.getUserFromToken(token);
    if (!user)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    await connectDB();
    const todos = await Todo.find({ userId: user._id })
      .populate("categoryId", ["name", "color"]) // only fetch `cat` and `color` fields
      .sort({ createdAt: -1 });

    return NextResponse.json({ todos });
  } catch (err: unknown) {
    const message = isAppError(err) ? err.message : "An unknown error occurred";
    return NextResponse.json(
      { error: message || "Something went wrong" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    // Extract token from cookies
    const cookieHeader = req.headers.get("cookie") || "";
    const match = cookieHeader.match(/(^|;)\s*token=([^;]+)/);
    const token = match ? match[2] : null;

    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Validate user
    const user = await authEmail.getUserFromToken(token);
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();

    const body = await req.json();
    const { title, description, categoryId,isDone,dueDate } = body;

    if (!title) {
      return NextResponse.json({ error: "Title is required" }, { status: 400 });
    }

    const newTodo = await Todo.create({
      userId: user._id,
      title,
      description,
      categoryId: categoryId || null,
      isDone,
      dueDate
    });

    // Populate category name + color
    // const populatedNote = await newNote.populate("categoryId", [
    //   "name",
    //   "color",
    // ]);

    return NextResponse.json({ todo: newTodo }, { status: 201 });
  } catch (err: unknown) {
    const message = isAppError(err) ? err.message : "An unknown error occurred";
    return NextResponse.json(
      { error: message || "Something went wrong" },
      { status: 500 }
    );
  }
}
