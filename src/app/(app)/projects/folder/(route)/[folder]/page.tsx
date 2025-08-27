// "use client";

import apiService from "@/net/api-service";
import { SiteHeader } from "../../components/site-header";
import ProjectItemList from "./components/project-item-list";
import { Project } from "@/net/models/project_data";

export default async function Page({
  params,
}: {
  params: Promise<{ folder: "archive" | "recent" | string }>;
}) {
  // const user = useUserStore();
  const { folder } = await params;
  // console.log(user);
  let projects: Project[] = [];
  try {
    const resp = await apiService.getProjects(folder);
    projects = resp.data.projects;
  } catch (error) {
    console.error(error);
  }

  return (
    <>
      <SiteHeader folder={folder} />
      <div className="flex flex-1 flex-col bg-[#f3f3f3] dark:bg-[#252525]">
        <div className="@container/main flex flex-1 flex-col gap-2">
          <ProjectItemList folder={folder} projects={projects} />
        </div>
      </div>
    </>
  );
}
