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

type _ChildNode = FrameNode | RichTextNode | CodeComponentNode;

interface FrameNode {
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
  // replicaInfo?: {
  //   master?: string;
  //   overrides?: Record<string, any>;
  // };

  // position
  position?: "absolute" | "relative" | "fixed" | "sticky";
  positionStickyTop?: number;
  top?: number | null;
  left?: number | null;
  bottom?: number | null;
  right?: number | null;
  zIndex?: number;

  centerAnchorX?: number;
  centerAnchorY?: number;

  // size
  widthType?: number; // 0-fixed, 1-relative, 2-fit-content, 3-fill
  heightType?: number; // 0-fixed, 1-relative, 2-fit-content, 3-fill, 4-viewport
  // widthType?: "fixed" | "relative" | "fill" | "fit-content";
  // heightType?: "fixed" | "relative" | "fill" | "fit-content" | "viewport";

  width?: number;
  height?: number;
  minWidth?: number;
  maxWidth?: number;
  minHeight?: number;
  maxHeight?: number;
  viewportHeight?: number;
  constraintsLocked?: boolean;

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
  gridColumnCount?: number | 'auto-fill';
  // gridColumnCount?:
  gridAlignment?: "start" | "center" | "end";
  gridColumnWidthType?: "minmax" | "fixed";
  gridColumnWidth?: number; // fixed
  gridColumnMinWidth?: number; // minmax
  gridRowHeightType?: "fixed" | "auto" | "fit";
  gridRowHeight?: number; // fixed

  gridItemFillCellWidth?: boolean;
  gridItemFillCellHeight?: boolean;
  gridItemHorizontalAlignment?: "center";
  gridItemVerticalAlignment?: "center";
  gridItemColumnSpan?: number;
  gridItemRowSpan?: number;

  // padding
  padding?: number;
  paddingPerSide?: boolean;
  paddingTop?: number;
  paddingRight?: number;
  paddingBottom?: number;
  paddingLeft?: number;

  // styles
  opacity?: number;
  visible?: boolean;
  rotation?: number;
  overflow?: "hidden" | "visible" | "scroll";
  boxShadows?: BoxShadow[];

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
  blendingMode?: "multiply";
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

  // link
  link?: WebPageLink;
  linkOpenInNewTab?: boolean;

  replicaInfo?: {
    master?: string;
    overrides?: Record<string, _ChildNode | { _deleted: string[] }>;
  };

  children?: _ChildNode[];

  dataIdentifier?: string;
  codeOverrideEnabled?: boolean;

  //   centerAnchorX?: 0.4785714285714288;
  //   centerAnchorY?: 0.36644093303235536;

  //   collectionFilters?: {
  //     filters?: [];
  //   };
  //   collectionFiltersOperator?: "all";
  //   collectionReverse?: false;
  //   constraintsLocked?: true;
}

interface WebPageLink {
  type: "webPage";
  webPageId: string;
  pathVariables?: Record<string, any>;
}
