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

export default function NodeProps(props: { nodeId: string }) {
  const node = useProjectStore((state) => getNodeById(state, props.nodeId));

  return (
    <div className="flex flex-col gap-2 text-sm py-3">
      <PositionView nodeId={props.nodeId} />
      <SizeView nodeId={props.nodeId} />
      <LayoutView nodeId={props.nodeId} />
      <EffectsView nodeId={props.nodeId} />
      <OverlaysView nodeId={props.nodeId} />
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
        } else if (key == "__minWidth") {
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
  //   <SectionWrapper title="Layout">123</SectionWrapper>
  const controls: Record<string, ControlTypeProps> = {
    id: {
      type: ControlType.Boolean,
      title: "ID",
    },
    width: {
      type: ControlType.Number,
      title: "Width",
      min: 0,
      max: 100,
      step: 0.5,
      displayStepper: true,
      defaultValue: 50,
      unit: "%",
    },
    height: {
      type: ControlType.Couple,
      title: "Height",
      controls: {
        height: {
          type: ControlType.Number,
          title: "Height",
          min: 0,
          defaultValue: 100,
        },
        heightType: {
          type: ControlType.Enum,
          title: "Height Type",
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
    parentid: {
      type: ControlType.String,
      title: "Parent Id",
      placeholder: "placeholder",
      defaultValue: nodeId,
    },
  };

  return (
    <ControlSection
      header={{ title: "Layout" }}
      props={{ id: "1", width: 5, height: 10, heightType: 0, parentid: "2" }}
      controls={controls}
    />
  );
};

const EffectsView: FunctionComponent<{ nodeId: string }> = ({ nodeId }) => {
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
      header={{ title: "Layout" }}
      props={props}
      controls={controls}
      onValueChange={(key, value) => {
        console.log("onvaluechanged:", { [key]: value });
        updateNode(nodeId, { [key]: value });
      }}
    />
  );
};

const OverlaysView: FunctionComponent<{ nodeId: string }> = ({ nodeId }) => (
  <SectionWrapper title="Overlays">123</SectionWrapper>
);
const StylesView: FunctionComponent<{ nodeId: string }> = ({ nodeId }) => (
  <SectionWrapper title="Styles">123</SectionWrapper>
);
const TransformsView: FunctionComponent<{ nodeId: string }> = ({ nodeId }) => (
  <SectionWrapper title="Transforms">123</SectionWrapper>
);
const ComponentView: FunctionComponent<{ nodeId: string }> = ({ nodeId }) => (
  <SectionWrapper title="Component">123</SectionWrapper>
);

// const InputWrapper: FunctionComponent<{
//   type: HTMLInputTypeAttribute;
//   value: string;
//   onValueChange: (value: string) => void;
// }> = ({ value, type, onValueChange }) => {
//   const [val, setVal] = useState(value);
//   // 缓存val值，用于触发hook
//   const [cache, setCache] = useState(value);

//   useEffect(() => {
//     console.log("effect", cache, val, value);
//     setVal(value);
//   }, [value, cache]);

//   return (
//     <Input
//       className="text-xs md:text-xs h-7 px-1.5"
//       value={val}
//       type={type}
//       onBlur={(e) => {
//         setCache(val == cache ? Math.random().toString() : val);
//         onValueChange(val);
//       }}
//       onChange={(e) => setVal(e.target.value)}
//     />
//   );
// };
