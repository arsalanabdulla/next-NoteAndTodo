"use client";

import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useTodosStore } from "@/store/useTodosStore";
import { FaTrash } from "react-icons/fa";
import { MdModeEdit } from "react-icons/md";
import Navbar from "@/components/ui/navbar";
import Loading from "@/components/ui/loading";

export default function TodoDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const { todos, fetchTodos, deleteTodo, Tloading } = useTodosStore();

  useEffect(() => {
    if (todos.length === 0) {
      fetchTodos(); // fetch if not already in store
    }
  }, [todos, fetchTodos]);

  const todo = todos.find((t) => t._id === id);

    let createdDate = "";
  if (todo) {
    createdDate = new Date(todo.createdAt).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  }

  return (    
    <main className="min-h-screen px-6 py-8">
      <Navbar />
      {Tloading ? (
        <Loading />
      ) : !todo ? (
        <p className="text-center mt-20 text-gray-500">Todo not found</p>
      ) : 
      
      (
        <main className="min-h-screen px-6 py-8">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold">✅ Todo Detail</h1>
            <Link
              href="/todos"
              className="text-sm text-blue-600 hover:underline"
            >
              ← Back to Todos
            </Link>
          </div>

          <div
            className="relative bg-white rounded-xl shadow p-6"
            style={{
              borderTop: `6px solid ${
                todo.categoryId ? todo.categoryId.color : "#111"
              }`,
            }}
          >
            {/* Action buttons */}
            <div className="absolute right-6 top-6 flex gap-3">
              <button
                onClick={async () => {
                  if (!confirm("Are you sure you want to delete this todo?"))
                    return;
                  await deleteTodo(todo._id!);
                  router.push("/todos");
                }}
              >
                <FaTrash className="text-red-500 hover:text-red-600" />
              </button>

              <button onClick={() => router.push(`/todos/edit/${todo._id}`)}>
                <MdModeEdit className="text-blue-400 hover:text-blue-500" />
              </button>
            </div>

            {/* Title */}
            <h2
              className={`text-xl font-semibold mb-2 ${
                todo.isDone ? "line-through text-gray-400" : ""
              }`}
            >
              {todo.title}
            </h2>
            <h2 className={`  mb-2 `}>{todo.description}</h2>

            {/* Category tag */}
            {todo.categoryId && (
              <span
                className="inline-flex items-center text-sm px-3 py-1 rounded-full mb-4"
                style={{
                  backgroundColor: `${todo.categoryId.color}20`,
                  color: todo.categoryId.color,
                }}
              >
                <span
                  className="w-2 h-2 rounded-full mr-2"
                  style={{ backgroundColor: todo.categoryId.color }}
                ></span>
                {todo.categoryId.name}
              </span>
            )}

            {/* Reminder */}
            {todo.dueDate && (
              <p className="text-sm text-blue-600 mb-2">
                ⏰ Reminder: {new Date(todo.dueDate).toLocaleString()}
              </p>
            )}

            {/* Created date */}
            <p className="text-xs text-gray-400">Created: {createdDate}</p>
          </div>
        </main>
      )}
    </main>
  );
}
