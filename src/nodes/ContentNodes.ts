/**
 * 内容类节点 - 结合Figma和Framer的内容功能
 */

import {
  BaseNode,
  // AnimationProps,
  // InteractionProps,
  // ResponsiveProps,
} from "./BaseNode";

// 文本节点 (来自Framer)
export interface TextNode extends BaseNode {
  type: "TEXT";
  name: string;
  parentId: string;

  // 文本内容
  textContent: {
    characters: string;
    html?: string;
    markdown?: string;
  };

  // 文本样式
  textStyle: {
    fontFamily: string;
    fontWeight: number;
    fontSize: number;
    lineHeightPx: number;
    letterSpacing: number;
    textAlignHorizontal: "LEFT" | "CENTER" | "RIGHT" | "JUSTIFIED";
    textAlignVertical: "TOP" | "CENTER" | "BOTTOM";
    textCase: "ORIGINAL" | "UPPER" | "LOWER" | "TITLE";
    textDecoration: "NONE" | "UNDERLINE" | "STRIKETHROUGH";
    textAutoResize: "WIDTH_AND_HEIGHT" | "HEIGHT" | "NONE";
  };

  // 文本特定属性
  textProperties: {
    paragraphSpacing: number;
    paragraphIndent: number;
    listSpacing: number;
    hangingPunctuation: boolean;
    hangingList: boolean;
    linkTextColor?: string;
    linkTextDecoration?: "NONE" | "UNDERLINE";
  };

  // 文本样式引用
  textStyleId?: string;

  // 字符样式覆盖
  characterStyleOverrides: number[];
  styleOverrideTable: Record<string, any>;

  // 线段类型
  lineTypes: ("NONE" | "ORDERED" | "UNORDERED")[];
  lineIndentations: number[];

  // 约束
  constraints: {
    horizontal: "LEFT" | "CENTER" | "RIGHT" | "LEFT_RIGHT" | "SCALE";
    vertical: "TOP" | "CENTER" | "BOTTOM" | "TOP_BOTTOM" | "SCALE";
  };

  // 布局尺寸
  layoutSizing: {
    horizontal: "FIXED" | "HUG" | "FILL";
    vertical: "FIXED" | "HUG" | "FILL";
  };
}

// 图片节点 (来自Framer)
export interface ImageNode extends BaseNode {
  type: "IMAGE";
  name: string;
  parentId: string;

  // 图片内容
  imageContent: {
    fillType: "IMAGE" | "VIDEO" | "AUDIO";
    imageRef?: string;
    videoRef?: string;
    audioRef?: string;
    imageResize: "FILL" | "FIT" | "COVER" | "CONTAIN";
    intrinsicWidth?: number;
    intrinsicHeight?: number;
    aspectRatio?: number;
  };

  // 图片属性
  imageProperties: {
    imageRendering: "AUTO" | "PIXELATED";
    imageFilters?: Array<{
      type:
        | "BLUR"
        | "BRIGHTNESS"
        | "CONTRAST"
        | "GRAYSCALE"
        | "HUE_ROTATE"
        | "INVERT"
        | "SATURATE"
        | "SEPIA";
      value: number;
    }>;
  };

  // // 约束
  // constraints: {
  //   horizontal: "LEFT" | "CENTER" | "RIGHT" | "LEFT_RIGHT" | "SCALE";
  //   vertical: "TOP" | "CENTER" | "BOTTOM" | "TOP_BOTTOM" | "SCALE";
  // };

  // // 布局尺寸
  // layoutSizing: {
  //   horizontal: "FIXED" | "HUG" | "FILL";
  //   vertical: "FIXED" | "HUG" | "FILL";
  // };
}

// // 视频节点 (来自Framer)
// export interface VideoNode extends BaseNode {
//   type: "VIDEO";
//   name: string;
//   parentId: string;

//   // 视频内容
//   videoContent: {
//     videoRef: string;
//     posterImageRef?: string;
//     intrinsicWidth: number;
//     intrinsicHeight: number;
//     aspectRatio: number;
//   };

//   // 视频属性
//   videoProperties: {
//     autoplay: boolean;
//     loop: boolean;
//     muted: boolean;
//     controls: boolean;
//     preload: "NONE" | "METADATA" | "AUTO";
//     playbackRate: number;
//     currentTime: number;
//     duration: number;
//   };

//   // 视频事件
//   videoEvents?: {
//     onPlay?: string;
//     onPause?: string;
//     onEnded?: string;
//     onTimeUpdate?: string;
//     onVolumeChange?: string;
//   };

//   // 约束
//   constraints: {
//     horizontal: "LEFT" | "CENTER" | "RIGHT" | "LEFT_RIGHT" | "SCALE";
//     vertical: "TOP" | "CENTER" | "BOTTOM" | "TOP_BOTTOM" | "SCALE";
//   };

//   // 布局尺寸
//   layoutSizing: {
//     horizontal: "FIXED" | "HUG" | "FILL";
//     vertical: "FIXED" | "HUG" | "FILL";
//   };
// }

// // 音频节点 (来自Framer)
// export interface AudioNode extends BaseNode {
//   type: "AUDIO";
//   name: string;
//   parentId: string;

//   // 音频内容
//   audioContent: {
//     audioRef: string;
//     intrinsicWidth: number;
//     intrinsicHeight: number;
//   };

//   // 音频属性
//   audioProperties: {
//     autoplay: boolean;
//     loop: boolean;
//     muted: boolean;
//     controls: boolean;
//     preload: "NONE" | "METADATA" | "AUTO";
//     playbackRate: number;
//     currentTime: number;
//     duration: number;
//     volume: number;
//   };

//   // 音频事件
//   audioEvents?: {
//     onPlay?: string;
//     onPause?: string;
//     onEnded?: string;
//     onTimeUpdate?: string;
//     onVolumeChange?: string;
//   };

//   // 约束
//   constraints: {
//     horizontal: "LEFT" | "CENTER" | "RIGHT" | "LEFT_RIGHT" | "SCALE";
//     vertical: "TOP" | "CENTER" | "BOTTOM" | "TOP_BOTTOM" | "SCALE";
//   };

//   // 布局尺寸
//   layoutSizing: {
//     horizontal: "FIXED" | "HUG" | "FILL";
//     vertical: "FIXED" | "HUG" | "FILL";
//   };
// }

// // 形状节点 (来自Figma)
// export interface ShapeNode extends BaseNode {
//   type: "SHAPE";
//   name: string;
//   parentId: string;

//   // 形状类型
//   shapeType: "RECTANGLE" | "ELLIPSE" | "POLYGON" | "STAR" | "VECTOR";

//   // 形状属性
//   shapeProperties: {
//     // 矩形属性
//     cornerRadius?: number;
//     cornerSmoothing?: number;

//     // 多边形属性
//     pointCount?: number;
//     innerRadius?: number;

//     // 星形属性
//     starPointCount?: number;
//     starInnerRadius?: number;

//     // 矢量属性
//     vectorPaths?: Array<{
//       windingRule: "NONZERO" | "EVENODD";
//       data: string;
//     }>;
//   };

//   // 约束
//   constraints: {
//     horizontal: "LEFT" | "CENTER" | "RIGHT" | "LEFT_RIGHT" | "SCALE";
//     vertical: "TOP" | "CENTER" | "BOTTOM" | "TOP_BOTTOM" | "SCALE";
//   };

//   // 布局尺寸
//   layoutSizing: {
//     horizontal: "FIXED" | "HUG" | "FILL";
//     vertical: "FIXED" | "HUG" | "FILL";
//   };
// }

// // 图标节点 (来自Framer)
// export interface IconNode extends BaseNode {
//   type: "ICON";
//   name: string;
//   parentId: string;

//   // 图标内容
//   iconContent: {
//     iconName: string;
//     iconFamily: string;
//     iconWeight: "LIGHT" | "REGULAR" | "BOLD" | "FILLED" | "OUTLINED";
//     iconSize: number;
//   };

//   // 图标属性
//   iconProperties: {
//     iconColor?: string;
//     iconStrokeWidth?: number;
//     iconFill?: boolean;
//     iconStroke?: boolean;
//   };

//   // 约束
//   constraints: {
//     horizontal: "LEFT" | "CENTER" | "RIGHT" | "LEFT_RIGHT" | "SCALE";
//     vertical: "TOP" | "CENTER" | "BOTTOM" | "TOP_BOTTOM" | "SCALE";
//   };

//   // 布局尺寸
//   layoutSizing: {
//     horizontal: "FIXED" | "HUG" | "FILL";
//     vertical: "FIXED" | "HUG" | "FILL";
//   };
// }

// // 路径节点 (来自Framer)
// export interface PathNode extends BaseNode {
//   type: "PATH";
//   name: string;
//   parentId: string;

//   // 路径内容
//   pathContent: {
//     pathData: string;
//     windingRule: "NONZERO" | "EVENODD";
//     fillRule: "NONZERO" | "EVENODD";
//   };

//   // 路径属性
//   pathProperties: {
//     strokeCap:
//       | "NONE"
//       | "ROUND"
//       | "SQUARE"
//       | "ARROW_LINES"
//       | "ARROW_LINES_CIRCLE";
//     strokeJoin: "MITER" | "BEVEL" | "ROUND";
//     strokeMiterLimit?: number;
//     strokeDasharray?: number[];
//     strokeDashoffset?: number;
//   };

//   // 约束
//   constraints: {
//     horizontal: "LEFT" | "CENTER" | "RIGHT" | "LEFT_RIGHT" | "SCALE";
//     vertical: "TOP" | "CENTER" | "BOTTOM" | "TOP_BOTTOM" | "SCALE";
//   };

//   // 布局尺寸
//   layoutSizing: {
//     horizontal: "FIXED" | "HUG" | "FILL";
//     vertical: "FIXED" | "HUG" | "FILL";
//   };
// }

// // 代码组件节点 (来自Framer)
// export interface CodeComponentNode extends BaseNode {
//   type: "CODE_COMPONENT";
//   name: string;
//   parentId: string;

//   // 代码组件内容
//   codeComponentContent: {
//     componentIdentifier: string;
//     componentPath: string;
//     componentName: string;
//   };

//   // 组件属性
//   componentProperties: Record<string, any>;

//   // 组件事件
//   componentEvents?: Record<string, string>;

//   // 约束
//   constraints: {
//     horizontal: "LEFT" | "CENTER" | "RIGHT" | "LEFT_RIGHT" | "SCALE";
//     vertical: "TOP" | "CENTER" | "BOTTOM" | "TOP_BOTTOM" | "SCALE";
//   };

//   // 布局尺寸
//   layoutSizing: {
//     horizontal: "FIXED" | "HUG" | "FILL";
//     vertical: "FIXED" | "HUG" | "FILL";
//   };
// }
