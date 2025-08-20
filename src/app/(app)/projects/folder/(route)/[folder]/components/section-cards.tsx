import ItemCard, { ItemCardSkeleton } from "./item-card";

const data = {
  recent: [
    {
      id: "111111",
      title: "Project 1",
      description: "Description 1",
      folder: "recent",
      isArchived: false,
    },
    {
      id: "222222",
      title: "Project 1",
      description: "Description 1",
      folder: "recent",
      isArchived: false,
    },
    {
      id: "333333",
      title: "Project 1",
      description: "Description 1",
      folder: "recent",
      isArchived: false,
    },
    {
      id: "444444",
      title: "Project 1",
      description:
        "Description 1Description 1Description 1Description 1Description 1Description 1Description 1Description 1Description 1",
      folder: "recent",
      isArchived: false,
    },
    {
      id: "555555",
      title: "Project 1",
      description: "Description 1",
      folder: "recent",
      isArchived: false,
    },
    {
      id: "666666",
      title: "Project 1",
      description: "Description 1",
      folder: "recent",
      isArchived: false,
    },
  ],
  aaaa: [
    {
      id: "111111",
      title: "Project 1",
      description: "Description 1",
      folder: "recent",
      isArchived: false,
    },
    {
      id: "222222",
      title: "Project 1",
      description: "Description 1",
      folder: "recent",
      isArchived: false,
    },
    {
      id: "333333",
      title: "Project 1",
      description: "Description 1",
      folder: "recent",
      isArchived: false,
    },
  ],
  archive: [
    {
      id: "111111",
      title: "Project 1",
      description: "Description 1",
      folder: "recent",
      isArchived: false,
    },
    {
      id: "222222",
      title: "Project 1",
      description: "Description 1",
      folder: "recent",
      isArchived: false,
    },
  ],
};

export default function SectionCards({ folder }: { folder: string }) {
  const cards = data[folder as keyof typeof data];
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
        {cards ? (
          cards.map((card) => <ItemCard card={card} key={card.id} />)
        ) : (
          <>
            <div>have no items</div>
          </>
        )}
      </div>
    </div>
  );
}
