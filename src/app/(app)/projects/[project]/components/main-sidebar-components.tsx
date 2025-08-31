import { Button } from "@/components/ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarMenu,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import {
  IconCheckbox,
  IconImageInPicture,
  IconLabel,
  IconLayoutColumns,
  IconLayoutRows,
  IconRadio,
  IconSelect,
} from "@tabler/icons-react";

const data = {
  commonComponents: [
    {
      title: "Row",
      icon: IconLayoutRows,
      url: "#",
    },
    {
      title: "Column",
      icon: IconLayoutColumns,
      url: "#",
    },
    {
      title: "Image",
      icon: IconImageInPicture,
      url: "#",
    },
    {
      title: "Text",
      icon: IconLabel,
      url: "#",
    },
    {
      title: "Checkbox",
      icon: IconCheckbox,
      url: "#",
    },
    {
      title: "Radio",
      icon: IconRadio,
      url: "#",
    },
    {
      title: "Select",
      icon: IconSelect,
      url: "#",
    },
  ],
};

export default function MainSidebarComponents({
  cmdType,
}: {
  cmdType: string;
}) {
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
          <SidebarGroupLabel>Components</SidebarGroupLabel>
          <SidebarGroupContent>
            <div className="grid grid-cols-3 gap-2">
              {data.commonComponents.map((component) => (
                <div
                  key={component.title}
                  className="flex flex-col cursor-pointer items-center justify-center aspect-square border-1 hover:bg-muted gap-1"
                >
                  {/* <Button
                    className="flex items-center justify-center"
                    variant="outline"
                  > */}
                  <component.icon
                    style={{ width: "2.5rem", height: "2.5rem" }}
                  />
                  <span className="text-xs">{component.title}</span>
                  {/* </Button> */}
                </div>
              ))}
            </div>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
