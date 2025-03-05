type NodePositionAttribute = "absolute" | "relative" | "fixed" | "sticky";

interface PositionProps {
  // position
  position?: NodePositionAttribute;

  top?: number | null;
  left?: number | null;
  right?: number | null;
  bottom?: number | null;

  centerAnchorX?: number;
  centerAnchorY?: number;
  constraintsLocked?: boolean;
  positionStickyTop?: number;

  zIndex?: number;
}

type NodeGridItemHorizontalAlignment = "start" | "center" | "end";
type NodeGridItemVerticalAlignment = "start" | "center" | "end";

interface SizeProps {
  aspectRatio?: number;

  width?: number;
  height?: number;
  widthType?: number; // 0-fixed, 1-relative, 2-fit-content, 3-fill
  heightType?: number; // 0-fixed, 1-relative, 2-fit-content, 3-fill, 4-viewport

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
  gridItemHorizontalAlignment?: NodeGridItemHorizontalAlignment;
  gridItemVerticalAlignment?: NodeGridItemVerticalAlignment;
}

interface StyleProps {
  opacity?: number;
  visible?: boolean;
  boxShadows?: BoxShadow[];

  overflow?: "hidden" | "visible" | "auto";
  overflowX?: "hidden" | "auto";
  overflowY?: "hidden" | "auto";
  pointerEvents?: "none" | "auto";
  imageRendering?: "auto" | "pixelated";
  draggable?: boolean;
  hideScrollbars?: boolean;
  userSelect?: "none" | "auto";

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

  // fill
  fillEnabled?: boolean;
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
  fillConicGradient?: ConicGradient;
  fillLinearGradient?: LinearGradient;
  fillRadialGradient?: RadialGradient;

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
}

type NodeLayoutType = "stack" | "grid";
type NodeLayoutStackAlignment = "start" | "center" | "end";
type NodeLayoutStackDirection = "horizontal" | "vertical";
type NodeLayoutStackDistribution =
  | "start"
  | "center"
  | "end"
  | "space-between"
  | "space-around"
  | "space-evenly";

interface LayoutProps {
  // layout
  layout?: NodeLayoutType;
  gap?: number;

  // stack
  stackAlignment?: NodeLayoutStackAlignment;
  stackDirection?: NodeLayoutStackDirection;
  stackDistribution?: NodeLayoutStackDistribution;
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

interface TransformProps {
  scale?: number;
  skewX?: number;
  skewY?: number;
  rotate3d?: boolean;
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

interface CursorProps {
  customCursorFollow?: boolean;
  customCursorType?: "component";
}

interface AccessibilityProps {
  tabIndex?: number;
  htmlTag?: string;
  ariaLabel?: string;
}

interface ScrollSectionProps {
  elementId?: string;
  scrollMarginTop?: number;
  scrollTargetEnabled?: boolean;
}

interface EffectProps {
  styleAppearEffectEnabled?: boolean;
  styleAppearEffectThreshold?: number;
  styleAppearEffectAnimateOnce?: boolean;
  styleAppearEffectOpacity?: number;
  styleAppearEffectX?: number;
  styleAppearEffectY?: number;
  styleAppearEffectScale?: number;
  styleAppearEffectTransition?: EffectTransition;
  styleAppearEffectRotate?: number;
  styleAppearEffectRotateX?: number;
  styleAppearEffectRotateY?: number;
  styleAppearEffectPerspective?: number;
  styleAppearEffectLocked?: boolean;
  styleAppearEffectTrigger?: "onMount" | "onInView";

  //
  enterEffectEnabled?: boolean;
  enterEffectOpacity?: number;
  enterEffectX?: number;
  enterEffectY?: number;
  enterEffectScale?: number;
  enterEffectTransition?: EffectTransition;
  enterEffectRotate?: number;
  enterEffectRotateX?: number;
  enterEffectRotateY?: number;
  enterEffectPerspective?: number;

  //
  exitEffectEnabled?: boolean;
  exitEffectOpacity?: number;
  exitEffectX?: number;
  exitEffectY?: number;
  exitEffectScale?: number;
  exitEffectRotate?: number;
  exitEffectRotateX?: number;
  exitEffectRotateY?: number;
  exitEffectPerspective?: number;
  exitEffectTransition?: EffectTransition;

  // hover
  whileHoverEnabled?: boolean;
  whileHoverOpacity?: number;
  whileHoverRotate?: number;
  whileHoverRotate3d?: boolean;
  whileHoverRotateX?: number;
  whileHoverRotateY?: number;
  whileHoverScale?: number;
  whileHoverSkewX?: number;
  whileHoverSkewY?: number;
  whileHoverTransition?: EffectTransition;
  whileHoverX?: number;
  whileHoverY?: number;

  // loop
  loopEffectEnabled?: boolean;
  loopEffectOpacity?: number;
  loopEffectRepeatDelay?: number;
  loopEffectRepeatType?: "loop";
  loopEffectRotate?: number;
  loopEffectRotate3d?: boolean;
  loopEffectRotateX?: number;
  loopEffectRotateY?: number;
  loopEffectScale?: number;
  loopEffectSkewX?: number;
  loopEffectSkewY?: number;
  loopEffectTransition?: EffectTransition;
  loopEffectX?: number;
  loopEffectY?: number;
}

interface EffectTransition {
  type: "spring" | "tween";
  ease: number[];
  duration: number;
  delay: number;
  stiffness: number;
  damping: number;
  mass: number;
}

interface BoxShadow {
  __class?: string;
  id?: string;
  type?: "box" | "realistic";
  inset?: boolean; // "outside" | "inside";
  color?: string;
  x?: number;
  y?: number;
  blur?: number;
  spread?: number;
  diffusion?: number;
  focus?: number;
}

interface LinearGradient {
  __class?: string;
  alpha?: number;
  angle?: number;
  stops?: GradientColorStop[];
}

interface RadialGradient {
  __class?: string;
  alpha?: number;
  widthFactor?: number;
  heightFactor?: number;
  centerAnchorX?: number;
  centerAnchorY?: number;
  stops?: GradientColorStop[];
}

interface ConicGradient {
  __class?: string;
  alpha?: number;
  angle?: number;
  centerAnchorX?: number;
  centerAnchorY?: number;
  stops?: GradientColorStop[];
}

interface GradientColorStop {
  __class?: string;
  id?: string;
  value?: string;
  position?: number;
}

interface PreviewSettings {
  __class?: string;
  responsive?: boolean;
  touch?: boolean;
}

interface VariantTransition {
  type?: string;
  ease?: number[];
  duration?: number;
  delay?: number;
  stiffness?: number;
  damping?: number;
  mass?: number;
}

type FrameNode = _FrameNode &
  PositionProps &
  SizeProps &
  EffectProps &
  LayoutProps &
  StyleProps &
  TransformProps &
  CursorProps &
  ScrollSectionProps &
  AccessibilityProps;

type _ChildNode = FrameNode | RichTextNode | CodeComponentNode;

interface _FrameNode {
  __class?: string;
  id?: string;
  name?: string;
  parentid?: string;
  originalid?: string;
  isMaster?: boolean;
  isVariant?: boolean;
  isBreakpoint?: boolean;

  duplicatedFrom?: string[];
  previewSettings?: PreviewSettings;
  variantTransition?: VariantTransition;

  viewportHeight?: number;

  //
  pageEffects?: Record<string, any>;

  // link
  link?: WebPageLink;
  linkOpenInNewTab?: boolean;

  replicaInfo?: {
    master?: string;
    overrides?: Record<string, _ChildNode | { _deleted: string[] }>;
  };

  dataIdentifier?: string;
  codeOverrideEnabled?: boolean;

  exportOptions?: any;

  children?: string[];
  // children?: _ChildNode[];
  // _children?: string[];
}

interface WebPageLink {
  type: "webPage";
  webPageId: string;
  pathVariables?: Record<string, any>;
}
