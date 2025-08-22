import mongoose, { Schema, Document, Model } from "mongoose";

export interface ITodo extends Document {
  userId: mongoose.Types.ObjectId;
  title: string;
  description?: string;
  categoryId?: mongoose.Types.ObjectId;
  isDone: boolean;
  dueDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const TodoSchema: Schema<ITodo> = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true },
    description: { type: String },
    categoryId: { type: Schema.Types.ObjectId, ref: "Category" },
    isDone: { type: Boolean, default: false },
    dueDate: { type: Date },
  },
  { timestamps: true }
);

const Todo: Model<ITodo> =
  mongoose.models.Todo || mongoose.model<ITodo>("Todo", TodoSchema);
export default Todo;
