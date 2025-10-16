import { AnyNode } from ".";
import { BaseNode, BaseNodeProps } from "./BaseNode";
// import {} from // ComponentSetDefinition,
// // FlowStartingPoint,
// // StyleDefinition,
// "./ContainerNodes";

// 前向声明，避免循环依赖
// 实际的AnyNode类型在index.ts中定义
// type AnyNode = any;

export interface DocumentNode {
  v: number;
  name: string;
  header: number[];
  version: number;
  hash: number;
  root: RootNode;
}

// 根节点 (来自Framer)
export interface RootNode {
  id: string;

  homePageId: string;
  thumbnailNodeId: string;

  // routes: {
  //   children: string[];
  //   first: RouteNode;
  //   items: Record<string, RouteNode>;
  // };
  rootRouteId: string;
  routes: Record<string, RouteNode>;
  pages: Record<string, PageNode>;
}

export interface RouteNode {
  id: string;
  name: string;
  parentId?: string;
  segment: string;
  pageId?: string;
  isFolder: boolean;
  isHome?: boolean;
  isVariant?: boolean;
  children?: string[];
}

// 页面节点 (来自Framer)
export interface PageNode {
  id: string;
  name: string;
  parentId: string; // RootNode ID

  // // 页面属性
  // pagePath?: string;
  // baseVariantId?: string;

  children?: string[];
  nodes: Record<string, AnyNode>;
}
