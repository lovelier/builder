import ItemCard, { ItemCardSkeleton } from "./item-card";

export default function SectionCards({ folder }: { folder: string }) {
  return (
    <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
      {/* <SectionCards /> */}
      <div className="px-4 lg:px-6">{/* <ChartAreaInteractive /> */}</div>
      {/* <DataTable data={data} /> */}
      <div className="flex flex-col gap-4 px-10">
        <div className="text-2xl font-bold">
          {folder === "recent"
            ? "Recent"
            : folder === "archive"
              ? "Archive"
              : "All"}
        </div>
      </div>
      <div className="grid gap-10 px-10 grid-cols-1 @[640px]:grid-cols-2 @[900px]:grid-cols-3 @[1200px]:grid-cols-4 @[1500px]:grid-cols-5 @[1900px]:grid-cols-6">
        <ItemCard />
        <ItemCard />
        <ItemCard />
        <ItemCard />
        <ItemCard />
        <ItemCard />
        {/* <ItemCardSkeleton />
        <ItemCardSkeleton />
        <ItemCardSkeleton />
        <ItemCardSkeleton />
        <ItemCardSkeleton />
        <ItemCardSkeleton /> */}
      </div>
    </div>
  );
}
