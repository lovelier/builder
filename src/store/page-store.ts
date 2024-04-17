import { create } from "zustand";

interface Layer {
  name: string;
  primary: boolean;
}

interface PageStore {
  layers: Layer[];
  addLayer: (layer: Layer) => void;
  updateLayer: (layer: Partial<Layer>) => void;
}

const usePageStore = create<PageStore>((set) => ({
  layers: [],
  addLayer: (layer) => set((state) => ({ layers: { ...state.layers, layer } })),
  updateLayer: (layer) =>
    set((state) => ({ layers: { ...state.layers, layer } })),
}));

export default usePageStore;
