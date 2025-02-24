// import { create, useStore } from "zustand";
import { devtools } from "zustand/middleware";

import data from "../../public/data/project.json";
import { immer } from "zustand/middleware/immer";
import { shallow } from "zustand/shallow";
import { createWithEqualityFn as create } from "zustand/traditional";

interface State {
  pages: string[];
  nodes: Record<string, FrameNode>;
}

interface Actions {
  // addPage: (name: string) => void;
  // removePage: (pageId: string) => void;
  resize: (nodeId: string, width?: number, height?: number) => void;
  updateNode: (nodeId: string, updates: Partial<FrameNode>) => void;
  updateNodeIndex: (nodeId: string, index: number) => void;
}

const initialState: State = data as State;

const useProjectStore = create<State & Actions>()(
  devtools(
    immer((set) => ({
      ...initialState,
      // addPage: (name) =>
      //   set((state) => ({
      //     pages: [...state.pages, { name: name } as WebPageNode],
      //   })),
      // removePage: (id) => set((state) => ({ pages: [] })),
      resize: (nodeId, width, height) =>
        set((state) => {
          const node = state.nodes[nodeId];
          if (width) node.width = width;
          if (height) node.height = height;
        }),
      updateNode: (nodeId, updates) =>
        set((state) => {
          const node = state.nodes[nodeId];
          state.nodes[nodeId] = { ...node, ...updates };
        }),
      updateNodeIndex: (nodeId, index) =>
        set((state) => {
          const node = state.nodes[nodeId];
          if (node?.parentid) {
            const parent = state.nodes[node.parentid];
            const children = parent?.children;
            if (children) {
              var idx = children.indexOf(nodeId);
              if (idx < 0) return;
              children.splice(idx, 1);
              // console.log(
              //   "drag e: ",
              //   index,
              //   children.join(","),
              //   children.slice(0, index).join(","),
              //   children.slice(index).join(",")
              // );
              parent.children = [
                ...children.slice(0, index),
                nodeId,
                ...children.slice(index),
              ];
              // console.log("drag e: ", children, parent.children);
            }
          }
        }),
    })),
    {
      name: "project-store",
    }
  ),
  shallow
);

// const page = initialState.pages[0]
// const data: { pages: string[], nodes: Record<string, FrameNode> } = { pages: [], nodes: {} }
// // const map: Record<string, WebPageNode | FrameNode> = {}
// const fn = (node: WebPageNode | FrameNode) => {
//   if (node.__class == 'WebPageNode') {
//     data.pages.push(node.id!);
//   }
//     data.nodes[node.id!] = node;

//   const children: string[] = [];
//   node.children?.forEach(element => {
//     children.push(element.id!);
//     fn(element);
//   });
//   delete node.children;
//   if (children.length > 0)
//     node["_children"] = children;
// }

// fn(page)

// console.log(JSON.stringify(data));

export const getNodeScale = (
  state: State,
  id?: string,
  globalScale?: number
) => {
  var scale = 1;
  var node = getNodeById(state, id);
  while (node) {
    scale *= node.scale ?? 1;
    node = getNodeById(state, node?.parentid);
  }
  scale *= globalScale ?? 1;
  return scale;
};

export const getNodeRotation = (state: State, id?: string) => {
  var rotation = 0;
  var node = getNodeById(state, id);
  while (node) {
    rotation += node.rotation ?? 0;
    node = getNodeById(state, node?.parentid);
  }
  return rotation;
};

export const getNodeById = (state: State, id?: string) =>
  id ? state.nodes[id!] : undefined;

export default useProjectStore;
