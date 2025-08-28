import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuItem,
  SidebarTrigger,
} from "@/components/ui/sidebar";

export default function MainSidebar() {
  return (
    <Sidebar
      side="left"
      collapsible="icon"
      variant="sidebar"
      className="top-(--editor-header-height) h-[calc(100svh-var(--editor-header-height))]! w-80"
    >
      <SidebarHeader>
        <SidebarTrigger className="size-6">123</SidebarTrigger>
      </SidebarHeader>
    </Sidebar>
  );
}
