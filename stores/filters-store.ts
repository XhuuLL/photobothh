import { createStore } from "zustand/vanilla";

export type FiltersState = {
  photostrip: string;
  background: string;
  filter: string;
  dateEnabled: boolean;
  stickers: "axolotl" | "cat" | "panda" | null;
  // PERUBAHAN: Menambahkan state untuk judul dan subjudul
  title: string;
  subtitle: string;
};

export type FiltersActions = {
  setPhotostrip: (photostrip: string) => void;
  setBackground: (background: string) => void;
  setFilter: (filter: string) => void;
  setDateEnabled: () => void;
  setStickers: (stickers: "axolotl" | "cat" | "panda" | null) => void;
  // PERUBAHAN: Menambahkan action (fungsi) untuk mengubah judul dan subjudul
  setTitle: (title: string) => void;
  setSubtitle: (subtitle: string) => void;
};

export type FiltersStore = FiltersState & FiltersActions;

export const defaultInitState: FiltersState = {
  photostrip: "#000",
  background: "#F6F0F0",
  filter: "no-filter",
  dateEnabled: true,
  stickers: null,
  // PERUBAHAN: Set nilai awal untuk judul dan subjudul (kosong)
  title: "",
  subtitle: "",
};

export const createFiltersStore = (
  initState: FiltersState = defaultInitState,
) => {
  return createStore<FiltersStore>()((set) => ({
    ...initState,
    setPhotostrip: (photostrip) => set({ photostrip }),
    setBackground: (background) => set({ background }),
    setFilter: (filter) => set({ filter }),
    setDateEnabled: () => set((state) => ({ dateEnabled: !state.dateEnabled })),
    setStickers: (stickers) => set({ stickers }),
    // PERUBAHAN: Memasukkan fungsi pengubah state ke dalam store
    setTitle: (title) => set({ title }),
    setSubtitle: (subtitle) => set({ subtitle }),
  }));
};