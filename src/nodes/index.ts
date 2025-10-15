/**
 * 节点类型统一导出 - 结合Figma和Framer的混合数据结构
 */

// 基础类型
export * from "./BaseNode";

// 容器类节点
export * from "./ContainerNodes";

// 内容类节点
export * from "./ContentNodes";

// // 交互类节点
// export * from "./InteractiveNodes";

// 数据类节点
export * from "./DataNodes";

// 文档类节点
export * from "./DocumentNodes";

// 联合类型定义
export type NodeType =
  // 容器类
  // | "ROOT"
  // | "PAGE"
  | "BREAKPOINT"
  | "FRAME"
  // | "GROUP"
  // | "COMPONENT"
  // | "INSTANCE"

  // 内容类
  | "TEXT"
  | "IMAGE"
  // | "VIDEO"
  // | "AUDIO"
  // | "SHAPE"
  // | "ICON"
  // | "PATH"
  // | "CODE_COMPONENT"

  // 交互类
  // | "INPUT"
  | "BUTTON";
// | "SLIDER"
// | "SWITCH"
// | "SELECT"
// | "CHECKBOX"
// | "RADIO"

// // 数据类
// | "TABLE"
// | "CHART"
// | "CALENDAR"
// | "MAP"
// | "FORM"
// | "CODE_BLOCK";

// 导入所有节点类型
import type {
  FrameNode,
  // GroupNode,
  // ComponentNode,
  // InstanceNode,
} from "./ContainerNodes";
import type {
  TextNode,
  ImageNode,
  // VideoNode,
  // AudioNode,
  // ShapeNode,
  // IconNode,
  // PathNode,
  // CodeComponentNode,
} from "./ContentNodes";
import type {
  // InputNode,
  ButtonNode,
  // SliderNode,
  // SwitchNode,
  // SelectNode,
  // CheckboxNode,
  // RadioNode,
} from "./InteractiveNodes";
// import type {
//   TableNode,
//   ChartNode,
//   CalendarNode,
//   MapNode,
//   FormNode,
//   CodeBlockNode,
// } from "./DataNodes";
import { DocumentNode, PageNode, RootNode, RouteNode } from "./DocumentNodes";
import { BreakpointNode } from "./BaseNode";

// 所有节点类型的联合类型
export type AnyNode =
  // | RootNode
  // | PageNode
  // | DocumentNode
  | BreakpointNode
  | FrameNode
  // | GroupNode
  // | ComponentNode
  // | InstanceNode
  | TextNode
  | ImageNode
  // | VideoNode
  // | AudioNode
  // | ShapeNode
  // | IconNode
  // | PathNode
  // | CodeComponentNode
  // | InputNode
  | ButtonNode;
// | SliderNode
// | SwitchNode
// | SelectNode
// | CheckboxNode
// | RadioNode;
// | TableNode
// | ChartNode
// | CalendarNode
// | MapNode
// | FormNode
// | CodeBlockNode;

// AnyNode类型定义在上面

// 容器节点类型
export type ContainerNode =
  // | RootNode
  // | PageNode
  // | DocumentNode
  BreakpointNode | FrameNode;
// | GroupNode
// | ComponentNode
// | InstanceNode
// | FormNode;

// 内容节点类型
export type ContentNode = TextNode | ImageNode;
// | VideoNode
// | AudioNode
// | ShapeNode
// | IconNode
// | PathNode
// | CodeComponentNode;

// 交互节点类型
export type InteractiveNode =
  // | InputNode
  ButtonNode;
// | SliderNode
// | SwitchNode
// | SelectNode
// | CheckboxNode
// | RadioNode;

// // 数据节点类型
// export type DataNode =
//   | TableNode
//   | ChartNode
//   | CalendarNode
//   | MapNode
//   | FormNode
//   | CodeBlockNode;

// // 节点类型守卫
// export function isContainerNode(node: AnyNode): node is ContainerNode {
//   return [
//     "ROOT",
//     "PAGE",
//     "FRAME",
//     "GROUP",
//     "COMPONENT",
//     "INSTANCE",
//     "FORM",
//   ].includes(node.type);
// }

// export function isContentNode(node: AnyNode): node is ContentNode {
//   return [
//     "TEXT",
//     "IMAGE",
//     "VIDEO",
//     "AUDIO",
//     "SHAPE",
//     "ICON",
//     "PATH",
//     "CODE_COMPONENT",
//   ].includes(node.type);
// }

// export function isInteractiveNode(node: AnyNode): node is InteractiveNode {
//   return [
//     "INPUT",
//     "BUTTON",
//     "SLIDER",
//     "SWITCH",
//     "SELECT",
//     "CHECKBOX",
//     "RADIO",
//   ].includes(node.type);
// }

// export function isDataNode(node: AnyNode): node is DataNode {
//   return ["TABLE", "CHART", "CALENDAR", "MAP", "FORM", "CODE_BLOCK"].includes(
//     node.type
//   );
// }

// // 节点工厂函数
// export function createNode(
//   type: NodeType,
//   id: string,
//   name: string,
//   parentId?: string | null
// ): any {
//   const baseNode = {
//     id,
//     name,
//     type,
//     parentId,
//     position: {
//       x: 0,
//       y: 0,
//       width: 100,
//       height: 100,
//     },
//     style: {
//       visible: true,
//       locked: false,
//       opacity: 1,
//       blendMode: "NORMAL" as const,
//     },
//     metadata: {
//       created: Date.now(),
//       updated: Date.now(),
//       version: 1,
//     },
//   };

//   switch (type) {
//     case "ROOT":
//       return {
//         ...baseNode,
//         type: "ROOT" as const,
//         parentId: null,
//         projectMetadata: {
//           title: "New Project",
//           version: "1.0.0",
//           created: Date.now(),
//           updated: Date.now(),
//         },
//         homePageId: "",
//         thumbnailNodeId: "",
//         globalSettings: {},
//         styles: {},
//         componentSets: {},
//       };

//     case "PAGE":
//       return {
//         ...baseNode,
//         type: "PAGE" as const,
//         pageSettings: {
//           backgroundColor: { r: 1, g: 1, b: 1, a: 1 },
//           flowStartingPoints: [],
//           prototypeDevice: { type: "NONE" },
//         },
//         pageMetadata: {},
//       };

//     case "FRAME":
//       return {
//         ...baseNode,
//         type: "FRAME" as const,
//         frameProperties: {
//           layoutMode: "NONE",
//           primaryAxisSizingMode: "AUTO",
//           counterAxisSizingMode: "AUTO",
//           primaryAxisAlignItems: "MIN",
//           counterAxisAlignItems: "MIN",
//           paddingLeft: 0,
//           paddingRight: 0,
//           paddingTop: 0,
//           paddingBottom: 0,
//           itemSpacing: 0,
//           layoutGrids: [],
//         },
//         constraints: {
//           horizontal: "LEFT",
//           vertical: "TOP",
//         },
//         layoutSizing: {
//           horizontal: "FIXED",
//           vertical: "FIXED",
//         },
//         children: [],
//       };

//     case "TEXT":
//       return {
//         ...baseNode,
//         type: "TEXT" as const,
//         textContent: {
//           characters: "Text",
//         },
//         textStyle: {
//           fontFamily: "Inter",
//           fontWeight: 400,
//           fontSize: 16,
//           lineHeightPx: 24,
//           letterSpacing: 0,
//           textAlignHorizontal: "LEFT",
//           textAlignVertical: "TOP",
//           textCase: "ORIGINAL",
//           textDecoration: "NONE",
//           textAutoResize: "WIDTH_AND_HEIGHT",
//         },
//         textProperties: {
//           paragraphSpacing: 0,
//           paragraphIndent: 0,
//           listSpacing: 0,
//           hangingPunctuation: false,
//           hangingList: false,
//         },
//         characterStyleOverrides: [],
//         styleOverrideTable: {},
//         lineTypes: ["NONE"],
//         lineIndentations: [0],
//         constraints: {
//           horizontal: "LEFT",
//           vertical: "TOP",
//         },
//         layoutSizing: {
//           horizontal: "FIXED",
//           vertical: "FIXED",
//         },
//       };

//     case "IMAGE":
//       return {
//         ...baseNode,
//         type: "IMAGE" as const,
//         imageContent: {
//           fillType: "IMAGE",
//           imageResize: "FILL",
//         },
//         imageProperties: {
//           imageRendering: "AUTO",
//         },
//         constraints: {
//           horizontal: "LEFT",
//           vertical: "TOP",
//         },
//         layoutSizing: {
//           horizontal: "FIXED",
//           vertical: "FIXED",
//         },
//       };

//     case "BUTTON":
//       return {
//         ...baseNode,
//         type: "BUTTON" as const,
//         buttonContent: {
//           text: "Button",
//           iconPosition: "LEFT",
//         },
//         buttonType: "BUTTON",
//         buttonVariant: "PRIMARY",
//         buttonSize: "MEDIUM",
//         buttonState: {
//           isPressed: false,
//           isHovered: false,
//           isFocused: false,
//           isDisabled: false,
//           isLoading: false,
//         },
//         constraints: {
//           horizontal: "LEFT",
//           vertical: "TOP",
//         },
//         layoutSizing: {
//           horizontal: "FIXED",
//           vertical: "FIXED",
//         },
//       };

//     default:
//       return baseNode;
//   }
// }

// // 节点验证函数
// export function validateNode(node: AnyNode): {
//   isValid: boolean;
//   errors: string[];
// } {
//   const errors: string[] = [];

//   // 基础验证
//   if (!node.id) errors.push("Node ID is required");
//   if (!node.name) errors.push("Node name is required");
//   if (!node.type) errors.push("Node type is required");

//   // 位置验证
//   if (node.position.width <= 0) errors.push("Width must be greater than 0");
//   if (node.position.height <= 0) errors.push("Height must be greater than 0");

//   // 样式验证
//   if (
//     node.style.opacity !== undefined &&
//     (node.style.opacity < 0 || node.style.opacity > 1)
//   ) {
//     errors.push("Opacity must be between 0 and 1");
//   }

//   return {
//     isValid: errors.length === 0,
//     errors,
//   };
// }

// 节点转换函数 (暂时注释，因为 createNode 函数未实现)
// export function convertNode(node: AnyNode, targetType: NodeType): any {
//   const baseNode = {
//     id: node.id,
//     name: node.name,
//     parentId: node.parentId,
//     position: node.position,
//     style: node.style,
//     metadata: node.metadata,
//   };

//   return createNode(targetType, node.id, node.name, node.parentId);
// }
