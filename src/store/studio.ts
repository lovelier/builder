import { shallow } from "zustand/shallow";
import { createWithEqualityFn } from "zustand/traditional";
import { devtools } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";

interface State {
  hovered?: FrameNode;
  selected?: FrameNode;
}

interface Actions {
  setHover: (node: FrameNode | undefined) => void;
  setSelected: (node: FrameNode | undefined) => void;
}

const initialState: State = {
  hovered: undefined,
  selected: undefined,
};

const useStudioStore = createWithEqualityFn<State & Actions>()(
  devtools(
    immer((set) => ({
      ...initialState,
      setHover: (node) => set((state) => void (state.hovered = node)),
      setSelected: (node) => set((state) => void (state.selected = node)),
    })),
    {
      name: "studio-store",
    }
  ),
  shallow
);

export default useStudioStore;
