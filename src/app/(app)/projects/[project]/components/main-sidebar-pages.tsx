import { Label } from "@/components/ui/label";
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
import { Switch } from "@/components/ui/switch";

const data = {
  pages: [
    {
      title: "Page 1",
      url: "#",
      id: "page1",
      type: "file",
      isHome: true,
    },
    {
      title: "Page 2",
      url: "#",
      id: "page2",
      type: "folder",
      children: [
        {
          title: "SubPage 1",
          url: "#",
          id: "subPage1",
          type: "file",
          isHome: false,
        },

        {
          title: "SubPage 2",
          url: "#",
          id: "subPage2",
          type: "file",
          isHome: false,
        },

        {
          title: "SubPage 3",
          url: "#",
          id: "subPage3",
          type: "file",
          isHome: false,
        },
      ],
    },
    {
      title: "Page 3",
      url: "#",
      id: "page3",
      type: "file",
    },
    {
      title: "Page 4",
      url: "#",
      id: "page4",
      type: "file",
    },
    {
      title: "Page 5",
      url: "#",
      id: "page5",
      type: "file",
    },
    {
      title: "Page 6",
      url: "#",
      id: "page6",
      type: "file",
    },
  ],
};

export default function MainSidebarPages({ cmdType }: { cmdType: string }) {
  return (
    <Sidebar collapsible="none" className="hidden flex-1 md:flex">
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
          <SidebarGroupLabel>Pages</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>{cmdType}</SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}

interface TreeItem {
  id: string;
  title: string;
  url: string;
  type: string;
  isHome: boolean;
  children?: TreeItem[];
}

function Tree({ items }: { items: TreeItem[] }) {
  return <div>Tree</div>;
}
