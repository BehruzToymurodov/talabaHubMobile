import { create } from "zustand";
import { City, Category, DiscountType } from "../types";

export type SortOption = "trending" | "newest" | "expiring";

export type DiscountFilters = {
  query: string;
  category?: Category;
  city?: City;
  brandId?: string;
  type?: DiscountType;
  expiringSoon: boolean;
  sort: SortOption;
};

const defaultFilters: DiscountFilters = {
  query: "",
  expiringSoon: false,
  sort: "trending",
};

export const useFiltersStore = create<{
  filters: DiscountFilters;
  setFilters: (patch: Partial<DiscountFilters>) => void;
  resetFilters: () => void;
}>((set) => ({
  filters: defaultFilters,
  setFilters: (patch) => set((state) => ({ filters: { ...state.filters, ...patch } })),
  resetFilters: () => set({ filters: defaultFilters }),
}));
