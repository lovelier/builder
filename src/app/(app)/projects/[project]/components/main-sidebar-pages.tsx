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
import { cn } from "@/lib/utils";
import { IconFile, IconPlus } from "@tabler/icons-react";
import { memo, useCallback, useEffect, useMemo, useState } from "react";
import { ChevronDownIcon, FileIcon, FolderIcon } from "lucide-react";
import {
  hotkeysCoreFeature,
  ItemInstance,
  selectionFeature,
  syncDataLoaderFeature,
  dragAndDropFeature,
  keyboardDragAndDropFeature,
} from "@headless-tree/core";
import { useTree } from "@headless-tree/react";
import useDocumentStore from "@/store/document";
import { RouteNode } from "@/nodes";
import { IconRouteFile, IconRouteFolder } from "@/components/icons";

export default function MainSidebarPages({ cmdType }: { cmdType: string }) {
  const routes = useDocumentStore((state) => state.document?.root.routes);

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
            {routes && <RouteTree routes={routes} />}
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}

function RouteTree({ routes }: { routes: RouteNode[] }) {
  const [setCurrentPage, moveRoute, currentPageId] = useDocumentStore(
    (state) => [state.setCurrentPage, state.moveRoute, state.currentPageId]
  );

  const [selectedItems, setSelectedItems] = useState<string[]>([
    routes.find((route) => route.pageId === currentPageId)?.id || "",
  ]);

  const expandedItems = useMemo(() => {
    if (selectedItems.length === 0) return [];
    const result = [];
    const items = [...selectedItems];
    for (const item of items) {
      const route = routes.find((route) => route.id === item);
      if (route) {
        result.push(route.id);
        items.push(route.parentId);
      }
    }
    return result;
  }, [routes]);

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
      setCurrentPage(
        routes.find((route) => route.id === singleItem[0])?.pageId || ""
      );
    },
    initialState: {
      selectedItems,
      expandedItems,
    },
    rootItemId: "routeSegmentRoot",
    getItemName: (item) =>
      item.getItemData().segment || item.getItemData().name,
    isItemFolder: (item) => item.getItemData().isFolder,
    canReorder: true,
    canDrag: (items) => items.length === 1 && items[0].getItemName() !== "Home",
    onDrop: (items, target) => {
      // console.log(
      //   `Dropped ${items.map((item) =>
      //     item.getId()
      //   )} on ${target.item.getId()}, ${JSON.stringify(target)}`
      // );

      if (items.length > 0) {
        const draggedRouteId = items[0].getId();
        const targetParentId = target.item.getId();

        // 安全获取 childIndex
        const childIndex =
          "childIndex" in target
            ? target.childIndex
            : target.item.getChildren().length;

        moveRoute(draggedRouteId, targetParentId, childIndex);
      }
    },
    canDrop: (_, target) => target.item.isFolder(),

    // canDropForeignDragObject: (_, target) => target.item.isFolder(),
    dataLoader: {
      getItem: (itemId) => {
        var route = routes?.find((route) => route.id === itemId);
        if (route === undefined) {
          throw new Error(`Route with id ${itemId} not found`);
        }
        return route;
      },
      getChildren: (itemId) =>
        routes
          ?.filter((route) => route.parentId === itemId)
          .map((route) => route.id) || [],
    },
    indent: 20,
    features: [
      syncDataLoaderFeature,
      selectionFeature,
      hotkeysCoreFeature,
      dragAndDropFeature,
      keyboardDragAndDropFeature,
    ],
  });

  useEffect(() => {
    tree.rebuildTree();
  }, [routes]);

  return (
    <div
      {...tree.getContainerProps()}
      className="tree px-2 flex w-full flex-col gap-0"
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

function RouteTreeItem({ item }: { item: ItemInstance<RouteNode> }) {
  const isHome = item.getItemName() === "Home";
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
        item.isSelected() && "bg-[#f3f3f3] dark:bg-[#2b2b2b]",
        item.isDragTarget() && "border-blue-400"
      )}
      // 响应拖拽事件
      {...itemProps}
      onDragStart={(e) => {
        e.stopPropagation();
        // 开始拖拽时，折叠当前元素
        if (item.isExpanded()) {
          item.collapse();
        }

        // 获取内部文字元素，避免背景色遮挡
        const currentTarget = e.currentTarget.firstElementChild as HTMLElement;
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
    >
      <div
        className={cn(
          "flex flex-row justify-between items-center",
          " text-[#666666] dark:text-[#999999]",
          item.isSelected() && "text-[#000000] dark:text-[#ffffff]"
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
        <div className="size-3 shrink-0">
          {item.isFolder() ? (
            <FolderIcon className="w-full h-full" />
          ) : (
            <FileIcon className="w-full h-full" />
          )}
        </div>

        <div
          className={cn("treeitem grow py-2 ml-1.75", {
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

const RouteIcon = memo(({ item }: { item: ItemInstance<RouteNode> }) => {
  if (item.isFolder()) {
    return <IconRouteFolder />;
  } else {
    return <IconRouteFile />;
  }
});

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
