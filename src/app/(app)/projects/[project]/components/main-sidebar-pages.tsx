"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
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
import { cn } from "@/lib/utils";
import { IconPlus } from "@tabler/icons-react";
import { useState } from "react";
import { ChevronDownIcon } from "lucide-react";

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
          title: "Page 2 / SubPage 1",
          url: "#",
          id: "subPage1",
          type: "folder",
          isHome: false,
          children: [
            {
              title: "Page 2 / SubPage 1/ SubPage 1.1",
              url: "#",
              id: "subPage11",
              type: "file",
              isHome: false,
            },

            {
              title: "Page 2 / SubPage 1/ SubPage 1.2",
              url: "#",
              id: "subPage12",
              type: "file",
              isHome: false,
            },

            {
              title: "Page 2 / SubPage 1/ SubPage 1.3",
              url: "#",
              id: "subPage13",
              type: "file",
              isHome: false,
            },
          ],
        },

        {
          title: "Page 2 / SubPage 2",
          url: "#",
          id: "subPage2",
          type: "file",
          isHome: false,
        },

        {
          title: "Page 2 / SubPage 3",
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
            {data.pages.map((page) => (
              <Tree key={page.id} item={page} deep={0} />
            ))}

            {/* <Accordion
              type="single"
              collapsible
              className="w-full"
              defaultValue="item-1"
            >
              <AccordionItem value="item-1">
                <AccordionTrigger>Product Information</AccordionTrigger>
                <AccordionContent className="flex flex-col gap-4 text-balance">
                  <p>
                    Our flagship product combines cutting-edge technology with
                    sleek design. Built with premium materials, it offers
                    unparalleled performance and reliability.
                  </p>
                  <p>
                    Key features include advanced processing capabilities, and
                    an intuitive user interface designed for both beginners and
                    experts.
                  </p>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>Shipping Details</AccordionTrigger>
                <AccordionContent className="flex flex-col gap-4 text-balance">
                  <p>
                    We offer worldwide shipping through trusted courier
                    partners. Standard delivery takes 3-5 business days, while
                    express shipping ensures delivery within 1-2 business days.
                  </p>
                  <p>
                    All orders are carefully packaged and fully insured. Track
                    your shipment in real-time through our dedicated tracking
                    portal.
                  </p>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger>Return Policy</AccordionTrigger>
                <AccordionContent className="flex flex-col gap-4 text-balance">
                  <p>
                    We stand behind our products with a comprehensive 30-day
                    return policy. If you&apos;re not completely satisfied,
                    simply return the item in its original condition.
                  </p>
                  <p>
                    Our hassle-free return process includes free return shipping
                    and full refunds processed within 48 hours of receiving the
                    returned item.
                  </p>
                </AccordionContent>
              </AccordionItem>
            </Accordion> */}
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
  type: "file" | "folder";
  isHome?: boolean;
  children?: TreeItem[] | undefined;
}

function Tree({ item, deep = 0 }: { item: TreeItem; deep: number }) {
  const [isOpen, setIsOpen] = useState(false);
  // const [isActive, setIsActive] = useState(false);

  const canCollapse = item.children && item.children.length > 0;

  return (
    <Collapsible
      open={isOpen}
      onOpenChange={setIsOpen}
      className="flex w-full flex-col gap-0 data-[active=true]:bg-green-100"
      // data-active={isActive}
    >
      <div
        className="flex flex-row justify-between hover:bg-red-100 p-1.5 items-center cursor-default rounded-md"
        style={{
          paddingLeft: `${deep * 5 * 4 + 6}px`,
        }}
      >
        <div
          className={cn(
            "flex flex-row flex-1 gap-1 overflow-hidden items-center",
            !canCollapse && `pl-5`
          )}
        >
          {canCollapse && (
            <CollapsibleTrigger asChild>
              <div className="[&[data-state=open]>svg]:rotate-180">
                <ChevronDownIcon className="size-4 cursor-pointer" />
              </div>
            </CollapsibleTrigger>
          )}
          <h4
            className="text-sm font-semibold truncate"
            // onClick={() => setIsActive(!isActive)}
          >
            {item.title}
          </h4>
        </div>
        <div className="size-4">
          <IconPlus className="size-4" />
        </div>
      </div>
      {/* CollapsibleContent */}
      {canCollapse && (
        <CollapsibleContent className="flex flex-col gap-0">
          {item.children?.map((child) => (
            <Tree key={child.title} item={child} deep={deep + 1} />
          ))}
        </CollapsibleContent>
      )}
    </Collapsible>
  );
}
