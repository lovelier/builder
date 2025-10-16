/**
 * Document Store - 管理DocumentNode状态
 * 专注于文档数据、节点操作、历史记录等业务逻辑
 */

import { devtools, subscribeWithSelector } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";
import { shallow } from "zustand/shallow";
import { createWithEqualityFn as create } from "zustand/traditional";
import {
  AnyNode,
  BreakpointNode,
  DocumentNode,
  PageNode,
  RouteNode,
} from "@/nodes";

// 文档状态接口
interface DocumentState {
  // 当前文档
  document: DocumentNode | null;

  // 当前活动页面ID
  currentPageId: string | null;

  // 历史记录
  history: DocumentNode[];
  historyIndex: number;

  // 加载状态
  isLoading: boolean;
  error: string | null;
}

// 文档操作接口
interface DocumentActions {
  // 文档管理
  loadDocument: (document: DocumentNode, currentPageId: string | null) => void;
  // saveDocument: () => void;

  // 路由管理
  addRoute: (route: RouteNode) => void;
  removeRoute: (routeId: string) => void;
  updateRoute: (
    routeId: string,
    updates: Partial<Omit<RouteNode, "id" | "parentId">>
  ) => void;
  moveRoute: (routeId: string, newParentId: string, index: number) => void; // index 是目标父级下的子路由索引
  duplicateRoute: (routeId: string) => string;
  getRoute: (routeId: string) => RouteNode | null;
  getRouteByPageId: (pageId: string) => RouteNode | null;
  getRouteParent: (routeId: string) => RouteNode | null;
  getRouteChildren: (parentId: string) => RouteNode[];
  getRoutePath: (routeId: string) => RouteNode[];
  // createRoute: (
  //   name: string,
  //   segment: string,
  //   pageId: string,
  //   parentId?: string,
  //   isFolder?: boolean
  // ) => string;
  // createRouteFolder: (name: string, parentId?: string) => string;

  // 页面管理
  setCurrentPage: (pageId: string) => void;
  getCurrentPage: () => PageNode | null;
  addPage: (name: string, parentId?: string) => string;
  removePage: (pageId: string) => void;
  updatePage: (pageId: string, updates: Partial<PageNode>) => void;
  duplicatePage: (pageId: string) => string;

  // 节点管理
  addNode: (
    pageId: string,
    breakpointId: string,
    node: AnyNode,
    parentId?: string
  ) => void;
  removeNode: (pageId: string, breakpointId: string, nodeId: string) => void;
  updateNode: (
    pageId: string,
    breakpointId: string,
    nodeId: string,
    updates: Partial<AnyNode>
  ) => void;
  updateNodeIndex: (
    pageId: string,
    breakpointId: string,
    nodeId: string,
    index: number
  ) => void;
  moveNode: (
    pageId: string,
    breakpointId: string,
    nodeId: string,
    newParentId: string,
    index: number
  ) => void;
  duplicateNode: (
    pageId: string,
    breakpointId: string,
    nodeId: string
  ) => string;

  //   // 批量操作（基于选中节点）
  //   deleteSelectedNodes: (selectedNodeIds: string[]) => void;
  //   duplicateSelectedNodes: (selectedNodeIds: string[]) => string[];
  //   groupSelectedNodes: (selectedNodeIds: string[], groupName: string) => string;
  //   alignSelectedNodes: (
  //     selectedNodeIds: string[],
  //     alignment: "left" | "center" | "right" | "top" | "middle" | "bottom"
  //   ) => void;
  //   distributeSelectedNodes: (
  //     selectedNodeIds: string[],
  //     direction: "horizontal" | "vertical"
  //   ) => void;

  // 工具函数
  getNode: (
    pageId: string,
    breakpointId: string,
    nodeId: string
  ) => AnyNode | null;
  getNodePath: (
    pageId: string,
    breakpointId: string,
    nodeId: string
  ) => string[];
  getNodeChildren: (
    pageId: string,
    breakpointId: string,
    nodeId: string
  ) => AnyNode[];
  getNodeParent: (
    pageId: string,
    breakpointId: string,
    nodeId: string
  ) => AnyNode | null;
  getNodeScale: (
    pageId: string,
    breakpointId: string,
    nodeId: string,
    globalScale?: number
  ) => number;
  getNodeRotation: (
    pageId: string,
    breakpointId: string,
    nodeId: string
  ) => number;
  //   findNodesByType: (pageId: string, type: string) => AnyNode[];
  //   findNodesByName: (pageId: string, name: string) => AnyNode[];

  // 基于当前页面的便捷方法（不需要传递pageId）
  addNodeToCurrentPage: (
    breakpointId: string,
    node: AnyNode,
    parentId?: string
  ) => void;
  removeNodeFromCurrentPage: (breakpointId: string, nodeId: string) => void;
  updateNodeInCurrentPage: (
    breakpointId: string,
    nodeId: string,
    updates: Partial<AnyNode>
  ) => void;
  updateNodeIndexInCurrentPage: (
    breakpointId: string,
    nodeId: string,
    index: number
  ) => void;
  moveNodeInCurrentPage: (
    breakpointId: string,
    nodeId: string,
    newParentId: string,
    index: number
  ) => void;
  duplicateNodeInCurrentPage: (breakpointId: string, nodeId: string) => string;
  getNodeFromCurrentPage: (
    breakpointId: string,
    nodeId: string
  ) => AnyNode | null;
  getNodePathFromCurrentPage: (
    breakpointId: string,
    nodeId: string
  ) => string[];
  getNodeChildrenFromCurrentPage: (
    breakpointId: string,
    nodeId: string
  ) => AnyNode[];
  getNodeParentFromCurrentPage: (
    breakpointId: string,
    nodeId: string
  ) => AnyNode | null;
  getNodeScaleFromCurrentPage: (
    breakpointId: string,
    nodeId: string,
    globalScale?: number
  ) => number;
  getNodeRotationFromCurrentPage: (
    breakpointId: string,
    nodeId: string
  ) => number;

  // 状态管理
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  reset: () => void;

  // 历史管理
  undo: () => void;
  redo: () => void;
  pushHistory: () => void;
}

const newNodeId = () => Math.random().toString(36).substring(2, 15);

// 初始状态
const initialState: DocumentState = {
  document: null,
  currentPageId: null,
  history: [],
  historyIndex: -1,
  isLoading: false,
  error: null,
};

// 创建文档Store
const useDocumentStore = create<DocumentState & DocumentActions>()(
  devtools(
    subscribeWithSelector(
      immer((set, get) => ({
        ...initialState,

        // 文档管理
        loadDocument: (document, currentPageId) =>
          set((state) => {
            state.document = document;
            state.currentPageId = currentPageId || document.root.homePageId;
            state.history = [document];
            state.historyIndex = 0;
            state.error = null;
          }),

        // saveDocument: () => {
        //   const { document } = get();
        //   if (!document) return;

        //   set((state) => {
        //     state.isLoading = true;
        //     state.error = null;
        //   });

        //   // 这里可以添加实际的保存逻辑
        //   setTimeout(() => {
        //     set((state) => {
        //       state.isLoading = false;
        //     });
        //   }, 1000);
        // },

        // 页面管理
        setCurrentPage: (pageId) =>
          set((state) => {
            if (state.document?.root.pages[pageId]) {
              state.currentPageId = pageId;
            }
          }),

        getCurrentPage: () => {
          const { document, currentPageId } = get();
          return document?.root.pages[currentPageId || ""] || null;
        },

        addRoute: (route) =>
          set((state) => {
            const routes = state.document?.root.routes;
            if (routes) {
              const parentRoute = routes[route.parentId || ""];
              if (parentRoute) {
                if (!parentRoute.children) {
                  parentRoute.children = [route.id];
                } else {
                  parentRoute.children.push(route.id);
                }
                if (!routes[route.id]) {
                  routes[route.id] = route;
                }
              }
              //   const parentRoute = routes.items[route.parentId];
              //   if (parentRoute) {
              //     if (!parentRoute.children) {
              //       parentRoute.children = [route.id];
              //     } else {
              //       parentRoute.children.push(route.id);
              //     }
              //   }
            }
          }),

        removeRoute: (routeId) =>
          set((state) => {
            const routes = state.document?.root.routes;
            if (routes) {
              const parentRoute = routes[routeId];
              if (parentRoute && parentRoute.children) {
                parentRoute.children = parentRoute.children.filter(
                  (childId) => childId !== routeId
                );
              }
              delete routes[routeId];
            }
          }),

        updateRoute: (routeId, updates) =>
          set((state) => {
            const routes = state.document?.root.routes;
            if (routes) {
              const route = routes[routeId];
              if (route) {
                Object.assign(route, updates);
              }
            }
          }),

        moveRoute: (routeId, newParentId, childIndex) =>
          set((state) => {
            const routes = state.document?.root.routes;
            if (routes) {
              const route = routes[routeId];
              if (!route) return;

              const oldParent = routes[route.parentId ?? ""];
              console.log(
                "moveRoute",
                routeId,
                route.parentId === "rootSegmentRoot",
                route.parentId ?? "",
                newParentId,
                childIndex,
                oldParent?.id,
                routes["rootSegmentRoot"]
              );
              if (!oldParent) return;
              if (oldParent.id === newParentId) {
                const children = oldParent.children?.filter(
                  (childId) => childId !== routeId
                );
                children?.splice(childIndex, 0, routeId);
                oldParent.children = children;
              } else {
                const newParent = routes[newParentId ?? ""];
                if (!newParent) return;
                route.parentId = newParentId;
                oldParent.children = oldParent.children?.filter(
                  (childId) => childId !== routeId
                );
                if (newParent.children) {
                  newParent.children.splice(childIndex, 0, routeId);
                } else {
                  newParent.children = [routeId];
                }
              }
            }
          }),

        duplicateRoute: (routeId) => {
          const { document, addRoute } = get();
          const routes = document?.root.routes;
          if (!routes) return "";

          const originalRoute = routes[routeId];
          if (!originalRoute) return "";

          const newRouteId = newNodeId();
          const newRoute: RouteNode = {
            ...originalRoute,
            id: newRouteId,
            name: `${originalRoute.name} Copy`,
            segment: `${originalRoute.segment}-copy`,
          };
          addRoute(newRoute);

          return newRouteId;
        },

        getRoute: (routeId) => {
          const { document } = get();
          return document?.root.routes[routeId] || null;
        },

        getRouteByPageId: (pageId) => {
          const { document } = get();
          const routes = document?.root.routes;
          if (!routes) return null;
          for (const route of Object.values(routes)) {
            if (route.pageId === pageId) {
              return route;
            }
          }
          return null;
        },
        getRouteParent: (routeId) => {
          const { document } = get();
          const routes = document?.root.routes;
          if (!routes) return null;
          const route = routes[routeId];
          if (!route) return null;
          return route.parentId ? routes[route.parentId] : null;
        },

        getRouteChildren: (routeId) => {
          const { document } = get();
          const routes = document?.root.routes;
          if (!routes) return [];
          return (
            routes[routeId]?.children?.map((childId) => routes[childId]) ?? []
          );
        },

        getRoutePath: (routeId) => {
          const { document } = get();
          const routes = document?.root.routes;
          if (!routes) return [];

          const path: RouteNode[] = [];
          let currentRoute = routes[routeId];
          if (!currentRoute) return [];

          while (currentRoute) {
            path.unshift(currentRoute);
            currentRoute = routes[currentRoute.parentId ?? ""];
          }

          return path;
        },

        // createRoute: (name, segment, pageId, parentId, isFolder = false) => {
        //   const routeId = newNodeId();
        //   const newRoute: RouteNode = {
        //     id: routeId,
        //     name,
        //     segment,
        //     pageId,
        //     parentId: parentId || "routeSegmentRoot",
        //     isFolder,
        //   };

        //   set((state) => {
        //     if (state.document) {
        //       if (!state.document.root.routes) {
        //         state.document.root.routes = [];
        //       }
        //       state.document.root.routes.push(newRoute);
        //     }
        //   });

        //   return routeId;
        // },

        // createRouteFolder: (name, parentId) => {
        //   const folderId = newNodeId();
        //   const folderRoute: RouteNode = {
        //     id: folderId,
        //     name,
        //     segment: name.toLowerCase().replace(/\s+/g, "-"),
        //     pageId: "", // 文件夹没有关联的页面
        //     parentId: parentId || "routeSegmentRoot",
        //     isFolder: true,
        //   };

        //   set((state) => {
        //     if (state.document) {
        //       if (!state.document.root.routes) {
        //         state.document.root.routes = [];
        //       }
        //       state.document.root.routes.push(folderRoute);
        //     }
        //   });

        //   return folderId;
        // },

        addPage: (name, parentId) => {
          const pageId = newNodeId();
          const newPage: PageNode = {
            id: pageId,
            name,
            parentId: parentId ?? get().document?.root.id ?? "",
            children: [],
            nodes: {},
          };

          set((state) => {
            if (state.document) {
              state.document.root.pages[pageId] = newPage;
            }
          });

          return pageId;
        },

        removePage: (pageId) =>
          set((state) => {
            if (state.document && state.document.root.pages[pageId]) {
              delete state.document.root.pages[pageId];

              if (state.currentPageId === pageId) {
                state.currentPageId = state.document.root.homePageId;
              }
            }
          }),

        updatePage: (pageId, updates) =>
          set((state) => {
            if (state.document?.root.pages[pageId]) {
              Object.assign(state.document.root.pages[pageId], updates);
            }
          }),

        duplicatePage: (pageId) => {
          const { document } = get();
          if (!document?.root.pages[pageId]) return "";

          const originalPage = document.root.pages[pageId];
          const newPageId = get().addPage(
            `${originalPage.name} Copy`,
            originalPage.parentId
          );

          set((state) => {
            if (state.document) {
              const newPage = state.document.root.pages[newPageId];
              newPage.nodes = { ...originalPage.nodes };
              newPage.children = [...(originalPage.children ?? [])];
            }
          });

          return newPageId;
        },

        // 节点管理
        addNode: (pageId, breakpointId, node, parentId) =>
          set((state) => {
            if (state.document?.root.pages[pageId]) {
              const page = state.document.root.pages[pageId];
              page.nodes[node.id] = node;

              if (parentId && page.nodes[parentId]) {
                const parent = page.nodes[parentId];
                if (!parent.children) parent.children = [];
                parent.children.push(node.id);
              } else {
                if (!page.children) page.children = [];
                page.children.push(node.id);
              }
            }
          }),

        removeNode: (pageId, breakpointId, nodeId) =>
          set((state) => {
            const page = state.document?.root.pages[pageId];
            if (page) {
              const node = page.nodes[nodeId];

              if (node) {
                // 从父节点中移除
                if (node.parentId && page.nodes[node.parentId]) {
                  const parent = page.nodes[node.parentId];
                  if (parent.children) {
                    const index = parent.children.indexOf(nodeId);
                    if (index > -1) parent.children.splice(index, 1);
                  }
                } else {
                  if (page.children) {
                    const index = page.children.indexOf(nodeId);
                    if (index > -1) page.children.splice(index, 1);
                  }
                }

                // 递归删除子节点
                const deleteChildren = (id: string) => {
                  const childNode = page.nodes[id];
                  if (childNode?.children) {
                    childNode.children.forEach((childId: string) =>
                      deleteChildren(childId)
                    );
                  }
                  delete page.nodes[id];
                };

                if (node.children) {
                  node.children.forEach((childId: string) =>
                    deleteChildren(childId)
                  );
                }

                delete page.nodes[nodeId];
              }
            }
          }),

        // updateNodes: (pageId, breakpointId, nodes, updates) =>
        //   set((state) => {
        //     if (state.document?.root.pages[pageId]) {
        //       const page = state.document.root.pages[pageId];
        //       nodes.forEach((nodeId: string) => {
        //         const node = page.nodes[nodeId];
        //         if (node) {
        //           Object.assign(node, updates);
        //     const breakpoint =
        //       state.document?.root.pages[pageId]?.nodes[breakpointId];
        //     if (!breakpoint) return;
        //     nodes.forEach((nodeId: string) => updateNode(pageId, breakpointId, nodeId, updates));
        //   })
        // },

        updateNode: (pageId, breakpointId, nodeId, updates) =>
          set((state) => {
            const page = state.document?.root.pages[pageId];
            const breakpoint = page?.nodes[breakpointId] as BreakpointNode;
            if (!breakpoint) return;
            if (breakpoint.originalId) {
              const newNodeId =
                nodeId == breakpointId ? breakpoint.originalId : nodeId;
              const override = breakpoint.overrides?.[newNodeId];
              if (override) {
                Object.assign(override, updates);
              } else {
                if (!breakpoint.overrides) breakpoint.overrides = {};
                breakpoint.overrides[newNodeId] = updates;
              }
            } else {
              if (page?.nodes[nodeId]) {
                Object.assign(page.nodes[nodeId], updates);
              }
            }
          }),

        updateNodeIndex: (pageId, breakpointId, nodeId, index) => {
          const { document, updateNode } = get();
          if (!document?.root.pages[pageId]) {
            console.warn(`Page ${pageId} not found`);
            return;
          }

          const page = document.root.pages[pageId];
          const node = page.nodes[nodeId];

          if (!node) {
            console.warn(`Node ${nodeId} not found in page ${pageId}`);
            return;
          }

          if (!node.parentId) {
            console.warn(`Node ${nodeId} has no parent`);
            return;
          }

          const parent = page.nodes[node.parentId];
          if (!parent) {
            console.warn(`Parent node ${node.parentId} not found`);
            return;
          }

          const children = parent.children;
          if (!children) {
            console.warn(`Parent node ${node.parentId} has no children`);
            return;
          }

          const currentIndex = children.indexOf(nodeId);
          if (currentIndex < 0) {
            console.warn(`Node ${nodeId} not found in parent's children`);
            return;
          }

          if (currentIndex === index) {
            // 已经在目标位置，无需移动
            return;
          }

          // 验证索引范围
          if (index < 0 || index > children.length) {
            console.warn(
              `Invalid index ${index}, must be between 0 and ${children.length}`
            );
            return;
          }

          // 使用 immer 的正确方式更新数组
          // 先移除原位置的元素，再在目标位置插入
          const newChildren = [...children];
          newChildren.splice(currentIndex, 1); // 移除原位置的元素
          newChildren.splice(index, 0, nodeId); // 在调整后的目标位置插入元素

          updateNode(pageId, breakpointId, parent.id, {
            children: newChildren,
          });
        },

        moveNode: (pageId, breakpointId, nodeId, newParentId, index) =>
          set((state) => {
            const page = state.document?.root.pages[pageId];
            const breakpoint = page?.nodes[breakpointId] as BreakpointNode;
            if (!breakpoint) return;

            const originalBreakpoint = breakpoint.originalId
              ? page?.nodes[breakpoint.originalId]
              : breakpoint;
            if (!originalBreakpoint) return;

            const node = page?.nodes[nodeId];
            if (!node) return;

            const oldParent =
              node.parentId == breakpointId
                ? originalBreakpoint
                : page?.nodes[node.parentId];
            if (!oldParent) return;

            const newParent =
              newParentId == breakpointId
                ? originalBreakpoint
                : page?.nodes[newParentId];
            if (!newParent) return;

            // 相同父节点，直接更新索引
            if (oldParent.id === newParent.id) {
              const oldOverride = breakpoint.overrides?.[oldParent.id];
              const children = (
                oldOverride?.children
                  ? oldOverride?.children
                  : oldParent.children
              )?.filter((id) => id !== nodeId);
              children?.splice(index, 0, nodeId);
              if (breakpoint.id != originalBreakpoint.id) {
                if (oldOverride) {
                  oldOverride.children = children;
                } else {
                  if (!breakpoint.overrides) breakpoint.overrides = {};
                  breakpoint.overrides[oldParent.id] = { children };
                }
              } else {
                oldParent.children = children;
              }
            } else {
              node.parentId = newParentId;

              oldParent.children = oldParent.children?.filter(
                (id) => id !== nodeId
              );
              if (newParent.children) {
                newParent.children.splice(index, 0, nodeId);
              } else {
                newParent.children = [nodeId];
              }
              // 更新 override
              page.children?.forEach((id) => {
                if (id != originalBreakpoint.id) {
                  console.log("id", id);
                  const breakpoint = page.nodes[id] as BreakpointNode;
                  if (breakpoint) {
                    const oldOverride = breakpoint.overrides?.[oldParent.id];
                    if (oldOverride && oldOverride.children) {
                      const children = oldParent.children?.filter(
                        (id) => id !== nodeId
                      );
                      if ((children?.length ?? 0) > 0) {
                        oldOverride.children = children;
                      } else {
                        delete oldOverride.children;
                      }
                    }
                    const newOverride = breakpoint.overrides?.[newParent.id];
                    if (newOverride && newOverride.children) {
                      newOverride.children.splice(index, 0, nodeId);
                    }
                  }
                }
              });
            }
          }),

        duplicateNode: (pageId, breakpointId, nodeId) => {
          const { document, addNode } = get();
          if (!document?.root.pages[pageId]?.nodes[nodeId]) return "";

          const originalNode = document.root.pages[pageId].nodes[nodeId];
          const newNodeId = `${nodeId}_copy_${Date.now()}`;
          const newNode = {
            ...originalNode,
            id: newNodeId,
            name: `${originalNode.name} Copy`,
          };

          addNode(pageId, breakpointId, newNode, originalNode.parentId);
          return newNodeId;
        },

        //   // 批量操作
        //   deleteSelectedNodes: (selectedNodeIds) => {
        //     const { currentPageId } = get();
        //     if (!currentPageId) return;

        //     selectedNodeIds.forEach((nodeId) => {
        //       get().removeNode(currentPageId, nodeId);
        //     });
        //   },

        //   duplicateSelectedNodes: (selectedNodeIds) => {
        //     const { currentPageId } = get();
        //     if (!currentPageId) return [];

        //     return selectedNodeIds
        //       .map((nodeId) => get().duplicateNode(currentPageId, nodeId))
        //       .filter(Boolean);
        //   },

        //   groupSelectedNodes: (selectedNodeIds, groupName) => {
        //     const { currentPageId } = get();
        //     if (!currentPageId || selectedNodeIds.length < 2) return "";

        //     // 创建组节点
        //     const groupId = `group_${Date.now()}`;
        //     const groupNode: AnyNode = {
        //       id: groupId,
        //       name: groupName,
        //       type: "GROUP",
        //       parentId: null,
        //       children: selectedNodeIds,
        //     };

        //     get().addNode(currentPageId, groupNode);
        //     return groupId;
        //   },

        //   alignSelectedNodes: (selectedNodeIds, alignment) => {
        //     const { currentPageId, getNode } = get();
        //     if (!currentPageId || selectedNodeIds.length < 2) return;

        //     const nodes = selectedNodeIds
        //       .map((id) => getNode(currentPageId, id))
        //       .filter(Boolean);
        //     if (nodes.length < 2) return;

        //     // 计算对齐位置
        //     let targetValue: number;
        //     switch (alignment) {
        //       case "left":
        //         targetValue = Math.min(...nodes.map((n) => n.x || 0));
        //         nodes.forEach((node) =>
        //           get().updateNode(currentPageId, node.id, { x: targetValue })
        //         );
        //         break;
        //       case "center":
        //         targetValue =
        //           nodes.reduce(
        //             (sum, n) => sum + (n.x || 0) + (n.width || 0) / 2,
        //             0
        //           ) / nodes.length;
        //         nodes.forEach((node) =>
        //           get().updateNode(currentPageId, node.id, {
        //             x: targetValue - (node.width || 0) / 2,
        //           })
        //         );
        //         break;
        //       case "right":
        //         targetValue = Math.max(
        //           ...nodes.map((n) => (n.x || 0) + (n.width || 0))
        //         );
        //         nodes.forEach((node) =>
        //           get().updateNode(currentPageId, node.id, {
        //             x: targetValue - (node.width || 0),
        //           })
        //         );
        //         break;
        //       // 垂直对齐类似实现
        //     }
        //   },

        //   distributeSelectedNodes: (selectedNodeIds, direction) => {
        //     const { currentPageId, getNode } = get();
        //     if (!currentPageId || selectedNodeIds.length < 3) return;

        //     const nodes = selectedNodeIds
        //       .map((id) => getNode(currentPageId, id))
        //       .filter(Boolean);
        //     if (nodes.length < 3) return;

        //     // 按位置排序
        //     nodes.sort((a, b) => (a.x || 0) - (b.x || 0));

        //     if (direction === "horizontal") {
        //       const totalWidth =
        //         (nodes[nodes.length - 1].x || 0) - (nodes[0].x || 0);
        //       const spacing = totalWidth / (nodes.length - 1);

        //       nodes.forEach((node, index) => {
        //         if (index > 0 && index < nodes.length - 1) {
        //           get().updateNode(currentPageId, node.id, {
        //             x: (nodes[0].x || 0) + spacing * index,
        //           });
        //         }
        //       });
        //     }
        //   },

        // 历史管理
        undo: () =>
          set((state) => {
            if (state.historyIndex > 0) {
              state.historyIndex--;
              state.document = state.history[state.historyIndex];
            }
          }),

        redo: () =>
          set((state) => {
            if (state.historyIndex < state.history.length - 1) {
              state.historyIndex++;
              state.document = state.history[state.historyIndex];
            }
          }),

        pushHistory: () =>
          set((state) => {
            if (state.document) {
              state.history = state.history.slice(0, state.historyIndex + 1);
              state.history.push(JSON.parse(JSON.stringify(state.document)));
              state.historyIndex = state.history.length - 1;

              if (state.history.length > 50) {
                state.history.shift();
                state.historyIndex--;
              }
            }
          }),

        // 工具函数
        getNode: (pageId, breakpointId, nodeId) => {
          const { document } = get();
          const breakpoint = document?.root.pages[pageId]?.nodes[
            breakpointId
          ] as BreakpointNode;
          if (!breakpoint) return null;

          const node =
            nodeId == breakpointId
              ? breakpoint.originalId
                ? document?.root.pages[pageId]?.nodes[breakpoint.originalId]
                : breakpoint
              : document?.root.pages[pageId]?.nodes[nodeId];
          if (!node) return null;

          const newNodeId =
            nodeId == breakpoint.originalId ? breakpointId : nodeId;
          const newParentId =
            node.parentId == breakpoint.originalId
              ? breakpointId
              : node.parentId;

          if (breakpoint.overrides) {
            const override = breakpoint.overrides[node.id];
            if (override) {
              return {
                ...node,
                ...override,
                id: newNodeId,
                parentId: newParentId,
              };
            }
          }

          if (node.id != newNodeId || node.parentId != newParentId) {
            return {
              ...node,
              id: newNodeId,
              parentId: newParentId,
            };
          }

          return node;
        },

        getNodePath: (pageId, breakpointId, nodeId) => {
          const { document, getNode } = get();
          if (!document?.root.pages[pageId]) return [];

          const path: string[] = [];
          let currentNode = getNode(pageId, breakpointId, nodeId);

          while (currentNode) {
            path.unshift(currentNode.id);
            if (currentNode.parentId) {
              currentNode = getNode(pageId, breakpointId, currentNode.parentId);
            } else {
              break;
            }
          }

          return path;
        },

        getNodeChildren: (pageId, breakpointId, nodeId) => {
          const { document, getNode } = get();
          if (!document?.root.pages[pageId]) return [];

          const node = getNode(pageId, breakpointId, nodeId);
          if (!node?.children) return [];

          return node.children
            .map((id: string) => getNode(pageId, breakpointId, id))
            .filter((node) => node !== null);
        },

        getNodeParent: (pageId, breakpointId, nodeId) => {
          const { document, getNode } = get();
          if (!document?.root.pages[pageId]) return null;

          const node = getNode(pageId, breakpointId, nodeId);
          if (!node?.parentId) return null;

          return getNode(pageId, breakpointId, node.parentId) || null;
        },

        getNodeScale: (pageId, breakpointId, nodeId, globalScale?) => {
          const { getNode } = get();
          var scale = 1;
          var node = getNode(pageId, breakpointId, nodeId);
          while (node) {
            scale *= node.scale ?? 1;
            node = getNode(pageId, breakpointId, node.parentId);
          }
          scale *= globalScale ?? 1;
          return scale;
        },

        getNodeRotation: (pageId, breakpointId, nodeId) => {
          const { getNode } = get();
          var rotation = 0;
          var node = getNode(pageId, breakpointId, nodeId);
          while (node) {
            rotation += node.rotation ?? 0;
            node = getNode(pageId, breakpointId, node.parentId);
          }
          return rotation;
        },

        // 基于当前页面的便捷方法
        addNodeToCurrentPage: (breakpointId, node, parentId) => {
          const { currentPageId, addNode } = get();
          if (!currentPageId) {
            console.warn("No current page selected");
            return;
          }
          addNode(currentPageId, breakpointId, node, parentId);
        },

        removeNodeFromCurrentPage: (breakpointId, nodeId) => {
          const { currentPageId, removeNode } = get();
          if (!currentPageId) {
            console.warn("No current page selected");
            return;
          }
          removeNode(currentPageId, breakpointId, nodeId);
        },

        updateNodeInCurrentPage: (breakpointId, nodeId, updates) => {
          const { currentPageId, updateNode } = get();
          if (!currentPageId) {
            console.warn("No current page selected");
            return;
          }
          updateNode(currentPageId, breakpointId, nodeId, updates);
        },

        updateNodeIndexInCurrentPage: (breakpointId, nodeId, index) => {
          const { currentPageId, updateNodeIndex } = get();
          if (!currentPageId) {
            console.warn("No current page selected");
            return;
          }
          updateNodeIndex(currentPageId, breakpointId, nodeId, index);
        },

        moveNodeInCurrentPage: (breakpointId, nodeId, newParentId, index) => {
          const { currentPageId, moveNode } = get();
          if (!currentPageId) {
            console.warn("No current page selected");
            return;
          }
          moveNode(currentPageId, breakpointId, nodeId, newParentId, index);
        },

        duplicateNodeInCurrentPage: (breakpointId, nodeId) => {
          const { currentPageId, duplicateNode } = get();
          if (!currentPageId) {
            console.warn("No current page selected");
            return "";
          }
          return duplicateNode(currentPageId, breakpointId, nodeId);
        },

        getNodeFromCurrentPage: (breakpointId, nodeId) => {
          const { currentPageId, getNode } = get();
          if (!currentPageId) {
            console.warn("No current page selected");
            return null;
          }
          return getNode(currentPageId, breakpointId, nodeId);
        },

        getNodePathFromCurrentPage: (breakpointId, nodeId) => {
          const { currentPageId, getNodePath } = get();
          if (!currentPageId) {
            console.warn("No current page selected");
            return [];
          }
          return getNodePath(currentPageId, breakpointId, nodeId);
        },

        getNodeChildrenFromCurrentPage: (breakpointId, nodeId) => {
          const { currentPageId, getNodeChildren } = get();
          if (!currentPageId) {
            console.warn("No current page selected");
            return [];
          }
          return getNodeChildren(currentPageId, breakpointId, nodeId);
        },

        getNodeParentFromCurrentPage: (breakpointId, nodeId) => {
          const { currentPageId, getNodeParent } = get();
          if (!currentPageId) {
            console.warn("No current page selected");
            return null;
          }
          return getNodeParent(currentPageId, breakpointId, nodeId);
        },

        getNodeScaleFromCurrentPage: (breakpointId, nodeId, globalScale?) => {
          const { currentPageId, getNodeScale } = get();
          if (!currentPageId) {
            console.warn("No current page selected");
            return 1;
          }
          return getNodeScale(currentPageId, breakpointId, nodeId, globalScale);
        },

        getNodeRotationFromCurrentPage: (breakpointId, nodeId) => {
          const { currentPageId, getNodeRotation } = get();
          if (!currentPageId) {
            console.warn("No current page selected");
            return 0;
          }
          return getNodeRotation(currentPageId, breakpointId, nodeId);
        },

        //   findNodesByType: (pageId, type) => {
        //     const { document } = get();
        //     if (!document?.root.pages[pageId]) return [];

        //     return Object.values(document.root.pages[pageId].nodes).filter(
        //       (node) => node.type === type
        //     );
        //   },

        //   findNodesByName: (pageId, name) => {
        //     const { document } = get();
        //     if (!document?.root.pages[pageId]) return [];

        //     return Object.values(document.root.pages[pageId].nodes).filter((node) =>
        //       node.name?.includes(name)
        //     );
        //   },

        // 状态管理
        setLoading: (loading) =>
          set((state) => {
            state.isLoading = loading;
          }),

        setError: (error) =>
          set((state) => {
            state.error = error;
          }),

        reset: () =>
          set((state) => {
            Object.assign(state, initialState);
          }),
      }))
    ),
    {
      name: "document-store",
    }
  ),
  shallow
);

// // 转换为Framer格式的辅助函数
// function convertToFramerFormat(document: DocumentNode): DocumentNode {
//   return document;
// }

// 导出工具函数
export const getCurrentPage = (state: DocumentState) => {
  if (!state.document || !state.currentPageId) return null;
  return state.document.root.pages[state.currentPageId];
};

export const canUndo = (state: DocumentState) => state.historyIndex > 0;
export const canRedo = (state: DocumentState) =>
  state.historyIndex < state.history.length - 1;

export default useDocumentStore;
