"use client";

import { Sidebar } from "@/components/ui/sidebar";
import NodeProps from "../(editor)/components/NodeProps";
import useStudioStore from "@/store/studio";

export default function PropsSidebar() {
  const node = useStudioStore((state) => state.selected);

  return (
    <Sidebar
      side="right"
      collapsible="icon"
      variant="sidebar"
      className="top-(--editor-header-height) h-[calc(100svh-var(--editor-header-height))]!  w-80"
    >
      {node && <NodeProps nodeId={node.id!} />}
    </Sidebar>
  );
}
