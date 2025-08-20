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
import { IconDots } from "@tabler/icons-react";

export function ItemCardMenu() {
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
        <DropdownMenuItem className="text-xs">Rename</DropdownMenuItem>
        <DropdownMenuItem className="text-xs">Duplicate</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="text-xs">Archive</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
