"use client";
import { useAuthStore } from "@/store/useAuthStore";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Link from "next/link";
import Loading from "./loading";
import Navbar from "./navbar";
import { IUser } from "@/models/user";
import { useNotesStore } from "@/store/useNotesStore";
import { useTodosStore } from "@/store/useTodosStore";

export default function Logged({ user }: {user:IUser}) {
  const {fetchUser} = useAuthStore();
  const router = useRouter();
  const { notes, fetchRecentNotes, loading } = useNotesStore();
  const { todos, fetchRecentTodos, Tloading } = useTodosStore();
  
    useEffect(() => {
      fetchRecentNotes();
      fetchRecentTodos();
    }, [fetchRecentNotes, fetchRecentTodos]);

  useEffect(() => {
    const init = async () => {
      await fetchUser();
    };
    init();
  }, [fetchUser]);

  useEffect(() => {
    if (!user) {
      router.push("/login");
    }
  }, [router, user]);

  if (!user) return null; // while fetching, render nothing

  return (
    <main className="min-h-screen px-6 py-10">
      <Navbar/>
      {/* Notes Section */}
      <section className="mb-12">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Recent Notes</h2>
          <Link href="/notes" className="text-blue-600 hover:underline">
            View All
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {loading ? (
            <Loading width="w-6" />
          ) : notes.length <= 0 ? (
            "Notes is empty"
          ) : (
            notes.map((note) => {              
              const createdDate = new Date(note.createdAt).toLocaleDateString(
                "en-US",
                {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                }
              );
              return (
                <Link key={note._id} href={`/notes/${note._id}`}>
                  <div
                    className="p-4 rounded-lg shadow bg-white"
                    style={{
                      borderLeft: `6px solid ${note.categoryId? note.categoryId.color :'#111'}`,
                    }}
                  >
                    <h3 className="font-semibold">{note.title}</h3>
                    <p className="text-gray-600 line-clamp-2 mb-2">
                      {note.content}
                    </p>

                    <div className="flex justify-between items-center">
                      {note.categoryId && (
                        <span
                          className="inline-flex items-center text-xs px-2 py-1 rounded-full"
                          style={{
                            backgroundColor: `${note.categoryId.color}20`, // light background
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
                      <span className="text-sm text-gray-400">
                        {createdDate}
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })
          )}
        </div>
      </section>

      {/* Todos Section */}
      <section>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Recent Todos</h2>
          <Link href="/todos" className="text-blue-600 hover:underline">
            View All
          </Link>
        </div>
        <ul className="grid grid-cols-1 md:grid-cols-2  lg:grid-cols-3 gap-6 grid-flow-dense">
          {Tloading ? (
            <Loading width="w-6" />
          ) : todos.length <= 0 ? (
            "Todos is empty"
          ) : (
            todos.map((todo) => {             
              const createdDate = new Date(todo.createdAt).toLocaleDateString(
                "en-US",
                {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                }
              );
              return (
                <Link key={todo._id} href={`/todos/${todo._id}`}>
                  <li
                    className="p-4 rounded-lg shadow bg-white flex justify-between items-center"
                    style={{
                      borderLeft: `6px solid ${todo.categoryId ? todo.categoryId.color : '#111'}`,
                    }}
                  >
                    <div>
                      <span
                        className={
                          todo.isDone ? "line-through text-gray-500" : ""
                        }
                      >
                        {todo.title}
                      </span>
                      {todo.categoryId && (
                        <span
                          className="ml-3 inline-flex items-center text-xs px-2 py-1 rounded-full"
                          style={{
                            backgroundColor: `${todo.categoryId.color}20`,
                            color: todo.categoryId.color,
                          }}
                        >
                          <span
                            className="w-2 h-2 rounded-full mr-1"
                            style={{ backgroundColor: todo.categoryId.color }}
                          ></span>
                          {todo.categoryId.name}
                        </span>
                      )}
                    </div>
                    <span className="text-sm text-gray-400">{createdDate}</span>
                  </li>
                </Link>
              );
            })
          )}
        </ul>
      </section>
    </main>
  );
}
