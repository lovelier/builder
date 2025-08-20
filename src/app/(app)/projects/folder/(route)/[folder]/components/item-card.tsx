import { Button } from "@/components/ui/button";

import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";
import { ItemCardMenu } from "./item-card-menu";

export default function ItemCard({
  card,
}: {
  card: {
    id: string;
    title: string;
    description: string;
    folder: string;
    isArchived: boolean;
  };
}) {
  return (
    <div className="group flex flex-col gap-4">
      <Link href={`/projects/${card.id}`}>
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
        <Link href={`/projects/${card.id}`} className="flex flex-grow">
          <div className="flex flex-col gap-1">
            <div className="text-sm font-medium">{card.title}</div>
            <div className="text-xs text-[#888] line-clamp-1">
              {card.description}
            </div>
          </div>
        </Link>
        {card.isArchived ? (
          <div className="hidden group-hover:flex flex-row gap-1 ml-auto">
            <Button
              size="sm"
              className="animate-in zoom-in-70 duration-300 h-7 text-xs cursor-pointer"
            >
              Unarchive
            </Button>
            <Button
              size="sm"
              variant="destructive"
              className="animate-in zoom-in-70 duration-300 h-7 text-xs cursor-pointer"
            >
              Delete
            </Button>
          </div>
        ) : (
          <ItemCardMenu />
        )}
      </div>
    </div>
  );
}

// 骨架屏
export function ItemCardSkeleton() {
  return (
    <div className="flex flex-col gap-4">
      <Skeleton className="bg-[#fafafa] dark:bg-[#333] aspect-[10/16] rounded-xl" />
    </div>
  );
}
