"use client";

import { Sidebar } from "@/components/ui/sidebar";
import NodeProps from "../(editor)/coms/NodeProps";
import useStudioStore from "@/store/studio";

export default function PropsSidebar() {
  const [nodeId, breakpointId] = useStudioStore((state) => [
    state.selectedNodeId,
    state.selectedBreakpointId,
  ]);

  return (
    <Sidebar
      side="right"
      collapsible="icon"
      variant="sidebar"
      className="top-(--editor-header-height) h-[calc(100svh-var(--editor-header-height))]!  w-80"
    >
      {nodeId !== "" && (
        <NodeProps breakpointId={breakpointId} nodeId={nodeId} />
      )}
    </Sidebar>
  );
}
