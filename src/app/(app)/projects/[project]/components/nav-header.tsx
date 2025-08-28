import { ModeSwitcher } from "@/components/mode-switcher";

export default function NavHeader() {
  return (
    <header className="bg-background/90 fixed top-0 left-0 right-0 z-10 flex h-(--editor-header-height) shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--editor-header-height)">
      <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
        <div className="flex flex-row"></div>
        <div className="flex flex-row flex-1">Center</div>
        <div className="flex flex-row">
          <ModeSwitcher />
        </div>
      </div>
    </header>
  );
}
