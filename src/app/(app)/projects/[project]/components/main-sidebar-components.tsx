import {
  Accordion,
  AccordionContent,
  AccordionTrigger,
} from "@/components/ui/accordion";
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
import { AccordionItem } from "@radix-ui/react-accordion";
import {
  IconCheckbox,
  IconImageInPicture,
  IconLabel,
  IconLayoutColumns,
  IconLayoutRows,
  IconRadio,
  IconRadioactive,
  IconRadioOff,
  IconSelect,
} from "@tabler/icons-react";

const data = {
  componentGroups: [
    {
      name: "Basic Components",
      components: [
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
    },
    {
      name: "Layout Components",
      components: [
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
          icon: IconRadioOff,
          url: "#",
        },
        {
          title: "Select",
          icon: IconSelect,
          url: "#",
        },
      ],
    },
    {
      name: "Form Components",
      components: [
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
    },
    {
      name: "Page Components",
      components: [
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
    },
  ],
};

export default function MainSidebarComponents({
  cmdType,
}: {
  cmdType: string;
}) {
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
          {/* <SidebarGroupLabel>Components</SidebarGroupLabel> */}
          <SidebarGroupContent>
            <Accordion
              type="multiple"
              className="w-full"
              defaultValue={
                data.componentGroups.length > 0
                  ? [`${data.componentGroups[0].name}`]
                  : undefined
              }
            >
              {data.componentGroups.map((group, index) => (
                <AccordionItem value={group.name} key={group.name}>
                  <AccordionTrigger className="cursor-pointer hover:no-underline py-2">
                    {group.name}
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="grid grid-cols-3 gap-2 mt-1">
                      {group.components.map((component) => (
                        <div
                          key={component.title}
                          className="flex flex-col cursor-pointer items-center justify-center aspect-square border-1 hover:bg-muted gap-1"
                        >
                          <component.icon
                            style={{ width: "2.5rem", height: "2.5rem" }}
                          />
                          <span className="text-[10px]">{component.title}</span>
                        </div>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
              {/* <AccordionItem value="item-1">
      <AccordionTrigger>Product Information</AccordionTrigger>
        <AccordionContent className="flex flex-col gap-4 text-balance">
          <p>
            Our flagship product combines cutting-edge technology with sleek
            design. Built with premium materials, it offers unparalleled
            performance and reliability.
          </p>
          <p>
            Key features include advanced processing capabilities, and an
            intuitive user interface designed for both beginners and experts.
          </p>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>Shipping Details</AccordionTrigger>
        <AccordionContent className="flex flex-col gap-4 text-balance">
          <p>
            We offer worldwide shipping through trusted courier partners.
            Standard delivery takes 3-5 business days, while express shipping
            ensures delivery within 1-2 business days.
          </p>
          <p>
            All orders are carefully packaged and fully insured. Track your
            shipment in real-time through our dedicated tracking portal.
          </p>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-3">
        <AccordionTrigger>Return Policy</AccordionTrigger>
        <AccordionContent className="flex flex-col gap-4 text-balance">
          <p>
            We stand behind our products with a comprehensive 30-day return
            policy. If you&apos;re not completely satisfied, simply return the
            item in its original condition.
          </p>
          <p>
            Our hassle-free return process includes free return shipping and
            full refunds processed within 48 hours of receiving the returned
            item.
          </p>
        </AccordionContent>
      </AccordionItem> */}
            </Accordion>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
