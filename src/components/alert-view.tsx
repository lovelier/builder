import { cn } from "@/lib/utils";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogTrigger,
  AlertDialogCancel,
  AlertDialogAction,
  AlertDialogHeader,
} from "./ui/alert-dialog";
import { Button, buttonVariants } from "./ui/button";

export default function AlertView({
  children,
  title,
  description,
  cancelText = "Cancel",
  actionText = "Confirm",
  // cancelNode,
  // actionNode,
  variant = "default",
  onCancel,
  onAction,
}: {
  children: React.ReactNode;
  title?: string;
  description: string;
  cancelText?: string;
  actionText?: string;
  // cancelNode?: React.ReactNode;
  // actionNode?: React.ReactNode;
  variant?: "default" | "destructive";
  onCancel?: () => void;
  onAction?: () => void;
}) {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>{children}</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          {title && <AlertDialogTitle>{title}</AlertDialogTitle>}
          {description && (
            <AlertDialogDescription>{description}</AlertDialogDescription>
          )}
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel className="cursor-pointer" onClick={onCancel}>
            {cancelText}
          </AlertDialogCancel>
          <AlertDialogAction
            className={cn(buttonVariants({ variant }), "cursor-pointer")}
            onClick={onAction}
          >
            {actionText}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
