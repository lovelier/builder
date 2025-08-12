import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useAuth } from "@/hooks/use-auth";
import React, { useEffect } from "react";
import AuthView from "./auth-view";
import useAuthStore from "@/store/auth";

function AuthDialog() {
  return <div></div>;
}

function AuthButton({ ...props }: React.ComponentProps<typeof Button>) {
  // const { isAuthenticated, user } = useAuth();

  const { isAuthenticated, user } = useAuthStore();

  useEffect(() => {
    console.log(isAuthenticated, user);
  }, [isAuthenticated]);

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button {...props}>{props.children}</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader hidden>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>
            Make changes to your profile here. Click save when you're done.
          </DialogDescription>
        </DialogHeader>
        <AuthView />
        {/* <div className="grid gap-4 py-4">
      <div className="grid grid-cols-4 items-center gap-4">
        <Label htmlFor="name" className="text-right">
          Name
        </Label>
        <Input id="name" value="Pedro Duarte" className="col-span-3" />
      </div>
      <div className="grid grid-cols-4 items-center gap-4">
        <Label htmlFor="username" className="text-right">
          Username
        </Label>
        <Input id="username" value="@peduarte" className="col-span-3" />
      </div>
    </div> */}
        {/* <DialogFooter>
          <Button type="submit">Save changes</Button>
        </DialogFooter> */}
      </DialogContent>
    </Dialog>
  );
}

// export function AuthButton({ label: string }) {
//   return <Button variant="outline" className="cursor-pointer"></Button>;
// }

export default AuthButton;
