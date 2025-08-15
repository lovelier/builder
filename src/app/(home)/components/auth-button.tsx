"use client";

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
import React, { useEffect } from "react";
import AuthView from "./auth-view";
import useAuthStore from "@/store/auth";

function AuthButton({ ...props }: React.ComponentProps<typeof Button>) {
  const [open, setOpen] = React.useState(false);
  const { isAuthenticated, user } = useAuthStore();

  console.log("AuthButton", isAuthenticated, user, "children:", props.children);

  useEffect(() => {
    console.log(
      "auth state changed:",
      isAuthenticated,
      user,
      "children:",
      props.children
    );
    // setOpen(!isAuthenticated);
    if (isAuthenticated) {
      setOpen(false);
    }
  }, [isAuthenticated]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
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
      </DialogContent>
    </Dialog>
  );
}

export default AuthButton;
