"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useNotesStore } from "@/store/useNotesStore";
import { useCategoriesStore } from "@/store/useCategoryStore";
import Navbar from "@/components/ui/navbar";
import Loading from "@/components/ui/loading";

export default function EditNotePage() {
  const router = useRouter();
  const { id }: { id: string } = useParams();
const { loading,notes, fetchNotes, updateNote } = useNotesStore();
  const { categories, fetchCategories } = useCategoriesStore();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [categoryId, setCategoryId] = useState("");

  // Load categories + notes
  useEffect(() => {
    fetchCategories();
    fetchNotes();
  }, [fetchCategories, fetchNotes]);

  // Find current note
  useEffect(() => {
    const note = notes.find((n) => n._id === id);
    if (note) {
      setTitle(note.title);
      setContent(note.content);
      setCategoryId(note.categoryId?._id || "");
    }
  }, [id, notes]);


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    await updateNote(id,{ title, content, categoryId });
    router.push("/notes"); // redirect back to notes list
  };

  return (
    <div className="min-h-screen px-6 py-8">
    <Navbar/>
    <div className="max-w-2xl mx-auto mt-10 bg-white shadow-md rounded-2xl p-6">
        
      <h1 className="text-2xl font-semibold mb-6">Update Note</h1>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Title */}
        <div>
          <label className="block text-gray-600 mb-1">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Content */}
        <div>
          <label className="block text-gray-600 mb-1">Content</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={5}
            className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Category */}
        <div>
          <label className="block text-gray-600 mb-1">Category</label>
          <select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select category</option>
            {categories?.map((cat) => (
              <option key={cat._id} value={cat._id}>
                {cat.name}
              </option>
            ))}
          </select>

          {/* Show color preview */}
          {categoryId && (
            <div className="flex items-center mt-2 space-x-2">
              <div
                className="w-4 h-4 rounded-full"
                style={{
                  backgroundColor:
                    categories.find((c) => c._id === categoryId)?.color || "#ccc",
                }}
              />
              <span className="text-sm text-gray-500">
                {categories.find((c) => c._id === categoryId)?.name}
              </span>
            </div>
          )}
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={() => router.push("/notes")}
            className="px-4 py-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-100"
          >
            Cancel
          </button>
          <button
            type="submit"
            className={`${loading?'cursor-not-allowed' :''} px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 flex items-center justify-center gap-4`}
          >
            {loading ? <Loading width="w-6"/>:''} Update Note
          </button>
        </div>
      </form>
    </div>
    </div>
  );
}
