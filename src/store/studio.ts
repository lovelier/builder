import { shallow } from "zustand/shallow";
import { createWithEqualityFn } from "zustand/traditional";
import { devtools } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";

interface State {
  hovered?: FrameNode;
  selected?: FrameNode;
  captured?: FrameNode;
  moving: boolean;
  scaling: boolean;
  scale: number;
  x: number;
  y: number;
  grabbingX: number;
  grabbingY: number;
  grabbing: boolean;
}

interface Actions {
  setHovered: (node: FrameNode | undefined) => void;
  setSelected: (node: FrameNode | undefined) => void;
  setCaptured: (node: FrameNode | undefined) => void;
  setToolState: (moving: boolean, scaling: boolean) => void;
  setScale: (scale: number) => void;
  setPosition: (x: number, y: number) => void;
  setGrabbing: (grabbing: boolean) => void;
  setGrabbingOffset: (x?: number, y?: number) => void;
}

const initialState: State = {
  hovered: undefined,
  selected: undefined,
  captured: undefined,
  moving: false,
  scaling: false,
  scale: 0.5,
  x: 0,
  y: 0,
  grabbingX: 0,
  grabbingY: 0,
  grabbing: false,
};

const useStudioStore = createWithEqualityFn<State & Actions>()(
  devtools(
    immer((set) => ({
      ...initialState,
      setHovered: (node) => set((state) => void (state.hovered = node)),
      setSelected: (node) => set((state) => void (state.selected = node)),
      setCaptured: (node) => set((state) => void (state.captured = node)),
      setScale: (scale) => set((state) => void (state.scale = scale)),
      setGrabbing: (grabbing) =>
        set((state) => void (state.grabbing = grabbing)),
      setToolState: (moving, scaling) =>
        set((state) => {
          state.moving = moving;
          state.scaling = scaling;
        }),
      setPosition: (x, y) =>
        set((state) => {
          state.x = x;
          state.y = y;
        }),
      setGrabbingOffset: (x, y) =>
        set((state) => {
          if (x != undefined) state.grabbingX = x;
          if (y != undefined) state.grabbingY = y;
        }),
    })),
    {
      name: "studio-store",
    }
  ),
  shallow
);

export default useStudioStore;
