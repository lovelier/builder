"use client";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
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
import { useState } from "react";
import { ChevronDownIcon, FileIcon, FolderIcon } from "lucide-react";
import {
  hotkeysCoreFeature,
  ItemInstance,
  selectionFeature,
  syncDataLoaderFeature,
  dragAndDropFeature,
} from "@headless-tree/core";
import { useTree } from "@headless-tree/react";
import useDocumentStore from "@/store/document";
import { RouteNode } from "@/nodes";

// const data: { pages: TreeItem[] } = {
//   pages: [
//     {
//       title: "Page 1",
//       url: "#",
//       id: "page1",
//       type: "file",
//       isHome: true,
//     },
//     {
//       title: "Page 2",
//       url: "#",
//       id: "page2",
//       type: "folder",
//       children: [
//         {
//           title: "Page 2 / SubPage 1",
//           url: "#",
//           id: "subPage1",
//           type: "folder",
//           isHome: false,
//           children: [
//             {
//               title: "Page 2 / SubPage 1/ SubPage 1.1",
//               url: "#",
//               id: "subPage11",
//               type: "file",
//               isHome: false,
//             },

//             {
//               title: "Page 2 / SubPage 1/ SubPage 1.2",
//               url: "#",
//               id: "subPage12",
//               type: "file",
//               isHome: false,
//             },

//             {
//               title: "Page 2 / SubPage 1/ SubPage 1.3",
//               url: "#",
//               id: "subPage13",
//               type: "file",
//               isHome: false,
//             },
//           ],
//         },

//         {
//           title: "Page 2 / SubPage 2",
//           url: "#",
//           id: "subPage2",
//           type: "file",
//           isHome: false,
//         },

//         {
//           title: "Page 2 / SubPage 3",
//           url: "#",
//           id: "subPage3",
//           type: "file",
//           isHome: false,
//         },
//       ],
//     },
//     {
//       title: "Page 3",
//       url: "#",
//       id: "page3",
//       type: "file",
//     },
//     {
//       title: "Page 4",
//       url: "#",
//       id: "page4",
//       type: "file",
//     },
//     {
//       title: "Page 5",
//       url: "#",
//       id: "page5",
//       type: "file",
//     },
//     {
//       title: "Page 6",
//       url: "#",
//       id: "page6",
//       type: "file",
//     },
//   ],
// };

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
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>
            <div className="flex flex-row w-full justify-between items-center">
              Pages
              <IconPlus className="size-4" />
            </div>
          </SidebarGroupLabel>
          <SidebarGroupContent>
            {/* {data.pages.map((page) => (
              <Tree key={page.id} item={page} deep={0} />
            ))} */}

            {routes && <RouteTree routes={routes} />}
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}

function RouteTree({ routes }: { routes: RouteNode[] }) {
  const tree = useTree<RouteNode>({
    initialState: { expandedItems: ["routeSegmentRoot"] },
    rootItemId: "routeSegmentRoot",
    getItemName: (item) => item.getItemData().segment,
    isItemFolder: (item) => item.getItemData().isFolder,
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
    ],
  });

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
      <div style={tree.getDragLineStyle()} className="dragline" />
    </div>
  );
}

function RouteTreeItem({ item }: { item: ItemInstance<RouteNode> }) {
  return (
    <li
      key={item.getId()}
      aria-selected={item.isSelected()}
      aria-expanded={item.isExpanded()}
      className={cn(
        "flex flex-col justify-between items-stretch rounded-md overflow-hidden",
        item.isSelected() && "bg-[#f3f3f3] dark:bg-[#2b2b2b]"
      )}
    >
      <div
        className={cn(
          "flex flex-row gap-1 justify-between items-center",
          " text-[#666666] dark:text-[#999999]",
          item.isSelected() && "text-[#000000] dark:text-[#ffffff]"
        )}
        onClick={() => item.getTree().setSelectedItems([item.getId()])}
      >
        <button
          {...item.getProps()}
          className="flex"
          style={{ marginLeft: `${item.getItemMeta().level * 16}px` }}
        >
          <div className="size-5">
            {item.isFolder() && (
              <ChevronDownIcon
                className={cn(
                  "w-full h-full pl-2 pr-1 cursor-pointer"
                  // item.isExpanded() ? "rotate-0" : "rotate-270"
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
          className={cn("treeitem grow py-2", {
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
