// "use client";

import { SiteHeader } from "../../components/site-header";
import useUserStore from "@/store/user";
import ItemCard from "./components/item-card";
import SectionCards from "./components/section-cards";

export default async function Page({
  params,
}: {
  params: Promise<{ folder: "archive" | "recent" | string }>;
}) {
  // const user = useUserStore();
  const { folder } = await params;
  // console.log(user);

  return (
    <>
      <SiteHeader />
      <div className="flex flex-1 flex-col bg-[#f3f3f3] dark:bg-[#252525]">
        <div className="@container/main flex flex-1 flex-col gap-2">
          <SectionCards folder={folder} />
        </div>
      </div>
    </>
  );
}
