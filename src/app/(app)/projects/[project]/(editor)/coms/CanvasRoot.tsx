"use client";

import useDocumentStore from "@/store/document";
import useStudioStore from "@/store/studio";
import { Slot } from "@radix-ui/react-slot";
import { useDrag, useGesture, usePinch, useWheel } from "@use-gesture/react";
import React, {
  ForwardedRef,
  ReactNode,
  forwardRef,
  useEffect,
  useRef,
  useState,
} from "react";

import { CSSProperties, FunctionComponent } from "react";
import { shallow } from "zustand/shallow";
import { SelectionView } from "./SelectionBox";
import {
  AnyNode,
  TextNode,
  StyleProps,
  // TextProps,
  PositionProps,
  LayoutProps,
  SizeProps,
} from "@/nodes";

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
      style.flexWrap = node.stackWrapEnabled ? "wrap" : "nowrap";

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
            : (node.stackDistribution ?? "flex-start");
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

const getSizeStyle = (node: SizeProps, parent?: LayoutProps): CSSProperties => {
  const style: CSSProperties = {};
  if (node.aspectRatio) style.aspectRatio = node.aspectRatio;
  if (node.widthType == "relative") {
    style.width = `${node.width! * 100}%`;
  } else if (node.widthType == "fit-content") {
    style.width = "auto";
    // } else if (node.gridItemFillCellWidth) {
    //   style.width = "100%";
  } else if (node.widthType == "fill") {
    style.width = `${node.width! * 100}%`;
    // console.log("----------", node, parent);
    if (
      parent &&
      parent.layout == "stack" &&
      parent.stackDirection == "horizontal"
    ) {
      style.flex = `${node.width} 0 0px`;
    }
  } else {
    style.width = node.width;
  }

  if (node.heightType == "relative") {
    style.height = `${node.height! * 100}%`;
  } else if (node.heightType == "fit-content") {
    style.height = "auto"; //"min-content";
  } else if (node.heightType == "fill") {
    style.height = `${node.height! * 100}%`;
    if (
      parent &&
      parent.layout == "stack" &&
      parent.stackDirection == "vertical"
    ) {
      style.flex = `${node.height} 0 0px`;
    }
  } else if (node.heightType == "viewport") {
    style.height = `${node.height! * 100}vh`;
    // } else if (node.gridItemFillCellHeight) {
    //   style.height = "100%";
  } else {
    style.height = node.height;
  }

  if (node.minWidth) style.minWidth = node.minWidth;
  if (node.maxWidth) style.maxWidth = node.maxWidth;
  if (node.minHeight) style.minHeight = node.minHeight;
  if (node.maxHeight) style.maxHeight = node.maxHeight;

  // if (node.aspectRatio) {
  //   style.aspectRatio = node.aspectRatio;
  //   style.width = "1px";
  //   style.height = "auto";
  // }

  if (parent && parent.layout == "grid") {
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

    // // place-self
    // if (node.gridItemVerticalAlignment) {
    //   style.alignSelf = node.gridItemVerticalAlignment;
    //   if (node.gridItemFillCellWidth) style.width = "100%";
    // }
    // if (node.gridItemHorizontalAlignment) {
    //   style.justifySelf = node.gridItemHorizontalAlignment;
    //   if (node.gridItemFillCellHeight) style.height = "100%";
    // }
  }

  return style;
};

const getStylesStyle = (node: StyleProps): CSSProperties => {
  const style: CSSProperties = {};

  style.userSelect = "none";
  if (node.overflow || node.overflowX || node.overflowY) {
    style.overflowX = node.overflowX ?? node.overflow ?? "auto";
    style.overflowY = node.overflowY ?? node.overflow ?? "auto";
  }
  if (node.opacity && node.opacity < 1) style.opacity = node.opacity;

  if (node.fillEnabled != false && node.fill) {
    if (node.fill.fillType == "radial-gradient") {
      const gradient = node.fill.fillRadialGradient!;
      style.background = `radial-gradient(${gradient.widthFactor! * 100}% ${
        gradient.heightFactor! * 100
      }% at ${gradient.centerAnchorX! * 100}% ${
        gradient.centerAnchorY! * 100
      }%, ${gradient.stops
        ?.map((stop) => `${stop.value} ${stop.position! * 100}%`)
        .join(",")})`;
    } else if (node.fill.fillType == "conic-gradient") {
      const gradient = node.fill.fillConicGradient!;
      style.background = `conic-gradient(from ${gradient.angle}deg at ${
        gradient.centerAnchorX! * 100
      }% ${gradient.centerAnchorY! * 100}%,${gradient.stops
        ?.map((stop) => `${stop.value} ${stop.position! * 360}deg`)
        .join(",")})`;
    } else if (node.fill.fillType == "linear-gradient") {
    } else if (node.fill.fillType == "image") {
    } else if (node.fill.fillType == "color" || node.fill.fillColor) {
      style.backgroundColor = node.fill.fillColor;
    }
  }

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

  // blending
  if (node.blendingMode && node.blendingMode != "normal")
    style.mixBlendMode = node.blendingMode;

  // filter
  const filters: string[] = [];
  if (node.brightness) filters.push(`brightness(${node.brightness / 100})`);
  if (node.contrast) filters.push(`contrast(${node.contrast / 100})`);
  if (node.grayscale) filters.push(`grayscale(${node.grayscale / 100})`);
  if (node.hueRotate) filters.push(`hue-rotate(${node.hueRotate}deg)`);
  if (node.invert) filters.push(`invert(${node.invert / 100})`);
  if (node.saturate) filters.push(`saturate(${node.saturate / 100})`);
  if (node.sepia) filters.push(`sepia(${node.sepia / 100})`);
  if (node.blur) filters.push(`blur(${node.blur}px)`);
  if (filters.length > 0) style.filter = filters.join(" ");

  if (node.backgroundBlur)
    style.backdropFilter = `blur(${node.backgroundBlur}px)`;

  return style;
};

const getTransformStyle = (node: TransformProps): CSSProperties => {
  const style: CSSProperties = {};

  // transform
  const items: string[] = [];
  if (node.perspective) items.push(`perspective(${node.perspective}px)`);
  if (node.translateZ && node.translateZ != 0)
    items.push(`translateZ(${node.translateZ}px)`);
  if (node.scale && node.scale != 1) items.push(`scale(${node.scale})`);
  if (node.rotation && node.rotation != 0)
    items.push(`rotate(${node.rotation}deg)`);
  if (node.rotate3d == true) {
    if (node.rotateX && node.rotateX != 0)
      items.push(`rotateX(${node.rotateX}deg)`);
    if (node.rotateY && node.rotateY != 0)
      items.push(`rotateY(${node.rotateY}deg)`);
  }
  if (node.skewX && node.skewX != 0) items.push(`skewX(${node.skewX}deg)`);
  if (node.skewY && node.skewY != 0) items.push(`skewY(${node.skewY}deg)`);
  if (items.length > 0) style.transform = items.join(" ");

  if (node.backfaceVisibility == false) style.backfaceVisibility = "hidden";
  if (node.transformOriginX || node.transformOriginY)
    style.transformOrigin = `${(node.transformOriginX ?? 0.5) * 100}% ${
      (node.transformOriginY ?? 0.5) * 100
    }% 0%`;
  if (node.transformStylePreserve3d == true)
    style.transformStyle = "preserve-3d";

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

const getRichTextStyle = (
  node: TextNode,
  parent?: LayoutProps
): CSSProperties => {
  const style: CSSProperties = {
    ...getPositionStyle(node),
    // ...getLayoutStyle(node),
    ...getSizeStyle(node, parent),
    ...getStylesStyle(node),
    ...getTransformStyle(node),
    // ...getCursorStyle(node),
    ...getTextStyle(node),
  };

  // default
  style.display = "flex";
  style.flexDirection = "column";
  style.justifyContent = "flex-start";
  style.flexShrink = 0;
  style.whiteSpace = node.widthType == "fit-content" ? "pre" : "pre-wrap";
  if (node.widthType != "fit-content") {
    style.overflowWrap = "break-word";
    style.wordBreak = "break-word";
  }

  return style;
};

const getFrameStyle = (node: AnyNode, parent?: LayoutProps): CSSProperties => {
  const style: CSSProperties = {
    ...getPositionStyle(node),
    ...getLayoutStyle(node),
    ...getSizeStyle(node, parent),
    ...getStylesStyle(node),
    ...getTransformStyle(node),
    // ...getCursorStyle(node),
  };

  return style;
};

const InnerHTMLView: FunctionComponent<{
  id?: string;
  style?: React.CSSProperties;
  className?: string;
  html?: string;
  children?: ReactNode;
}> = ({ id, style, className, html, children }) => {
  // var scale = useStudioStore((state) => state.scale);
  // console.log(scale);
  return (
    <div
      id={id}
      className={className}
      style={style}
      dangerouslySetInnerHTML={html != undefined ? { __html: html } : undefined}
    >
      {children}
    </div>
  );
};

const HTML_BACKGROUND_IMAGE_WRAPPER =
  '<div data-framer-background-image-wrapper="true" style="position: absolute; border-radius: inherit; inset: 0px; background-repeat: repeat; background-position: left top; background-size: 126px; background-image: url(&quot;data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB3aWR0aD0iMTI2IiBoZWlnaHQ9IjEyNiI+PGRlZnM+PHBhdGggaWQ9ImEiIGQ9Ik0xMjYgMHYyMS41ODRMMjEuNTg0IDEyNkgwdi0xNy41ODVMMTA4LjQxNSAwSDEyNlptMCAxMDguNDE0VjEyNmgtMTcuNTg2TDEyNiAxMDguNDE0Wm0wLTg0djM5LjE3MUw2My41ODUgMTI2SDI0LjQxNEwxMjYgMjQuNDE0Wm0wIDQydjM5LjE3TDEwNS41ODQgMTI2aC0zOS4xN0wxMjYgNjYuNDE0Wk0xMDUuNTg2IDAgMCAxMDUuNTg2VjY2LjQxNUw2Ni40MTUgMGgzOS4xNzFabS00MiAwTDAgNjMuNTg2VjI0LjQxNUwyNC40MTUgMGgzOS4xNzFabS00MiAwTDAgMjEuNTg2VjBoMjEuNTg2WiIvPjwvZGVmcz48dXNlIHhsaW5rOmhyZWY9IiNhIiBmaWxsPSIjODg4IiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L3N2Zz4=&quot;); opacity: 0.2;"></div>';
// const BACKGROUND_IMAGE_WRAPPER_HTML = '<div data-framer-background-image-wrapper="true" style="position: absolute; border-radius: inherit; inset: 0px; background-size: 16px 16px; background-image: repeating-linear-gradient(45deg, rgba(180, 180, 180, 0.8) 0px, rgba(180, 180, 180, 0.8) 1px, rgba(255, 255, 255, 0.2) 0px, rgba(255, 255, 255, 0.2) 50%); border: 1px solid rgb(196, 196, 196);"></div>';

const FrameView: FunctionComponent<{
  node: AnyNode;
  breakpointId: string;
  parent?: LayoutProps;
  id?: string;
  overrideStyle?: React.CSSProperties;
}> = ({ node, overrideStyle, id, breakpointId }) => {
  // const parent = undefined;
  // const parent = useProjectStore((state) => getNodeById(state, node?.parentid));
  const parent = useDocumentStore(
    (state) => state.getNodeParentFromCurrentPage(breakpointId, node.id)!
  );
  // console.log(node);

  const style = getFrameStyle(node, parent);

  return (
    <MouseEventWrapper node={node} breakpointId={breakpointId}>
      <div
        id={id ?? `${breakpointId}::${node.id}`}
        style={overrideStyle == null ? style : { ...style, ...overrideStyle }}
        dangerouslySetInnerHTML={
          node.fillEnabled != false &&
          node.fill &&
          node.fill.fillType == "image" &&
          !node.fill.fillImage
            ? { __html: HTML_BACKGROUND_IMAGE_WRAPPER }
            : undefined
        }
      >
        {node.children?.map((item) => (
          <NodeView
            key={item}
            nodeId={item}
            breakpointId={breakpointId}
            parent={node}
          />
        ))}
      </div>
      {/* <InnerHTMLView
        id={node.id}
        style={overrideStyle == null ? style : { ...style, ...overrideStyle }}
        html={
          node.fillEnabled != false &&
          node.fillType == "image" &&
          !node.fillImage
            ? HTML_BACKGROUND_IMAGE_WRAPPER
            : undefined
        }
      >
        {node.children?.map((item) => (
          <NodeView key={item} nodeId={item} />
        ))}
      </InnerHTMLView> */}
    </MouseEventWrapper>
  );
};

const RichTextView: FunctionComponent<{
  id?: string;
  node: TextNode;
  breakpointId: string;
  overrideStyle?: React.CSSProperties;
}> = ({ node, overrideStyle, id, breakpointId }) => {
  const parent = useDocumentStore(
    (state) => state.getNodeParentFromCurrentPage(breakpointId, node.id)!
  );

  const style = getRichTextStyle(node, parent);
  return (
    <MouseEventWrapper node={node} breakpointId={breakpointId}>
      <div
        id={id ?? `${breakpointId}::${node.id}`}
        className="RichTextContainer"
        style={overrideStyle == null ? style : { ...style, ...overrideStyle }}
        dangerouslySetInnerHTML={node.html ? { __html: node.html } : undefined}
      ></div>
      {/* <InnerHTMLView
        id={`${breakpointId}::${node.id}`}
        style={overrideStyle == null ? style : { ...style, ...overrideStyle }}
        className="RichTextContainer"
        html={node.html}
      /> */}
    </MouseEventWrapper>
  );
};

export const RealNodeView: FunctionComponent<{
  id?: string;
  node: AnyNode;
  breakpointId: string;
  // overrideAttrs?: React.HTMLAttributes<HTMLElement>;
  overrideStyle?: React.CSSProperties;
}> = ({ node, overrideStyle, id, breakpointId }) => {
  // console.log("grab:node:id:", id ?? node.id);
  if (node.type == "TEXT") {
    return (
      <RichTextView
        node={node}
        overrideStyle={overrideStyle}
        id={id}
        breakpointId={breakpointId}
      />
    );
  }
  return (
    <FrameView
      node={node}
      overrideStyle={overrideStyle}
      id={id}
      breakpointId={breakpointId}
    />
  );
};

const NodeView: FunctionComponent<{
  nodeId: string;
  breakpointId: string;
  parent?: LayoutProps;
}> = ({ nodeId, breakpointId, parent }) => {
  // const node = useProjectStore((state) => getNodeById(state, nodeId))!;
  // console.log(node);

  const isGrabbing = useStudioStore(
    (state) =>
      state.capturedNodeId == nodeId &&
      state.capturedBreakpointId == breakpointId &&
      state.grabbing
  );

  const node = useDocumentStore((state) =>
    state.getNodeFromCurrentPage(breakpointId, nodeId)
  );

  if (node == null || node.visible == false) return null;

  if (isGrabbing) {
    // console.log("grabbing", node);
    const style: CSSProperties = {
      // ...getPositionStyle(node),
      // ...getLayoutStyle(node),
      ...getSizeStyle(node, parent),
      // ...getStylesStyle(node),
      // ...getTransformStyle(node),
      // ...getCursorStyle(node),
    };
    // getSizeStyle
    return (
      <div
        id={`${breakpointId}::${nodeId}`}
        className="flex relative bg-[rgb(230,245,255)] w-full h-full"
        style={style}
      >
        <RealNodeView
          id=""
          node={node}
          breakpointId={breakpointId}
          overrideStyle={{ opacity: 0 }}
        />
      </div>
    );
  }

  return <RealNodeView node={node} breakpointId={breakpointId} />;
};

export const BreakpointView = React.memo(({ nodeId }: { nodeId: string }) => {
  const ref = React.useRef<HTMLDivElement>(null);
  return (
    <div className="relative" ref={ref}>
      <BreakpointHeader nodeId={nodeId} ref={ref} />
      <NodeView nodeId={nodeId} breakpointId={nodeId} />
      {/* <FrameView nodeId={nodeId!} /> */}
    </div>
  );
});

const BreakpointHeader: FunctionComponent<{
  nodeId: string;
  ref: React.RefObject<HTMLDivElement | null>;
}> = ({ nodeId, ref }) => {
  const store = useStudioStore((state) => ({
    scale: 1 / (state.scale || 1),
    hidden: state.moving || state.scaling || state.grabbing,
  }));

  const breakpoint = useDocumentStore((state) =>
    state.getNodeFromCurrentPage(nodeId, nodeId)
  );

  const [element, setElement] = useState<HTMLDivElement | null>(null);
  useEffect(() => {
    setElement(ref.current);
  }, [ref.current]);

  if (store.hidden || element == null) return null;

  const mini = store.scale > 1 / 0.25;
  const rect = element.getBoundingClientRect();
  const height = mini ? 18 : 38;
  const gap = mini ? 3 : 10;
  const radius = mini ? 5 : 10;
  // console.log(rect);
  // bg-[rgba(153,153,153,.1)]
  return (
    <header className="absolute animate-in fade-in duration-200 ease-out">
      <div
        className="absolute flex items-center text-[#999999] bg-[rgba(153,153,153,.1)] hover:text-[#0099ff] hover:bg-[rgba(0,153,255,.1)] will-change-transform cursor-pointer "
        style={{
          width: `${rect.width}px`,
          padding: `${gap}px`,
          fontSize: `${height - gap * 2 - 6}px`,
          borderRadius: `${radius}px`,
          // 使用反向缩放抵消父容器的 scale 影响
          transform: `translateX(0px) translateY(-100%) translateY(-${gap * store.scale}px) scale(${store.scale})`,
          transformOrigin: "left bottom",
        }}
      >
        <div
          className="text-nowrap whitespace-nowrap overflow-hidden text-ellipsis"
          style={{
            lineHeight: `${height - gap * 2}px`,
          }}
        >
          {breakpoint?.name} {breakpoint?.width}
        </div>
      </div>
    </header>
  );
};

export const ViewContainer: FunctionComponent<{
  children: React.ReactNode;
}> = (props) => {
  useEffect(() => {
    const handler = (e: Event) => e.preventDefault();
    document.addEventListener("gesturestart", handler);
    document.addEventListener("gesturechange", handler);
    document.addEventListener("gestureend", handler);
    return () => {
      document.removeEventListener("gesturestart", handler);
      document.removeEventListener("gesturechange", handler);
      document.removeEventListener("gestureend", handler);
    };
  }, []);

  const ref = React.useRef<HTMLDivElement>(null);
  const pinchRef = React.useRef<HTMLDivElement>(null);
  // const wheelRef = React.useRef<HTMLDivElement>(null);
  const store = useStudioStore((state) => ({
    x: state.x,
    y: state.y,
    scale: state.scale,
    setScale: state.setScale,
    setPosition: state.setPosition,
    setToolState: state.setToolState,
    setSelectedNodeId: state.setSelectedNodeId,
  }));

  // // move
  // useGesture(
  //   {
  //     onDrag: ({ pinching, cancel, offset: [x, y], active, ...rest }) => {
  //       if (pinching) return cancel();
  //       if (active) {
  //         store.setPosition(x, y);
  //         store.setToolState(true, false);
  //       } else {
  //         store.setToolState(false, false);
  //       }
  //     },
  //     onWheel: ({ delta: [dx, dy], active }) => {
  //       if (active) {
  //         store.setPosition(store.x + dx * -1, store.y + dy * -1);
  //         store.setToolState(true, false);
  //       } else {
  //         store.setToolState(false, false);
  //       }
  //     },
  //   },
  //   {
  //     target: wheelRef,
  //     drag: {
  //       from: [store.x, store.y],
  //       // filterTaps: true,
  //     },
  //     wheel: {
  //       from: [store.x, store.y],
  //     },
  //   }
  // );

  // // pinch
  // useGesture(
  //   {
  //     onPinch: ({
  //       origin: [ox, oy],
  //       first,
  //       movement: [ms],
  //       offset: [s, a],
  //       memo,
  //       event,
  //       active,
  //     }) => {
  //       // console.log("scale pinch:", event);
  //       event.stopPropagation();
  //       if (first) {
  //         const { width, height, x, y } = ref.current!.getBoundingClientRect();
  //         const tx = ox - x;
  //         const ty = oy - y;
  //         memo = [store.x, store.y, tx, ty];
  //       }

  //       if (active) {
  //         const x = memo[0] - (ms - 1) * memo[2];
  //         const y = memo[1] - (ms - 1) * memo[3];
  //         store.setScale(s);
  //         store.setPosition(x, y);
  //         store.setToolState(false, true);
  //       } else {
  //         store.setToolState(false, false);
  //       }

  //       return memo;
  //     },
  //   },
  //   {
  //     target: pinchRef,
  //     pinch: {
  //       scaleBounds: { min: 0.01, max: 32 },
  //       rubberband: false,
  //       from: [store.scale, 0],
  //     },
  //   }
  // );

  // move
  var bind = useGesture(
    {
      onDrag: ({ pinching, cancel, offset: [x, y], active, ...rest }) => {
        if (pinching) return cancel();
        if (active) {
          store.setPosition(x, y);
          store.setToolState(true, false);
        } else {
          store.setToolState(false, false);
        }
      },
      onWheel: ({ delta: [dx, dy], active }) => {
        if (active) {
          store.setPosition(store.x + dx * -1, store.y + dy * -1);
          store.setToolState(true, false);
        } else {
          store.setToolState(false, false);
        }
      },
      // onPinch: ({
      //   origin: [ox, oy],
      //   first,
      //   movement: [ms],
      //   offset: [s, a],
      //   memo,
      //   event,
      //   active,
      // }) => {
      //   // console.log("scale pinch:", event);
      //   event.stopPropagation();
      //   if (first) {
      //     const { width, height, x, y } = ref.current!.getBoundingClientRect();
      //     const tx = ox - x;
      //     const ty = oy - y;
      //     memo = [store.x, store.y, tx, ty];
      //   }

      //   if (active) {
      //     const x = memo[0] - (ms - 1) * memo[2];
      //     const y = memo[1] - (ms - 1) * memo[3];
      //     store.setScale(s);
      //     store.setPosition(x, y);
      //     store.setToolState(false, true);
      //   } else {
      //     store.setToolState(false, false);
      //   }

      //   return memo;
      // },
      onClick: ({ event }) => {
        // console.log("click:", event);
        store.setSelectedNodeId("", "");
      },
    },
    {
      // target: wheelRef,
      drag: {
        from: [store.x, store.y],
        filterTaps: true,
      },
      wheel: {
        from: [store.x, store.y],
      },
      // pinch: {
      //   scaleBounds: { min: 0.01, max: 32 },
      //   rubberband: false,
      //   from: [store.scale, 0],
      // },
    }
  );

  // pinch
  useGesture(
    {
      onPinch: ({
        origin: [ox, oy],
        first,
        movement: [ms],
        offset: [s, a],
        memo,
        event,
        active,
      }) => {
        // console.log("scale pinch:", event);
        event.stopPropagation();
        if (first) {
          const { width, height, x, y } = ref.current!.getBoundingClientRect();
          const tx = ox - x;
          const ty = oy - y;
          memo = [store.x, store.y, tx, ty];
        }

        if (active) {
          const x = memo[0] - (ms - 1) * memo[2];
          const y = memo[1] - (ms - 1) * memo[3];
          store.setScale(s);
          store.setPosition(x, y);
          store.setToolState(false, true);
        } else {
          store.setToolState(false, false);
        }

        return memo;
      },
    },
    {
      target: pinchRef,
      pinch: {
        scaleBounds: { min: 0.01, max: 32 },
        rubberband: false,
        from: [store.scale, 0],
      },
    }
  );
  // console.log("View Container build:", "scale", store.scale, store.x, store.y);

  return (
    <div
      // {...dragHandle()}
      // {...wheelHandle()}
      // ref={wheelRef}
      {...bind()}
      className="absolute inset-0 touch-none"
      // onClick={(e) => {
      //   console.log("click:", e);
      //   store.setSelectedNodeId("", "");
      // }}
    >
      <div
        // {...pinchHandle()}
        ref={pinchRef}
        className="absolute touch-none inset-0"
      >
        <div
          ref={ref}
          className="absolute flex flex-row gap-60"
          style={{
            transform: `translateX(${store.x}px) translateY(${store.y}px) scale(${store.scale})`,
            transformOrigin: "top left",
            willChange: "transform",
          }}
        >
          {props.children}
        </div>
        <HudView />
      </div>
    </div>
  );
};

const HudView: FunctionComponent = () => {
  const {
    hoveredNodeId,
    hoveredBreakpointId,
    selectedNodeId,
    selectedBreakpointId,
    capturedNodeId,
    capturedBreakpointId,
    grabbing,
    showTools,
  } = useStudioStore((state) => ({
    hoveredNodeId: state.hoveredNodeId,
    hoveredBreakpointId: state.hoveredBreakpointId,
    selectedNodeId: state.selectedNodeId,
    selectedBreakpointId: state.selectedBreakpointId,
    capturedNodeId: state.capturedNodeId,
    capturedBreakpointId: state.capturedBreakpointId,
    grabbing: state.grabbing,
    showTools: !state.moving && !state.scaling,
  }));

  const [hovered, captured, selected] = useDocumentStore((state) => [
    state.getNodeFromCurrentPage(hoveredBreakpointId, hoveredNodeId),
    state.getNodeFromCurrentPage(capturedBreakpointId, capturedNodeId),
    state.getNodeFromCurrentPage(selectedBreakpointId, selectedNodeId),
  ]);

  const parentId = selected ? selected.parentId : undefined;

  if (!showTools) return <></>;

  return (
    <div className="fixed left-0 top-0">
      {/* 选中元素的父节点状态 */}
      {parentId && (
        <SelectionView
          nodeId={parentId}
          breakpointId={selectedBreakpointId}
          isDimmed={true}
          showSelectionBox={!captured || captured.id == parentId}
          showSelectionColored={captured?.id == parentId}
          showSpaceHandles={false}
          showRoundHandles={false}
          showResizeHandles={false}
          showRotateHandles={false}
          showRewriteButton={false}
          showExchangeButton={!grabbing || captured?.id == parentId}
          showAddSectionButton={!captured}
          // isSelected={true}
          // showHandles={false}
        />
      )}

      {/* hover 状态 */}
      {hovered &&
        (selected != hovered ||
          selectedBreakpointId != hoveredBreakpointId) && (
          <SelectionView
            nodeId={hovered.id!}
            breakpointId={hoveredBreakpointId}
            isDimmed={false}
            showSelectionBox={true}
            showSelectionColored={false}
            showSpaceHandles={false}
            showRoundHandles={false}
            showResizeHandles={false}
            showRotateHandles={false}
            showRewriteButton={false}
            showExchangeButton={false}
            showAddSectionButton={false}
            // isSelected={false}
            // showHandles={false}
          />
        )}

      {/* 选中对象状态 */}
      {selected && (
        <SelectionView
          nodeId={selected.id!}
          breakpointId={selectedBreakpointId}
          isDimmed={false}
          showSelectionBox={!captured || captured.id == selected.id}
          showSelectionColored={captured?.id == selected.id}
          showSpaceHandles={!captured}
          showRoundHandles={!captured}
          showResizeHandles={!captured}
          showRotateHandles={!captured}
          showRewriteButton={!captured}
          showExchangeButton={!grabbing || captured?.id == selected.id}
          showAddSectionButton={!captured}
          // isSelected={true}
          // showHandles={true}
        />
      )}
    </div>
  );
};

const MouseEventWrapper: FunctionComponent<{
  node: AnyNode;
  breakpointId: string;
  children: React.ReactNode;
}> = ({ node, breakpointId, children }) => {
  const [setHoveredNodeId, setSelectedNodeId] = useStudioStore((state) => [
    state.setHoveredNodeId,
    state.setSelectedNodeId,
  ]);

  var bind = useGesture(
    {
      // onDrag: () => {},
      onPointerOut: ({ event }) => {
        event.stopPropagation();
        setHoveredNodeId("", "");
      },
      onPointerOver: ({ event }) => {
        event.stopPropagation();
        setHoveredNodeId(breakpointId, node.id);
      },
      onClick: ({ event }) => {
        event.stopPropagation();
        // console.log(event);
        setSelectedNodeId(breakpointId, node.id);
      },
    },
    {
      hover: {},
      drag: {
        // filterTaps: true,
      },
    }
  );

  return (
    <Slot
      {...bind()}
      className="touch-none"
      // onMouseOver={(e) => {
      //   e.stopPropagation();
      //   setHovered(node);
      // }}
      // onMouseOut={(e) => {
      //   e.stopPropagation();
      //   setHovered(undefined);
      // }}
      // onMouseDown={(e) => {
      //   e.stopPropagation();
      //   console.log("onmousedown", e);
      // }}
      // onClick={(e) => {
      //   e.stopPropagation();
      //   setSelected(node);
      //   console.log("xxxxxxx");
      // }}
    >
      {children}
    </Slot>
  );
};

// export default function CanvasRoot() {
//     reutrn <ViewContainer>
//     {/* <div className="flex flex-row gap-60"> */}
//     <BreakpointView nodeId={nodeId!} />
//     {/* <BreakpointView nodeId={nodeId!} /> */}
//     {/* </div> */}
//   </ViewContainer>
// }
