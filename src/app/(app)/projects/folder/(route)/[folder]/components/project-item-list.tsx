"use client";

import apiService from "@/net/api-service";
import ProjectItemCard, { ItemCardSkeleton } from "./project-item-card";
import { Project } from "@/net/models/project_data";
import { useEffect, useState, useCallback } from "react";

// const data = {
//   recent: [
//     {
//       id: "111111",
//       title: "Project 1",
//       description: "Description 1",
//       folder: "recent",
//       isArchived: false,
//     },
//     {
//       id: "222222",
//       title: "Project 1",
//       description: "Description 1",
//       folder: "recent",
//       isArchived: false,
//     },
//     {
//       id: "333333",
//       title: "Project 1",
//       description: "Description 1",
//       folder: "recent",
//       isArchived: false,
//     },
//     {
//       id: "444444",
//       title: "Project 1",
//       description:
//         "Description 1Description 1Description 1Description 1Description 1Description 1Description 1Description 1Description 1",
//       folder: "recent",
//       isArchived: false,
//     },
//     {
//       id: "555555",
//       title: "Project 1",
//       description: "Description 1",
//       folder: "recent",
//       isArchived: false,
//     },
//     {
//       id: "666666",
//       title: "Project 1",
//       description: "Description 1",
//       folder: "recent",
//       isArchived: false,
//     },
//   ],
//   aaaa: [
//     {
//       id: "111111",
//       title: "Project 1",
//       description: "Description 1",
//       folder: "recent",
//       isArchived: false,
//     },
//     {
//       id: "222222",
//       title: "Project 1",
//       description: "Description 1",
//       folder: "recent",
//       isArchived: false,
//     },
//     {
//       id: "333333",
//       title: "Project 1",
//       description: "Description 1",
//       folder: "recent",
//       isArchived: false,
//     },
//   ],
//   archive: [
//     {
//       id: "111111",
//       title: "Project 1",
//       description: "Description 1",
//       folder: "recent",
//       isArchived: true,
//     },
//     {
//       id: "222222",
//       title: "Project 1",
//       description: "Description 1",
//       folder: "recent",
//       isArchived: true,
//     },
//   ],
// };

export default function ProjectItemList({
  folder,
  projects,
}: {
  folder: string;
  projects: Project[];
}) {
  // // const cards = data[folder as keyof typeof data];
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // const [projects, setProjects] = useState<Project[]>([]);
  // const fetchProjects = useCallback(async () => {
  //   setLoading(true);
  //   try {
  //     const resp = await apiService.getProjects(folder);
  //     setProjects(resp.data.projects);
  //   } catch (error) {
  //     console.error(error);
  //     setError(error as string);
  //   } finally {
  //     setLoading(false);
  //   }
  // }, [folder]);

  // useEffect(() => {
  //   fetchProjects();
  // }, [fetchProjects]);

  // console.log("build selection cards");

  return (
    <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
      {/* <SectionCards /> */}
      <div className="px-4 lg:px-6">{/* <ChartAreaInteractive /> */}</div>
      {/* <DataTable data={data} /> */}
      <div className="flex flex-col gap-4 px-10">
        <div className="text-2xl font-bold">
          {folder === "recent"
            ? "All"
            : folder === "archive"
              ? "Archive"
              : folder}
        </div>
      </div>
      <div className="grid gap-10 px-10 grid-cols-1 @[640px]:grid-cols-2 @[900px]:grid-cols-3 @[1200px]:grid-cols-4 @[1500px]:grid-cols-5 @[1900px]:grid-cols-6">
        {loading ? (
          // 加载状态：显示骨架屏
          Array.from({ length: 1 }).map((_, index) => (
            <ItemCardSkeleton key={index} />
          ))
        ) : error ? (
          // 错误状态：显示错误信息
          <div className="col-span-full text-center text-red-500">
            Error: {error}
          </div>
        ) : projects && projects.length > 0 ? (
          // 成功状态：显示项目列表
          projects.map((project) => (
            <ProjectItemCard project={project} key={project.id} />
          ))
        ) : (
          // 空状态：显示无数据信息
          <div className="col-span-full text-center text-gray-500">
            No projects found
          </div>
        )}
      </div>
    </div>
  );
}
