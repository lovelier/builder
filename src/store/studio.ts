import { shallow } from "zustand/shallow";
import { createWithEqualityFn } from "zustand/traditional";
import { devtools } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";

interface State {
  hovered?: FrameNode;
  selected?: FrameNode;
  scale: number;
  x: number;
  y: number;
}

interface Actions {
  setHover: (node: FrameNode | undefined) => void;
  setSelected: (node: FrameNode | undefined) => void;
  setScale: (scale: number) => void;
  setPosition: (x: number, y: number) => void;
}

const initialState: State = {
  hovered: undefined,
  selected: undefined,
  scale: 0.5,
  x: 0,
  y: 0,
};

const useStudioStore = createWithEqualityFn<State & Actions>()(
  devtools(
    immer((set) => ({
      ...initialState,
      setHover: (node) => set((state) => void (state.hovered = node)),
      setSelected: (node) => set((state) => void (state.selected = node)),
      setScale: (scale) => set((state) => void (state.scale = scale)),
      setPosition: (x, y) =>
        set((state) => {
          state.x = x;
          state.y = y;
        }),
    })),
    {
      name: "studio-store",
    }
  ),
  shallow
);

export default useStudioStore;
