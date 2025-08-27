"use client";

import { IconCirclePlusFilled } from "@tabler/icons-react";

import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { ModeSwitcher } from "@/components/mode-switcher";
import apiService from "@/net/api-service";
import { ProjectItemButton } from "../(route)/[folder]/components/project-item-ops";
import { useRouter } from "next/navigation";

export function SiteHeader({
  folder,
}: {
  folder: "archive" | "recent" | string;
}) {
  const router = useRouter();

  return (
    <header className="bg-background/90 sticky top-0 z-10 flex h-(--header-height) shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)">
      <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
        <SidebarTrigger className="-ml-1" />
        <Separator
          orientation="vertical"
          className="mx-2 data-[orientation=vertical]:h-4"
        />
        <h1 className="text-base font-medium">Documents</h1>
        <div className="ml-auto flex items-center gap-2">
          <ProjectItemButton
            className="hidden h-7 sm:flex cursor-pointer animate-none zoom-in-100"
            onClick={() =>
              apiService.createProject({
                editor_type: "app",
                folder_id: folder,
                team_id: "1",
              })
            }
            onSuccess={(data) => router.refresh()}
          >
            <IconCirclePlusFilled />
            <span>Quick Create</span>
          </ProjectItemButton>
        </div>
        <Separator
          orientation="vertical"
          className="mx-2 data-[orientation=vertical]:h-4"
        />
        <ModeSwitcher />
      </div>
    </header>
  );
}
