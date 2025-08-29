"user client";

import React, { useMemo, useCallback, memo, useState, useEffect } from "react";
import useProjectStore from "@/store/project";
import { getNodeById } from "@/store/project";
import {
  VirtualizedPropertyPanel,
  LazyLoad,
  usePerformanceMonitor,
} from "@/components/virtualized-list";
import {
  ControlSection,
  ControlType,
  ControlTypeProps,
} from "@/components/property-section";

// 使用 React.memo 包装主组件
const OptimizedNodeProps = memo(function OptimizedNodeProps(props: {
  nodeId: string;
}) {
  const node = useProjectStore((state) => getNodeById(state, props.nodeId));

  // 性能监控
  usePerformanceMonitor("OptimizedNodeProps");

  // 使用 useMemo 缓存 sections 数据，避免每次渲染都重新计算
  const sections = useMemo(
    () => [
      {
        id: "position",
        title: "Position",
        items: [
          {
            id: "position-controls",
            component: <PositionControls nodeId={props.nodeId} />,
          },
        ],
      },
      {
        id: "size",
        title: "Size",
        items: [
          {
            id: "size-controls",
            component: <SizeControls nodeId={props.nodeId} />,
          },
        ],
      },
      {
        id: "layout",
        title: "Layout",
        items: [
          {
            id: "layout-controls",
            component: <LayoutControls nodeId={props.nodeId} />,
          },
        ],
      },
      {
        id: "styles",
        title: "Styles",
        items: [
          {
            id: "styles-controls",
            component: <StylesControls nodeId={props.nodeId} />,
          },
        ],
      },
      {
        id: "transforms",
        title: "Transforms",
        items: [
          {
            id: "transforms-controls",
            component: <TransformsControls nodeId={props.nodeId} />,
          },
        ],
      },
    ],
    [props.nodeId]
  );

  if (!node) {
    return (
      <div className="flex flex-col h-full select-none">
        <div className="py-3 px-3 text-sm border-b">
          <div>Properties</div>
        </div>
        <div className="flex-1 flex items-center justify-center text-gray-500">
          No node selected
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full select-none">
      <div className="py-3 px-3 text-sm border-b">
        <div>Properties</div>
      </div>
      <div className="flex-1">
        <VirtualizedPropertyPanel
          sections={sections}
          containerHeight={600} // 根据实际容器高度调整
          sectionHeaderHeight={48}
          itemHeight={200} // 根据实际内容高度调整
        />
      </div>
    </div>
  );
});

// 懒加载的位置控制组件
const PositionControls = memo<{ nodeId: string }>(({ nodeId }) => {
  return (
    <LazyLoad>
      <PositionView nodeId={nodeId} />
    </LazyLoad>
  );
});
PositionControls.displayName = "PositionControls";

// 懒加载的尺寸控制组件
const SizeControls = memo<{ nodeId: string }>(({ nodeId }) => {
  return (
    <LazyLoad>
      <SizeView nodeId={nodeId} />
    </LazyLoad>
  );
});
SizeControls.displayName = "SizeControls";

// 懒加载的布局控制组件
const LayoutControls = memo<{ nodeId: string }>(({ nodeId }) => {
  return (
    <LazyLoad>
      <LayoutView nodeId={nodeId} />
    </LazyLoad>
  );
});
LayoutControls.displayName = "LayoutControls";

// 懒加载的样式控制组件
const StylesControls = memo<{ nodeId: string }>(({ nodeId }) => {
  return (
    <LazyLoad>
      <StylesView nodeId={nodeId} />
    </LazyLoad>
  );
});
StylesControls.displayName = "StylesControls";

// 懒加载的变换控制组件
const TransformsControls = memo<{ nodeId: string }>(({ nodeId }) => {
  return (
    <LazyLoad>
      <TransformsView nodeId={nodeId} />
    </LazyLoad>
  );
});
TransformsControls.displayName = "TransformsControls";

// 优化的位置视图组件
const PositionView = memo<{ nodeId: string }>(({ nodeId }) => {
  const props = useProjectStore((state) => {
    const node = getNodeById(state, nodeId)!;
    return {
      position: node.position ?? "relative",
      positionStickyTop: node.positionStickyTop ?? 0,
    };
  });

  const updateNode = useProjectStore((state) => state.updateNode);

  const controls = useMemo(
    (): Record<string, ControlTypeProps> => ({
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
    }),
    [props.positionStickyTop]
  );

  const handleValueChange = useCallback(
    (key: string, value: any, others: any) => {
      updateNode(nodeId, { ...others, [key]: value });
    },
    [nodeId, updateNode]
  );

  return (
    <ControlSection
      header={{ title: "Position" }}
      props={props}
      controls={controls}
      onValueChange={handleValueChange}
    />
  );
});
PositionView.displayName = "PositionView";

// 优化的尺寸视图组件
const SizeView = memo<{ nodeId: string }>(({ nodeId }) => {
  const getMinMaxType = useCallback((value: string | undefined): string => {
    if (value == undefined) return "0";
    if (value.lastIndexOf("%") == value.length - 1) return "0";
    if (value.lastIndexOf("vh") == value.length - 2) return "2";
    if (value.lastIndexOf("px") == value.length - 2) return "1";
    return "0";
  }, []);

  const props = useProjectStore((state) => {
    const node = getNodeById(state, nodeId)!;
    return {
      aspectRatio: node.aspectRatio,
      width: node.width ?? 0,
      height: node.height ?? 0,
      widthType: node.widthType ?? 0,
      heightType: node.heightType ?? 0,
      minWidth: node.minWidth,
      maxWidth: node.maxWidth,
      minHeight: node.minHeight,
      maxHeight: node.maxHeight,
      _minWidthType: getMinMaxType(node.minWidth),
      _maxWidthType: getMinMaxType(node.maxWidth),
      _minHeightType: getMinMaxType(node.minHeight),
      _maxHeightType: getMinMaxType(node.maxHeight),
    };
  });

  const updateNode = useProjectStore((state) => state.updateNode);

  const controls = useMemo(
    (): Record<string, ControlTypeProps> => ({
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
    }),
    []
  );

  const handleValueChange = useCallback(
    (key: string, value: any, others: any) => {
      others ??= {};
      if (key == "widthType" || key == "heightType") {
        value = parseInt(value as string);
      } else if (key == "width" || key == "height") {
        if (props.aspectRatio != undefined) {
          if (key == "width")
            others["height"] = (value as number) / props.aspectRatio;
          else others["width"] = (value as number) * props.aspectRatio;
        }
      }
      updateNode(nodeId, { ...others, [key]: value });
    },
    [nodeId, updateNode, props.aspectRatio]
  );

  return (
    <ControlSection
      header={{ title: "Size" }}
      props={props}
      controls={controls}
      onValueChange={handleValueChange}
    />
  );
});
SizeView.displayName = "SizeView";

// 优化的布局视图组件
const LayoutView = memo<{ nodeId: string }>(({ nodeId }) => {
  const props = useProjectStore((state) => {
    const node = getNodeById(state, nodeId)!;
    return {
      layout: node.layout,
      gap: node.gap,
      stackDirection: node.stackDirection,
      stackDistribution: node.stackDistribution,
      stackAlignment: node.stackAlignment,
      stackWrapEnabled: node.stackWrapEnabled,
      gridColumnCount: node.gridColumnCount,
      padding: node.padding,
      paddingPerSide: node.paddingPerSide,
    };
  });

  const updateNode = useProjectStore((state) => state.updateNode);

  const controls = useMemo(
    (): Record<string, ControlTypeProps> => ({
      layout: {
        type: ControlType.Enum,
        title: "Type",
        options: ["stack", "grid"],
        optionTitles: ["Stack", "Grid"],
        displaySegmentedControl: true,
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
    }),
    [props.gap]
  );

  const handleValueChange = useCallback(
    (key: string, value: any, others: any) => {
      updateNode(nodeId, { ...others, [key]: value });
    },
    [nodeId, updateNode]
  );

  return (
    <ControlSection
      header={{ title: "Layout" }}
      props={props}
      controls={controls}
      onValueChange={handleValueChange}
    />
  );
});
LayoutView.displayName = "LayoutView";

// 优化的样式视图组件
const StylesView = memo<{ nodeId: string }>(({ nodeId }) => {
  const props = useProjectStore((state) => {
    const node = getNodeById(state, nodeId)!;
    return {
      opacity: node.opacity,
      visible: node.visible,
      zIndex: node.zIndex,
      radius: node.radius,
      radiusPerCorner: node.radiusPerCorner,
    };
  });

  const updateNode = useProjectStore((state) => state.updateNode);

  const controls = useMemo(
    (): Record<string, ControlTypeProps> => ({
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
      zIndex: {
        type: ControlType.Number,
        title: "Z Index",
        min: -1,
        defaultValue: 0,
        displayStepper: true,
      },
    }),
    []
  );

  const handleValueChange = useCallback(
    (key: string, value: any, others: any) => {
      updateNode(nodeId, { ...others, [key]: value });
    },
    [nodeId, updateNode]
  );

  return (
    <ControlSection
      header={{ title: "Styles" }}
      props={props}
      controls={controls}
      onValueChange={handleValueChange}
    />
  );
});
StylesView.displayName = "StylesView";

// 优化的变换视图组件
const TransformsView = memo<{ nodeId: string }>(({ nodeId }) => {
  const props = useProjectStore((state) => {
    const node = getNodeById(state, nodeId)!;
    return {
      scale: node.scale,
      skewX: node.skewX,
      skewY: node.skewY,
      translateZ: node.translateZ,
    };
  });

  const updateNode = useProjectStore((state) => state.updateNode);

  const controls = useMemo(
    (): Record<string, ControlTypeProps> => ({
      scale: {
        type: ControlType.Number,
        title: "Scale",
        step: 0.1,
        defaultValue: 1,
        displayStepper: true,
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
    }),
    []
  );

  const handleValueChange = useCallback(
    (key: string, value: any, others: any) => {
      updateNode(nodeId, { ...others, [key]: value });
    },
    [nodeId, updateNode]
  );

  return (
    <ControlSection
      header={{ title: "Transforms" }}
      props={props}
      controls={controls}
      onValueChange={handleValueChange}
    />
  );
});
TransformsView.displayName = "TransformsView";

export default OptimizedNodeProps;
