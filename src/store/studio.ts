import { shallow } from "zustand/shallow";
import { createWithEqualityFn as create } from "zustand/traditional";
import { devtools } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";
import useDocumentStore from "./document";

interface State {
  // hovered?: FrameNode;
  // selected?: FrameNode;
  // captured?: FrameNode;
  hoveredNodeId: string;
  hoveredBreakpointId: string;
  selectedNodeId: string;
  selectedBreakpointId: string;
  capturedNodeId: string;
  capturedBreakpointId: string;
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
  // setHovered: (node: FrameNode | undefined) => void;
  // setSelected: (node: FrameNode | undefined) => void;
  // setCaptured: (node: FrameNode | undefined) => void;
  reset: () => void;
  setHoveredNodeId: (breakpointId: string, nodeId: string) => void;
  setSelectedNodeId: (breakpointId: string, nodeId: string) => void;
  setCapturedNodeId: (breakpointId: string, nodeId: string) => void;
  setToolState: (moving: boolean, scaling: boolean) => void;
  setScale: (scale: number) => void;
  setPosition: (x: number, y: number) => void;
  setGrabbing: (grabbing: boolean) => void;
  setGrabbingOffset: (x?: number, y?: number) => void;
}

const initialState: State = {
  // hovered: undefined,
  // selected: undefined,
  // captured: undefined,
  hoveredNodeId: "",
  hoveredBreakpointId: "",
  capturedNodeId: "",
  capturedBreakpointId: "",
  selectedNodeId: "",
  selectedBreakpointId: "",
  moving: false,
  scaling: false,
  scale: 0.5,
  x: 0,
  y: 0,
  grabbingX: 0,
  grabbingY: 0,
  grabbing: false,
};

const useStudioStore = create<State & Actions>()(
  devtools(
    immer((set, get) => ({
      ...initialState,
      // setHovered: (node) =>
      //   set((state) => {
      //     // state.hovered = node;
      //     state.hoveredNodeId = node?.id ?? "";
      //   }),
      // setSelected: (node) =>
      //   set((state) => {
      //     // state.selected = node;
      //     state.selectedNodeId = node?.id ?? "";
      //   }),
      // setCaptured: (node) =>
      //   set((state) => {
      //     // state.captured = node;
      //     state.capturedNodeId = node?.id ?? "";
      //   }),

      reset: () =>
        set((state) => {
          state.hoveredNodeId = "";
          state.hoveredBreakpointId = "";
          state.selectedNodeId = "";
          state.selectedBreakpointId = "";
          state.capturedNodeId = "";
          state.capturedBreakpointId = "";
          state.moving = false;
          state.scaling = false;
          state.grabbing = false;
        }),
      setHoveredNodeId: (breakpointId, nodeId) =>
        set((state) => {
          state.hoveredNodeId = nodeId;
          state.hoveredBreakpointId = breakpointId;
        }),
      setSelectedNodeId: (breakpointId, nodeId) =>
        set((state) => {
          state.selectedNodeId = nodeId;
          state.selectedBreakpointId = breakpointId;
        }),
      setCapturedNodeId: (breakpointId, nodeId) =>
        set((state) => {
          state.capturedNodeId = nodeId;
          state.capturedBreakpointId = breakpointId;
        }),
      setScale: (scale) =>
        set((state) => {
          state.scale = scale;
        }),
      setGrabbing: (grabbing) =>
        set((state) => {
          state.grabbing = grabbing;
        }),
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
      parseBreakpointId: (id: string) => {
        const [breakpointId, nodeId] = id.split("::");
        return { breakpointId, nodeId };
      },
    })),
    {
      name: "studio-store",
    }
  ),
  shallow
);

// 监听document store的currentPageId变化，自动重置studio状态
useDocumentStore.subscribe(
  (state) => state.currentPageId,
  (currentPageId) => {
    // 重置studio store状态
    useStudioStore.getState().reset();
  }
);

export default useStudioStore;
