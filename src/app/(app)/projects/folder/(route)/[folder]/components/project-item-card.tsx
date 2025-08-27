"use client";

import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";
import { ProjectItemMenu } from "./project-item-ops";
import { Project } from "@/net/models/project_data";
import apiService from "@/net/api-service";
import { ProjectItemButton } from "./project-item-ops";
import { useRouter } from "next/navigation";

export default function ProjectItemCard({ project }: { project: Project }) {
  const router = useRouter();

  return (
    <div className="group flex flex-col gap-4">
      <Link href={`/projects/${project.id}`}>
        <div className="transform transition hover:-translate-y-3 duration-500 motion-reduce:transition-none motion-reduce:hover:transform-none">
          <div
            className="bg-[#fafafa] dark:bg-[#333] aspect-[300/370] rounded-[6px] overflow-hidden"
            style={{
              boxShadow:
                "#00000005 0 0 2px 1px, #00000002 0 .6021px 2.0474px, #00000006 0 2.2885px 7.781px, #0000001a 0 10px 34px",
            }}
          >
            {/* project 内容 */}
          </div>
        </div>
      </Link>
      <div className="flex flex-row gap-2">
        <Link href={`/projects/${project.id}`} className="flex flex-grow">
          <div className="flex flex-col gap-1">
            <div className="text-sm font-medium">{project.name}</div>
            <div className="text-xs text-[#888] line-clamp-1">
              {project.description}
            </div>
          </div>
        </Link>
        {project.trashed_at > 0 || project.archived_at > 0 ? (
          <div className="hidden group-hover:flex flex-row gap-1 ml-auto">
            {project.trashed_at > 0 ? (
              <>
                <ProjectItemButton
                  label="Restore"
                  onClick={() => apiService.restoreProject(project.id)}
                  onSuccess={() => router.refresh()}
                />
                {/* <Button
                  size="sm"
                  className="animate-in zoom-in-70 duration-300 h-7 text-xs cursor-pointer"
                  onClick={async () => {
                    try {
                      await apiService.restoreProject(project.id);
                    } catch (error) {
                      console.error(error);
                    }
                  }}
                >
                  Restore
                </Button> */}
                {/* <Button
                  size="sm"
                  variant="destructive"
                  className="animate-in zoom-in-70 duration-300 h-7 text-xs cursor-pointer"
                  onClick={async () => {
                    try {
                      await apiService.deleteProject(project.id);
                    } catch (error) {
                      console.error(error);
                    }
                  }}
                >
                  Delete
                </Button> */}
                <ProjectItemButton
                  label="Delete"
                  variant="destructive"
                  onClick={() => apiService.deleteProject(project.id)}
                  onSuccess={() => router.refresh()}
                  alertOptions={{
                    title: "Delete Project",
                    description:
                      "Deleting a project will delete it for all collaborators and cannot be undone.",
                    cancelText: "Cancel",
                    actionText: "Delete Project",
                  }}
                />
              </>
            ) : (
              <>
                <ProjectItemButton
                  label="Unarchive"
                  onClick={() => apiService.unarchiveProject(project.id)}
                  onSuccess={() => router.refresh()}
                />
                {/* <Button
                  size="sm"
                  className="animate-in zoom-in-70 duration-300 h-7 text-xs cursor-pointer"
                  onClick={async () => {
                    try {
                      await apiService.unarchiveProject(project.id);
                    } catch (error) {
                      console.error(error);
                    }
                  }}
                >
                  Unarchive
                </Button> */}
                {/* <Button
                  size="sm"
                  variant="destructive"
                  className="animate-in zoom-in-70 duration-300 h-7 text-xs cursor-pointer"
                  onClick={async () => {
                    try {
                      await apiService.trashProject(project.id);
                    } catch (error) {
                      console.error(error);
                    }
                  }}
                >
                  Trash
                </Button> */}
                <ProjectItemButton
                  label="Trash"
                  variant="destructive"
                  onClick={() => apiService.trashProject(project.id)}
                  onSuccess={() => router.refresh()}
                  alertOptions={{
                    title: "Trash Project",
                    description: "Are you sure you want to trash this project?",
                    cancelText: "Cancel",
                    actionText: "Trash Project",
                  }}
                />
              </>
            )}
          </div>
        ) : (
          <ProjectItemMenu projectId={project.id} />
        )}
      </div>
    </div>
  );
}

// 骨架屏
export function ItemCardSkeleton() {
  return (
    <div className="flex flex-col gap-4">
      <Skeleton
        className="bg-[#fafafa] dark:bg-[#333] aspect-[300/370] rounded-[6px] overflow-hidden"
        style={{
          boxShadow:
            "#00000005 0 0 2px 1px, #00000002 0 .6021px 2.0474px, #00000006 0 2.2885px 7.781px, #0000001a 0 10px 34px",
        }}
      />
    </div>
  );
}
