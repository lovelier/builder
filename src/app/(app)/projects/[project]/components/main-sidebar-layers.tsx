import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarMenu,
} from "@/components/ui/sidebar";
import { cn, htmlToText } from "@/lib/utils";
import useDocumentStore from "@/store/document";
import useStudioStore from "@/store/studio";
import {
  dragAndDropFeature,
  hotkeysCoreFeature,
  ItemInstance,
  // keyboardDragAndDropFeature,
  selectionFeature,
  syncDataLoaderFeature,
} from "@headless-tree/core";
import { useTree } from "@headless-tree/react";
import { ChevronDownIcon, FileIcon, FolderIcon } from "lucide-react";
import { CSSProperties, memo, useEffect, useMemo, useState } from "react";

import {
  IconNodeComponent,
  IconNodeFrame,
  IconNodeGrid,
  IconNodeHStack,
  IconNodeImage,
  IconNodeText,
  IconNodeVStack,
} from "@/components/icons";
import { AnyNode } from "@/nodes";

export default function MainSidebarLayers({ cmdType }: { cmdType: string }) {
  // const [setCurrentPage, moveRoute, currentPageId] = useDocumentStore(
  //   (state) => [state.setCurrentPage, state.moveRoute, state.currentPageId]
  // );
  const [currentPageId, breakpoints] = useDocumentStore((state) => {
    const currentPage = state.getCurrentPage();
    return [currentPage?.id, currentPage?.children];
  });

  return (
    <Sidebar collapsible="none" className="hidden flex-1 md:flex select-none">
      <SidebarHeader className="gap-3.5 border-b p-4">
        {/* <div className="flex w-full items-center justify-between">
            <div className="text-foreground text-base font-medium">{cmdType}</div>
            <Label className="flex items-center gap-2 text-sm">
              <span>Unreads</span>
              <Switch className="shadow-none" />
            </Label>
          </div> */}
        <SidebarInput placeholder="Type to search..." />
      </SidebarHeader>
      <SidebarContent className="scrollbar-hide">
        <SidebarGroup>
          {/* <SidebarGroupLabel>Layers</SidebarGroupLabel> */}
          <SidebarGroupContent>
            {/* <SidebarMenu>{cmdType}</SidebarMenu> */}

            {breakpoints && currentPageId && (
              <NodeTree pageId={currentPageId} breakpoints={breakpoints} />
            )}
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}

function NodeTree({
  pageId,
  breakpoints,
}: {
  pageId: string;
  breakpoints: string[];
}) {
  const [getNode, getNodeParent, moveNode] = useDocumentStore((state) => [
    state.getNodeFromCurrentPage,
    state.getNodeParentFromCurrentPage,
    state.moveNodeInCurrentPage,
  ]);
  const [setSelectedNodeId, selectedNodeId, selectedBreakpointId] =
    useStudioStore((state) => [
      state.setSelectedNodeId,
      state.selectedNodeId,
      state.selectedBreakpointId,
    ]);
  const momorizedBreakpoints = useMemo(() => {
    return breakpoints.map((breakpoint) => `${breakpoint}::${breakpoint}`);
  }, [breakpoints]);

  const [selectedItems, setSelectedItems] = useState<string[]>([
    `${selectedBreakpointId}::${selectedNodeId}`,
  ]);
  const [expandedItems, setExpandedItems] = useState<string[]>([]);

  useEffect(() => {
    const result = [...expandedItems];
    if (selectedNodeId && selectedBreakpointId) {
      const items = [selectedNodeId];
      for (const item of items) {
        if (item === selectedBreakpointId) break;
        const node = getNodeParent(selectedBreakpointId, item);
        if (node) {
          result.push(`${selectedBreakpointId}::${node.id}`);
          items.push(node.id);
        }
      }
    }
    setExpandedItems(result);
    setSelectedItems([`${selectedBreakpointId}::${selectedNodeId}`]);
  }, [selectedNodeId, selectedBreakpointId]);

  // const expandedItems = useMemo(() => {
  //   const result = [];
  //   if (selectedNodeId && selectedBreakpointId) {
  //     const items = [selectedNodeId];
  //     for (const item of items) {
  //       if (item === pageId) break;
  //       const node = getNode(selectedBreakpointId, item);
  //       if (node) {
  //         result.push(`${selectedBreakpointId}::${node.id}`);
  //         items.push(node.parentId);
  //       }
  //     }
  //   }
  //   return result;
  // }, [selectedNodeId, selectedBreakpointId]);

  const tree = useTree<AnyNode>({
    state: {
      selectedItems,
      expandedItems,
    },
    setExpandedItems: (items) => {
      const currentItems =
        typeof items === "function" ? items(expandedItems) : items;
      setExpandedItems(currentItems);
    },
    setSelectedItems: (items) => {
      // 实现单选模式：只保留最后一个选中的项目
      const currentItems =
        typeof items === "function" ? items(selectedItems) : items;
      const singleItem =
        currentItems.length > 0 ? [currentItems[currentItems.length - 1]] : [];
      setSelectedItems(singleItem);
      const [breakpointId, nodeId] = singleItem[0]?.split("::");
      // console.log("selectedItems", singleItem, breakpointId, nodeId);
      setSelectedNodeId(breakpointId, nodeId ?? breakpointId);
      // setCurrentPage(breakpointId);
      // setCurrentPage(
      // routes.find((route) => route.id === singleItem[0])?.pageId || ""
      // );
    },
    initialState: {
      selectedItems,
      expandedItems,
    },
    rootItemId: pageId,
    getItemName: (item) => {
      const node = item.getItemData();
      if (node) {
        if (node.name) return node.name;
        if (node.type === "TEXT") return htmlToText(node.html ?? "");
        if (node.layout == "stack") return "Stack";
        if (node.layout == "grid") return "Grid";
        if (node.fillEnabled != false && node.fill?.fillType == "image")
          return "Image";
        if (node.type === "FRAME") return "Frame";
      }
      return "";
    },
    isItemFolder: (item) => {
      const node = item.getItemData();
      return (node?.children?.length ?? 0) > 0;
    },
    canReorder: true,
    canDrag: (items) => {
      if (items.length !== 1) return false;
      const node = items[0].getItemData();
      return node.parentId !== pageId;
    },
    onDrop: (items, target) => {
      console.log("drop", items, target);
      if (items.length > 0) {
        const item = items[0];
        const targetItem = target.item;
        const [draggedBreakpointId, draggedNodeId] = item.getId().split("::");
        const [targetBreakpointId, targetNodeId] = targetItem
          .getId()
          .split("::");
        if (draggedBreakpointId === targetBreakpointId) {
          // 安全获取 childIndex
          const insertionIndex =
            "insertionIndex" in target
              ? target.insertionIndex
              : target.item.getChildren().length;

          // console.log(
          //   "moveNode",
          //   draggedBreakpointId,
          //   draggedNodeId,
          //   targetNodeId,
          //   insertionIndex
          // );

          moveNode(
            draggedBreakpointId,
            draggedNodeId,
            targetNodeId,
            insertionIndex
          );

          // tree.rebuildTree();
        }
        // const draggedRouteId = items[0].getId();
        // const targetParentId = target.item.getId();

        // // 安全获取 childIndex
        // const childIndex =
        //   "childIndex" in target
        //     ? target.childIndex
        //     : target.item.getChildren().length;

        // moveRoute(draggedRouteId, targetParentId, childIndex);
      }
    },
    canDrop: (items, target) => {
      if (items.length !== 1) return false;
      const [breakpointId] = items[0].getId().split("::");
      const [targetBreakpointId] = target.item.getId().split("::");
      return targetBreakpointId === breakpointId;
    },

    // canDropForeignDragObject: (_, target) => target.item.isFolder(),
    dataLoader: {
      getItem: (itemId) => {
        const [breakpointId, nodeId] = itemId.split("::");
        const node = getNode(breakpointId, nodeId ?? breakpointId);
        if (!node) {
          throw new Error(`Node with id ${itemId} not found`);
        }
        return node;
      },
      getChildren: (itemId) => {
        if (itemId === pageId) return momorizedBreakpoints;
        const [breakpointId, nodeId] = itemId.split("::");
        const node = getNode(breakpointId, nodeId ?? breakpointId);
        return (
          node?.children?.map((child) => `${breakpointId}::${child}`) || []
        );
      },
    },
    indent: 20,
    features: [
      syncDataLoaderFeature,
      selectionFeature,
      hotkeysCoreFeature,
      dragAndDropFeature,
      // keyboardDragAndDropFeature,
    ],
  });

  // useEffect(() => {
  //   tree.rebuildTree();
  // }, [routes]);

  return (
    <div
      {...tree.getContainerProps()}
      className="tree flex w-full flex-col gap-0"
    >
      <ul role="group" {...tree.getContainerProps()} className="tree">
        {tree
          .getRootItem()
          ?.getChildren()
          .map((item) => (
            <NodeTreeItem key={item.getId()} item={item} visible={true} />
          ))}
      </ul>
      <div
        style={{
          ...tree.getDragLineStyle(-1, 0),
        }}
        className="dragline h-[1px] bg-blue-400"
      />
      <style>
        {`
        .treeitem_dragging, .treeitem_dragging * {
          background-color: transparent;
          cursor: grabbing;
        }
        `}
      </style>
    </div>
  );
}

const nodeItemStyle = {
  "--tree-item-group-selected-background": "rgba(0,153,255,0.1)",
  "--tree-item-selected-text": "#ffffff",
  "--tree-item-selected-text-dark": "#ffffff",
  "--tree-item-selected-background": "#0099ff",
  "--tree-item-hidden-text": "rgba(102,102,102,0.8)",
  "--tree-item-hidden-selected-text": "rgba(255,255,255,0.5)",
  "--tree-item-icon-hidden": "rgba(187,187,187,0.5)",
  "--tree-item-icon-selected": "#ffffff",
} as CSSProperties;

const nodeItemDraggingStyle = {
  opacity: "0.99", // 解决拖拽时，dragImage背景问题
  "--tree-item-group-selected-background": "transparent",
  "--tree-item-selected-text": "#666666",
  "--tree-item-selected-text-dark": "#999999",
  "--tree-item-selected-background": "transparent",
  "--tree-item-hidden-text": "rgba(102,102,102,0.8)",
  "--tree-item-hidden-selected-text": "rgba(102,102,102,0.8)",
  "--tree-item-icon-hidden": "rgba(187,187,187,0.5)",
  "--tree-item-icon-selected": "initial", // 忽略选中，使用默认图标
} as CSSProperties;

// 将CSS属性对象转换为CSS文本
const cssObjectToText = (cssObj: CSSProperties): string => {
  return Object.entries(cssObj)
    .map(([key, value]) => `${key}: ${value}`)
    .join("; ");
};

const nodeItemStyleText = cssObjectToText(nodeItemStyle);
const nodeItemDraggingStyleText = cssObjectToText(nodeItemDraggingStyle);

function NodeTreeItem({
  item,
  visible,
}: {
  item: ItemInstance<AnyNode>;
  visible: boolean;
}) {
  const setHoveredNodeId = useStudioStore((state) => state.setHoveredNodeId);
  const node = item.getItemData();
  const [breakpointId] = item.getId().split("::");
  const nodeId = node.id;
  const enableDrag = breakpointId !== nodeId;
  const { onDragStart, ...itemProps } = enableDrag
    ? item.getProps()
    : { draggable: false };

  return (
    <li
      key={item.getId()}
      // aria-selected={item.isSelected()}
      // aria-expanded={item.isExpanded()}
      className={cn(
        "treeitem flex flex-col justify-between items-stretch rounded-md overflow-hidden border-1 border-transparent",
        item.isSelected() && "bg-[var(--tree-item-group-selected-background)]",
        item.isDragTarget() && "border-blue-400"
      )}
      style={nodeItemStyle}
      // 响应拖拽事件
      {...itemProps}
      onDragStart={(e) => {
        e.stopPropagation();

        // 获取内部文字元素，避免背景色遮挡
        const currentTarget = e.currentTarget as HTMLElement;
        if (currentTarget) {
          currentTarget.style.cssText = nodeItemDraggingStyleText;
          setTimeout(() => {
            if (currentTarget) {
              currentTarget.style.cssText = nodeItemStyleText;
            }
          }, 0);

          // 设置dragImage
          const rect = currentTarget.getBoundingClientRect();
          e.dataTransfer.setDragImage(
            currentTarget,
            e.clientX - rect.left,
            e.clientY - rect.top
          );
          e.dataTransfer.effectAllowed = "move";
          e.dataTransfer.dropEffect = "move";
        }

        // 调用tree组件的onDragStart方法
        onDragStart(e);
      }}
      onClick={(e) => e.preventDefault()}
      onPointerEnter={(e) => {
        e.stopPropagation();
        setHoveredNodeId(breakpointId, nodeId);
      }}
      onPointerLeave={(e) => {
        e.stopPropagation();
        setHoveredNodeId("", "");
      }}
    >
      <div
        className={cn(
          "flex flex-row justify-between items-center",
          " text-[#666666] dark:text-[#999999]",
          item.isSelected() && "bg-[var(--tree-item-selected-background)]",
          !visible
            ? item.isSelected()
              ? "text-[var(--tree-item-hidden-selected-text)] dark:text-[var(--tree-item-hidden-selected-text)]"
              : "text-[var(--tree-item-hidden-text)] dark:text-[var(--tree-item-hidden-text)]"
            : item.isSelected() &&
                "text-[var(--tree-item-selected-text)] dark:text-[var(--tree-item-selected-text-dark)]"
        )}
        style={
          {
            // 设置默认图标颜色，避免拖拽时，图标颜色变化
            "--tree-item-icon": item.isFolder() ? "#0099ff" : "#999999",
          } as CSSProperties
        }
        onClick={() => {
          // 单选模式：直接设置选中的项目，替换当前选择
          item.getTree().setSelectedItems([item.getId()]);
        }}
      >
        <button
          onClick={(e) => (item.isExpanded() ? item.collapse() : item.expand())}
          draggable={false}
          className="flex"
          style={{ marginLeft: `${item.getItemMeta().level * 16}px` }}
        >
          <div className="size-6 flex flex-col items-center justify-center">
            {item.isFolder() && (
              <ChevronDownIcon
                className={cn(
                  "size-3 cursor-pointer",
                  item.isExpanded() ? "rotate-0" : "rotate-270"
                )}
              />
            )}
          </div>
        </button>
        <div
          className="size-3"
          style={{
            color: !visible
              ? "var(--tree-item-icon-hidden)"
              : item.isSelected()
                ? "var(--tree-item-icon-selected, var(--tree-item-icon))"
                : "var(--tree-item-icon)",
          }}
        >
          <NodeIcon node={node} />
        </div>

        <div
          className={cn(
            "grow pt-2 pb-1.5 ml-1.75 text-xs truncate text-left leading-4",
            {
              focused: item.isFocused(),
              expanded: item.isExpanded(),
              selected: item.isSelected(),
              folder: item.isFolder(),
              drop: item.isDragTarget(),
            }
          )}
        >
          {item.getItemName()}
        </div>
      </div>

      {item.isExpanded() && item.getChildren().length > 0 && (
        <div className="flex flex-col gap-0">
          <ul role="group">
            {item.getChildren().map((child) => (
              <NodeTreeItem
                key={child.getId()}
                item={child}
                visible={visible && child.getItemData().visible !== false}
              />
            ))}
          </ul>
        </div>
      )}
    </li>
  );
}

const NodeIcon = memo(
  ({
    node,
  }: {
    node: Pick<
      AnyNode,
      "type" | "layout" | "stackDirection" | "fillEnabled" | "fill"
    >;
  }) => {
    if (node?.type === "TEXT") {
      return <IconNodeText />;
    } else if (node?.layout === "stack") {
      return node?.stackDirection === "horizontal" ? (
        <IconNodeHStack />
      ) : (
        <IconNodeVStack />
      );
    } else if (node?.layout === "grid") {
      return <IconNodeGrid />;
    } else if (
      node?.fillEnabled !== false &&
      node?.fill?.fillType === "image"
    ) {
      return <IconNodeImage />;
    } else if (node?.type === "FRAME") {
      return <IconNodeFrame />;
      // } else if (node?.type === "COMPONENT") {
      //   return <IconComponent />;
    }
    return <IconNodeFrame />;
  }
);
