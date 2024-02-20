export default function AppBar() {
  return (
    <>
      <div className="pt-[55px] bg-gray-50 border">
        <div className="flex flex-row items-center h-[56px]">
          <div className="leading pl-[16px]">leading</div>
          <div className="middle flex-1 text-center mx-[16px]">Title</div>
          <div className="trailing flex flex-row pr-[16px]">actions</div>
        </div>
      </div>
    </>
  );
}
