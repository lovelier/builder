"use client";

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
import { cn, cssToText } from "@/lib/utils";
import { IconFile, IconPlus } from "@tabler/icons-react";
import {
  CSSProperties,
  memo,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { ChevronDownIcon, FileIcon, FolderIcon } from "lucide-react";
import {
  hotkeysCoreFeature,
  ItemInstance,
  selectionFeature,
  syncDataLoaderFeature,
  dragAndDropFeature,
  // keyboardDragAndDropFeature,
} from "@headless-tree/core";
import { useTree } from "@headless-tree/react";
import useDocumentStore from "@/store/document";
import { RouteNode } from "@/nodes";
import {
  IconRouteFile,
  IconRouteFolder,
  IconRouteHome,
} from "@/components/icons";

export default function MainSidebarPages({ cmdType }: { cmdType: string }) {
  const rootRouteId = useDocumentStore(
    (state) => state.document?.root.rootRouteId
  );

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
          <SidebarGroupLabel>
            <div className="flex flex-row w-full justify-between items-center">
              Pages
              <IconPlus className="size-4" />
            </div>
          </SidebarGroupLabel>
          <SidebarGroupContent>
            {rootRouteId && <RouteTree rootRouteId={rootRouteId} />}
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}

function RouteTree({ rootRouteId }: { rootRouteId: string }) {
  const [
    currentPageId,
    setCurrentPage,
    moveRoute,
    getRoute,
    getRouteByPageId,
    getRoutePath,
  ] = useDocumentStore((state) => [
    state.currentPageId,
    state.setCurrentPage,
    state.moveRoute,
    state.getRoute,
    state.getRouteByPageId,
    state.getRoutePath,
  ]);

  const [selectedItems, setSelectedItems] = useState<string[]>([
    getRouteByPageId(currentPageId || "")?.id || "",
  ]);

  const expandedItems = useMemo(() => {
    if (selectedItems.length === 0) return [];
    return getRoutePath(selectedItems[0]).map((route) => route.id);
  }, []);

  const tree = useTree<RouteNode>({
    state: {
      selectedItems,
    },
    setSelectedItems: (items) => {
      // 实现单选模式：只保留最后一个选中的项目
      const currentItems =
        typeof items === "function" ? items(selectedItems) : items;
      const singleItem =
        currentItems.length > 0 ? [currentItems[currentItems.length - 1]] : [];
      setSelectedItems(singleItem);
      setCurrentPage(getRoute(singleItem[0])?.pageId || "");
    },
    initialState: {
      selectedItems,
      expandedItems,
    },
    rootItemId: rootRouteId,
    getItemName: (item) =>
      item.getItemData().segment || item.getItemData().name,
    isItemFolder: (item) => !item.getItemData().pageId,
    canReorder: true,
    canDrag: (items) => items.length === 1 && !items[0].getItemData().isHome,
    onDrop: (items, target) => {
      if (items.length > 0) {
        const draggedRouteId = items[0].getId();
        const targetParentId = target.item.getId();

        // 安全获取 insertionIndex
        const insertionIndex =
          "insertionIndex" in target
            ? target.insertionIndex
            : (target.item.getItemData().children?.length ?? 0);

        moveRoute(draggedRouteId, targetParentId, insertionIndex);

        // 修复连续移动节点导致insertionIndex不正确的问题
        tree.rebuildTree();
      }
    },
    canDrop: (_, target) => !target.item.getItemData().isHome,

    // canDropForeignDragObject: (_, target) => target.item.isFolder(),
    dataLoader: {
      getItem: (itemId) => {
        var route = getRoute(itemId);
        if (!route) {
          throw new Error(`Route with id ${itemId} not found`);
        }
        return route;
      },
      getChildren: (itemId) => getRoute(itemId)?.children ?? [],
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
  // }, [rootRouteId]);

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
            <RouteTreeItem key={item.getId()} item={item} />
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

const routeItemStyle = {
  "--tree-item-group-background-selected": "#f3f3f3",
  "--tree-item-group-background-selected-dark": "#2b2b2b",
  "--tree-item-text-selected": "#000000",
  "--tree-item-text-selected-dark": "#ffffff",
  "--tree-item-icon-selected": "#222222",
  "--tree-item-icon-selected-dark": "#ffffff",
} as CSSProperties;

const routeItemDraggingStyle = {
  opacity: "0.99", // 解决拖拽时，dragImage背景问题
  "--tree-item-group-background-selected": "transparent",
  "--tree-item-group-background-selected-dark": "transparent",
  "--tree-item-text-selected": "#666666",
  "--tree-item-text-selected-dark": "#999999",
  "--tree-item-icon-selected": "#999999", // 忽略选中，使用默认图标
  "--tree-item-icon-selected-dark": "#999999", // 忽略选中，使用默认图标
} as CSSProperties;

const routeItemStyleText = cssToText(routeItemStyle);
const routeItemDraggingStyleText = cssToText(routeItemDraggingStyle);

function RouteTreeItem({ item }: { item: ItemInstance<RouteNode> }) {
  const isHome = item.getItemData().isHome == true;
  const { onDragStart, ...itemProps } = isHome
    ? { draggable: false }
    : item.getProps();

  return (
    <li
      key={item.getId()}
      aria-selected={item.isSelected()}
      aria-expanded={item.isExpanded()}
      className={cn(
        "flex flex-col justify-between items-stretch rounded-md overflow-hidden border-1 border-transparent",
        item.isSelected() &&
          "bg-[var(--tree-item-group-background-selected)] dark:bg-[var(--tree-item-group-background-selected-dark)]",
        item.isDragTarget() && "border-blue-400"
      )}
      style={routeItemStyle}
      // 响应拖拽事件
      {...itemProps}
      onDragStart={(e) => {
        e.stopPropagation();
        // 开始拖拽时，折叠当前元素
        if (item.isExpanded()) {
          item.collapse();
        }

        // 获取内部文字元素，避免背景色遮挡
        const currentTarget = e.currentTarget as HTMLElement;
        if (currentTarget) {
          // 解决拖拽时，dragImage背景问题
          currentTarget.style.cssText = routeItemDraggingStyleText;
          setTimeout(() => {
            if (currentTarget) {
              currentTarget.style.cssText = routeItemStyleText;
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
    >
      <div
        className={cn(
          "flex flex-row justify-between items-center",
          " text-[#666666] dark:text-[#999999]",
          item.isSelected() &&
            "text-[var(--tree-item-text-selected)] dark:text-[var(--tree-item-text-selected-dark)]"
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

        {/* 图标 */}
        <div
          className={cn(
            "size-3 shrink-0",
            " text-[#999999] dark:text-[#999999]",
            item.isSelected() &&
              "text-[var(--tree-item-icon-selected)] dark:text-[var(--tree-item-icon-selected-dark)]"
          )}
        >
          <RouteIcon isFolder={item.isFolder()} isHome={isHome} />
        </div>

        {/* 文字 */}
        <div
          className={cn("treeitem grow py-1.5 ml-1.75", {
            focused: item.isFocused(),
            expanded: item.isExpanded(),
            selected: item.isSelected(),
            folder: item.isFolder(),
            drop: item.isDragTarget(),
          })}
        >
          <h4 className="text-xs truncate">{item.getItemName()}</h4>
        </div>
      </div>

      {item.isExpanded() && item.getChildren().length > 0 && (
        <div className="flex flex-col gap-0">
          <ul role="group">
            {item.getChildren().map((child) => (
              <RouteTreeItem key={child.getId()} item={child} />
            ))}
          </ul>
        </div>
      )}
    </li>
  );
}

const RouteIcon = memo(
  ({ isFolder, isHome }: { isFolder: boolean; isHome: boolean }) => {
    if (isHome) {
      return <IconRouteHome />;
    } else if (isFolder) {
      return <IconRouteFolder />;
    } else {
      return <IconRouteFile />;
    }
  }
);

// interface TreeItem {
//   id: string;
//   title: string;
//   url: string;
//   type: "file" | "folder";
//   isHome?: boolean;
//   children?: TreeItem[] | undefined;
// }

// function Tree({ item, deep = 0 }: { item: TreeItem; deep: number }) {
//   const [isOpen, setIsOpen] = useState(false);
//   // const [isActive, setIsActive] = useState(false);

//   const canCollapse = item.children && item.children.length > 0;

//   return (
//     <Collapsible
//       open={isOpen}
//       onOpenChange={setIsOpen}
//       className="flex w-full flex-col gap-0 data-[active=true]:bg-green-100"
//       // data-active={isActive}
//     >
//       <div
//         className="flex flex-row justify-between hover:bg-muted p-2 items-center cursor-default rounded-md"
//         style={{
//           paddingLeft: `${deep * 4 * 4 + 6}px`,
//         }}
//       >
//         <div
//           className={cn(
//             "flex flex-row flex-1 gap-1 overflow-hidden items-center",
//             !canCollapse && `pl-3`
//           )}
//         >
//           {canCollapse && (
//             <CollapsibleTrigger asChild>
//               <div className="[&[data-state=open]>svg]:rotate-180">
//                 <ChevronDownIcon className="size-2 cursor-pointer" />
//               </div>
//             </CollapsibleTrigger>
//           )}
//           <div className="size-3 shrink-0">
//             {item.type === "file" && <FileIcon className="w-full h-full" />}
//             {item.type === "folder" && <FolderIcon className="w-full h-full" />}
//           </div>
//           <h4
//             className="grow text-xs truncate"
//             // onClick={() => setIsActive(!isActive)}
//           >
//             {item.title}
//           </h4>
//         </div>
//         {/* <div className="size-3"> */}
//         <IconPlus className="size-3" />
//         {/* </div> */}
//       </div>
//       {/* CollapsibleContent */}
//       {canCollapse && (
//         <CollapsibleContent className="flex flex-col gap-0">
//           {item.children?.map((child) => (
//             <Tree key={child.title} item={child} deep={deep + 1} />
//           ))}
//         </CollapsibleContent>
//       )}
//     </Collapsible>
//   );
// }
