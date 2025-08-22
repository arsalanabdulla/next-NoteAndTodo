import bcrypt from "bcrypt";
import User, { IUser } from "@/models/user";
import { connectDB } from "./db";
import jwt from "jsonwebtoken";
import { serialize } from "cookie";

const SALT_ROUNDS = 10;

export const authEmail = {
  // Register a new user
  register: async ({
    email,
    name,
    password,
  }: {
    email: string;
    name: string;
    password: string;
  }): Promise<{ user: IUser; cookie: string }> => {
    await connectDB();

    const existingUser = await User.findOne({ email });
    if (existingUser) throw new Error("User already exists");

    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
    const user = await User.create({ email, name, password: hashedPassword });

    // Create JWT token
    const token = jwt.sign(
      { userId: user._id },
      process.env.AUTH_SECRET as string,
      {
        expiresIn: "7d",
      }
    );

    // Create HttpOnly cookie
    const cookie = serialize("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    return { user, cookie };
  },

  // Login existing user
  login: async ({
    email,
    password,
  }: {
    email: string;
    password: string;
  }): Promise<{ user: IUser; cookie: string }> => {
    await connectDB();

    const user = await User.findOne({ email });
    if (!user) throw new Error("User not found");

    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) throw new Error("Invalid password");

    // Create JWT token
    const token = jwt.sign(
      { userId: user._id },
      process.env.AUTH_SECRET as string,
      {
        expiresIn: "7d",
      }
    );

    // Create HttpOnly cookie
    const cookie = serialize("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return { user, cookie };
  },

  // Verify token
  getUserFromToken: async (token: string): Promise<IUser | null> => {
    try {
      const decoded = jwt.verify(token, process.env.AUTH_SECRET as string) as {
        userId: string;
      };
      await connectDB();
      const user = await User.findById(decoded.userId);
      return user;
    } catch {
      return null;
    }
  },
};
