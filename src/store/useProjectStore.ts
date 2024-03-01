import { create } from "zustand";

interface ProjectState {
  // state
  pages: WebPageNode[];

  // actions
  addPage: (name: string) => void;
  removePage: (pageId: string) => void;
  //   addLayer: (layer: Layer) => void;
  //   updateLayer: (layer: Partial<Layer>) => void;
}

const useProjectStore = create<ProjectState>()((set) => ({
  pages: [],
  addPage: (name) =>
    set((state) => ({
      pages: [...state.pages, { name: name } as WebPageNode],
    })),
  removePage: (id) => set((state) => ({ pages: [] })),
  //   addLayer: (layer) => set((state) => ({ layers: { ...state.layers, layer } })),
  //   updateLayer: (layer) =>
  //     set((state) => ({ layers: { ...state.layers, layer } })),
}));
