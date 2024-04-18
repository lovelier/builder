"use client";

// import usePageStore from "@/store/page-store";
// import AppEditor from "../../editors/app-editor";
import useProjectStore from "@/store/project";
import { CSSProperties, FunctionComponent } from "react";

const getPositionStyle = (node: PositionProps): CSSProperties => {
  const style: CSSProperties = {};
  style.position = node.position ?? "relative";
  if (node.zIndex) style.zIndex = node.zIndex;
  return style;
};

const getLayoutStyle = (node: LayoutProps): CSSProperties => {
  const style: CSSProperties = {};
  if (node.layout) {
    if (node.layout == "stack") {
      style.display = "flex";

      style.flexDirection =
        node.stackDirection == "horizontal" ? "row" : "column";
      if (node.stackWrapEnabled) {
        style.flexWrap = "wrap";
      }

      style.alignContent = style.alignItems =
        node.stackAlignment == "start"
          ? "flex-start"
          : node.stackAlignment == "end"
          ? "flex-end"
          : "center";
      style.justifyContent =
        node.stackDistribution == "start"
          ? "flex-start"
          : node.stackDistribution == "end"
          ? "flex-end"
          : node.stackDistribution ?? "flex-start";
    } else if (node.layout == "grid") {
      style.display = "grid";
      style.gridTemplateColumns = `repeat(${node.gridColumnCount}, ${
        node.gridColumnWidthType == "minmax"
          ? "minmax(" + node.gridColumnMinWidth + "px, 1fr)"
          : node.gridColumnWidth + "px"
      })`;
      style.gridAutoRows =
        node.gridRowHeightType == "fixed"
          ? `${node.gridRowHeight}px`
          : node.gridRowHeightType == "auto"
          ? "minmax(0px, 1fr)"
          : "min-content";
      if (node.gridColumnCount != "auto-fill") {
        style.gridTemplateRows = `repeat(${node.gridRowCount}, ${style.gridAutoRows})`;
      }
      style.justifyContent = node.gridAlignment ?? "center";
    }
    if (node.gap) style.gap = node.gap;
    if (node.paddingPerSide) {
      if (node.paddingLeft) style.paddingLeft = node.paddingLeft;
      if (node.paddingRight) style.paddingRight = node.paddingRight;
      if (node.paddingTop) style.paddingTop = node.paddingTop;
      if (node.paddingBottom) style.paddingBottom = node.paddingBottom;
    } else {
      if (node.padding) style.padding = node.padding;
    }
  } else {
    style.display = "block";
  }
  style.flex = "0 0 auto";

  return style;
};

const getSizeStyle = (node: SizeProps): CSSProperties => {
  const style: CSSProperties = {};

  if (node.widthType == 1 || node.widthType == 3) {
    style.width = `${node.width! * 100}%`;
  } else if (node.widthType == 2) {
    style.width = "auto";
  } else {
    style.width = node.width;
  }
  if (node.heightType == 1 || node.heightType == 3) {
    style.height = `${node.height! * 100}%`;
  } else if (node.heightType == 2) {
    style.height = "auto"; //"min-content";
  } else if (node.heightType == 4) {
    style.height = `${node.height! * 100}vh`;
  } else {
    style.height = node.height;
  }

  if (node.gridItemColumnSpan) {
    if (node.gridItemColumnSpan == "all") {
      style.gridColumn = "1 / -1";
    } else if (node.gridItemColumnSpan > 1) {
      style.gridColumn = `auto / span ${node.gridItemColumnSpan}`;
    }
  }
  if (node.gridItemRowSpan) {
    if (node.gridItemRowSpan == "all") {
      style.gridRow = "1 / -1";
    } else if (node.gridItemRowSpan > 1) {
      style.gridRow = `auto / span ${node.gridItemRowSpan}`;
    }
  }

  return style;
};

const getStylesStyle = (node: StyleProps): CSSProperties => {
  const style: CSSProperties = {};

  style.userSelect = "none";
  if (node.overflow) style.overflow = node.overflow;
  if (node.opacity && node.opacity < 1) style.opacity = node.opacity;

  // if (node.fillEnabled) {
  if (node.fillType == "radial-gradient") {
    const gradient = node.fillRadialGradient!;
    style.background = `radial-gradient(${gradient.widthFactor! * 100}% ${
      gradient.heightFactor! * 100
    }% at ${gradient.centerAnchorX! * 100}% ${
      gradient.centerAnchorY! * 100
    }%, ${gradient.stops
      ?.map((stop) => `${stop.value} ${stop.position! * 100}%`)
      .join(",")})`;
  } else if (node.fillType == "conic-gradient") {
    const gradient = node.fillConicGradient!;
    style.background = `conic-gradient(from ${gradient.angle}deg at ${
      gradient.centerAnchorX! * 100
    }% ${gradient.centerAnchorY! * 100}%,${gradient.stops
      ?.map((stop) => `${stop.value} ${stop.position! * 360}deg`)
      .join(",")})`;
  } else if (node.fillType == "color") {
    style.backgroundColor = node.fillColor;
  } else if (node.fillColor) {
    style.backgroundColor = node.fillColor;
  }
  // }

  // borderRadius
  if (node.radiusPerCorner) {
    style.borderTopLeftRadius = node.radiusTopLeft;
    style.borderTopRightRadius = node.radiusTopRight;
    style.borderBottomLeftRadius = node.radiusBottomLeft;
    style.borderBottomRightRadius = node.radiusBottomRight;
  } else {
    style.borderRadius = node.radius;
  }

  // border
  if (node.borderEnabled) {
    style.borderStyle = node.borderStyle;
    style.borderColor = node.borderColor;
    if (node.borderPerSide) {
      style.borderTopWidth = node.borderTop;
      style.borderLeftWidth = node.borderLeft;
      style.borderRightWidth = node.borderRight;
      style.borderBottomWidth = node.borderBottom;
    } else {
      style.borderWidth = node.borderWidth;
    }
  }

  return style;
};

const getTransformStyle = (node: TransformProps): CSSProperties => {
  const style: CSSProperties = {};
  return style;
};

const getCursorStyle = (node: CursorProps): CSSProperties => {
  const style: CSSProperties = {};
  return style;
};

const getTextStyle = (node: TextProps): CSSProperties => {
  const style: CSSProperties = {
    ...({
      "--framer-paragraph-spacing": node.paragraphSpacing,
    } as CSSProperties),
  };

  if (node.shadows) {
    style.textShadow = node.shadows
      .map(
        (shadow) =>
          `${shadow.color} ${shadow.x}px ${shadow.y}px ${shadow.blur}px`
      )
      .join(",");
  }

  return style;
};

const getRichTextStyle = (node: RichTextNode): CSSProperties => {
  const style: CSSProperties = {
    ...getPositionStyle(node),
    // ...getLayoutStyle(node),
    ...getSizeStyle(node),
    ...getStylesStyle(node),
    ...getTransformStyle(node),
    ...getCursorStyle(node),
    ...getTextStyle(node),
  };

  // default
  style.display = "flex";
  style.flexDirection = "column";
  style.justifyContent = "flex-start";
  style.flexShrink = 0;
  style.whiteSpace = node.widthType == 2 ? "pre" : "pre-wrap";
  if (node.widthType != 2) {
    style.overflowWrap = "break-word";
    style.wordBreak = "break-word";
  }

  return style;
};
const getFrameStyle = (node: FrameNode): CSSProperties => {
  const style: CSSProperties = {
    ...getPositionStyle(node),
    ...getLayoutStyle(node),
    ...getSizeStyle(node),
    ...getStylesStyle(node),
    ...getTransformStyle(node),
    ...getCursorStyle(node),
  };

  return style;
};

const FrameView: FunctionComponent<{ node: FrameNode }> = ({ node }) => {
  console.log(node);

  const style = getFrameStyle(node);

  return (
    <div style={style}>
      {node.children?.map((item) => {
        if (item.__class == "RichTextNode") {
          return <RichTextView key={item.id} node={item} />;
        }
        return <FrameView key={item.id} node={item} />;
      })}
    </div>
  );
};

const RichTextView: FunctionComponent<{ node: RichTextNode }> = ({ node }) => {
  const style = getRichTextStyle(node);
  return (
    <div
      style={style}
      className="RichTextContainer"
      dangerouslySetInnerHTML={{ __html: node.html ?? "" }}
    ></div>
  );
};

const BreakpointView: FunctionComponent<{ node: FrameNode }> = ({ node }) => {
  return (
    <div className="relative scale-[.25]">
      <header
        className="absolute w-full flex items-center min-h-8 rounded-xl p-3 text-[#0099ff] bg-[#0099ff19] will-change-transform font-semibold"
        style={{
          transform: "translateX(0px) translateY(-100%) translateY(-12px)",
        }}
      >
        <div className="">header</div>
      </header>
      <FrameView node={node} />
    </div>
  );
};

export default function EditorPage() {
  // return <AppEditor />;
  const pages = useProjectStore((state) => state.pages);
  const page = pages[0].children[0];

  return (
    <div className="flex items-center justify-center h-full scale-75">
      <BreakpointView node={page} />
    </div>
  );
}
