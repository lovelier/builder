import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import apiService from "@/net/api-service";
import { IconDots } from "@tabler/icons-react";

export function ItemCardMenu({ projectId }: { projectId: string }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="cursor-pointer invisible group-hover:visible data-[state=open]:visible h-7 text-xs"
        >
          <IconDots />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        // className="text-xs"
        align="end"
        sideOffset={4}
        avoidCollisions={true}
      >
        <DropdownMenuItem className="text-xs cursor-pointer">
          Rename
        </DropdownMenuItem>
        <DropdownMenuItem className="text-xs cursor-pointer">
          Duplicate
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          className="text-xs cursor-pointer"
          onClick={async () => {
            console.log("Archive");
            try {
              await apiService.archiveProject(projectId);
            } catch (error) {
              console.error(error);
            }
          }}
        >
          Archive
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
