"use client";

import { useEffect } from "react";
import Loading from "@/components/ui/loading";
import Navbar from "@/components/ui/navbar";
import Link from "next/link";
import { useNotesStore } from "@/store/useNotesStore";
import { useRouter } from "next/navigation";
import { FaTrash } from "react-icons/fa";
import { MdModeEdit } from "react-icons/md";

export default function NotesPage() {
  const { notes, fetchNotes, loading,deleteNote } = useNotesStore();
  const router=useRouter()

  useEffect(() => {
    fetchNotes();
  }, [fetchNotes]);

  return (
    <main className="min-h-screen px-6 py-8">
      <Navbar />
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">📝 Notes</h1>
        <Link
          href="/notes/new"
          className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
        >
          + Add Note
        </Link>
      </div>

      {/* Notes Grid */}
      {loading ? (
        <Loading />
      ) : notes.length === 0 ? (
        <p className="text-gray-500 text-center mt-12">
          No notes yet. Start by adding your first note!
        </p>
      ) : (
        <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {notes.map((note) => {
            const createdDate = new Date(note.createdAt).toLocaleDateString(
              "en-US",
              {
                year: "numeric",
                month: "short",
                day: "numeric",
              }
            );

            return (
              <li
                key={note._id}
                className="relative p-5 rounded-xl shadow bg-white hover:shadow-lg transition cursor-pointer"
                style={{
                  borderTop: `5px solid ${
                    note.categoryId ? note.categoryId.color : "#111"
                  }`,
                }}
              >
                <button
                        onClick={async () => {
        if (!confirm("Are you sure you want to delete this note?")) return;
        await deleteNote(note._id!);
        router.refresh(); 
      }}
                        className=" absolute right-6 top-6"
                      >
                        <FaTrash className="text-red-500 hover:text-red-600 cursor-pointer"/>
                      </button>
                      <button onClick={ () => {
        
        
        router.push(`/notes/edit/${note._id}`); 
      }}
                       className="absolute right-14 top-6"><MdModeEdit className="text-blue-400 cursor-pointer" size={20}/></button>
                <Link href={`/notes/${note._id}`}>
                  <div>
                    {/* Title */}
                    <div className="flex justify-between items-center ">
                      <h2 className="font-semibold text-lg mb-2">
                        {note.title}
                      </h2>
                      
                    </div>
                    {/* Category */}
                    {note.categoryId && (
                      <span
                        className="inline-flex items-center text-xs px-2 py-1 rounded-full mb-3"
                        style={{
                          backgroundColor: `${note.categoryId.color}20`,
                          color: note.categoryId.color,
                        }}
                      >
                        <span
                          className="w-2 h-2 rounded-full mr-1"
                          style={{ backgroundColor: note.categoryId.color }}
                        ></span>
                        {note.categoryId.name}
                      </span>
                    )}

                    {/* Content preview */}
                    <p className="text-gray-600 text-sm line-clamp-3">
                      {note.content}
                    </p>

                    {/* Footer */}
                    <p className="text-xs text-gray-400 mt-3">{createdDate}</p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </main>
  );
}
