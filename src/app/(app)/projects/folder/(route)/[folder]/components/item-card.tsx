import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";

export default function ItemCard() {
  return (
    <Link href="/projects/1">
      <div className="group flex flex-col gap-4">
        <div className="transform transition hover:-translate-y-3 duration-500 motion-reduce:transition-none motion-reduce:hover:transform-none">
          <div
            className="bg-[#fafafa] dark:bg-[#333] aspect-[10/16] rounded-xs overflow-hidden"
            style={{
              boxShadow:
                "#00000005 0 0 2px 1px, #00000002 0 .6021px 2.0474px, #00000006 0 2.2885px 7.781px, #0000001a 0 10px 34px",
            }}
          >
            {/* project 内容 */}
          </div>
        </div>
        <div className="flex flex-row gap-2">
          <div className="flex flex-col gap-1">
            <div className="text-sm font-medium">Untitled</div>
            <div className="text-xs text-[#888] line-clamp-1">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam,
              quos.
            </div>
          </div>
          <div className="hidden group-hover:flex flex-row gap-1 ml-auto">
            <Button size="sm">Unarchive</Button>
            <Button size="sm">Delete</Button>
          </div>
        </div>
      </div>
    </Link>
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
