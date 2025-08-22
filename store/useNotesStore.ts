import { ICategory } from "@/models/category";
import { create } from "zustand";

interface Note {
  _id?: string;
  title: string;
  content: string;
  categoryId: ICategory; // populated with category
  createdAt: string;
}

interface Notee {
  _id?: string;
  title: string;
  content: string;
  categoryId: ICategory | string; // populated with category
  createdAt?: string;
  
}

interface NotesState {
  notes: Note[];
  loading: boolean;
  note:Note | null
  
  fetchNotes: () => Promise<void>;
  fetchRecentNotes: () => Promise<void>;
  fetchNoteById: (id:string) => Promise<void>;
  addNote: (note:Notee) => Promise<void>;
  deleteNote: (id: string) => Promise<void>;
  updateNote: (id: string,updatedNote:Notee) => Promise<void>;
}

export const useNotesStore = create<NotesState>((set) => ({
  notes: [],
  note: null,
  loading: false,

  addNote: async (note) => {
    set({ loading: true });
    const res = await fetch("/api/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(note),
    });

    if (!res.ok) throw new Error("Failed to add note");
    const data = await res.json();

    set((state) => ({ notes: [data.note, ...state.notes] }));
    set({ loading: false });
  },

  fetchNotes: async () => {
    set({ loading: true });
    try {
      const res = await fetch("/api/notes", { credentials: "include" });
      const data = await res.json();
      set({ notes: data.notes, loading: false });
    } catch (err) {
      console.error("Failed to fetch notes:", err);
      set({ loading: false });
    }
  },

  fetchNoteById: async (id) => {
    set({ loading: true });
    try {
      const res = await fetch(`/api/notes/${id}`, { credentials: "include" });
      const data = await res.json();
      set({ note: data.note, loading: false });
    } catch (err) {
      console.error("Failed to fetch notes:", err);
      set({ loading: false });
    }
  },

  fetchRecentNotes: async () => {
    set({ loading: true });
    try {
      const res = await fetch("/api/notes/recent");
      const data = await res.json();
      set({ notes: data.notes, loading: false });
    } catch (err) {
      console.error("Failed to fetch notes:", err);
      set({ loading: false });
    }
  },

    updateNote: async (id, updatedNote) => {
      set({ loading: true });
    const res = await fetch(`/api/notes/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedNote),
    });
    const updated = await res.json();
    const res1 = await fetch("/api/notes", { credentials: "include" });
      const data = await res1.json();
    set({
      notes: data.notes.map((n:Note) => (n._id === id ? updated : n)),loading:false
    });
  },

  deleteNote: async (id) => {
    set({ loading: true });
    try {      
      const res1 = await fetch(`/api/notes/${id}`, {
        method: "DELETE",
        credentials: "include",
      });
      if (!res1.ok) throw new Error("Failed to delete note");
      const res = await fetch("/api/notes", { credentials: "include" });
      const data = await res.json();
      set({ notes: data.notes, loading: false });
    } catch (err) {
      console.error(err);
    }
  },
}));
