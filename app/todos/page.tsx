"use client";

import { useEffect } from "react";
import Loading from "@/components/ui/loading";
import Navbar from "@/components/ui/navbar";
import Link from "next/link";
import { useTodosStore } from "@/store/useTodosStore";
import { useRouter } from "next/navigation";
import { FaTrash } from "react-icons/fa";
import { MdModeEdit } from "react-icons/md";

export default function TodosPage() {
  const { todos, fetchTodos, Tloading, deleteTodo } = useTodosStore();
  const router = useRouter();

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  return (
    <main className="min-h-screen px-6 py-8">
      <Navbar />
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">✅ Todos</h1>
        <Link
          href="/todos/new"
          className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
        >
          + Add Todo
        </Link>
      </div>

      {/* Todos List */}
      {Tloading ? (
        <Loading />
      ) : todos.length === 0 ? (
        <p className="text-gray-500 text-center mt-12">
          No todos yet. Start by adding your first task!
        </p>
      ) : (
        <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {todos.map((todo) => {
            const createdDate = new Date(todo.createdAt).toLocaleDateString(
              "en-US",
              {
                year: "numeric",
                month: "short",
                day: "numeric",
              }
            );

            return (
              <li
                key={todo._id}
                className="relative p-5 rounded-xl shadow bg-white hover:shadow-lg transition cursor-pointer"
                style={{
                  borderTop: `5px solid ${todo.isDone ? "#22c55e" : "#f97316"}`, // green if done, orange if not
                }}
              >
                {/* Delete button */}
                <button
                  onClick={async () => {
                    if (!confirm("Are you sure you want to delete this todo?"))
                      return;
                    await deleteTodo(todo._id!);
                    router.refresh();
                  }}
                  className="absolute right-6 bottom-4"
                >
                  <FaTrash className="text-red-500 hover:text-red-600 cursor-pointer" />
                </button>

                {/* Edit button */}
                <button
                  onClick={() => {
                    router.push(`/todos/edit/${todo._id}`);
                  }}
                  className="absolute right-14 bottom-4 cursor-pointer"
                >
                  <MdModeEdit className="text-blue-400" size={20} />
                </button>

                {/* Link to details */}
                <Link href={`/todos/${todo._id}`}>
                  <div>
                    {/* Title */}
                    <div className="flex justify-between items-center">
                      <h2 className="font-semibold text-lg mb-2">
                        {todo.title}
                      </h2>
                      {todo.isDone ? (
                        <span className="text-green-600 text-xs font-medium">
                          Done
                        </span>
                      ) : (
                        <span className="text-orange-500 text-xs font-medium">
                          Pending
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-3 my-3">
                      {todo.categoryId.color && (
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: todo.categoryId.color }}
                  ></span>
                )}

                  <span
                    className="text-sm"
                   
                  >{ todo.categoryId.name }</span>
       
                    </div>

                    {/* Reminder */}
                    {todo.dueDate && (
                      <p className="text-xs text-blue-500 mb-2">
                        Reminder:{" "}
                        {new Date(todo.dueDate).toLocaleString("en-US", {
                          dateStyle: "medium",
                          timeStyle: "short",
                        })}
                      </p>
                    )}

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