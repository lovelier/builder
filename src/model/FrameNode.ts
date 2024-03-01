interface BoxShadow {
  id: string;
  type: "box" | "realistic";
  inset: boolean; // "outside" | "inside";
  color: string;
  x: number;
  y: number;
  blur: number;
  spread: number;
  diffusion: number;
  focus: number;
}

interface LinearGradient {
  alpha: number;
  angle: number;
  stops: GradientColorStop[];
}

interface RadialGradient {
  alpha: number;
  widthFactor: number;
  heightFactor: number;
  centerAnchorX: number;
  centerAnchorY: number;
  stops: GradientColorStop[];
}

interface ConicGradient {
  alpha: number;
  angle: number;
  centerAnchorX: number;
  centerAnchorY: number;
  stops: GradientColorStop[];
}

interface GradientColorStop {
  id: string;
  value: string;
  position: number;
}

interface FrameNode {
  id: string;
  name: string;
  parentId: string;
  isMaster: boolean;
  isVariant: boolean;
  isBreakpoint: boolean;

  // position
  position: "absolute" | "relative" | "fixed" | "sticky";
  positionStickyTop: number;
  top: number;
  left: number;
  bottom: number;
  right: number;
  zIndex: number;

  // size
  widthType: "fixed" | "relative" | "fill" | "fit-content";
  heightType: "fixed" | "relative" | "fill" | "fit-content" | "viewport";
  width: number;
  height: number;
  minWidth: number;
  maxWidth: number;
  minHeight: number;
  maxHeight: number;
  viewportHeight: number;

  // layout
  layout: "stack" | "grid";
  stackAlignment: "start" | "center" | "end";
  stackDirection: "horizontal" | "vertical";
  stackDistribution:
    | "start"
    | "center"
    | "end"
    | "space-between"
    | "space-around"
    | "space-evenly";
  stackWrapEnabled: boolean;
  gap: number;

  // padding
  padding: number;
  paddingPerSide: boolean;
  paddingTop: number;
  paddingRight: number;
  paddingBottom: number;
  paddingLeft: number;

  // styles
  opacity: number;
  visible: boolean;
  rotation: number;
  overflow: "hidden" | "visible" | "scroll";
  boxShadows: BoxShadow[];

  // fill
  fillEnabled: false;
  fillType:
    | "solid"
    | "linear-gradient"
    | "radial-gradient"
    | "conic-gradient"
    | "image";
  fillColor: string;
  // fillImage: {
  //   type: "variableReference";
  //   id: "t0smGGcfp";
  //   providerId: "mWMkBh0uB";
  // };
  fillConicGradient: ConicGradient;
  fillLinearGradient: LinearGradient;
  fillRadialGradient: RadialGradient;

  // radius
  radius: number;
  radiusPerCorner: boolean;
  radiusTopLeft: number;
  radiusTopRight: number;
  radiusBottomRight: number;
  radiusBottomLeft: number;

  // border
  borderEnabled: boolean;
  borderColor: string;
  borderStyle: "solid" | "dashed" | "dotted" | "double";
  borderWidth: number;
  borderPerSide: false;
  borderTop: number;
  borderRight: number;
  borderBottom: number;
  borderLeft: number;

  children: (FrameNode | RichTextNode)[];

  // codeOverrideEnabled: false;

  //   centerAnchorX: 0.4785714285714288;
  //   centerAnchorY: 0.36644093303235536;

  //   collectionFilters: {
  //     filters: [];
  //   };
  //   collectionFiltersOperator: "all";
  //   collectionReverse: false;
  //   constraintsLocked: true;
}
