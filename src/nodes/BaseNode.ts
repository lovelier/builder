/**
 * 基础节点接口 - 结合Figma和Framer的优势
 * 采用Figma的简洁结构 + Framer的丰富功能
 */

// 基础位置属性
export interface PositionProps {
  position?: "absolute" | "relative" | "fixed" | "sticky";

  top?: number | null;
  left?: number | null;
  right?: number | null;
  bottom?: number | null;

  centerAnchorX?: number;
  centerAnchorY?: number;
  constraintsLocked?: boolean;
  positionStickyTop?: number;

  zIndex?: number;

  // x: number;
  // y: number;
  // width: number;
  // height: number;
  // constraints?: {
  //   horizontal: "LEFT" | "CENTER" | "RIGHT" | "LEFT_RIGHT" | "SCALE";
  //   vertical: "TOP" | "CENTER" | "BOTTOM" | "TOP_BOTTOM" | "SCALE";
  // };
}

// 基础尺寸属性
export interface SizeProps {
  aspectRatio?: number;

  width?: number;
  height?: number;
  widthType?: "fixed" | "relative" | "fit-content" | "fill"; // 0-fixed, 1-relative, 2-fit-content, 3-fill
  heightType?: "fixed" | "relative" | "fit-content" | "fill" | "viewport"; // 0-fixed, 1-relative, 2-fit-content, 3-fill, 4-viewport

  minWidth?: string;
  maxWidth?: string;
  minHeight?: string;
  maxHeight?: string;

  intrinsicWidth?: number;
  intrinsicHeight?: number;

  gridItemColumnSpan?: number | "all";
  gridItemRowSpan?: number | "all";

  gridItemFillCellWidth?: boolean;
  gridItemFillCellHeight?: boolean;
  gridItemHorizontalAlignment?: "start" | "center" | "end";
  gridItemVerticalAlignment?: "start" | "center" | "end";
}

// 基础填充属性
export interface Fill {
  fillType?:
    | "color"
    | "linear-gradient"
    | "radial-gradient"
    | "conic-gradient"
    | "image";
  fillColor?: string;
  fillImage?: {
    type?: "variableReference";
    id?: string;
    providerId?: string;
  };
  fillImageResize?: "fill";
  fillConicGradient?: ConicGradient;
  fillLinearGradient?: LinearGradient;
  fillRadialGradient?: RadialGradient;
}

// 基础样式属性
export interface StyleProps {
  visible?: boolean;
  locked?: boolean;
  opacity?: number;

  overflow?: "hidden" | "visible" | "auto";
  overflowX?: "hidden" | "auto";
  overflowY?: "hidden" | "auto";

  // blendingMode
  blendingMode?:
    | "color"
    | "color-burn"
    | "color-dodge"
    | "darken"
    | "difference"
    | "exclusion"
    | "hard-light"
    | "hue"
    | "lighten"
    | "luminosity"
    | "multiply"
    | "normal"
    | "overlay"
    | "saturation"
    | "screen"
    | "soft-light";

  // fill
  fillEnabled?: boolean;
  fill?: Fill;

  // effect
  blur?: number;
  backgroundBlur?: number;
  brightness?: number;
  contrast?: number;
  grayscale?: number;
  hueRotate?: number;
  invert?: number;
  saturate?: number;
  sepia?: number;
  overscrollBehavior?: "contain";

  // radius
  radius?: number;
  radiusPerCorner?: boolean;
  radiusTopLeft?: number;
  radiusTopRight?: number;
  radiusBottomRight?: number;
  radiusBottomLeft?: number;

  // border
  borderEnabled?: boolean;
  borderColor?: string;
  borderStyle?: "solid" | "dashed" | "dotted" | "double";
  borderWidth?: number;
  borderPerSide?: boolean;
  borderTop?: number;
  borderRight?: number;
  borderBottom?: number;
  borderLeft?: number;

  // // stroke
  // effects?: Effect[];
}

// 布局属性
export interface LayoutProps {
  // layout
  layout?: "stack" | "grid";
  gap?: number;

  // stack
  stackAlignment?: "start" | "center" | "end";
  stackDirection?: "horizontal" | "vertical";
  stackDistribution?:
    | "start"
    | "center"
    | "end"
    | "space-between"
    | "space-around"
    | "space-evenly";
  stackWrapEnabled?: boolean;

  // grid
  gridRowCount?: number;
  gridColumnCount?: number | "auto-fill";
  // gridColumnCount?:
  gridAlignment?: "start" | "center" | "end";
  gridColumnWidthType?: "minmax" | "fixed";
  gridColumnWidth?: number; // fixed
  gridColumnMinWidth?: number; // minmax
  gridRowHeightType?: "fixed" | "auto" | "fit";
  gridRowHeight?: number; // fixed

  // padding
  padding?: number;
  paddingPerSide?: boolean;
  paddingTop?: number;
  paddingRight?: number;
  paddingBottom?: number;
  paddingLeft?: number;
}

// 变换属性
export interface TransformProps {
  scale?: number;
  skewX?: number;
  skewY?: number;
  // rotate3d?: boolean;
  rotation?: number;
  rotateX?: number;
  rotateY?: number;
  perspective?: number;
  translateZ?: number;
  transformOriginX?: number;
  transformOriginY?: number;
  backfaceVisibility?: boolean;
  transformStylePreserve3d?: boolean;
}

// // 动画属性 (来自Framer)
// export interface AnimationProps {
//   // 进入动画
//   enterEffectEnabled?: boolean;
//   enterEffectOpacity?: number;
//   enterEffectX?: number;
//   enterEffectY?: number;
//   enterEffectScale?: number;
//   enterEffectRotate?: number;
//   enterEffectTransition?: EffectTransition;

//   // 退出动画
//   exitEffectEnabled?: boolean;
//   exitEffectOpacity?: number;
//   exitEffectX?: number;
//   exitEffectY?: number;
//   exitEffectScale?: number;
//   exitEffectRotate?: number;
//   exitEffectTransition?: EffectTransition;

//   // 悬停效果
//   whileHoverEnabled?: boolean;
//   whileHoverOpacity?: number;
//   whileHoverScale?: number;
//   whileHoverRotate?: number;
//   whileHoverTransition?: EffectTransition;

//   // 循环动画
//   loopEffectEnabled?: boolean;
//   loopEffectOpacity?: number;
//   loopEffectScale?: number;
//   loopEffectRotate?: number;
//   loopEffectTransition?: EffectTransition;
// }

// // 交互属性 (来自Framer)
// export interface InteractionProps {
//   // 点击事件
//   onClick?: EventHandler;
//   onDoubleClick?: EventHandler;

//   // 鼠标事件
//   onMouseEnter?: EventHandler;
//   onMouseLeave?: EventHandler;
//   onMouseDown?: EventHandler;
//   onMouseUp?: EventHandler;

//   // 触摸事件
//   onTouchStart?: EventHandler;
//   onTouchEnd?: EventHandler;

//   // 键盘事件
//   onKeyDown?: EventHandler;
//   onKeyUp?: EventHandler;

//   // 焦点事件
//   onFocus?: EventHandler;
//   onBlur?: EventHandler;
// }

// // 响应式属性 (来自Framer)
// export interface ResponsiveProps {
//   // 断点设置
//   breakpoints?: {
//     mobile?: ResponsiveValue;
//     tablet?: ResponsiveValue;
//     desktop?: ResponsiveValue;
//   };

//   // 变体属性
//   variantProperties?: Record<string, string>;

//   // 响应式约束
//   responsiveConstraints?: {
//     horizontal: "LEFT" | "CENTER" | "RIGHT" | "LEFT_RIGHT" | "SCALE";
//     vertical: "TOP" | "CENTER" | "BOTTOM" | "TOP_BOTTOM" | "SCALE";
//   };
// }

export interface ContainerProps {
  children?: string[];
}

// // 描边类型
// export interface Stroke {
//   type:
//     | "SOLID"
//     | "GRADIENT_LINEAR"
//     | "GRADIENT_RADIAL"
//     | "GRADIENT_ANGULAR"
//     | "GRADIENT_DIAMOND";
//   color?: Color;
//   gradientStops?: GradientStop[];
//   gradientTransform?: number[][];
//   opacity?: number;
// }

// // 颜色类型
// export interface Color {
//   r: number;
//   g: number;
//   b: number;
//   a: number;
// }

// // 渐变停止点
// export interface GradientStop {
//   color: Color;
//   position: number;
// }

// // 效果类型
// export interface Effect {
//   type: "DROP_SHADOW" | "INNER_SHADOW" | "LAYER_BLUR" | "BACKGROUND_BLUR";
//   visible?: boolean;
//   color?: Color;
//   offset?: {
//     x: number;
//     y: number;
//   };
//   radius?: number;
//   spread?: number;
//   showShadowBehindNode?: boolean;
// }

// // 布局网格
// export interface LayoutGrid {
//   pattern: "COLUMNS" | "ROWS" | "GRID";
//   sectionSize?: number;
//   visible?: boolean;
//   color?: Color;
//   alignment?: "MIN" | "CENTER" | "MAX" | "STRETCH";
//   gutterSize?: number;
//   offset?: number;
//   count?: number;
// }

// // 效果过渡
// export interface EffectTransition {
//   type: "SPRING" | "TWEEN" | "EASE";
//   duration?: number;
//   delay?: number;
//   ease?: number[];
//   stiffness?: number;
//   damping?: number;
//   mass?: number;
// }

// // 事件处理器
// export interface EventHandler {
//   type: "VARIABLE_REFERENCE" | "FUNCTION_CALL" | "ANIMATION";
//   id?: string;
//   providerId?: string;
//   parameters?: Record<string, any>;
// }

// // 响应式值
// export interface ResponsiveValue {
//   width?: number;
//   height?: number;
//   x?: number;
//   y?: number;
//   visible?: boolean;
//   opacity?: number;
// }

export interface LinearGradient {
  alpha?: number;
  angle?: number;
  stops?: GradientColorStop[];
}

export interface RadialGradient {
  alpha?: number;
  widthFactor?: number;
  heightFactor?: number;
  centerAnchorX?: number;
  centerAnchorY?: number;
  stops?: GradientColorStop[];
}

export interface ConicGradient {
  alpha?: number;
  angle?: number;
  centerAnchorX?: number;
  centerAnchorY?: number;
  stops?: GradientColorStop[];
}

export interface GradientColorStop {
  value?: string;
  position?: number;
}

export type BaseNodeProps = PositionProps &
  StyleProps &
  LayoutProps &
  SizeProps &
  TransformProps &
  ContainerProps;
// 基础节点接口
export interface BaseNode extends BaseNodeProps {
  id: string;
  name: string;
  type: string;
  parentId: string;

  // // 基础属性
  // position: PositionProps;
  // style: StyleProps;
  // layout?: LayoutProps;
  // transform?: TransformProps;

  // // Framer增强属性
  // animation?: AnimationProps;
  // interaction?: InteractionProps;
  // responsive?: ResponsiveProps;

  // // 元数据
  // metadata?: {
  //   created?: number;
  //   updated?: number;
  //   version?: number;
  //   tags?: string[];
  //   description?: string;
  // };
}
export interface BreakpointNode extends BaseNode {
  type: "BREAKPOINT";
  originalId?: string;
  overrides?: Record<string, BaseNodeProps>;
}
