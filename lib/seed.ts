import mongoose from "mongoose";
import bcrypt from "bcrypt";
import User from "@/models/user";
import Note from "@/models/note";
import Todo from "@/models/todo";
import Category from "@/models/category";

const SALT_ROUNDS = 10;

export async function seed() {
  try {
    await mongoose.connect("mongodb+srv://DoNoteAppAdmin:l9oZUkdR91WZ3SIp@cluster0.cdglh43.mongodb.net/DoNoteDB");
    console.log("✅ Connected to MongoDB");

    // Clear existing data
    //await User.deleteMany({});
    await Note.deleteMany({});
    await Todo.deleteMany({});
    await Category.deleteMany({});

    // Create a user
    // const hashedPassword = await bcrypt.hash("123", SALT_ROUNDS);
    // const user = await User.create({
    //   name: "John Doe",
    //   email: "john@example.com",
    //   password: hashedPassword,
    // });

    // Create Categories
    const workCat = await Category.create({
      userId: "68a3eb61a28756dd7874ae70",
      name: "Work",
      color: "#3B82F6",
    });
    const personalCat = await Category.create({
      userId: "68a3eb61a28756dd7874ae70",
      name: "Personal",
      color: "#10B981",
    });

    // Create Notes
    const notes = [
      {
        userId: "68a3eb61a28756dd7874ae70",
        title: "Meeting Notes",
        content: "Discuss project roadmap.",
        categoryId: workCat._id,
        isPinned: false,
      },
      {
        userId: "68a3eb61a28756dd7874ae70",
        title: "Shopping List",
        content: "Milk, Eggs, Bread.",
        categoryId: workCat._id,
        isPinned: false,
      },
      {
        userId: "68a3eb61a28756dd7874ae70",
        title: "Ideas",
        content: "Build a notes & todos app.",
        categoryId: personalCat._id,
        isPinned: false,
      },
    ];
    await Note.insertMany(notes);

    // Create Todos
    const todos = [
      {
        userId: "68a3eb61a28756dd7874ae70",
        title: "Finish project proposal",
        isDone: false,
        categoryId: workCat._id,
        isPinned: false,
      },
      {
        userId: "68a3eb61a28756dd7874ae70",
        title: "Clean the workspace",
        isDone: true,
        categoryId: personalCat._id,
        isPinned: false,
      },
      {
        userId: "68a3eb61a28756dd7874ae70",
        title: "Plan weekend trip",
        isDone: false,
        categoryId: workCat._id,
        isPinned: false,
      },
    ];
    await Todo.insertMany(todos);

    console.log("✅ Database seeded successfully");
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seed();
