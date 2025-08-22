import { ICategory } from "@/models/category";
import { create } from "zustand";

interface CategoriesState {
  categories: ICategory[];
  fetchCategories: () => Promise<void>;
  loading:boolean
}

export const useCategoriesStore = create<CategoriesState>((set) => ({
  categories: [],
  loading: false,

  fetchCategories: async () => {
    set({ loading: true });
    try {
      const res = await fetch("/api/categories", { credentials: "include" });
      const data = await res.json();
      set({ categories: data.categories, loading: false });
    } catch (err) {
      console.error("Failed to fetch notes:", err);
      set({ loading: false });
    }
  },
}));
