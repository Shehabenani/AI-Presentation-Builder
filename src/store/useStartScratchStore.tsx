import { OutlineCard } from "@/lib/types";
import { set } from "date-fns";
import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

type OutlineStore = {
  outlines: OutlineCard[];
  addOutline: (outline: OutlineCard) => void;
  resetOutlines: () => void;
  addMultipleOutlines: (cards: OutlineCard[]) => void;
};

const useScratchStore = create<OutlineStore>()(
  devtools(
    persist(
      (set) => ({
        outlines: [],
        resetOutlines: () => {
          set({ outlines: [] });
        },
        addOutline: (outline: OutlineCard) => {
          set((state) => ({ outlines: [...state.outlines, outline] }));
        },
        addMultipleOutlines: (outlines: OutlineCard[]) => {
          set(() => ({
            outlines: [...outlines],
          }));
        },
      }),
      { name: "scratch" }
    )
  )
);

export default useScratchStore;
