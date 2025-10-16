"use client";

import { useEffect } from "react";
import { SidebarProvider } from "@/components/ui/sidebar";
import NavHeader from "./components/nav-header";
import MainSidebar from "./components/main-sidebar";
import PropsSidebar from "./components/props-sidebar";
import useDocumentStore from "@/store/document";

import data from "../../../../../public/data/34658-converted.json";
import { DocumentNode } from "@/nodes";
import useStudioStore from "@/store/studio";

export default function ProjectLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [loadDocument, currentPageId, setCurrentPage] = useDocumentStore(
    (state) => [state.loadDocument, state.currentPageId, state.setCurrentPage]
  );

  const [setSelectedNodeId] = useStudioStore((state) => [
    state.setSelectedNodeId,
  ]);

  useEffect(() => {
    var doc = data as unknown as DocumentNode;
    if (doc) {
      const url = new URL(window.location.href);
      // 添加或更新参数
      const currentPageId = url.searchParams.get("page");
      loadDocument(doc, currentPageId);
    }
  }, []);

  useEffect(() => {
    if (currentPageId) {
      const url = new URL(window.location.href);
      // 添加或更新参数
      url.searchParams.set("page", currentPageId);
      window.history.replaceState({}, "", url.toString());
    }
    // setSelectedNodeId("", "");
  }, [currentPageId]);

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
      {/* 禁用浏览器手势返回 */}
      <style>
        {`html,body {
            overscroll-behavior: none;
          }`}
      </style>
    </SidebarProvider>
  );
}
