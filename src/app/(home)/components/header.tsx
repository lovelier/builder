"use client";

import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
  NavigationMenuViewport,
} from "@/components/ui/navigation-menu";
import Link from "next/link";
import React from "react";
import Container from "./container";
import AuthButton from "./auth-button";
import useAuthStore from "@/store/auth";

const NavMenu: React.FC = () => {
  return (
    <NavigationMenu viewport={true}>
      <NavigationMenuList>
        <NavigationMenuItem>
          <Link href="/builder" legacyBehavior passHref>
            <NavigationMenuLink className={navigationMenuTriggerStyle()}>
              Products
            </NavigationMenuLink>
          </Link>
          {/* <NavigationMenuTrigger className="cursor-pointer">
            Products
          </NavigationMenuTrigger>
          <NavigationMenuContent asChild>
            <ul className="grid gap-3 p-4 absolute -left-50 top-0">
              <li className="row-span-3">
                <NavigationMenuLink asChild>
                  <a>
                    <div>Spark Builder</div>
                  </a>
                </NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink asChild>
                  <a>
                    <div>Spark Agent Platform</div>
                  </a>
                </NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent> */}
        </NavigationMenuItem>
        <NavigationMenuItem>
          <Link href="/builder" legacyBehavior passHref>
            <NavigationMenuLink className={navigationMenuTriggerStyle()}>
              Solutions
            </NavigationMenuLink>
          </Link>
          {/* <NavigationMenuTrigger className="cursor-pointer">
            Solutions
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul>
              <li>
                <NavigationMenuLink asChild>
                  <a>
                    <div>Spark Builder</div>
                  </a>
                </NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink asChild>
                  <a>
                    <div>Spark Agent Platform</div>
                  </a>
                </NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent> */}
        </NavigationMenuItem>
        <NavigationMenuItem>
          <Link href="/builder" legacyBehavior passHref>
            <NavigationMenuLink className={navigationMenuTriggerStyle()}>
              Community
            </NavigationMenuLink>
          </Link>
          {/* <NavigationMenuTrigger className="cursor-pointer">
            Community
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul>
              <li>
                <NavigationMenuLink asChild>
                  <a>
                    <div>Spark Builder</div>
                  </a>
                </NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink asChild>
                  <a>
                    <div>Spark Agent Platform</div>
                  </a>
                </NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent> */}
        </NavigationMenuItem>
        <NavigationMenuItem>
          <Link href="/builder" legacyBehavior passHref>
            <NavigationMenuLink className={navigationMenuTriggerStyle()}>
              Resources
            </NavigationMenuLink>
          </Link>
          {/* <NavigationMenuTrigger className="cursor-pointer">
            Resources
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul>
              <li>
                <NavigationMenuLink asChild>
                  <a>
                    <div>Spark Builder</div>
                  </a>
                </NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink asChild>
                  <a>
                    <div>Spark Agent Platform</div>
                  </a>
                </NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent> */}
        </NavigationMenuItem>
        <NavigationMenuItem>
          <Link href="/pricing" legacyBehavior passHref>
            <NavigationMenuLink className={navigationMenuTriggerStyle()}>
              Pricing
            </NavigationMenuLink>
          </Link>
          {/* <NavigationMenuTrigger>Pricing</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul>
              <li>
                <NavigationMenuLink asChild>
                  <a>
                    <div>Spark Builder</div>
                  </a>
                </NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink asChild>
                  <a>
                    <div>Spark Agent Platform</div>
                  </a>
                </NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent> */}
        </NavigationMenuItem>
      </NavigationMenuList>
      {/* <NavigationMenuViewport /> */}
    </NavigationMenu>
  );
};

export default function Header() {
  const { isAuthenticated } = useAuthStore();
  console.log("Header isAuthenticated:", isAuthenticated);

  return (
    <div className="h-20">
      <header className="fixed top-0 z-50 inset-0 w-full flex justify-center items-center h-20 shadow-2xs bg-background">
        <Container>
          <div className="flex flex-row justify-between">
            <div className="flex flex-row justify-center items-center gap-2">
              <div>logo</div>
              <nav>
                <NavMenu />
              </nav>
            </div>
            <div className="flex flex-row justify-center items-center gap-2">
              {isAuthenticated ? (
                <Link href="/dashboard" legacyBehavior passHref>
                  <Button>Goto Dashboard</Button>
                </Link>
              ) : (
                <>
                  <AuthButton variant="outline" className="cursor-pointer">
                    Log in
                  </AuthButton>

                  <AuthButton className="cursor-pointer">
                    Get started for free
                  </AuthButton>
                </>
              )}
            </div>
          </div>
        </Container>
      </header>
    </div>
  );
}
