"use client";

// import usePageStore from "@/store/page-store";
// import AppEditor from "../../editors/app-editor";
import useProjectStore, {
  getNodeById,
  getNodeRotation,
  getNodeScale,
} from "@/store/project";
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

const getSizeStyle = (node: SizeProps, parent?: LayoutProps): CSSProperties => {
  const style: CSSProperties = {};
  if (node.aspectRatio) style.aspectRatio = node.aspectRatio;
  if (node.widthType == 1) {
    style.width = `${node.width! * 100}%`;
  } else if (node.widthType == 2) {
    style.width = "auto";
    // } else if (node.gridItemFillCellWidth) {
    //   style.width = "100%";
  } else if (node.widthType == 3) {
    style.width = `${node.width! * 100}%`;
    console.log("----------", node, parent);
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

  if (node.heightType == 1) {
    style.height = `${node.height! * 100}%`;
  } else if (node.heightType == 2) {
    style.height = "auto"; //"min-content";
  } else if (node.heightType == 3) {
    style.height = `${node.height! * 100}%`;
    if (
      parent &&
      parent.layout == "stack" &&
      parent.stackDirection == "vertical"
    ) {
      style.flex = `${node.height} 0 0px`;
    }
  } else if (node.heightType == 4) {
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

  // place-self
  if (node.gridItemVerticalAlignment) {
    style.alignSelf = node.gridItemVerticalAlignment;
    if (node.gridItemFillCellWidth) style.width = "100%";
  }
  if (node.gridItemHorizontalAlignment) {
    style.justifySelf = node.gridItemHorizontalAlignment;
    if (node.gridItemFillCellHeight) style.height = "100%";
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

  if (node.fillEnabled != false) {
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
    } else if (node.fillType == "linear-gradient") {
    } else if (node.fillType == "image") {
    } else if (node.fillType == "color" || node.fillColor) {
      style.backgroundColor = node.fillColor;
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
  node: RichTextNode,
  parent?: LayoutProps
): CSSProperties => {
  const style: CSSProperties = {
    ...getPositionStyle(node),
    // ...getLayoutStyle(node),
    ...getSizeStyle(node, parent),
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

const getFrameStyle = (
  node: FrameNode,
  parent?: LayoutProps
): CSSProperties => {
  const style: CSSProperties = {
    ...getPositionStyle(node),
    ...getLayoutStyle(node),
    ...getSizeStyle(node, parent),
    ...getStylesStyle(node),
    ...getTransformStyle(node),
    ...getCursorStyle(node),
  };

  return style;
};

const FrameView: FunctionComponent<{
  node: FrameNode;
  parent?: LayoutProps;
}> = ({ node }) => {
  // const parent = undefined;
  const parent = useProjectStore((state) => getNodeById(state, node?.parentid));
  // console.log(node);

  const style = getFrameStyle(node, parent);

  return (
    <MouseEventWrapper node={node}>
      <div
        id={node.id}
        style={style}
        dangerouslySetInnerHTML={
          node.fillEnabled != false &&
          node.fillType == "image" &&
          !node.fillImage
            ? {
                __html:
                  '<div data-framer-background-image-wrapper="true" style="position: absolute; border-radius: inherit; inset: 0px; background-size: 16px 16px; background-image: repeating-linear-gradient(45deg, rgba(180, 180, 180, 0.8) 0px, rgba(180, 180, 180, 0.8) 1px, rgba(255, 255, 255, 0.2) 0px, rgba(255, 255, 255, 0.2) 50%); border: 1px solid rgb(196, 196, 196);"></div>',
              }
            : undefined
        }
      >
        {node.children?.map((item) => (
          <NodeView key={item} nodeId={item} />
        ))}
      </div>
    </MouseEventWrapper>
  );
};

const RichTextView: FunctionComponent<{
  node: RichTextNode;
}> = ({ node }) => {
  const parent = useProjectStore((state) => getNodeById(state, node?.parentid));

  const style = getRichTextStyle(node, parent);
  return (
    <MouseEventWrapper node={node}>
      <div
        id={node.id}
        style={style}
        className="RichTextContainer"
        dangerouslySetInnerHTML={node.html ? { __html: node.html } : undefined}
        // onMouseOut={(e) => {
        //   e.stopPropagation();
        //   setHover(undefined);
        // }}
        // onClick={(e) => {
        //   e.stopPropagation();
        //   setSelected(node);
        // }}
      ></div>
    </MouseEventWrapper>
  );
};

const NodeView: FunctionComponent<{ nodeId: string }> = ({ nodeId }) => {
  const node = useProjectStore((state) => getNodeById(state, nodeId))!;
  console.log(node);

  if (node.__class == "RichTextNode") return <RichTextView node={node} />;
  return <FrameView node={node} />;
};

const BreakpointView: FunctionComponent<{ nodeId: string }> = ({ nodeId }) => {
  return (
    <div className="relative">
      <header
        className="absolute w-full flex items-center min-h-8 rounded-xl p-3 text-[#0099ff] bg-[#0099ff19] will-change-transform font-semibold"
        style={{
          transform: "translateX(0px) translateY(-100%) translateY(-12px)",
        }}
      >
        <div className="">header</div>
      </header>
      <NodeView nodeId={nodeId} />
      {/* <FrameView nodeId={nodeId!} /> */}
    </div>
  );
};

export default function EditorPage() {
  // return <AppEditor />;
  const pages = useProjectStore((state) => state.pages);
  const page = useProjectStore((state) => getNodeById(state, pages[0]));
  const nodeId = page?.children?.[0];

  return (
    <div className="absolute inset-0">
      <ViewContainer>
        <BreakpointView nodeId={nodeId!} />
      </ViewContainer>
      <div className="fixed left-0 top-0">
        <HudView />
      </div>
    </div>
  );
}

const ViewContainer: FunctionComponent<{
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
  const wheelRef = React.useRef<HTMLDivElement>(null);
  const store = useStudioStore((state) => ({
    x: state.x,
    y: state.y,
    scale: state.scale,
    setScale: state.setScale,
    setPosition: state.setPosition,
  }));

  // move
  useGesture(
    {
      onDrag: ({ pinching, cancel, offset: [x, y], ...rest }) => {
        if (pinching) return cancel();
        store.setPosition(x, y);
      },
      onWheel: ({ delta: [dx, dy] }) => {
        store.setPosition(store.x + dx * -1, store.y + dy * -1);
      },
    },
    {
      target: wheelRef,
      drag: {
        from: [store.x, store.y],
      },
      wheel: {
        from: [store.x, store.y],
      },
    }
  );

  // const dragHandle = useDrag(
  //   ({ pinching, cancel, offset: [x, y], ...rest }) => {
  //     if (pinching) return cancel();
  //     store.setPosition(x, y);
  //   },
  //   {
  //     from: [store.x, store.y],
  //   }
  // );
  // const wheelHandle = useWheel(
  //   ({ delta: [dx, dy] }) => {
  //     store.setPosition(store.x + dx * -1, store.y + dy * -1);
  //   },
  //   {
  //     from: [store.x, store.y],
  //   }
  // );

  // const pinchHandle = usePinch(
  //   ({
  //     origin: [ox, oy],
  //     first,
  //     movement: [ms],
  //     offset: [s, a],
  //     memo,
  //     event,
  //   }) => {
  //     // console.log("scale pinch:", event);
  //     event.stopPropagation();
  //     if (first) {
  //       const { width, height, x, y } = ref.current!.getBoundingClientRect();
  //       const tx = ox - x;
  //       const ty = oy - y;
  //       memo = [store.x, store.y, tx, ty];
  //     }

  //     const x = memo[0] - (ms - 1) * memo[2];
  //     const y = memo[1] - (ms - 1) * memo[3];
  //     store.setScale(s);
  //     store.setPosition(x, y);
  //     return memo;
  //   },
  //   {
  //     scaleBounds: { min: 0.01, max: 32 },
  //     rubberband: false,
  //     from: [store.scale, 0],
  //     // target: ref,
  //   }
  // );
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
      }) => {
        // console.log("scale pinch:", event);
        event.stopPropagation();
        if (first) {
          const { width, height, x, y } = ref.current!.getBoundingClientRect();
          const tx = ox - x;
          const ty = oy - y;
          memo = [store.x, store.y, tx, ty];
        }

        const x = memo[0] - (ms - 1) * memo[2];
        const y = memo[1] - (ms - 1) * memo[3];
        store.setScale(s);
        store.setPosition(x, y);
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
      ref={wheelRef}
      className="absolute inset-0 touch-none"
    >
      <div
        // {...pinchHandle()}
        ref={pinchRef}
        className="absolute touch-none inset-0 border-red-100 border-2"
      >
        <div
          ref={ref}
          className="absolute"
          style={{
            transform: `translateX(${store.x}px) translateY(${store.y}px) scale(${store.scale})`,
            transformOrigin: "top left",
            willChange: "transform",
          }}
        >
          {props.children}
        </div>
      </div>
    </div>
  );
};

const HudView: FunctionComponent = () => {
  const { hovered, selected } = useStudioStore((state) => ({
    hovered: state.hovered,
    selected: state.selected,
  }));

  console.log("hud view", hovered, selected);

  return (
    <>
      {hovered && selected != hovered ? (
        <SelectionView nodeId={hovered.id!} isSelected={false} />
      ) : undefined}
      {selected ? (
        <SelectionView nodeId={selected.id!} isSelected={true} />
      ) : undefined}
    </>
  );
};

const SelectionView: FunctionComponent<{
  nodeId: string;
  isSelected: boolean;
}> = ({ nodeId, isSelected }) => {
  const globalScale = useStudioStore((state) => state.scale);
  const node = useProjectStore((state) => getNodeById(state, nodeId));
  const scale = useProjectStore((state) =>
    getNodeScale(state, nodeId, globalScale)
  );
  const rotation = useProjectStore((state) => getNodeRotation(state, nodeId));

  console.log("----------------", rotation, scale, rotation);

  const el = document.getElementById(nodeId);
  const bounds = el?.getBoundingClientRect();

  if (!node || !bounds || !el) return;
  // console.log(
  //   "element bounds: " +
  //     [
  //       node.id,
  //       bounds?.x,
  //       bounds?.y,
  //       bounds?.width,
  //       bounds?.height,
  //       bounds?.left,
  //       bounds?.right,
  //       bounds?.top,
  //       bounds?.bottom,
  //       isSelected,
  //     ]
  // );
  // const element = document.getElementById('element');

  // var rotation = node.rotation ?? 0;
  // var bw = bounds.width;
  // var bh = bounds.height;
  // var r = rotation % 180;
  // var ox, oy;
  // if (r == 0 || r == 90) {
  //   ox = bw;
  //   oy = bh;
  // } else {
  //   var vr = ((rotation % 90) * Math.PI) / 180;
  //   var vs = Math.sin(vr);
  //   var vc = Math.cos(vr);

  //   ox = (bw * vc - bh * vs) / (vc * vc - vs * vs);
  //   oy = (bw - ox * vc) / vs;
  //   if (r >= 90) {
  //     var t = ox;
  //     ox = oy;
  //     oy = t;
  //   }

  //   console.log(
  //     "----------------",
  //     rotation,
  //     r,
  //     bw,
  //     bh,
  //     vs,
  //     vc,
  //     ox,
  //     oy,
  //     clientWidth,
  //     clientHeight,
  //     el?.offsetWidth,
  //     el?.offsetHeight
  //     // bw * vc - bh * vs,
  //     // vc * vc - vs * vs,
  //     // bw - x * vc
  //   );
  // }

  const style: CSSProperties = {
    position: "absolute",
    backgroundColor: "transparent", // #0099ff
    opacity: 1,
    willChange: "transform",
    pointerEvents: "none",
    border: "1px solid #0099ff",
  };
  // if (isSelected && el != null) {
  //   const styles = window.getComputedStyle(el);
  //   console.log(
  //     "computedStyles: ",
  //     styles,
  //     el?.offsetWidth,
  //     el?.offsetHeight,
  //     bounds?.width,
  //     bounds?.height,
  //     styles.transform
  //   );
  //   // style.width = el.offsetWidth;
  //   // style.height = el.offsetHeight;
  //   // style.transform = styles.transform;
  // }

  const ew = el.offsetWidth * scale;
  const eh = el.offsetHeight * scale;
  style.transform = `translateX(${
    bounds.x + (bounds.width - ew) / 2
  }px) translateY(${
    bounds.y + (bounds.height - eh) / 2
  }px) rotate(${rotation}deg)`;
  style.width = ew; //bounds.width;
  style.height = eh; //bounds.height;

  console.log("selection view");

  return (
    <div style={style}>
      {isSelected && node && (
        <SelectionHandleView
          node={node}
          bounds={bounds!}
          globalScale={globalScale}
          nodeScale={scale}
          nodeRotation={rotation}
        />
      )}
    </div>
  );
};

const SelectionHandleView: FunctionComponent<{
  node: FrameNode;
  bounds: DOMRect;
  globalScale: number;
  nodeScale: number;
  nodeRotation: number;
}> = ({ node, bounds, globalScale, nodeScale, nodeRotation }) => {
  console.log(
    "123",
    node.width,
    node.height,
    bounds,
    node.rotation
    // Math.sin(rotation)
    // Math.sin(0),
    // Math.sin(45),
    // Math.sin(90),
    // Math.sin(135),
    // Math.sin(180),
    // Math.sin(360)
  );

  // console.log(
  //   "123",
  //   node.rotation,
  //   rotation,
  //   r,
  //   bw,
  //   bh,
  //   vs,
  //   vc,
  //   x,
  //   y
  //   // bw * vc - bh * vs,
  //   // vc * vc - vs * vs,
  //   // bw - x * vc
  // );

  // const { scale } = useStudioStore((state) => ({
  //   scale: state.scale,
  // }));

  const store = useProjectStore((state) => ({
    resize: state.resize,
    updateNode: state.updateNode,
  }));

  const resizeHandle = useDrag(
    ({ delta: [dx, dy], args }) => {
      const ht: number = args[0];
      if (ht == 2 || ht == 4 || ht == 7) {
        dx = -dx;
      }
      if (ht == 3 || ht == 4 || ht == 8) {
        dy = -dy;
      }
      var newWidth =
        (node.widthType ?? 0) == 0 && ht != 5 && ht != 8
          ? node.width! - dx / globalScale
          : undefined;
      var newHeight =
        (node.heightType ?? 0) == 0 && ht != 6 && ht != 7
          ? node.height! - dy / globalScale
          : undefined;
      if (node.aspectRatio) {
        if (newWidth) {
          if (node.heightType ?? 0 == 0)
            newHeight = newWidth / node.aspectRatio;
        } else if (newHeight) {
          if ((node.widthType ?? 0) == 0)
            newWidth = newHeight * node.aspectRatio;
        }
      }
      // console.log(
      //   "drag",
      //   [x, y],
      //   [sx, sy],
      //   [mx, my],
      //   [dx, dy],
      //   args,
      //   memo,
      //   rest
      // );
      store.resize(node.id!, newWidth, newHeight);
    }
    // {
    //   from: [bounds.x, bounds.y],
    // }
  );

  const rotateHandle = useDrag(
    ({
      xy: [clientX, clientY],
      delta: [dx, dy],
      first,
      active,
      memo = {},
      ...rest
    }) => {
      console.log(
        "rotate",
        node.rotation,
        node.rotateX,
        node.rotateY,
        node.rotate3d,
        rest
      );

      if (first) {
        memo.angle = node.rotation ?? 0;
        memo.clientX = clientX;
        memo.clientY = clientY;
        // 计算旋转中心点相对于元素的偏移量
        memo.originX = bounds.left + bounds.width * 0.5;
        memo.originY = bounds.top + bounds.height * 0.5;
      }

      if (active) {
        // 计算起始点向量和结束点向量
        const startVector = [
          memo.clientX - memo.originX,
          memo.clientY - memo.originY,
        ];
        const endVector = [clientX - memo.originX, clientY - memo.originY];

        // 计算向量的点积和叉积
        const dotProduct =
          startVector[0] * endVector[0] + startVector[1] * endVector[1];
        const crossProduct =
          startVector[0] * endVector[1] - startVector[1] * endVector[0];

        // 计算弧度
        const angleRad = Math.atan2(crossProduct, dotProduct);

        // 将弧度转换为度数
        const angleDeg = angleRad * (180 / Math.PI);
        console.log(
          "rotate delta:",
          dx,
          dy,
          startVector,
          endVector,
          dotProduct,
          crossProduct,
          angleRad,
          angleDeg,
          node.rotation
        );
        if (angleDeg != 0) {
          store.updateNode(node.id!, { rotation: memo.angle + angleDeg });
        }
      }

      return memo;
    }
  );

  // var rotation = node.rotation ?? 0;
  // var bw = bounds.width;
  // var bh = bounds.height;
  // var r = rotation % 180;
  // var ox, oy;
  // if (r == 0 || r == 90) {
  //   ox = bw;
  //   oy = bh;
  // } else {
  //   var vr = ((rotation % 90) * Math.PI) / 180;
  //   var vs = Math.sin(vr);
  //   var vc = Math.cos(vr);

  //   ox = (bw * vc - bh * vs) / (vc * vc - vs * vs);
  //   oy = (bw - ox * vc) / vs;
  //   if (r >= 90) {
  //     var t = ox;
  //     ox = oy;
  //     oy = t;
  //   }
  // }

  return (
    <>
      {/* 四个角旋转 */}
      <div className="handle-rotate-tl" {...rotateHandle()}></div>
      <div className="handle-rotate-tr" {...rotateHandle()}></div>
      <div className="handle-rotate-bl" {...rotateHandle()}></div>
      <div className="handle-rotate-br" {...rotateHandle()}></div>

      {/* 四个角 */}
      <div
        className="handle-resize-tl handle-resize-round"
        {...resizeHandle(1)}
      >
        1
      </div>
      <div
        className="handle-resize-tr handle-resize-round"
        {...resizeHandle(2)}
      >
        2
      </div>
      <div
        className="handle-resize-bl handle-resize-round"
        {...resizeHandle(3)}
      >
        3
      </div>
      <div
        className="handle-resize-br handle-resize-round"
        {...resizeHandle(4)}
      >
        4
      </div>

      {/* 四条边 */}
      <div
        className="handle-resize-t text-center content-center"
        {...resizeHandle(5)}
      >
        5
      </div>
      <div
        className="handle-resize-l text-center content-center"
        {...resizeHandle(6)}
      >
        6
      </div>
      <div
        className="handle-resize-r text-center content-center"
        {...resizeHandle(7)}
      >
        7
      </div>
      <div
        className="handle-resize-b text-center content-center"
        {...resizeHandle(8)}
      >
        8
      </div>

      {/* 上下左右四条边 */}
      {/* <div
        style={{
          left: "-1px",
          top: 0,
          width: "2px",
          height: `${oy}px`,
        }}
        className="bg-black absolute will-change-transform transform"
      ></div>
      <div
        style={{
          left: 0,
          top: "-1px",
          width: `${ox}px`,
          height: "2px",
        }}
        className="bg-black absolute will-change-transform transform"
      ></div>
      <div
        style={{
          left: `${ox - 1}px`,
          top: 0,
          width: "2px",
          height: `${oy}px`,
        }}
        className="bg-black absolute will-change-transform transform"
      ></div>
      <div
        style={{
          left: 0,
          top: `${oy - 1}px`,
          width: `${ox}px`,
          height: "2px",
        }}
        className="bg-black absolute will-change-transform transform"
      ></div> */}
    </>
  );
};

const MouseEventWrapper: FunctionComponent<{
  node: FrameNode;
  children: React.ReactNode;
}> = ({ node, children }) => {
  const [setHover, setSelected] = useStudioStore((state) => [
    state.setHover,
    state.setSelected,
  ]);

  return (
    <Slot
      onMouseOver={(e) => {
        e.stopPropagation();
        setHover(node);
      }}
      onMouseOut={(e) => {
        e.stopPropagation();
        setHover(undefined);
      }}
      onClick={(e) => {
        e.stopPropagation();
        setSelected(node);
      }}
    >
      {children}
    </Slot>
  );
};
