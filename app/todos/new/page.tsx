"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useTodosStore } from "@/store/useTodosStore";
import Navbar from "@/components/ui/navbar";
import { useCategoriesStore } from "@/store/useCategoryStore";
import Loading from "@/components/ui/loading";

export default function NewTodoPage() {
  const router = useRouter();
  const { addTodo,Tloading } = useTodosStore();
  const { categories, fetchCategories } = useCategoriesStore();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [dueDate, setDueDate] = useState("");

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return alert("Title is required!");

    // setLoading(true);

    await addTodo({
      title,
      description,
      categoryId: categoryId || null,
      dueDate: dueDate || null,
      isDone:false,
    });

    // setLoading(false);
    router.push("/todos");
  };

  return (
    <main className="min-h-screen px-6 py-8">
      <Navbar />

      <div className="max-w-2xl mx-auto bg-white shadow rounded-xl p-6">
        <h1 className="text-2xl font-bold mb-6">➕ Add New Todo</h1>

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
              {Tloading ? <Loading width="w-6"/>:''} Save Todo
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
