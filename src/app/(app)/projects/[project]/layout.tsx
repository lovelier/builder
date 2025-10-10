"use client";

import { useEffect } from "react";
import { SidebarProvider } from "@/components/ui/sidebar";
import NavHeader from "./components/nav-header";
import MainSidebar from "./components/main-sidebar";
import PropsSidebar from "./components/props-sidebar";
import useDocumentStore from "@/store/document";

import data from "../../../../../public/data/34375-converted.json";
import { DocumentNode } from "@/nodes";

export default function ProjectLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const loadDocument = useDocumentStore((state) => state.loadDocument);

  useEffect(() => {
    var doc = data as unknown as DocumentNode;
    console.log(doc);
    if (doc) {
      loadDocument(doc);
    }
  }, []);

  return (
    <SidebarProvider>
      <div
        className="fixed inset-0"
        style={
          {
            // "--sidebar-width": "calc(var(--spacing) * 64)",
            "--editor-header-height": "calc(var(--spacing) * 12 + 1px)",
            // "--sidebar-width-icon": "calc(var(--spacing) * 64)",
          } as React.CSSProperties
        }
      >
        <NavHeader />
        <MainSidebar />
        <div className="absolute inset-0 top-(--editor-header-height) bg-[#eeeeee] dark:bg-[#1d1d1d]">
          {children}
        </div>
        <PropsSidebar />
      </div>
    </SidebarProvider>
  );
}
