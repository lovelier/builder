import { create, useStore } from "zustand";
import { devtools } from "zustand/middleware";

import data from '../../public/data/project.json'

interface State {
  pages: string[];
  nodes: Record<string, FrameNode>;
}

interface Actions {
  // addPage: (name: string) => void;
  // removePage: (pageId: string) => void;
}

const initialState: State = data as State;

const useProjectStore = create<State & Actions>()(
  devtools(
    (set) => ({
      ...initialState,
      // addPage: (name) =>
      //   set((state) => ({
      //     pages: [...state.pages, { name: name } as WebPageNode],
      //   })),
      // removePage: (id) => set((state) => ({ pages: [] })),
    }),
    {
      name: "project-store",
    }
  )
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

export const getNodeById = (state:State, id?:string) => id ? state.nodes[id!] : undefined;

export default useProjectStore;
