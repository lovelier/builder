import { Button } from "@/components/ui/button";

import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";
import { ItemCardMenu } from "./item-card-menu";
import { Project } from "@/net/models/project_data";
import apiService from "@/net/api-service";

export default function ItemCard({ project }: { project: Project }) {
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
                <Button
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
                </Button>
                <Button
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
                </Button>
              </>
            ) : (
              <>
                <Button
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
                </Button>
                <Button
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
                </Button>
              </>
            )}
          </div>
        ) : (
          <ItemCardMenu projectId={project.id} />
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
