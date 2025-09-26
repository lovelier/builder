import { BaseNode } from "./BaseNode";
// import {} from // ComponentSetDefinition,
// // FlowStartingPoint,
// // StyleDefinition,
// "./ContainerNodes";

export interface DocumentNode extends BaseNode {
  type: "DOCUMENT";
  name: string;
  parentId: string;
  documentIdentifier: string;
}

export interface BreakpointNode extends BaseNode {
  type: "BREAKPOINT";
  name: string;
  parentId: string;
  breakpointId: string;
  breakpoint: {
    width: number;
    height: number;
  };
}

// 根节点 (来自Framer)
export interface RootNode extends BaseNode {
  type: "ROOT";
  name: "Document";
  parentId: null;

  // 项目元数据
  projectMetadata: {
    title: string;
    description?: string;
    language?: string;
    version: string;
    created: number;
    updated: number;
  };

  // 页面管理
  homePageId: string;
  thumbnailNodeId: string;

  // 全局设置
  globalSettings: {
    disableBackdropFilters?: boolean;
    defaultTheme?: string;
    defaultLanguage?: string;
  };

  // // 样式系统
  // styles: Record<string, StyleDefinition>;
  // componentSets: Record<string, ComponentSetDefinition>;
}

// 页面节点 (来自Framer)
export interface PageNode extends BaseNode {
  type: "PAGE";
  name: string;
  parentId: string; // RootNode ID

  // 页面属性
  pagePath?: string;
  baseVariantId?: string;

  // // 页面设置
  // pageSettings: {
  //   backgroundColor: {
  //     r: number;
  //     g: number;
  //     b: number;
  //     a: number;
  //   };
  //   prototypeStartNodeId?: string;
  //   prototypeDevice?: {
  //     type: "NONE" | "PRESET" | "CUSTOM";
  //     presetId?: string;
  //     customSize?: {
  //       width: number;
  //       height: number;
  //     };
  //   };
  // };

  // // 页面元数据
  // pageMetadata: {
  //   tags?: string[];
  //   description?: string;
  //   thumbnail?: string;
  // };
}
