import { ICategory } from "@/models/category";
import { create } from "zustand";

interface Todo {
  _id?: string;
  title: string;
  description: string;
  isDone: boolean;
  dueDate: string;
  categoryId: ICategory; // populated with category
  createdAt: string;
}

interface Todoo {
  _id?: string;
  title: string;
  description: string;
  isDone: boolean;
  dueDate: string | null;
  categoryId: ICategory | string | null; // populated with category
  createdAt?: string;
}

interface TodosState {
  todos: Todo[];
  Tloading: boolean;
  todo:Todo | null
  fetchTodos: () => Promise<void>;
  fetchRecentTodos: () => Promise<void>;
  fetchTodoById: (id:string) => Promise<void>;
  addTodo: (todo:Todoo) => Promise<void>;
  deleteTodo: (id: string) => Promise<void>;
  updateTodo: (id: string,updatedTodo:Todoo) => Promise<void>;
}

export const useTodosStore = create<TodosState>((set) => ({
  todos: [],
  Tloading: false,
  todo: null,

  fetchTodos: async () => {
    set({ Tloading: true });
    try {
      const res = await fetch("/api/todos");
      const data = await res.json();
      set({ todos: data.todos, Tloading: false });
    } catch (err) {
      console.error("Failed to fetch todos:", err);
      set({ Tloading: false });
    }
  },

  fetchRecentTodos: async () => {
    set({ Tloading: true });
    try {
      const res = await fetch("/api/todos/recent");
      const data = await res.json();
      set({ todos: data.todos, Tloading: false });
    } catch (err) {
      console.error("Failed to fetch todos:", err);
      set({ Tloading: false });
    }
  },

  addTodo: async (todo) => {
    set({ Tloading: true });
    const res = await fetch("/api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(todo),
    });

    if (!res.ok) throw new Error("Failed to add todo");
    const data = await res.json();

    set((state) => ({ todos: [data.todo, ...state.todos] }));
    set({ Tloading: false });
  },

  fetchTodoById: async (id) => {
    set({ Tloading: true });
    try {
      const res = await fetch(`/api/todos/${id}`, { credentials: "include" });
      const data = await res.json();
      set({ todo: data.todo, Tloading: false });
    } catch (err) {
      console.error("Failed to fetch todos:", err);
      set({ Tloading: false });
    }
  },

  updateTodo: async (id, updatedtodo) => {
      set({ Tloading: true });
    const res = await fetch(`/api/todos/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedtodo),
    });
    const updated = await res.json();
    const res1 = await fetch("/api/todos", { credentials: "include" });
      const data = await res1.json();
    set({
      todos: data.todos.map((n:Todo) => (n._id === id ? updated : n)),Tloading:false
    });
  },

  deleteTodo: async (id) => {
    set({ Tloading: true });
    try {      
      const res1 = await fetch(`/api/todos/${id}`, {
        method: "DELETE",
        credentials: "include",
      });
      if (!res1.ok) throw new Error("Failed to delete todo");
      const res = await fetch("/api/todos", { credentials: "include" });
      const data = await res.json();
      set({ todos: data.todos, Tloading: false });
    } catch (err) {
      console.error(err);
    }
  },


}));
