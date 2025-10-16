"use client";

// import { RealNodeView } from "@/app/project/components/CanvasRoot";
import { cn } from "@/lib/utils";
// import useProjectStore, {
//   getNodeById,
//   getNodeRotation,
//   getNodeScale,
// } from "@/store/project";
import useStudioStore from "@/store/studio";
import { useDrag, useGesture } from "@use-gesture/react";
import { ReactDOMAttributes } from "@use-gesture/react/dist/declarations/src/types";

import React, {
  ForwardedRef,
  ReactNode,
  forwardRef,
  useEffect,
  useRef,
  useState,
} from "react";

import { CSSProperties, FunctionComponent, PropsWithChildren } from "react";
import { RealNodeView } from "./CanvasRoot";
import { AnyNode } from "@/nodes";
import useDocumentStore from "@/store/document";

const resizeCursor =
  "<svg width='24' height='24' xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink'><defs><filter x='-17%' y='-30.1%' width='133.9%' height='160.3%' filterUnits='objectBoundingBox' id='a'><feOffset in='SourceAlpha' result='shadowOffsetOuter1'/><feGaussianBlur stdDeviation='.5' in='shadowOffsetOuter1' result='shadowBlurOuter1'/><feColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.2 0' in='shadowBlurOuter1' result='shadowMatrixOuter1'/></filter><filter x='-17%' y='-30.1%' width='133.9%' height='160.3%' filterUnits='objectBoundingBox' id='c'><feMorphology radius='.25' operator='dilate' in='SourceAlpha' result='shadowSpreadOuter2'/><feOffset in='shadowSpreadOuter2' result='shadowOffsetOuter2'/><feGaussianBlur stdDeviation='.75' in='shadowOffsetOuter2' result='shadowBlurOuter2'/><feColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.15 0' in='shadowBlurOuter2' result='shadowMatrixOuter2'/></filter><path d='M9 13.98v2.72a.25.25 0 0 1-.415.187l-5.37-4.699a.25.25 0 0 1 0-.376l5.37-4.7A.25.25 0 0 1 9 7.302V10l6 .02V7.3a.25.25 0 0 1 .415-.187l5.37 4.699a.25.25 0 0 1 0 .376l-5.37 4.7a.25.25 0 0 1-.415-.189V14l-6-.02Z' id='b'/></defs><g fill='none' fill-rule='evenodd'><use fill='%23000' filter='url(%23a)' xlink:href='%23b' transform='translate(0, 0.75) rotate(*rotate* 0 0)' transform-origin='center center'/><use fill='%23000' filter='url(%23c)' xlink:href='%23b' transform='translate(0, 1) rotate(*rotate* 0 0)' transform-origin='center center'/><g transform='rotate(*rotate* 0 0)' transform-origin='center center'><use fill='%23FFF' xlink:href='%23b'/><path fill='%23000' d='M16 13v2l3.5-3L16 9v2H8V9l-3.5 3L8 15v-2z'/></g></g></svg>";
const rotateCursor =
  "<svg width='24px' height='24px' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink'><defs><path d='M10.25,20 C10.1119288,20 10,19.8880712 10,19.75 L10,12.6035534 C10,12.4654822 10.1119288,12.3535534 10.25,12.3535534 C10.3163041,12.3535534 10.3798926,12.3798926 10.4267767,12.4267767 L12.9218922,14.9225703 C13.5940823,14.1362843 14,13.1155457 14,12 C14,10.8844543 13.5940823,9.86371572 12.9218922,9.07742971 L10.4267767,11.5732233 C10.3798926,11.6201074 10.3163041,11.6464466 10.25,11.6464466 C10.1119288,11.6464466 10,11.5345178 10,11.3964466 L10,4.25 C10,4.11192881 10.1119288,4 10.25,4 L17.3964466,4 C17.4627507,4 17.5263392,4.02633921 17.5732233,4.0732233 C17.6708544,4.17085438 17.6708544,4.32914562 17.5732233,4.4267767 L15.7556302,6.24518726 C17.1490803,7.75912242 18,9.78018974 18,12 C18,14.2195857 17.1492525,16.2404687 15.7560531,17.7543533 L17.5732233,19.5732233 C17.6708544,19.6708544 17.6708544,19.8291456 17.5732233,19.9267767 C17.5263392,19.9736608 17.4627507,20 17.3964466,20 L10.25,20 Z' id='b'/><filter x='-38.0%' y='-19.0%' width='178.1%' height='137.9%' filterUnits='objectBoundingBox' id='a'><feOffset in='SourceAlpha' result='shadowOffsetOuter1'/><feGaussianBlur stdDeviation='0.5' in='shadowOffsetOuter1' result='shadowBlurOuter1'/><feColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.2 0' in='shadowBlurOuter1' result='shadowMatrixOuter1'/></filter><filter x='-38.0%' y='-19.0%' width='178.1%' height='137.9%' filterUnits='objectBoundingBox' id='c'><feMorphology radius='0.25' operator='dilate' in='SourceAlpha' result='shadowSpreadOuter2'/><feOffset in='shadowSpreadOuter2' result='shadowOffsetOuter2'/><feGaussianBlur stdDeviation='0.75' in='shadowOffsetOuter2' result='shadowBlurOuter2'/><feColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.15 0' in='shadowBlurOuter2' result='shadowMatrixOuter2'/></filter></defs><g fill='none' fill-rule='evenodd'><g transform='translate(0, 0.75) rotate(*rotate* 12 12)'><use fill='%23000' filter='url(%23a)' xlink:href='%23b'/></g><g transform='translate(0, 1) rotate(*rotate* 12 12)'><use fill='%23000' filter='url(%23c)' xlink:href='%23b'/></g><g transform='rotate(*rotate* 12 12)'><use fill='%23FFF' xlink:href='%23b'/><path d='M11,19 L11,14.5 L12.8568184,16.3571474 C14.160342,15.3514059 15,13.7737593 15,12 C15,10.2262407 14.160342,8.6485941 12.8568184,7.64285263 L11,9.5 L11,5 L12.193,4.99949654 L15.5,5 L14.2798125,6.22017067 C15.9414235,7.59584189 17,9.67429905 17,12 C17,14.3257233 15.9414031,16.4041981 14.2797646,17.779869 L15.5,19 L11,19 Z' fill='%23000'/></g></g></svg>";

const angleToRadian = (angle: number) => (angle * Math.PI) / 180;
function calculateRotatedPointCoordinate(
  point: { x: number; y: number },
  center: { x: number; y: number },
  rotate: number
) {
  var dx = point.x - center.x;
  var dy = point.y - center.y;
  var radian = angleToRadian(rotate);
  return {
    x: dx * Math.cos(radian) - dy * Math.sin(radian) + center.x,
    y: dx * Math.sin(radian) + dy * Math.cos(radian) + center.y,
  };
}

interface Props extends PropsWithChildren<any> {
  nodeId: string;
  breakpointId: string;
  // isSelected: boolean;
  // showHandles: boolean;
  isDimmed?: boolean;
  showSelectionBox?: boolean;
  showSelectionColored?: boolean;
  showSpaceHandles?: boolean;
  showRoundHandles?: boolean;
  showResizeHandles?: boolean;
  showRotateHandles?: boolean;
  showRewriteButton?: boolean;
  showExchangeButton?: boolean;
  showAddSectionButton?: boolean;
}

const SelectionBox: FunctionComponent<{
  node: AnyNode;
  breakpointId: string;
  showSelectionColored?: boolean;
  isDimmed?: boolean;
}> = ({ node, showSelectionColored, isDimmed, breakpointId }) => {
  // const node = useDocumentStore((state) =>
  //   state.getNodeFromCurrentPage(nodeId)
  // );
  const isGrabbing = useStudioStore(
    (state) =>
      state.grabbing &&
      state.capturedNodeId == node.id &&
      state.capturedBreakpointId == breakpointId
  );

  // grabbing
  if (isGrabbing) return <></>;

  // hovered
  if (showSelectionColored) {
    return (
      <div
        className="absolute inset-0 bg-[#0099ff]/20 border-[#0099ff] border-solid border"
        // style={{
        //   border: "1px solid #0099ff",
        // }}
      ></div>
    );
  }

  // selected
  return (
    <div
      className="absolute inset-0"
      style={{
        border: isDimmed ? "1px dashed #0099ff" : "1px solid #0099ff",
      }}
    ></div>
  );
};

const SelectionView: FunctionComponent<Props> = (props) => {
  props = {
    isDimmed: false,
    showSelectionBox: true,
    showSelectionColored: false,
    showSpaceHandles: true,
    showRoundHandles: true,
    showResizeHandles: true,
    showRotateHandles: true,
    showExchangeButton: true,
    showAddSectionButton: true,
    showRewriteButton: true,
    ...props,
  };

  const { nodeId, breakpointId } = props;

  const globalScale = useStudioStore((state) => state.scale);
  const node = useDocumentStore((state) =>
    state.getNodeFromCurrentPage(breakpointId, nodeId)
  );
  const scale = useDocumentStore((state) =>
    state.getNodeScaleFromCurrentPage(breakpointId, nodeId, globalScale)
  );
  const rotation = useDocumentStore((state) =>
    state.getNodeRotationFromCurrentPage(breakpointId, nodeId)
  );

  const ref = React.useRef<HTMLDivElement>(null);

  // console.log("----------------", rotation, scale, rotation);

  const el = document.getElementById(`${breakpointId}::${nodeId}`);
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

  const ew = el.offsetWidth * scale;
  const eh = el.offsetHeight * scale;
  const ex = bounds.x + (bounds.width - ew) / 2;
  const ey = bounds.y + (bounds.height - eh) / 2;

  const nodeRect: DOMRect = DOMRect.fromRect({
    x: el.offsetLeft,
    y: el.offsetTop,
    width: el.offsetWidth,
    height: el.offsetHeight,
  });

  // console.log("selection view");

  return (
    <GrabWrapper node={node} breakpointId={breakpointId}>
      <div
        className="absolute bg-transparent will-change-transform pointer-events-none opacity-100"
        style={{
          transform: `translateX(${ex}px) translateY(${ey}px) rotate(${rotation}deg)`,
          width: ew,
          height: eh,
        }}
      >
        {/* grabbing node */}
        <CapturedNodeContainer
          node={node}
          scale={globalScale}
          nodeRect={nodeRect}
          breakpointId={breakpointId}
        />

        {/* selection box */}
        {node && props.showSelectionBox && (
          <SelectionBox
            showSelectionColored={props.showSelectionColored}
            isDimmed={props.isDimmed}
            node={node}
            breakpointId={breakpointId}
          />
        )}

        {/* {node && props.showSelectionBox && !props.showSelectionColored && (
          <div
            className="absolute inset-0"
            style={{
              border: props.isDimmed
                ? "1px dashed #0099ff"
                : "1px solid #0099ff",
            }}
          ></div>
        )} */}

        {/* grab box */}
        {/* {node && props.showSelectionBox && props.showSelectionColored && (
          <div
            className="absolute inset-0 bg-[#0099ff]/20 border-[#0099ff] border-solid border"
            // style={{
            //   border: "1px solid #0099ff",
            // }}
          ></div>
        )} */}

        {/* handles */}
        {node &&
          (props.showResizeHandles ||
            props.showRoundHandles ||
            props.showRotateHandles) && (
            <SelectionHandleView
              node={node}
              breakpointId={breakpointId}
              bounds={bounds!}
              nodeRotation={rotation}
              nodeScale={scale}
              nodeRect={nodeRect}
              showRoundHandles={props.showRoundHandles!}
              showResizeHandles={props.showResizeHandles!}
              showRotateHandles={props.showRotateHandles!}
            />
          )}

        {/* grab button */}
        {node && rotation % 360 == 0 && props.showExchangeButton && (
          <HandleGrabButtonComponent
            node={node}
            breakpointId={breakpointId}
            nodeRotation={rotation}
            nodeScale={scale}
            bounds={bounds!}
            nodeRect={nodeRect}
            isDimmed={props.isDimmed!}
          />
        )}
      </div>
    </GrabWrapper>
  );
};

const CapturedNodeContainer: FunctionComponent<{
  node: AnyNode;
  scale: number;
  nodeRect: DOMRect;
  breakpointId: string;
}> = ({ node, scale, nodeRect, breakpointId }) => {
  const grabbingNodeId = useStudioStore((state) =>
    state.grabbing ? state.capturedNodeId : ""
  );
  const grabbingNode = useDocumentStore((state) =>
    state.getNodeFromCurrentPage(breakpointId, grabbingNodeId)
  );

  if (grabbingNode && grabbingNode.id == node.id) {
    return (
      <div className="absolute inset-0 pointer-events-none touch-none opacity-65">
        <div
          className="absolute inset-0"
          style={{
            width: nodeRect.width,
            height: nodeRect.height,
            transformOrigin: "top left",
            transform: `scale(${scale})`,
          }}
        >
          <RealNodeView
            breakpointId={breakpointId}
            id={`grab_${breakpointId}::${grabbingNode.id}`}
            node={grabbingNode}
            overrideStyle={{ left: 0, top: 0, position: "relative" }}
          />
          <div className="absolute inset-0 box-border border border-[#0099ff]"></div>
        </div>
      </div>
    );
  }
  return <></>;
};

// SelectionView.defaultProps = defaultProps;

const HandleResizeComponent: FunctionComponent<{
  rotation: number;
  direction: string;
  handle: ReactDOMAttributes;
  breakpointId: string;
}> = ({ rotation, direction, handle, breakpointId }) => {
  const selectors: Record<string, string> = {
    t: "handle-resize-t",
    b: "handle-resize-b",
    l: "handle-resize-l",
    r: "handle-resize-r",
    tl: "handle-resize-tl",
    tr: "handle-resize-tr",
    bl: "handle-resize-bl",
    br: "handle-resize-br",
  };
  return (
    <div
      style={{
        cursor: `url("data:image/svg+xml,${resizeCursor.replaceAll(
          "*rotate*",
          `${rotation}`
        )}") 12 12, pointer`,
      }}
      className={`${
        selectors[direction]
      } select-none text-center content-center text-sm ${
        direction.length > 1 ? "handle-resize-round" : ""
      }`}
      {...handle}
    >
      {/* {direction.length == 1 ? direction : ""} */}
    </div>
  );
};

const HandleRotateComponent: FunctionComponent<{
  rotation: number;
  direction: string;
  handle: ReactDOMAttributes;
  breakpointId: string;
}> = ({ rotation, direction, handle, breakpointId }) => {
  const selectors: Record<string, string> = {
    tl: "handle-rotate-tl",
    tr: "handle-rotate-tr",
    bl: "handle-rotate-bl",
    br: "handle-rotate-br",
  };
  return (
    <div
      style={{
        cursor: `url("data:image/svg+xml,${rotateCursor.replaceAll(
          "*rotate*",
          `${rotation}`
        )}") 12 12, pointer`,
      }}
      className={`${selectors[direction]} select-none text-sm text-center`}
      {...handle}
    >
      {/* {direction} */}
    </div>
  );
};

const GrabWrapper: FunctionComponent<{
  node: AnyNode;
  breakpointId: string;
  children: React.ReactNode;
}> = ({ node, children, breakpointId }) => {
  const isGrabbing = useStudioStore(
    (state) =>
      state.grabbing &&
      state.capturedNodeId == node.id &&
      state.capturedBreakpointId == breakpointId
  );
  const { grabbingX, grabbingY } = useStudioStore((state) => ({
    grabbingX: isGrabbing ? state.grabbingX : 0,
    grabbingY: isGrabbing ? state.grabbingY : 0,
  }));

  // console.log("grab offset:", grabbingX, grabbingY, node);
  return (
    <div
      style={{
        position: "absolute",
        left: `${grabbingX}px`,
        top: `${grabbingY}px`,
      }}
    >
      {children}
    </div>
  );
};

const HandleGrabButtonComponent: FunctionComponent<{
  node: AnyNode;
  breakpointId: string;
  nodeRotation: number;
  nodeScale: number;
  bounds: DOMRect;
  nodeRect: DOMRect;
  // primary: boolean;
  isDimmed: boolean;
}> = ({
  nodeRotation,
  nodeScale,
  bounds,
  node,
  nodeRect,
  isDimmed,
  breakpointId,
}) => {
  // console.log("selection view: HandleSwapButtonComponent");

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

  var store = useStudioStore((state) => ({
    setCapturedNodeId: state.setCapturedNodeId,
    setGrabbing: state.setGrabbing,
    setGrabbingOffset: state.setGrabbingOffset,
  }));

  var updateNodeIndex = useDocumentStore(
    (state) => state.updateNodeIndexInCurrentPage
  );

  const bind = useGesture(
    {
      onHover: (state) => {
        // console.log(state);
        // if (state.down) return;
        store.setCapturedNodeId(breakpointId, state.active ? node.id : "");
      },
      onDrag: ({
        event,
        first,
        last,
        active,
        movement: [mx, my],
        args,
        memo = {},
      }) => {
        event.stopPropagation();
        if (first) {
          document.body.classList.add("grabbing");
          store.setGrabbing(true);
          // const el = document.getElementById(node.id!);
          // if (el != null) {
          //   React.cloneElement(<RealNodeView node={node} />);
          //   // var clone = el.cloneNode(true);
          //   // setCloneElement(clone);
          // }
          store.setGrabbingOffset(0, 0);

          // const el = document.getElementById(node.id!);
          // if (el != null) {
          //   memo.el = el;
          //   memo.parent = el.parentElement;
          //   console.log("drag 333", memo.el, memo.parent);
          // }
        } else if (last) {
          document.body.classList.remove("grabbing");
          store.setGrabbing(false);
          store.setGrabbingOffset(0, 0);
        }

        if (active) {
          const direction = args[0];
          store.setGrabbingOffset(
            direction == "horizontal" ? mx : 0,
            direction == "vertical" ? my : 0
          );

          if (!first) {
            var el = memo.el;
            if (!el) {
              var grab = document.getElementById(
                `grab_${breakpointId}::${node.id}`
              );
              memo.grab = grab;
              el = document.getElementById(`${breakpointId}::${node.id}`);
              memo.el = el;
            }
            const parent = el?.parentElement;
            if (parent) {
              var grabBounds = memo.grab.getBoundingClientRect();
              var foundDir = 1; // 1-before, 2-after
              var foundIndex = -1; // 插入index
              const count = parent.childElementCount;
              for (var i = 0; i < count; i++) {
                var e = parent.children[i];
                if (e == el) {
                  foundDir = 2;
                  continue;
                }
                var b = e.getBoundingClientRect();
                if (direction == "vertical") {
                  if (foundDir == 1 && grabBounds.top < b.top + b.height / 3) {
                    foundIndex = i;
                    break;
                  } else if (foundDir == 2) {
                    if (grabBounds.bottom > b.top + (b.height / 3) * 2) {
                      foundIndex = i;
                      continue;
                    } else break;
                  }
                } else if (direction == "horizontal") {
                  if (foundDir == 1 && grabBounds.left < b.left + b.width / 3) {
                    foundIndex = i;
                    break;
                  } else if (foundDir == 2) {
                    if (grabBounds.right > b.left + (b.width / 3) * 2) {
                      foundIndex = i;
                      continue;
                    } else break;
                  }
                }
              }

              if (foundIndex > -1) {
                // console.log("drag e: 3", foundIndex, foundDir);
                updateNodeIndex(breakpointId, node.id, foundIndex);
              }
            }
          }
        }

        // console.log("drag 111", first, last, mx, my);

        return memo;
      },
      onClick: ({ event }) => {
        event.stopPropagation();
        store.setCapturedNodeId(breakpointId, node.id);
        console.log("click", event);
      },
    },
    {
      drag: {
        filterTaps: true,
        // axis: "y",
      },
    }
  );

  const parent = useDocumentStore((state) =>
    state.getNodeParentFromCurrentPage(breakpointId, node.id)
  );

  var direction = undefined;
  if (
    parent &&
    parent.layout == "stack" &&
    (parent.children?.length ?? 0) > 1
  ) {
    direction = parent.stackDirection;
  }

  const className = isDimmed
    ? "bg-[#ffffff] text-[#0099ff] after:opacity-20 after:bg-[#0099ff] after:inset-0 after:absolute"
    : "bg-[#0099ff] text-[#ffffff]";
  if (direction == "horizontal") {
    return (
      <button
        {...bind(direction)}
        className={cn(
          "absolute flex items-center justify-center w-5 h-5 overflow-hidden pointer-events-auto touch-none cursor-grab rotate-90 rounded-full",
          className
        )}
        style={{
          top: nodeRect.height * nodeScale + 10,
          left: (nodeRect.width * nodeScale - 20) / 2,
        }}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12">
          <path
            d="M 1 2.5 C 1 1.948 1.448 1.5 2 1.5 L 10 1.5 C 10.552 1.5 11 1.948 11 2.5 L 11 2.5 C 11 3.052 10.552 3.5 10 3.5 L 2 3.5 C 1.448 3.5 1 3.052 1 2.5 Z"
            fill="currentColor"
          ></path>
          <path
            d="M 1 6 C 1 5.448 1.448 5 2 5 L 10 5 C 10.552 5 11 5.448 11 6 L 11 6 C 11 6.552 10.552 7 10 7 L 2 7 C 1.448 7 1 6.552 1 6 Z"
            fill="currentColor"
          ></path>
          <path
            d="M 1 9.5 C 1 8.948 1.448 8.5 2 8.5 L 10 8.5 C 10.552 8.5 11 8.948 11 9.5 L 11 9.5 C 11 10.052 10.552 10.5 10 10.5 L 2 10.5 C 1.448 10.5 1 10.052 1 9.5 Z"
            fill="currentColor"
          ></path>
        </svg>
      </button>
    );
  }
  //
  if (direction == "vertical") {
    return (
      <button
        {...bind(direction)}
        className={cn(
          "absolute flex items-center justify-center w-5 h-5 overflow-hidden pointer-events-auto touch-none cursor-grab rounded-full",
          className
        )}
        // draggable={true}
        style={{
          left: -(20 + 10),
          top: (nodeRect.height * nodeScale - 20) / 2,
        }}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12">
          <path
            d="M 1 2.5 C 1 1.948 1.448 1.5 2 1.5 L 10 1.5 C 10.552 1.5 11 1.948 11 2.5 L 11 2.5 C 11 3.052 10.552 3.5 10 3.5 L 2 3.5 C 1.448 3.5 1 3.052 1 2.5 Z"
            fill="currentColor"
          ></path>
          <path
            d="M 1 6 C 1 5.448 1.448 5 2 5 L 10 5 C 10.552 5 11 5.448 11 6 L 11 6 C 11 6.552 10.552 7 10 7 L 2 7 C 1.448 7 1 6.552 1 6 Z"
            fill="currentColor"
          ></path>
          <path
            d="M 1 9.5 C 1 8.948 1.448 8.5 2 8.5 L 10 8.5 C 10.552 8.5 11 8.948 11 9.5 L 11 9.5 C 11 10.052 10.552 10.5 10 10.5 L 2 10.5 C 1.448 10.5 1 10.052 1 9.5 Z"
            fill="currentColor"
          ></path>
        </svg>
      </button>
    );
  }
  //
  return <></>;
};

const HandleRoundComponent: FunctionComponent<{
  radius: number;
  radiusPerCorner: boolean | undefined;
  radiusTopLeft: number | undefined;
  radiusTopRight: number | undefined;
  radiusBottomLeft: number | undefined;
  radiusBottomRight: number | undefined;
  direction: string;
  handle: ReactDOMAttributes;
}> = (args) => {
  return <div className="absolute "></div>;
};

const SelectionHandleView: FunctionComponent<{
  node: AnyNode;
  breakpointId: string;
  bounds: DOMRect;
  nodeRotation: number;
  nodeScale: number;
  nodeRect: DOMRect;
  showRoundHandles: boolean;
  showResizeHandles: boolean;
  showRotateHandles: boolean;
}> = ({
  node,
  breakpointId,
  bounds,
  nodeScale,
  nodeRotation,
  nodeRect,
  showRoundHandles,
  showResizeHandles,
  showRotateHandles,
}) => {
  // console.log("selection view: SelectionHandleView");

  // console.log(
  //   "123",
  //   node.width,
  //   node.height,
  //   bounds,
  //   node.rotation
  //   // Math.sin(rotation)
  //   // Math.sin(0),
  //   // Math.sin(45),
  //   // Math.sin(90),
  //   // Math.sin(135),
  //   // Math.sin(180),
  //   // Math.sin(360)
  // );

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

  const { updateNode } = useDocumentStore((state) => ({
    // resize: state.resize,
    updateNode: state.updateNodeInCurrentPage,
  }));

  const resizeHandle = useDrag(
    ({
      // xy: [clientX, clientY],
      // delta: [dx, dy],
      movement: [mx, my],
      args,
      first,
      active,
      // offset: [ox, oy],
      event,
      memo = {},
    }) => {
      event.stopPropagation();
      const dir: String = args[0];

      // console.log("drag", "delta", args, nodeRect, first, active);
      if (first) {
        var center = {
          x: nodeRect.x + nodeRect.width * 0.5,
          y: nodeRect.y + nodeRect.height * 0.5,
        };
        // 获取起始点的坐标
        const startPoint = calculateRotatedPointCoordinate(
          {
            x: nodeRect.x + (dir.includes("r") ? nodeRect.width : 0),
            y: nodeRect.y + (dir.includes("b") ? nodeRect.height : 0),
          },
          center,
          nodeRotation
        );
        // 获取对称点的坐标
        const symmetricPoint = calculateRotatedPointCoordinate(
          {
            x: nodeRect.x + (dir.includes("r") ? 0 : nodeRect.width),
            y: nodeRect.y + (dir.includes("b") ? 0 : nodeRect.height),
          },
          center,
          nodeRotation
        );
        memo = {
          // center: center,
          startPoint: startPoint,
          symmetricPoint: symmetricPoint,
          // bounds: { x: nodeRect.x, y: nodeRect.y },
        };
        // console.log(
        //   "drag",
        //   nodeRect,
        //   memo,
        //   // dx,
        //   // dy,
        //   // ox,
        //   // oy,
        //   args,
        //   bounds
        // );
      }

      if (active && !first) {
        const curPositon = {
          x: mx / nodeScale + memo.startPoint.x,
          y: my / nodeScale + memo.startPoint.y,
        };

        const newCenterPoint = {
          x: curPositon.x + (memo.symmetricPoint.x - curPositon.x) / 2,
          y: curPositon.y + (memo.symmetricPoint.y - curPositon.y) / 2,
        };
        const newTopLeftPoint = calculateRotatedPointCoordinate(
          curPositon,
          newCenterPoint,
          -nodeRotation
        );

        const newBottomRightPoint = calculateRotatedPointCoordinate(
          memo.symmetricPoint,
          newCenterPoint,
          -nodeRotation
        );

        var newWidth =
          (node.widthType ?? "fixed") == "fixed" && dir != "t" && dir != "b"
            ? Math.abs(newBottomRightPoint.x - newTopLeftPoint.x)
            : undefined;
        var newHeight =
          (node.heightType ?? "fixed") == "fixed" && dir != "l" && dir != "r"
            ? Math.abs(newBottomRightPoint.y - newTopLeftPoint.y)
            : undefined;

        // console.log(
        //   "resize",
        //   // [first, active],
        //   [mx, my],
        //   curPositon,
        //   newCenterPoint,
        //   newTopLeftPoint,
        //   newBottomRightPoint,
        //   [newWidth, newHeight]
        // );

        // const ht: number = args[0];
        // if (ht == 2 || ht == 4 || ht == 7) {
        //   dx = -dx;
        // }
        // if (ht == 3 || ht == 4 || ht == 8) {
        //   dy = -dy;
        // }
        // var newWidth =
        //   (node.widthType ?? "fixed") == "fixed" && ht != 5 && ht != 8
        //     ? node.width! - dx / globalScale
        //     : undefined;
        // var newHeight =
        //   (node.heightType ?? 0) == 0 && ht != 6 && ht != 7
        //     ? node.height! - dy / globalScale
        //     : undefined;
        if (node.aspectRatio) {
          if (newWidth) {
            if (node.heightType ?? "fixed" == "fixed")
              newHeight = newWidth / node.aspectRatio;
          } else if (newHeight) {
            if ((node.widthType ?? "fixed") == "fixed")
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

        updateNode(breakpointId, node.id, {
          ...(newWidth !== undefined && { width: newWidth }),
          ...(newHeight !== undefined && { height: newHeight }),
        });
      }

      return memo;
    },
    {
      // from: [bounds.x, bounds.y],
      filterTaps: true,
    }
  );

  const rotateHandle = useDrag(
    ({
      xy: [clientX, clientY],
      delta: [dx, dy],
      first,
      active,
      memo = {},
      event,
      ...rest
    }) => {
      event.stopPropagation();
      // console.log(
      //   "rotate",
      //   "xy",
      //   [clientX, clientY],
      //   "delta",
      //   [dx, dy],
      //   "first",
      //   first,
      //   "memo",
      //   memo,
      //   "rest",
      //   rest
      // );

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
        // console.log(
        //   "rotate delta:",
        //   dx,
        //   dy,
        //   startVector,
        //   endVector,
        //   dotProduct,
        //   crossProduct,
        //   angleRad,
        //   angleDeg,
        //   node.rotation
        // );
        if (angleDeg != 0) {
          updateNode(breakpointId, node.id, {
            rotation: Math.round(memo.angle + angleDeg),
          });
        }
      }

      return memo;
    },
    {
      // pointer: {
      //   touch: true,
      //   // mouse: true,
      //   // capture: true,
      //   // lock: true,
      // },
      filterTaps: true,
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

  // console.log(-250 % 180, 250 % 180, nodeRotation, nodeRotation % 180);

  var rotation = nodeRotation % 180;
  var rotateHandleAttrs = rotateHandle();

  return (
    <>
      {/* 四个角旋转 */}
      {showRotateHandles && (
        <>
          <HandleRotateComponent
            rotation={rotation - 135}
            direction="tl"
            handle={rotateHandleAttrs}
            breakpointId={breakpointId}
          />
          <HandleRotateComponent
            rotation={rotation - 45}
            direction="tr"
            handle={rotateHandleAttrs}
            breakpointId={breakpointId}
          />
          <HandleRotateComponent
            rotation={rotation + 135}
            direction="bl"
            handle={rotateHandleAttrs}
            breakpointId={breakpointId}
          />
          <HandleRotateComponent
            rotation={rotation + 45}
            direction="br"
            handle={rotateHandleAttrs}
            breakpointId={breakpointId}
          />
        </>
      )}

      {showResizeHandles && (
        <>
          {/* 四个角 */}
          <HandleResizeComponent
            rotation={rotation - 135}
            direction="tl"
            handle={resizeHandle("tl")}
            breakpointId={breakpointId}
          />
          <HandleResizeComponent
            rotation={rotation - 45}
            direction="tr"
            handle={resizeHandle("tr")}
            breakpointId={breakpointId}
          />
          <HandleResizeComponent
            rotation={rotation + 135}
            direction="bl"
            handle={resizeHandle("bl")}
            breakpointId={breakpointId}
          />
          <HandleResizeComponent
            rotation={rotation + 45}
            direction="br"
            handle={resizeHandle("br")}
            breakpointId={breakpointId}
          />

          {/* 四条边 */}
          <HandleResizeComponent
            rotation={rotation - 90}
            direction="t"
            handle={resizeHandle("t")}
            breakpointId={breakpointId}
          />
          <HandleResizeComponent
            rotation={rotation + 180}
            direction="l"
            handle={resizeHandle("l")}
            breakpointId={breakpointId}
          />
          <HandleResizeComponent
            rotation={rotation + 0}
            direction="r"
            handle={resizeHandle("r")}
            breakpointId={breakpointId}
          />
          <HandleResizeComponent
            rotation={rotation + 90}
            direction="b"
            handle={resizeHandle("b")}
            breakpointId={breakpointId}
          />
        </>
      )}
    </>
  );
};

export { SelectionView };
