"user client";

import useProjectStore from "@/store/project";
import { getNodeById } from "../../../store/project";
import {
  FunctionComponent,
  HTMLInputTypeAttribute,
  ReactNode,
  useEffect,
  useState,
} from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { TextField } from "@/components/textfield";
import {
  ControlSection,
  ControlSectionContent,
  ControlSectionItem,
  ControlSectionItemLabel,
  ControlSectionItemValue,
  ControlType,
  ControlTypeProps,
} from "@/components/property-section";

const DirHorIcon = (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16">
    <path
      d="M 2 7.75 L 14 7.75"
      fill="transparent"
      strokeWidth="1.5"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    ></path>
    <path
      d="M 4 5 L 1 7.75 L 4 10.5"
      fill="transparent"
      strokeWidth="1.5"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    ></path>
    <path
      d="M 12 5 L 15 7.75 L 12 10.5"
      fill="transparent"
      strokeWidth="1.5"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    ></path>
  </svg>
);
const DirVetIcon = (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16">
    <path
      d="M 7.75 3 L 7.75 13"
      fill="transparent"
      strokeWidth="1.5"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    ></path>
    <path
      d="M 10.5 5 L 7.75 2.5 L 5 5"
      fill="transparent"
      strokeWidth="1.5"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    ></path>
    <path
      d="M 10.5 11 L 7.75 13.5 L 5 11"
      fill="transparent"
      strokeWidth="1.5"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    ></path>
  </svg>
);
const AlignTopIcon = (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="10">
    <path
      d="M 0 0.75 C 0 0.336 0.336 0 0.75 0 L 13.25 0 C 13.664 0 14 0.336 14 0.75 L 14 0.75 C 14 1.164 13.664 1.5 13.25 1.5 L 0.75 1.5 C 0.336 1.5 0 1.164 0 0.75 Z"
      fill="currentColor"
    ></path>
    <path
      d="M 4 5 C 4 3.895 4.895 3 6 3 L 8 3 C 9.105 3 10 3.895 10 5 L 10 8 C 10 9.105 9.105 10 8 10 L 6 10 C 4.895 10 4 9.105 4 8 Z"
      fill="currentColor"
    ></path>
  </svg>
);
const AlignCenterIcon = (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="14">
    <path
      d="M 0 6.75 C 0 6.336 0.336 6 0.75 6 L 15.25 6 C 15.664 6 16 6.336 16 6.75 L 16 6.75 C 16 7.164 15.664 7.5 15.25 7.5 L 0.75 7.5 C 0.336 7.5 0 7.164 0 6.75 Z"
      fill="currentColor"
    ></path>
    <path
      d="M 5 3.5 C 5 2.395 5.895 1.5 7 1.5 L 9 1.5 C 10.105 1.5 11 2.395 11 3.5 L 11 10 C 11 11.105 10.105 12 9 12 L 7 12 C 5.895 12 5 11.105 5 10 Z"
      fill="currentColor"
    ></path>
  </svg>
);
const AlignBottomIcon = (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="10">
    <path
      d="M 0 9.25 C 0 8.836 0.336 8.5 0.75 8.5 L 13.25 8.5 C 13.664 8.5 14 8.836 14 9.25 L 14 9.25 C 14 9.664 13.664 10 13.25 10 L 0.75 10 C 0.336 10 0 9.664 0 9.25 Z"
      fill="currentColor"
    ></path>
    <path
      d="M 4 2 C 4 0.895 4.895 0 6 0 L 8 0 C 9.105 0 10 0.895 10 2 L 10 5 C 10 6.105 9.105 7 8 7 L 6 7 C 4.895 7 4 6.105 4 5 Z"
      fill="currentColor"
    ></path>
  </svg>
);
const AlignLeftIcon = (
  <svg xmlns="http://www.w3.org/2000/svg" width="11" height="12">
    <path
      d="M 0 0.75 C 0 0.336 0.336 0 0.75 0 L 0.75 0 C 1.164 0 1.5 0.336 1.5 0.75 L 1.5 11.25 C 1.5 11.664 1.164 12 0.75 12 L 0.75 12 C 0.336 12 0 11.664 0 11.25 Z"
      fill="currentColor"
    ></path>
    <path
      d="M 3 5 C 3 3.895 3.895 3 5 3 L 9 3 C 10.105 3 11 3.895 11 5 L 11 7 C 11 8.105 10.105 9 9 9 L 5 9 C 3.895 9 3 8.105 3 7 Z"
      fill="currentColor"
    ></path>
  </svg>
);
const AlignMiddleIcon = (
  <svg xmlns="http://www.w3.org/2000/svg" width="13" height="12">
    <path
      d="M 6 0.75 C 6 0.336 6.336 0 6.75 0 L 6.75 0 C 7.164 0 7.5 0.336 7.5 0.75 L 7.5 11.25 C 7.5 11.664 7.164 12 6.75 12 L 6.75 12 C 6.336 12 6 11.664 6 11.25 Z"
      fill="currentColor"
    ></path>
    <path
      d="M 1.5 5 C 1.5 3.895 2.395 3 3.5 3 L 10 3 C 11.105 3 12 3.895 12 5 L 12 7 C 12 8.105 11.105 9 10 9 L 3.5 9 C 2.395 9 1.5 8.105 1.5 7 Z"
      fill="currentColor"
    ></path>
  </svg>
);
const AlignRightIcon = (
  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12">
    <path
      d="M 10 0.75 C 10 0.336 10.336 0 10.75 0 L 10.75 0 C 11.164 0 11.5 0.336 11.5 0.75 L 11.5 11.25 C 11.5 11.664 11.164 12 10.75 12 L 10.75 12 C 10.336 12 10 11.664 10 11.25 Z"
      fill="currentColor"
    ></path>
    <path
      d="M 0.5 5 C 0.5 3.895 1.395 3 2.5 3 L 6.5 3 C 7.605 3 8.5 3.895 8.5 5 L 8.5 7 C 8.5 8.105 7.605 9 6.5 9 L 2.5 9 C 1.395 9 0.5 8.105 0.5 7 Z"
      fill="currentColor"
    ></path>
  </svg>
);

export default function NodeProps(props: { nodeId: string }) {
  const node = useProjectStore((state) => getNodeById(state, props.nodeId));

  return (
    <div className="flex flex-col gap-2 text-sm py-3">
      <PositionView nodeId={props.nodeId} />
      <SizeView nodeId={props.nodeId} />
      <LayoutView nodeId={props.nodeId} />
      {/* <EffectsView nodeId={props.nodeId} />
      <OverlaysView nodeId={props.nodeId} /> */}
      <StylesView nodeId={props.nodeId} />
      <TransformsView nodeId={props.nodeId} />
      <ComponentView nodeId={props.nodeId} />
    </div>
  );
}

const SectionWrapper: FunctionComponent<{
  title: string;
  children?: ReactNode;
}> = ({ title, children }) => (
  <div className="flex flex-col px-3 pb-2.5 select-none">
    <div className="flex flex-row justify-between items-center h-12 border-t border-t-gray-200 text-xs">
      <div>{title}</div>
      {/* <div>{children}</div> */}
    </div>
    <div className="flex flex-col pl-3 text-xs gap-1.5">{children}</div>
  </div>
);

const SectionTitle: FunctionComponent<{
  title: string;
  children?: ReactNode;
}> = ({ title, children }) => (
  <div className="flex flex-row justify-between px-3">
    <div>{title}</div>
    <div>{children}</div>
  </div>
);

const PositionView: FunctionComponent<{ nodeId: string }> = ({ nodeId }) => {
  const props = useProjectStore((state) => {
    var node = getNodeById(state, nodeId)!;
    return {
      position: node.position ?? "relative",
      top: node.top,
      left: node.left,
      right: node.right,
      bottom: node.bottom,
      centerAnchorX: node.centerAnchorX,
      centerAnchorY: node.centerAnchorY,
      constraintsLocked: node.constraintsLocked,
      positionStickyTop: node.positionStickyTop ?? 0,
      zIndex: node.zIndex,
    };
  });

  const updateNode = useProjectStore((state) => state.updateNode);

  const controls: Record<string, ControlTypeProps> = {
    position: {
      type: ControlType.Enum,
      title: "Type",
      options: ["absolute", "relative", "fixed", "sticky"],
      optionTitles: ["Absolute", "Relative", "Fixed", "Sticky"],
    },
    positionStickyTop: {
      type: ControlType.Number,
      title: "Sticky Top",
      displayStepper: true,
      defaultValue: props.positionStickyTop,
      hidden: (props) => props.position != "sticky",
    },
  };

  return (
    <ControlSection
      header={{ title: "Position" }}
      props={props}
      controls={controls}
      onValueChange={(key, value) => {
        console.log("onvaluechanged:", { [key]: value });
        updateNode(nodeId, { [key]: value });
      }}
    />
  );

  //   const positions = ["absolute", "relative", "fixed", "sticky"];

  //   return (
  //     <SectionWrapper title="Position">
  //       <div className="flex flex-row items-center h-9">
  //         <div className="flex-1/3 text-gray-500">Type</div>
  //         <div className="flex-2/3">
  //           <Select
  //             value={props.position}
  //             onValueChange={(value: NodePositionAttribute) =>
  //               updateNode(nodeId, { position: value })
  //             }
  //           >
  //             <SelectTrigger className="text-xs text-nowrap overflow-hidden h-7 px-1.5">
  //               <SelectValue />
  //             </SelectTrigger>
  //             <SelectContent>
  //               {positions?.map((item) => (
  //                 <SelectItem
  //                   key={`pos_${item}`}
  //                   className="text-xs"
  //                   value={item}
  //                 >
  //                   {item[0].toUpperCase() + item.substring(1)}
  //                 </SelectItem>
  //               ))}
  //             </SelectContent>
  //           </Select>
  //         </div>
  //       </div>
  //       {/* sticky */}
  //       {props.position == "sticky" && (
  //         <div className="flex flex-row items-center">
  //           <div className="flex-1/3">Top</div>
  //           <div className="flex flex-row justify-center items-center flex-2/3 gap-1 text-xs">
  //             <div>
  //               <TextField
  //                 className="text-xs md:text-xs h-7 px-1.5"
  //                 type="number"
  //                 value={props.positionStickyTop.toString()}
  //                 onValueChange={(value) =>
  //                   updateNode(nodeId, {
  //                     positionStickyTop: value == "" ? 0 : parseInt(value),
  //                   })
  //                 }
  //               />
  //             </div>
  //             <div className="flex flex-row">
  //               <Button
  //                 variant="outline"
  //                 size="sm"
  //                 className="rounded-none rounded-l-sm"
  //                 onClick={() =>
  //                   updateNode(nodeId, {
  //                     positionStickyTop: props.positionStickyTop - 1,
  //                   })
  //                 }
  //               >
  //                 -
  //               </Button>
  //               <Button
  //                 variant="outline"
  //                 size="sm"
  //                 className="rounded-none rounded-r-sm"
  //                 onClick={() =>
  //                   updateNode(nodeId, {
  //                     positionStickyTop: props.positionStickyTop + 1,
  //                   })
  //                 }
  //               >
  //                 +
  //               </Button>
  //             </div>
  //           </div>
  //         </div>
  //       )}
  //     </SectionWrapper>
  //   );
};

const SizeView: FunctionComponent<{ nodeId: string }> = ({ nodeId }) => {
  const getMinMaxType = (value: string | undefined): string => {
    if (value == undefined) return "0";
    if (value.lastIndexOf("%") == value.length - 1) return "0";
    if (value.lastIndexOf("vh") == value.length - 2) return "2";
    if (value.lastIndexOf("px") == value.length - 2) return "1";
    return "0";
  };

  const props = useProjectStore((state) => {
    var node = getNodeById(state, nodeId)!;
    return {
      aspectRatio: node.aspectRatio,

      width: node.width ?? 0,
      height: node.height ?? 0,
      widthType: node.widthType ?? 0, // 0-fixed, 1-relative, 2-fit-content, 3-fill
      heightType: node.heightType ?? 0, // 0-fixed, 1-relative, 2-fit-content, 3-fill, 4-viewport

      minWidth: node.minWidth,
      maxWidth: node.maxWidth,
      minHeight: node.minHeight,
      maxHeight: node.maxHeight,
      // custom types
      _minWidthType: getMinMaxType(node.minWidth),
      _maxWidthType: getMinMaxType(node.maxWidth),
      _minHeightType: getMinMaxType(node.minHeight),
      _maxHeightType: getMinMaxType(node.maxHeight),

      intrinsicWidth: node.intrinsicWidth,
      intrinsicHeight: node.intrinsicHeight,

      gridItemColumnSpan: node.gridItemColumnSpan,
      gridItemRowSpan: node.gridItemRowSpan,

      gridItemFillCellWidth: node.gridItemFillCellWidth,
      gridItemFillCellHeight: node.gridItemFillCellHeight,
      gridItemHorizontalAlignment: node.gridItemHorizontalAlignment,
      gridItemVerticalAlignment: node.gridItemVerticalAlignment,
    };
  });

  const updateNode = useProjectStore((state) => state.updateNode);

  const MinMaxWidthOptions = ["Rel", "Fixed"];
  const MinMaxHeightOptions = ["Rel", "Fixed", "Viewport"];

  const controls: Record<string, ControlTypeProps> = {
    width: {
      type: ControlType.Couple,
      title: "Width",
      controls: {
        width: {
          type: ControlType.Number,
          title: "Width",
        },
        widthType: {
          type: ControlType.Enum,
          title: "WidthType",
          defaultValue: "0",
          options: ["0", "1", "2", "3"],
          optionTitles: ["Fixed", "Relative", "Fit Content", "Fill"],
        },
      },
    },
    height: {
      type: ControlType.Couple,
      title: "Height",
      controls: {
        height: {
          type: ControlType.Number,
          title: "Height",
        },
        heightType: {
          type: ControlType.Enum,
          title: "HeightType",
          defaultValue: "0",
          options: ["0", "1", "2", "3", "4"],
          optionTitles: [
            "Fixed",
            "Relative",
            "Fit Content",
            "Fill",
            "Viewport",
          ],
        },
      },
    },
    minWidth: {
      type: ControlType.Couple,
      title: "Min Width",
      hidden: (props) => props.minWidth == undefined,
      controls: {
        minWidth: {
          type: ControlType.Number,
          title: "Min Width",
        },
        __minWidth: {
          type: ControlType.Enum,
          title: "_minWidthType",
          defaultValue: "0",
          options: ["0", "1"],
          optionTitles: ["Relative", "Fixed"],
        },
      },
    },
    maxWidth: {
      type: ControlType.Couple,
      title: "Max Width",
      hidden: (props) => props.maxWidth == undefined,
      controls: {
        maxWidth: {
          type: ControlType.Number,
          title: "Max Width",
        },
        __maxWidth: {
          type: ControlType.Enum,
          title: "_maxWidthType",
          defaultValue: "0",
          options: ["0", "1"],
          optionTitles: ["Relative", "Fixed"],
        },
      },
    },
    minHeight: {
      type: ControlType.Couple,
      title: "Min Height",
      hidden: (props) => props.minHeight == undefined,
      controls: {
        minHeight: {
          type: ControlType.Number,
          title: "Min Height",
        },
        __minHeight: {
          type: ControlType.Enum,
          title: "_minHeightType",
          defaultValue: "0",
          options: ["0", "1", "2"],
          optionTitles: ["Relative", "Fixed", "Viewport"],
        },
      },
    },
    maxHeight: {
      type: ControlType.Couple,
      title: "Max Height",
      hidden: (props) => props.maxHeight == undefined,
      controls: {
        maxHeight: {
          type: ControlType.Number,
          title: "Max Height",
        },
        __maxHeight: {
          type: ControlType.Enum,
          title: "_maxHeightType",
          defaultValue: "0",
          options: ["0", "1", "2"],
          optionTitles: ["Relative", "Fixed", "Viewport"],
        },
      },
    },
  };

  return (
    <ControlSection
      header={{ title: "Size" }}
      props={props}
      controls={controls}
      onValueChange={(key, value) => {
        console.log("onvaluechanged:", { [key]: value });
        const others: FrameNode = {};
        if (key == "widthType" || key == "heightType") {
          value = parseInt(value as string);
        } else if (key == "width" || key == "height") {
          if (props.aspectRatio != undefined) {
            if (key == "width")
              others["height"] = (value as number) / props.aspectRatio;
            else others["width"] = (value as number) * props.aspectRatio;
          }
        } else if (
          key == "__minWidth" ||
          key == "__maxWidth" ||
          key == "__minHeight" ||
          key == "__maxHeight"
        ) {
          // value = undefined;
          return;
        }
        updateNode(nodeId, { [key]: value, ...others });
      }}
    >
      {/* <ControlSectionContent>
        <ControlSectionItem>
          <ControlSectionItemLabel
            title={`${
              props.minWidth != undefined ||
              props.maxWidth != undefined ||
              props.minHeight != undefined ||
              props.maxHeight != undefined
                ? ""
                : "Min Max"
            }`}
          />
          <ControlSectionItemValue>
            <div></div>
          </ControlSectionItemValue>
        </ControlSectionItem>
      </ControlSectionContent> */}
    </ControlSection>
  );

  //   const widthTypes = ["Fixed", "Relative", "Fit Content", "Fill"];
  //   const heightTypes = ["Fixed", "Relative", "Fit Content", "Fill", "Viewport"];

  //   return (
  //     <SectionWrapper title="Size">
  //       <div className="flex flex-row items-center">
  //         <div className="flex-1/3">Width</div>
  //         <div className="flex flex-row justify-center items-center flex-2/3 gap-1 text-xs">
  //           <TextField
  //             className="text-xs md:text-xs h-7 px-1.5"
  //             type="number"
  //             value={props.width.toString()}
  //             onValueChange={(value) =>
  //               updateNode(nodeId, {
  //                 width: value == "" ? 0 : parseInt(value),
  //               })
  //             }
  //           />
  //           <Select
  //             value={props.widthType?.toString()}
  //             onValueChange={(value) =>
  //               updateNode(nodeId, { widthType: parseInt(value) })
  //             }
  //           >
  //             <SelectTrigger className="text-xs text-nowrap overflow-hidden h-7 px-1.5">
  //               <SelectValue />
  //             </SelectTrigger>
  //             <SelectContent>
  //               {widthTypes?.map((item, i) => (
  //                 <SelectItem
  //                   key={`wt_${item}`}
  //                   className="text-xs"
  //                   value={i.toString()}
  //                 >
  //                   {item}
  //                 </SelectItem>
  //               ))}
  //             </SelectContent>
  //           </Select>
  //         </div>
  //       </div>
  //       <div className="flex flex-row items-center">
  //         <div className="flex-1/3">Height</div>
  //         <div className="flex flex-row justify-center items-center flex-2/3 gap-1 text-xs">
  //           <TextField
  //             className="text-xs md:text-xs h-7 px-1.5"
  //             type="text"
  //             value={props.height.toString()}
  //             onValueChange={(value) =>
  //               updateNode(nodeId, {
  //                 height: value == "" ? 0 : parseInt(value),
  //               })
  //             }
  //           />
  //           <Select
  //             value={props.heightType?.toString()}
  //             onValueChange={(value) =>
  //               updateNode(nodeId, { heightType: parseInt(value) })
  //             }
  //           >
  //             <SelectTrigger className="text-xs text-nowrap overflow-hidden h-7 px-1.5">
  //               <SelectValue />
  //             </SelectTrigger>
  //             <SelectContent position="item-aligned">
  //               {heightTypes?.map((item, i) => (
  //                 <SelectItem
  //                   key={`ht_${item}`}
  //                   className="text-xs"
  //                   value={i.toString()}
  //                 >
  //                   {item}
  //                 </SelectItem>
  //               ))}
  //             </SelectContent>
  //           </Select>
  //         </div>
  //       </div>
  //       <div className="flex flex-row items-center">
  //         <div className="flex-1/3">Max Width</div>
  //         <div className="flex flex-row justify-center items-center flex-2/3 gap-1 text-xs">
  //           <TextField
  //             className="text-xs md:text-xs h-7 px-1.5"
  //             type="text"
  //             value={props.height.toString()}
  //             onValueChange={(value) =>
  //               updateNode(nodeId, {
  //                 height: value == "" ? 0 : parseInt(value),
  //               })
  //             }
  //           />
  //           <Select
  //             value={props.heightType?.toString()}
  //             onValueChange={(value) =>
  //               updateNode(nodeId, { heightType: parseInt(value) })
  //             }
  //           >
  //             <SelectTrigger className="text-xs text-nowrap overflow-hidden h-7 px-1.5">
  //               <SelectValue />
  //             </SelectTrigger>
  //             <SelectContent position="item-aligned">
  //               {heightTypes?.map((item, i) => (
  //                 <SelectItem
  //                   key={`ht_${item}`}
  //                   className="text-xs"
  //                   value={i.toString()}
  //                 >
  //                   {item}
  //                 </SelectItem>
  //               ))}
  //             </SelectContent>
  //           </Select>
  //         </div>
  //       </div>
  //     </SectionWrapper>
  //   );
};

const LayoutView: FunctionComponent<{ nodeId: string }> = ({ nodeId }) => {
  const props = useProjectStore((state) => {
    var node = getNodeById(state, nodeId)!;
    return {
      // layout
      layout: node.layout,
      gap: node.gap,

      // stack
      stackAlignment: node.stackAlignment,
      stackDirection: node.stackDirection,
      stackDistribution: node.stackDistribution,
      stackWrapEnabled: node.stackWrapEnabled,

      // grid
      gridRowCount: node.gridRowCount,
      gridColumnCount: node.gridColumnCount,
      gridAlignment: node.gridAlignment,
      gridColumnWidthType: node.gridColumnWidthType,
      gridColumnWidth: node.gridColumnWidth,
      gridColumnMinWidth: node.gridColumnMinWidth,
      gridRowHeightType: node.gridRowHeightType,
      gridRowHeight: node.gridRowHeight,

      // padding
      padding: node.padding,
      paddingPerSide: node.paddingPerSide,
      paddingTop: node.paddingTop,
      paddingRight: node.paddingRight,
      paddingBottom: node.paddingBottom,
      paddingLeft: node.paddingLeft,
    };
  });

  const updateNode = useProjectStore((state) => state.updateNode);

  const controls: Record<string, ControlTypeProps> = {
    layout: {
      type: ControlType.Enum,
      title: "Type",
      options: ["stack", "grid"],
      optionTitles: ["Stack", "Grid"],
      displaySegmentedControl: true,
    },
    stackDirection: {
      type: ControlType.Enum,
      title: "Direction",
      options: ["horizontal", "vertical"],
      optionTitles: [DirHorIcon, DirVetIcon],
      displaySegmentedControl: true,
      hidden: (props) => props.layout == "grid",
    },
    stackDistribution: {
      type: ControlType.Enum,
      title: "Distribute",
      options: [
        "start",
        "center",
        "end",
        "space-between",
        "space-around",
        "space-evenly",
      ],
      optionTitles: [
        "Start",
        "Center",
        "End",
        "Space Between",
        "Space Around",
        "Space Evenly",
      ],
      hidden: (props) => props.layout == "grid",
    },
    stackAlignment: {
      type: ControlType.Enum,
      title: "Align",
      options: ["start", "center", "end"],
      optionTitles:
        props.stackDirection == "vertical"
          ? [AlignLeftIcon, AlignMiddleIcon, AlignRightIcon]
          : [AlignTopIcon, AlignCenterIcon, AlignBottomIcon],
      displaySegmentedControl: true,
      hidden: (props) => props.layout == "grid",
    },
    stackWrapEnabled: {
      type: ControlType.Boolean,
      title: "Wrap",
      defaultValue: props.stackWrapEnabled ?? false,
      hidden: (props) => props.layout == "grid",
    },

    __gridColumnCount: {
      type: ControlType.Boolean,
      title: "Columns Type",
      enabledTitle: "Auto",
      disabledTitle: "Fixed",
      defaultValue: props.gridColumnCount == "auto-fill",
      hidden: (props) => props.layout != "grid",
    },
    gridColumnCount: {
      type: ControlType.Number,
      title: "Columns",
      min: 1,
      displayStepper: true,
      hidden: (props) =>
        props.layout != "grid" || props.gridColumnCount == "auto-fill",
    },
    gridRowCount: {
      type: ControlType.Number,
      title: "Rows",
      min: 0,
      displayStepper: true,
      hidden: (props) =>
        props.layout != "grid" || props.gridColumnCount == "auto-fill",
    },
    gridColumnWidth: {
      type: ControlType.Couple,
      title: "Width",
      controls: {
        gridColumnWidth: {
          type: ControlType.Number,
          title: "",
          min: 1,
          hidden: (props) =>
            props.layout != "grid" || props.gridColumnWidthType == "minmax",
        },
        gridColumnMinWidth: {
          type: ControlType.Number,
          title: "",
          min: 1,
          hidden: (props) =>
            props.layout != "grid" || props.gridColumnWidthType != "minmax",
        },
        gridColumnWidthType: {
          type: ControlType.Enum,
          title: "",
          options: ["minmax", "fixed"],
          optionTitles: ["Minmax", "Fixed"],
        },
      },
    },
    gridRowHeight: {
      type: ControlType.Couple,
      title: "Height",
      controls: {
        gridRowHeight: {
          type: ControlType.Number,
          title: "",
          min: 1,
          defaultValue: 200,
        },
        gridRowHeightType: {
          type: ControlType.Enum,
          title: "",
          options: ["fixed", "auto", "fit"],
          optionTitles: ["Fixed", "Fill Container", "Fit Content"],
        },
      },
      hidden: (props) =>
        props.layout != "grid" ||
        props.gridRowHeightType == "auto" ||
        props.gridRowHeightType == "fit",
    },
    gridRowHeightType: {
      type: ControlType.Enum,
      title: "Height",
      options: ["fixed", "auto", "fit"],
      optionTitles: ["Fixed", "Fill Container", "Fit Content"],
      hidden: (props) =>
        props.layout != "grid" ||
        (props.gridRowHeightType != "auto" && props.gridRowHeightType != "fit"),
    },
    gap: {
      type: ControlType.Number,
      title: "Gap",
      min: 0,
      max: 100,
      step: 1,
      defaultValue: props.gap ?? 0,
    },
    // padding: {
    //   type: ControlType.Number,
    //   title: "value",
    //   min: 0,
    //   hidden: (props) => true,
    // },
    // paddingPerSide:{
    //     type: ControlType.Boolean,
    //     title: "perside",
    //     defaultValue: props.paddingPerSide ?? false,
    //   },
    //   paddingTop:{
    //     type: ControlType.Number,
    //     title: "top",
    //     min: 0,
    //   },
    //   paddingLeft:{
    //     type: ControlType.Number,
    //     title: "left",
    //     min: 0,
    //   },
    padding: {
      type: ControlType.Edge,
      title: "Padding",
      edges: {
        value: {
          key: "padding",
          type: ControlType.Number,
          title: "value",
          min: 0,
          hidden: (props) => true,
        },
        perSide: {
          key: "paddingPerSide",
          type: ControlType.Boolean,
          title: "perside",
          defaultValue: props.paddingPerSide ?? false,
        },
        top: {
          key: "paddingTop",
          type: ControlType.Number,
          title: "top",
          min: 0,
        },
        left: {
          key: "paddingLeft",
          type: ControlType.Number,
          title: "left",
          min: 0,
        },
        right: {
          key: "paddingRight",
          type: ControlType.Number,
          title: "right",
          min: 0,
        },
        bottom: {
          key: "paddingBottom",
          type: ControlType.Number,
          title: "bottom",
          min: 0,
        },
      },
    },
  };

  return (
    <ControlSection
      header={{ title: "Layout" }}
      props={props}
      controls={controls}
      onValueChange={(key, value) => {
        console.log("onvaluechanged:", { [key]: value });
        if (key == "__gridColumnCount") {
          key = "gridColumnCount";
          if (value) {
            value = "auto-fill";
          } else {
            value = 3;
          }
        }
        updateNode(nodeId, { [key]: value });
      }}
    >
      {/* <ControlSectionContent>
            <ControlSectionItem>
              <ControlSectionItemLabel
                title={`${
                  props.minWidth != undefined ||
                  props.maxWidth != undefined ||
                  props.minHeight != undefined ||
                  props.maxHeight != undefined
                    ? ""
                    : "Min Max"
                }`}
              />
              <ControlSectionItemValue>
                <div></div>
              </ControlSectionItemValue>
            </ControlSectionItem>
          </ControlSectionContent> */}
    </ControlSection>
  );
};

const StylesView: FunctionComponent<{ nodeId: string }> = ({ nodeId }) => (
  <SectionWrapper title="Styles">123</SectionWrapper>
);
const TransformsView: FunctionComponent<{ nodeId: string }> = ({ nodeId }) => (
  <SectionWrapper title="Transforms">123</SectionWrapper>
);
const ComponentView: FunctionComponent<{ nodeId: string }> = ({ nodeId }) => (
  <SectionWrapper title="Component">123</SectionWrapper>
);
