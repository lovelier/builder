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

export default function AlertView({
  children,
  title,
  description,
  cancelText = "Cancel",
  actionText = "Confirm",
  onCancel,
  onAction,
}: {
  children: React.ReactNode;
  title?: string;
  description: string;
  cancelText: string;
  actionText: string;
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
          <AlertDialogAction className="cursor-pointer" onClick={onAction}>
            {actionText}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
