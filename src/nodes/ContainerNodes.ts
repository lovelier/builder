/**
 * 容器类节点 - 结合Figma和Framer的容器功能
 */

import {
  BaseNode,
  LayoutProps,
  AnimationProps,
  InteractionProps,
  ResponsiveProps,
} from "./BaseNode";

// 框架节点 (来自Figma + Framer增强)
export interface FrameNode extends BaseNode {
  type: "FRAME";
  name: string;
  parentId: string;

  // 布局属性
  layout: LayoutProps;

  // 框架特定属性
  frameProperties: {
    // 自动布局
    layoutMode: "NONE" | "HORIZONTAL" | "VERTICAL";
    primaryAxisSizingMode: "FIXED" | "AUTO";
    counterAxisSizingMode: "FIXED" | "AUTO";
    primaryAxisAlignItems: "MIN" | "CENTER" | "MAX" | "SPACE_BETWEEN";
    counterAxisAlignItems: "MIN" | "CENTER" | "MAX";

    // 内边距
    paddingLeft: number;
    paddingRight: number;
    paddingTop: number;
    paddingBottom: number;
    itemSpacing: number;

    // 网格布局
    layoutGrids: Array<{
      pattern: "COLUMNS" | "ROWS" | "GRID";
      sectionSize?: number;
      visible?: boolean;
      color?: {
        r: number;
        g: number;
        b: number;
        a: number;
      };
      alignment?: "MIN" | "CENTER" | "MAX" | "STRETCH";
      gutterSize?: number;
      offset?: number;
      count?: number;
    }>;
  };

  // 约束系统
  constraints: {
    horizontal: "LEFT" | "CENTER" | "RIGHT" | "LEFT_RIGHT" | "SCALE";
    vertical: "TOP" | "CENTER" | "BOTTOM" | "TOP_BOTTOM" | "SCALE";
  };

  // 布局尺寸
  layoutSizing: {
    horizontal: "FIXED" | "HUG" | "FILL";
    vertical: "FIXED" | "HUG" | "FILL";
  };

  // 布局对齐
  layoutAlign: "INHERIT" | "MIN" | "CENTER" | "MAX" | "STRETCH";
  layoutGrow: number;

  // 变体属性 (来自Framer)
  variantProperties?: Record<string, string>;

  // 遮罩属性
  maskProperties?: {
    isMask: boolean;
    maskType: "ALPHA" | "VECTOR";
  };

  // 导出设置
  exportSettings?: Array<{
    suffix: string;
    format: "PNG" | "JPG" | "SVG" | "PDF";
    constraint: {
      type: "SCALE" | "WIDTH" | "HEIGHT";
      value: number;
    };
  }>;

  // 子节点
  children: string[];
}

// 组节点 (来自Figma)
export interface GroupNode extends BaseNode {
  type: "GROUP";
  name: string;
  parentId: string;

  // 组属性
  groupProperties: {
    // 布局模式
    layoutMode: "NONE" | "HORIZONTAL" | "VERTICAL";
    primaryAxisSizingMode: "FIXED" | "AUTO";
    counterAxisSizingMode: "FIXED" | "AUTO";

    // 对齐方式
    primaryAxisAlignItems: "MIN" | "CENTER" | "MAX" | "SPACE_BETWEEN";
    counterAxisAlignItems: "MIN" | "CENTER" | "MAX";
  };

  // 约束
  constraints: {
    horizontal: "LEFT" | "CENTER" | "RIGHT" | "LEFT_RIGHT" | "SCALE";
    vertical: "TOP" | "CENTER" | "BOTTOM" | "TOP_BOTTOM" | "SCALE";
  };

  // 子节点
  children: string[];
}

// 组件节点 (来自Figma)
export interface ComponentNode extends BaseNode {
  type: "COMPONENT";
  name: string;
  parentId: string;

  // 组件属性定义
  componentPropertyDefinitions: Record<
    string,
    {
      type: "TEXT" | "BOOLEAN" | "INSTANCE_SWAP" | "VARIANT";
      defaultValue: any;
      variantGroup?: string;
    }
  >;

  // 变体组属性
  variantGroupProperties: Record<string, any>;

  // 组件元数据
  componentMetadata: {
    key: string;
    description?: string;
    documentationLinks?: Array<{
      uri: string;
      label: string;
    }>;
  };

  // 约束
  constraints: {
    horizontal: "LEFT" | "CENTER" | "RIGHT" | "LEFT_RIGHT" | "SCALE";
    vertical: "TOP" | "CENTER" | "BOTTOM" | "TOP_BOTTOM" | "SCALE";
  };

  // 子节点
  children: string[];
}

// 实例节点 (来自Figma)
export interface InstanceNode extends BaseNode {
  type: "INSTANCE";
  name: string;
  parentId: string;

  // 组件引用
  componentId: string;

  // 组件属性覆盖
  componentProperties: Record<string, any>;

  // 变体属性
  variantProperties: Record<string, string>;

  // 约束
  constraints: {
    horizontal: "LEFT" | "CENTER" | "RIGHT" | "LEFT_RIGHT" | "SCALE";
    vertical: "TOP" | "CENTER" | "BOTTOM" | "TOP_BOTTOM" | "SCALE";
  };

  // 子节点
  children: string[];
}

// 样式定义
export interface StyleDefinition {
  key: string;
  name: string;
  styleType: "FILL" | "TEXT" | "EFFECT" | "GRID";
  description?: string;
  remote: boolean;
}

// 组件集定义
export interface ComponentSetDefinition {
  key: string;
  name: string;
  description?: string;
  remote: boolean;
}

// 流程起始点
export interface FlowStartingPoint {
  nodeId: string;
  name: string;
  flowPosition: {
    x: number;
    y: number;
  };
}
