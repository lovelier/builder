"user client";

// import useProjectStore from "@/store/project";
// import { getNodeById } from "@/store/project";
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
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  IconDirectionHorizontal,
  IconDirectionVertical,
} from "@/components/icons/framer-direction";
import {
  IconAlignBottom,
  IconAlignCenterH,
  IconAlignCenterV,
  IconAlignLeft,
  IconAlignRight,
  IconAlignTop,
} from "@/components/icons/framer-align";
import useDocumentStore from "@/store/document";

export default function NodeProps(props: {
  breakpointId: string;
  nodeId: string;
}) {
  // const node = useProjectStore((state) => getNodeById(state, props.nodeId));

  return (
    <div className="flex flex-col h-full select-none">
      <div className="py-3 px-3 text-sm border-b">
        <div>Properties</div>
      </div>
      <div
        className="grow-0 overflow-auto overflow-x-hidden"
        style={{
          // 隐藏滚动条
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
      >
        <div className="flex flex-col text-sm">
          <PositionView
            breakpointId={props.breakpointId}
            nodeId={props.nodeId}
          />
          <SizeView breakpointId={props.breakpointId} nodeId={props.nodeId} />
          <LayoutView breakpointId={props.breakpointId} nodeId={props.nodeId} />
          {/* <EffectsView nodeId={props.nodeId} /> */}
          {/* <OverlaysView nodeId={props.nodeId} /> */}
          <StylesView breakpointId={props.breakpointId} nodeId={props.nodeId} />
          <TransformsView
            breakpointId={props.breakpointId}
            nodeId={props.nodeId}
          />
          {/* <ComponentView nodeId={props.nodeId} /> */}
        </div>
      </div>
    </div>
  );
}

const PositionView: FunctionComponent<{
  breakpointId: string;
  nodeId: string;
}> = ({ breakpointId, nodeId }) => {
  const props = useDocumentStore((state) => {
    var node = state.getNodeFromCurrentPage(breakpointId, nodeId)!;
    // console.log("PositionView", breakpointId, nodeId, node);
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
    };
  });

  const updateNode = useDocumentStore((state) => state.updateNodeInCurrentPage);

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
      onValueChange={(key, value, others) => {
        // console.log("onvaluechanged:", { [key]: value });
        updateNode(breakpointId, nodeId, { ...others, [key]: value });
      }}
    />
  );
};

const SizeView: FunctionComponent<{ breakpointId: string; nodeId: string }> = ({
  breakpointId,
  nodeId,
}) => {
  const getMinMaxType = (value: string | undefined): string => {
    if (value == undefined) return "0";
    if (value.lastIndexOf("%") == value.length - 1) return "0";
    if (value.lastIndexOf("vh") == value.length - 2) return "2";
    if (value.lastIndexOf("px") == value.length - 2) return "1";
    return "0";
  };

  const props = useDocumentStore((state) => {
    var node = state.getNodeFromCurrentPage(breakpointId, nodeId)!;
    return {
      aspectRatio: node.aspectRatio,

      width: node.width ?? 0,
      height: node.height ?? 0,
      widthType: node.widthType ?? "fixed", // 0-fixed, 1-relative, 2-fit-content, 3-fill
      heightType: node.heightType ?? "fixed", // 0-fixed, 1-relative, 2-fit-content, 3-fill, 4-viewport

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

  const updateNode = useDocumentStore((state) => state.updateNodeInCurrentPage);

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
          defaultValue: "fixed",
          options: ["fixed", "relative", "fit-content", "fill"],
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
          defaultValue: "fixed",
          options: ["fixed", "relative", "fit-content", "fill", "viewport"],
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
      onValueChange={(key, value, others) => {
        // console.log("onvaluechanged:", { [key]: value });
        others ??= {};
        if (key == "width" || key == "height") {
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
        updateNode(breakpointId, nodeId, { ...others, [key]: value });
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

const LayoutView: FunctionComponent<{
  breakpointId: string;
  nodeId: string;
}> = ({ breakpointId, nodeId }) => {
  const props = useDocumentStore((state) => {
    var node = state.getNodeFromCurrentPage(breakpointId, nodeId)!;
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

  const updateNode = useDocumentStore((state) => state.updateNodeInCurrentPage);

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
      optionTitles: [IconDirectionHorizontal, IconDirectionVertical],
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
          ? [IconAlignLeft, IconAlignCenterH, IconAlignRight]
          : [IconAlignTop, IconAlignCenterV, IconAlignBottom],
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
      hidden: (props) => props.layout != "grid",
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
      displayStepper: true,
      defaultValue: props.gap ?? 0,
    },
    padding: {
      type: ControlType.Edge,
      title: "Padding",
      edges: {
        type: "side",
        value: {
          prop: "padding",
          type: ControlType.Number,
          title: "value",
          min: 0,
        },
        perSide: {
          prop: "paddingPerSide",
          type: ControlType.Boolean,
          title: "perside",
          defaultValue: props.paddingPerSide ?? false,
        },
        top: {
          prop: "paddingTop",
          type: ControlType.Number,
          title: "T",
          min: 0,
        },
        left: {
          prop: "paddingLeft",
          type: ControlType.Number,
          title: "L",
          min: 0,
        },
        right: {
          prop: "paddingRight",
          type: ControlType.Number,
          title: "R",
          min: 0,
        },
        bottom: {
          prop: "paddingBottom",
          type: ControlType.Number,
          title: "B",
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
      onValueChange={(key, value, others) => {
        // console.log("onvaluechanged:", { [key]: value });
        if (key == "__gridColumnCount") {
          key = "gridColumnCount";
          if (value) {
            value = "auto-fill";
          } else {
            value = 3;
          }
        }
        updateNode(breakpointId, nodeId, { ...others, [key]: value });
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

const StylesView: FunctionComponent<{
  breakpointId: string;
  nodeId: string;
}> = ({ breakpointId, nodeId }) => {
  const props = useDocumentStore((state) => {
    var node = state.getNodeFromCurrentPage(breakpointId, nodeId)!;
    return {
      opacity: node.opacity,
      visible: node.visible,
      // boxShadows: node.boxShadows,

      overflow: node.overflow, //"hidden" | "visible" | "auto";
      overflowX: node.overflowX, //"hidden" | "auto";
      overflowY: node.overflowY, //"hidden" | "auto";
      // pointerEvents: node.pointerEvents, // "none" | 'auto;
      // draggable: node.draggable,
      // hideScrollbars: node.hideScrollbars,
      // userSelect: node.userSelect, //"none" | "auto";
      // imageRendering: node.imageRendering, // "auto" | "pixelated";
      zIndex: node.zIndex,

      blur: node.blur,
      backgroundBlur: node.backgroundBlur,
      brightness: node.brightness,
      contrast: node.contrast,
      grayscale: node.grayscale,
      hueRotate: node.hueRotate,
      invert: node.invert,
      saturate: node.saturate,
      sepia: node.sepia,
      overscrollBehavior: node.overscrollBehavior, //"contain";

      // fill
      fillEnabled: node.fillEnabled,
      fill: node.fill,
      // fillType: node.fill.fillType,
      // fillColor: node.fill.fillColor,
      // fillImage: node.fill.fillImage,
      // fillImageResize: node.fill.fillImageResize, // "fill";
      blendingMode: node.blendingMode,
      //   | "color"
      //   | "color-burn"
      //   | "color-dodge"
      //   | "darken"
      //   | "difference"
      //   | "exclusion"
      //   | "hard-light"
      //   | "hue"
      //   | "lighten"
      //   | "luminosity"
      //   | "multiply"
      //   | "normal"
      //   | "overlay"
      //   | "saturation"
      //   | "screen"
      //   | "soft-light";
      // fillConicGradient: node.fillConicGradient,
      // fillLinearGradient: node.fillLinearGradient,
      // fillRadialGradient: node.fillRadialGradient,

      // radius
      radius: node.radius,
      radiusPerCorner: node.radiusPerCorner,
      radiusTopLeft: node.radiusTopLeft,
      radiusTopRight: node.radiusTopRight,
      radiusBottomRight: node.radiusBottomRight,
      radiusBottomLeft: node.radiusBottomLeft,

      // border
      borderEnabled: node.borderEnabled,
      borderColor: node.borderColor,
      borderStyle: node.borderStyle, //"solid" | "dashed" | "dotted" | "double";
      borderWidth: node.borderWidth,
      borderPerSide: node.borderPerSide,
      borderTop: node.borderTop,
      borderRight: node.borderRight,
      borderBottom: node.borderBottom,
      borderLeft: node.borderLeft,
    };
  });

  const updateNode = useDocumentStore((state) => state.updateNodeInCurrentPage);

  const controls: Record<string, ControlTypeProps> = {
    opacity: {
      type: ControlType.Number,
      title: "Opacity",
      min: 0,
      max: 1,
      step: 0.01,
      displayStepper: true,
    },
    visible: {
      type: ControlType.Boolean,
      title: "Visible",
      defaultValue: true,
    },
    // fill
    radius: {
      type: ControlType.Edge,
      title: "Radius",
      edges: {
        type: "corner",
        value: {
          prop: "radius",
          type: ControlType.Number,
          title: "value",
          min: 0,
        },
        perSide: {
          prop: "radiusPerCorner",
          type: ControlType.Boolean,
          title: "perside",
          defaultValue: props.radiusPerCorner ?? false,
        },
        top: {
          prop: "radiusTopLeft",
          type: ControlType.Number,
          title: "TL",
          min: 0,
        },
        right: {
          prop: "radiusTopRight",
          type: ControlType.Number,
          title: "TR",
          min: 0,
        },
        bottom: {
          prop: "radiusBottomRight",
          type: ControlType.Number,
          title: "BR",
          min: 0,
        },
        left: {
          prop: "radiusBottomLeft",
          type: ControlType.Number,
          title: "BL",
          min: 0,
        },
      },
    },
    blendingMode: {
      type: ControlType.Enum,
      title: "Blending",
      options: [
        "color",
        "color-burn",
        "color-dodge",
        "darken",
        "difference",
        "exclusion",
        "hard-light",
        "hue",
        "lighten",
        "luminosity",
        "multiply",
        "normal",
        "overlay",
        "saturation",
        "screen",
        "soft-light",
      ],
      optionTitles: [
        "color",
        "color-burn",
        "color-dodge",
        "darken",
        "difference",
        "exclusion",
        "hard-light",
        "hue",
        "lighten",
        "luminosity",
        "multiply",
        "normal",
        "overlay",
        "saturation",
        "screen",
        "soft-light",
      ],
    },
    blur: {
      type: ControlType.Number,
      title: "Blur",
      min: 0,
      max: 100,
      displayStepper: true,
    },
    backgroundBlur: {
      type: ControlType.Number,
      title: "BG Blur",
      min: 0,
      max: 100,
      displayStepper: true,
    },
    brightness: {
      type: ControlType.Number,
      title: "Brightness",
      min: 0,
      max: 200,
      unit: "%",
      displayStepper: true,
    },
    contrast: {
      type: ControlType.Number,
      title: "Contrast",
      min: 0,
      max: 200,
      unit: "%",
      displayStepper: true,
    },
    grayscale: {
      type: ControlType.Number,
      title: "Grayscale",
      min: 0,
      max: 100,
      unit: "%",
      displayStepper: true,
    },
    hueRotate: {
      type: ControlType.Number,
      title: "Hue",
      min: 0,
      max: 360,
      unit: "°",
      displayStepper: true,
    },
    invert: {
      type: ControlType.Number,
      title: "Invert",
      min: 0,
      max: 100,
      unit: "%",
      displayStepper: true,
    },
    saturate: {
      type: ControlType.Number,
      title: "Saturate",
      min: 0,
      max: 200,
      unit: "%",
      displayStepper: true,
    },
    sepia: {
      type: ControlType.Number,
      title: "Sepia",
      min: 0,
      max: 100,
      unit: "%",
      displayStepper: true,
    },
    zIndex: {
      type: ControlType.Number,
      title: "Z Index",
      min: -1,
      defaultValue: 0,
      displayStepper: true,
    },
    pointerEvents: {
      type: ControlType.Enum,
      title: "Pointer",
      options: ["none", "auto"],
      optionTitles: ["None", "Auto"],
    },
    imageRendering: {
      type: ControlType.Enum,
      title: "Image",
      options: ["auto", "pixelated"],
      optionTitles: ["Smooth", "Sharp"],
      displaySegmentedControl: true,
    },
    userSelect: {
      type: ControlType.Enum,
      title: "Select",
      options: ["none", "auto"],
      optionTitles: ["None", "Auto"],
    },
    draggable: {
      type: ControlType.Boolean,
      title: "Draggable",
    },
    hideScrollbars: {
      type: ControlType.Boolean,
      title: "Scrollbars",
      enabledTitle: "Hide",
      disabledTitle: "Show",
      disabledFirst: true,
    },
  };

  return (
    <ControlSection
      header={{ title: "Styles" }}
      props={props}
      controls={controls}
      onValueChange={(key, value, others) => {
        // console.log("onvaluechanged:", { [key]: value });
        updateNode(breakpointId, nodeId, { ...others, [key]: value });
      }}
    ></ControlSection>
  );
};

const TransformsView: FunctionComponent<{
  breakpointId: string;
  nodeId: string;
}> = ({ breakpointId, nodeId }) => {
  const props = useDocumentStore((state) => {
    var node = state.getNodeFromCurrentPage(breakpointId, nodeId)!;
    return {
      scale: node.scale,
      skewX: node.skewX,
      skewY: node.skewY,
      //   rotate3d: node.rotate3d,
      //   rotation: node.rotation,
      //   rotateX: node.rotateX,
      //   rotateY: node.rotateY,
      perspective: node.perspective,
      translateZ: node.translateZ,
      transformOriginX: node.transformOriginX,
      transformOriginY: node.transformOriginY,
      backfaceVisibility: node.backfaceVisibility,
      transformStylePreserve3d: node.transformStylePreserve3d,
    };
  });

  const updateNode = useDocumentStore((state) => state.updateNodeInCurrentPage);

  const controls: Record<string, ControlTypeProps> = {
    scale: {
      type: ControlType.Number,
      title: "Scale",
      step: 0.1,
      defaultValue: 1,
      displayStepper: true,
    },
    // rotate3d: {
    //   type: ControlType.Boolean,
    //   title: "Visible",
    //   defaultValue: true,
    // },
    skewX: {
      type: ControlType.Couple,
      title: "Skew",
      controls: {
        skewX: {
          type: ControlType.Number,
          title: "X",
          unit: "°",
        },
        skewY: {
          type: ControlType.Number,
          title: "Y",
          unit: "°",
        },
      },
    },
    translateZ: {
      type: ControlType.Number,
      title: "Depth",
      min: -500,
      max: 500,
      step: 1,
      defaultValue: 0,
      displayStepper: true,
    },
    perspective: {
      type: ControlType.Number,
      title: "Perspective",
      min: 500,
      max: 5000,
      step: 1,
      displayStepper: true,
    },
    transformOriginX: {
      type: ControlType.Couple,
      title: "Origin",
      controls: {
        transformOriginX: {
          type: ControlType.Number,
          title: "X",
          min: 0,
          max: 100,
          unit: "%",
        },
        transformOriginY: {
          type: ControlType.Number,
          title: "Y",
          min: 0,
          max: 100,
          unit: "%",
        },
      },
    },

    backfaceVisibility: {
      type: ControlType.Boolean,
      title: "Backface",
      enabledTitle: "Visible",
      disabledTitle: "Hidden",
      defaultValue: true,
    },
    transformStylePreserve3d: {
      type: ControlType.Boolean,
      title: "Preserve",
    },
  };

  return (
    <ControlSection
      header={{ title: "Transforms" }}
      props={props}
      controls={controls}
      onValueChange={(key, value, others) => {
        // console.log("onvaluechanged:", { [key]: value });
        updateNode(breakpointId, nodeId, { ...others, [key]: value });
      }}
    ></ControlSection>
  );
};
