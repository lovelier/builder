interface PositionProps {
  // position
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
}

interface SizeProps {
  // size
  widthType?: number; // 0-fixed, 1-relative, 2-fit-content, 3-fill
  heightType?: number; // 0-fixed, 1-relative, 2-fit-content, 3-fill, 4-viewport

  width?: number;
  height?: number;
  minWidth?: number | string;
  maxWidth?: number | string;
  minHeight?: number | string;
  maxHeight?: number | string;

  gridItemColumnSpan?: number | "all";
  gridItemRowSpan?: number | "all";

  gridItemFillCellWidth?: boolean;
  gridItemFillCellHeight?: boolean;
  gridItemHorizontalAlignment?: "start" | "center" | "end";
  gridItemVerticalAlignment?: "start" | "center" | "end";
}

interface StyleProps {
  opacity?: number;
  visible?: boolean;
  boxShadows?: BoxShadow[];

  overflow?: "hidden" | "visible" | "auto";
  overflowX?: "hidden" | "auto";
  overflowY?: "hidden" | "auto";
  pointerEvents?: "none";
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
  borderPerSide?: false;
  borderTop?: number;
  borderRight?: number;
  borderBottom?: number;
  borderLeft?: number;
}

interface LayoutProps {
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

  children?: _ChildNode[];
}

interface WebPageLink {
  type: "webPage";
  webPageId: string;
  pathVariables?: Record<string, any>;
}
