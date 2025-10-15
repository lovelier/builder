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
import { memo, useEffect, useMemo, useState } from "react";

import {
  IconComponent,
  IconFrame,
  IconGrid,
  IconHStack,
  IconImage,
  IconText,
  IconVStack,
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
  const [getNode, getNodeParent] = useDocumentStore((state) => [
    state.getNodeFromCurrentPage,
    state.getNodeParentFromCurrentPage,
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
    // onDrop: (items, target) => {
    //   // console.log(
    //   //   `Dropped ${items.map((item) =>
    //   //     item.getId()
    //   //   )} on ${target.item.getId()}, ${JSON.stringify(target)}`
    //   // );

    //   if (items.length > 0) {
    //     const draggedRouteId = items[0].getId();
    //     const targetParentId = target.item.getId();

    //     // 安全获取 childIndex
    //     const childIndex =
    //       "childIndex" in target
    //         ? target.childIndex
    //         : target.item.getChildren().length;

    //     moveRoute(draggedRouteId, targetParentId, childIndex);
    //   }
    // },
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
    </div>
  );
}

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
      aria-selected={item.isSelected()}
      aria-expanded={item.isExpanded()}
      className={cn(
        "flex flex-col justify-between items-stretch rounded-md overflow-hidden border-1 border-transparent",
        item.isSelected() &&
          "bg-[rgb(0_153_255)]/10 dark:bg-[rgb(0_153_255)]/10",
        item.isDragTarget() && "border-blue-400"
      )}
      // 响应拖拽事件
      {...itemProps}
      onDragStart={(e) => {
        e.stopPropagation();
        // // 开始拖拽时，折叠当前元素
        // if (item.isExpanded()) {
        //   item.collapse();
        // }

        // 获取内部文字元素，避免背景色遮挡
        const currentTarget = e.currentTarget as HTMLElement;
        if (currentTarget) {
          // 解决拖拽时，dragImage背景问题
          currentTarget.style.opacity = "0.99";
          setTimeout(() => {
            if (currentTarget) {
              currentTarget.style.opacity = "1";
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
          item.isSelected() &&
            "text-[#ffffff] dark:text-[#ffffff] bg-[#0099ff] dark:bg-[#0099ff]",
          !visible &&
            (item.isSelected()
              ? "text-[rgb(255_255_255)]/50 dark:text-[rgb(255_255_255)]/50"
              : "text-[rgb(187_187_187)]/50 dark:text-[rgb(187_187_187)]/50")
        )}
        onClick={() => {
          // 单选模式：直接设置选中的项目，替换当前选择
          item.getTree().setSelectedItems([item.getId()]);
        }}
      >
        <button
          // {...item.getProps()}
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
              ? "rgba(187, 187, 187, 0.5)"
              : item.isSelected()
                ? "white"
                : item.isFolder()
                  ? "#0099ff"
                  : "#999999",
          }}
        >
          {/* {item.isFolder() ? (
            <IconFrame className="w-full h-full" />
          ) : (
            <FileIcon className="w-full h-full" />
          )} */}
          <NodeIcon node={node} />
          {/* <Image
            src="/icons/icon-frame.svg"
            alt="frame"
            width={12}
            height={12}
            className="text-white"
            style={{ color: "white" }}
          /> */}
        </div>

        <div
          className={cn(
            "treeitem grow pt-2.5 pb-2 ml-1.75 text-xs truncate text-left leading-4",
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
    // const [getNode] = useDocumentStore((state) => [
    //   state.getNodeFromCurrentPage,
    // ]);
    // const node = getNode(breakpointId, nodeId);

    if (node?.type === "TEXT") {
      return <IconText />;
    } else if (node?.layout === "stack") {
      return node?.stackDirection === "horizontal" ? (
        <IconHStack />
      ) : (
        <IconVStack />
      );
    } else if (node?.layout === "grid") {
      return <IconGrid />;
    } else if (
      node?.fillEnabled !== false &&
      node?.fill?.fillType === "image"
    ) {
      return <IconImage />;
    } else if (node?.type === "FRAME") {
      return <IconFrame />;
      // } else if (node?.type === "COMPONENT") {
      //   return <IconComponent />;
    }
    return <IconFrame />;
  }
);
