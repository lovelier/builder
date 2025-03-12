"use client";

import { Slot } from "@radix-ui/react-slot";
import { useGesture } from "@use-gesture/react";
import React from "react";
import { FunctionComponent } from "react";

export default function EditorPage() {
  return (
    // <div className="absolute inset-0">
    //   <ViewContainer>
    //     <MouseEventWrapper value="parent">
    //       <div className="flex flex-col items-center w-20 h-20 bg-red-100">
    //         <MouseEventWrapper value="clild">
    //           <div className="flex w-20 h-10 bg-green-100">123</div>
    //         </MouseEventWrapper>
    //       </div>
    //     </MouseEventWrapper>
    //   </ViewContainer>
    // </div>
    <div>
      <header>header</header>
      <main>
        <div className="sticky top-0">sticky 1</div>
        <div>
          <div className="h-[100px]">content 1</div>
          <div>
            <div className="sticky top-0">sticky 2</div>
            <div className="h-[1000px]">content 2</div>
          </div>
          <div>
            <div className="sticky top-0">sticky 3</div>
            <div className="h-[1000px]">content 2</div>
          </div>
          <div>
            <div className="sticky top-0">sticky 4</div>
            <div className="h-[1000px]">content 2</div>
          </div>
        </div>
      </main>
      <footer className="h-[1000px]">footer</footer>
    </div>
  );
}

const MouseEventWrapper: FunctionComponent<{
  children: React.ReactNode;
  value: String;
}> = ({ children, value }) => {
  var bind = useGesture(
    {
      onDrag: ({ event }) => {
        event.stopPropagation();
        console.log(value, "drag", event);
      },
      // onPointerOut: ({ event }) => {
      //   event.stopPropagation();
      // },
      // onPointerOver: ({ event }) => {
      //   event.stopPropagation();
      // },
      onClick: ({ event }) => {
        event.stopPropagation();
        console.log(value, "click", event.target, event);
        // setSelected(node);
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
    <Slot {...bind()} className="touch-none">
      {children}
    </Slot>
  );
};

const ViewContainer: FunctionComponent<{
  children: React.ReactNode;
}> = (props) => {
  // useEffect(() => {
  //   const handler = (e: Event) => e.preventDefault();
  //   document.addEventListener("gesturestart", handler);
  //   document.addEventListener("gesturechange", handler);
  //   document.addEventListener("gestureend", handler);
  //   return () => {
  //     document.removeEventListener("gesturestart", handler);
  //     document.removeEventListener("gesturechange", handler);
  //     document.removeEventListener("gestureend", handler);
  //   };
  // }, []);

  const ref = React.useRef<HTMLDivElement>(null);
  const pinchRef = React.useRef<HTMLDivElement>(null);
  const wheelRef = React.useRef<HTMLDivElement>(null);
  // const store = useStudioStore((state) => ({
  //   x: state.x,
  //   y: state.y,
  //   scale: state.scale,
  //   setScale: state.setScale,
  //   setPosition: state.setPosition,
  //   setToolState: state.setToolState,
  //   setSelected: state.setSelected,
  // }));

  // move
  var bind = useGesture(
    {
      onDrag: ({ pinching, cancel, offset: [x, y], active, ...rest }) => {
        console.log("ondrag");
        //   if (pinching) return cancel();
        //   if (active) {
        //     store.setPosition(x, y);
        //     store.setToolState(true, false);
        //   } else {
        //     store.setToolState(false, false);
        //   }
      },
      // onClickCapture: (e) => {
      //   console.log("onclickcapture", e);
      // },
      onClick: ({ event }) => {
        console.log("onclick viewcontainer", event.target, event);
      },
      onWheel: ({ delta: [dx, dy], active }) => {
        //   if (active) {
        //     store.setPosition(store.x + dx * -1, store.y + dy * -1);
        //     store.setToolState(true, false);
        //   } else {
        //     store.setToolState(false, false);
        //   }
      },
    },
    {
      // target: wheelRef,
      drag: {
        //   from: [store.x, store.y],
        // filterTaps: true,
      },
      wheel: {
        //   from: [store.x, store.y],
      },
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
      },
    },
    {
      target: pinchRef,
      pinch: {
        scaleBounds: { min: 0.01, max: 32 },
        rubberband: false,
        //   from: [store.scale, 0],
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
      className="absolute inset-0 touch-none bg-red-50"
      //   onClick={(e) => {
      //     console.log("click:", e);
      //     //   store.setSelected(undefined);
      //   }}
    >
      <div
        // {...pinchHandle()}
        ref={pinchRef}
        className="absolute touch-none inset-0 bg-green-50"
      >
        <div
          ref={ref}
          className="absolute"
          // style={{
          //   transform: `translateX(${store.x}px) translateY(${store.y}px) scale(${store.scale})`,
          //   transformOrigin: "top left",
          //   willChange: "transform",
          // }}
        >
          {props.children}
        </div>
        {/* <HudView /> */}
      </div>
    </div>
  );
};
