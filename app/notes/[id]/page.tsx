"use client";
import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/ui/navbar";
import { useNotesStore } from "@/store/useNotesStore";
import Loading from "@/components/ui/loading";

const NoteDetailsPage = () => {
  const router = useRouter();
  const { id }: { id: string } = useParams();
  const { note, loading, fetchNoteById, deleteNote } = useNotesStore();

  useEffect(() => {
    if (id) fetchNoteById(id);
  }, [id, fetchNoteById]);

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this note?")) return;
    await deleteNote(id);
    router.push("/notes");
  };

  let createdDate = "";
  if (note) {
    createdDate = new Date(note.createdAt).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  }

  return (
    <main className="min-h-screen px-6 py-8">
      <Navbar />
      {loading ? (
        <Loading />
      ) : !note ? (
        <p className="text-center mt-20 text-gray-500">Note not found</p>
      ) : (
        <>
          <h1 className="text-3xl font-bold mb-2">{note.title}</h1>
          {/* Category Tag */}
          {note.categoryId && (
            <span
              className="inline-block px-3 py-1 text-sm rounded-full mb-6"
              style={{ backgroundColor: note.categoryId.color, color: "#fff" }}
            >
              {note.categoryId.name}
            </span>
          )}

          {/* Content */}
          <article className="prose max-w-none mb-8">
            <p>{note.content}</p>
            <p className="text-xs text-gray-400 mt-3">{createdDate}</p>
          </article>

          {/* Actions */}
          <div className="flex gap-4">
            <Link
              href={`/notes/edit/${note._id}`}
              className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              Edit
            </Link>
            <button
              onClick={handleDelete}
              className="px-5 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
            >
              Delete
            </button>
            <Link
              href="/notes"
              className="px-5 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
            >
              Back
            </Link>
          </div>
        </>
      )}
    </main>
  );
};

export default NoteDetailsPage;
