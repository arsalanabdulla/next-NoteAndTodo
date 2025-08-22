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

export async function GET(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params; // ✅ await params
    // Extract token from cookie
    const cookieHeader = req.headers.get("cookie") || "";
    const match = cookieHeader.match(/(^|;)\s*token=([^;]+)/);
    const token = match ? match[2] : null;

    if (!token)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    // Get user from token
    const user = await authEmail.getUserFromToken(token);
    if (!user)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    await connectDB();

    const todo = await Todo.findOne({ _id: id, userId: user._id })
      .populate("categoryId", ["name", "color"]); // only fetch `name` and `color`

    if (!todo) {
      return NextResponse.json({ error: "Todo not found" }, { status: 404 });
    }

    return NextResponse.json({ todo });
  } catch (err: unknown) {
    const message = isAppError(err) ? err.message : "An unknown error occurred";
    return NextResponse.json(
      { error: message || "Something went wrong" },
      { status: 500 }
    );
  }
}


export async function DELETE(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params; // ✅ await params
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
    const deleted = await Todo.findOneAndDelete({
      _id: id,
      userId: user._id,
    });

    if (!deleted) {
      return NextResponse.json({ error: "Todo not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Todo deleted successfully" });
  } catch (err: unknown) {
    const message = isAppError(err) ? err.message : "An unknown error occurred";
    return NextResponse.json(
      { error: message || "Something went wrong" },
      { status: 500 }
    );
  }
}

export async function PUT(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params; // ✅ await params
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
    const body = await req.json();

    const updated = await Todo.findOneAndUpdate(
      { _id: id, userId: user._id },
      body,
      { new: true }
    ).populate("categoryId", "name color");

    if (!updated) {
      return NextResponse.json({ error: "Todo not found" }, { status: 404 });
    }

    return NextResponse.json(updated);
  } catch (err: unknown) {
    const message = isAppError(err) ? err.message : "An unknown error occurred";
    return NextResponse.json(
      { error: message || "Something went wrong" },
      { status: 500 }
    );
  }
}
