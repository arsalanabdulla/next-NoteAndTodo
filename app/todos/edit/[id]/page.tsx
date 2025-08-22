"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useTodosStore } from "@/store/useTodosStore";
import Navbar from "@/components/ui/navbar";
import { useCategoriesStore } from "@/store/useCategoryStore";
import Loading from "@/components/ui/loading";

export default function NewTodoPage() {
  const router = useRouter();
  const { updateTodo,todos,Tloading,fetchTodos } = useTodosStore();
  const { id }: { id: string } = useParams();
  const { categories, fetchCategories } = useCategoriesStore();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [isDone, setIsDone] = useState(Boolean);

  useEffect(() => {
    fetchCategories();
    fetchTodos()
  }, [fetchCategories, fetchTodos]);

  useEffect(() => {
    const todo = todos.find((n) => n._id === id);
    if (todo) {
      setTitle(todo.title);
      setDescription(todo.description);
      setCategoryId(todo.categoryId?._id || "");
      setDueDate(todo.dueDate || "")
      setIsDone(todo.isDone)
    }
  }, [id, todos]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return alert("Title is required!");

    // setLoading(true);

    await updateTodo(id,{
      title,
      description,
      categoryId: categoryId || null,
      dueDate: dueDate || null,
      isDone:isDone,
    });

    // setLoading(false);
    router.push("/todos");
  };

  return (
    <main className="min-h-screen px-6 py-8">
      <Navbar />
      <div className="max-w-2xl mx-auto bg-white shadow rounded-xl p-6">
        <h1 className="text-2xl font-bold mb-6">✏️ Edit Todo</h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium mb-1">Title *</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-blue-300"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium mb-1">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-blue-300"
              rows={3}
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium mb-1">Category</label>
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-blue-300"
            >
              <option value="">-- Select Category --</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium mb-1">Status</label>
            <select
              value={isDone ? 1 : 0}
              onChange={(e) => setIsDone(e.target.value == '1' ? true : false)}
              className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-blue-300"
            >
              <option value="">-- Select Status --</option>
              <option key={1} value={1}>
                  Done
                </option>
                <option key={2} value={0}>
                  Pending
                </option>
            </select>
          </div>

          {/* Due Date */}
          <div>
            <label className="block text-sm font-medium mb-1">Due Date</label>
            <input
              type="datetime-local"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-blue-300"
            />
          </div>

          {/* Submit */}
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={Tloading}
              className={`px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex justify-center gap-2 ${Tloading ?'cursor-not-allowed':''}`}
            >
              {Tloading ? <Loading width="w-6"/> : ''} Save Todo
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
