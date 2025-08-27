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
import { useRouter } from "next/navigation";
import { useApi } from "@/hooks/useApi";
import { Response } from "axios-retrofit";
import { cn } from "@/lib/utils";
import AlertView from "@/components/alert-view";

export function ProjectItemMenu({ projectId }: { projectId: string }) {
  const router = useRouter();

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

        <ProjectItemMenuItem
          label="Archive"
          onClick={() => apiService.archiveProject(projectId)}
          onSuccess={() => router.refresh()}
          alertOptions={{
            title: "Archive Project",
            description:
              "This will move the project to the workspace archive for all My Workspace members and unpublish its sites.",
            cancelText: "Cancel",
            actionText: "Archive Project",
          }}
        />
        <ProjectItemMenuItem
          label="Trash"
          variant="destructive"
          onClick={() => apiService.trashProject(projectId)}
          onSuccess={() => router.refresh()}
          alertOptions={{
            title: "Trash Project",
            description: "Are you sure you want to trash this project?",
            cancelText: "Cancel",
            actionText: "Trash Project",
          }}
        />
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function ProjectItemMenuItem({
  label,
  onClick,
  onSuccess,
  variant = "default",
  alertOptions,
}: {
  label: string;
  onClick: () => Promise<Response<any>>;
  onSuccess: () => void;
  variant?: "default" | "destructive";
  alertOptions?: {
    title: string;
    description: string;
    cancelText: string;
    actionText: string;
  };
}) {
  const { fetch, loading } = useApi(onClick, { onSuccess });
  const menuItem = (
    <DropdownMenuItem
      className="text-xs cursor-pointer"
      variant={variant}
      disabled={loading}
      onClick={alertOptions ? undefined : fetch}
      onSelect={(e) => e.preventDefault()}
    >
      {label}
    </DropdownMenuItem>
  );

  return alertOptions ? (
    <AlertView
      title={alertOptions.title}
      description={alertOptions.description}
      cancelText={alertOptions.cancelText}
      actionText={alertOptions.actionText}
      onAction={fetch}
      variant="destructive"
    >
      {menuItem}
    </AlertView>
  ) : (
    menuItem
  );
}

export function ProjectItemButton({
  label,
  onClick,
  onSuccess,
  variant = "default",
  className,
  children,
  alertOptions,
}: {
  label?: string;
  onClick: () => Promise<Response<any>>;
  onSuccess?: (data: any) => void;
  variant?: "default" | "destructive" | "outline" | "ghost" | "link";
  className?: string;
  children?: React.ReactNode;
  alertOptions?: {
    title: string;
    description: string;
    cancelText: string;
    actionText: string;
  };
}) {
  const { fetch, loading } = useApi(onClick, { onSuccess });
  const button = (
    <Button
      size="sm"
      variant={variant}
      className={cn(
        "animate-in zoom-in-70 duration-300 h-7 text-xs cursor-pointer",
        className
      )}
      onClick={alertOptions ? undefined : fetch}
      disabled={loading}
    >
      {children || label}
    </Button>
  );

  return alertOptions ? (
    <AlertView
      title={alertOptions.title}
      description={alertOptions.description}
      cancelText={alertOptions.cancelText}
      actionText={alertOptions.actionText}
      onAction={fetch}
      variant="destructive"
    >
      {button}
    </AlertView>
  ) : (
    button
  );
}
