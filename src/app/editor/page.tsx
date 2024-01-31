"use client";

import Screen from "@/components/screen";

export default function EditorPage() {
  return (
    <div className="select-none flex flex-col flex-nowrap h-full relative">
      <header></header>
      <div className="flex flex-row w-full h-full flex-nowrap relative flex-grow">
        <div>
          <aside></aside>
        </div>
        <div className="flex flex-col flex-grow relative">
          <main className="flex flex-1 w-full flex-col relative">
            <div className="w-full h-full overflow-scroll touch-pan-x touch-pan-y relative border">
              <div
                style={{
                  gridTemplateAreas: `"corner-block horizontal-rulers"
                  "vertical-rulers canvas"`,
                }}
                className="grid grid-cols-[25px_1fr] grid-rows-[25px_1fr] min-w-full min-h-full absolute pointer-events-none"
              >
                <div
                  style={{
                    gridArea: "canvas",
                  }}
                  className="flex relative"
                >
                  <div className="w-full h-full flex justify-center items-center flex-row box-border">
                    <Screen />
                  </div>
                </div>
                <div
                  style={{
                    gridArea: "horizontal-rulers",
                  }}
                  className="sticky top-0 w-full bg-gray-50 border-b flex justify-center items-center"
                ></div>
                <div
                  style={{
                    gridArea: "vertical-rulers",
                  }}
                  className="sticky left-0 h-full bg-gray-50 border-r flex items-center"
                ></div>
                <div
                  style={{
                    gridArea: "corner-block",
                  }}
                  className="sticky left-0 top-0 border-r border-b bg-gray-50"
                ></div>
              </div>
            </div>
          </main>
          <footer></footer>
        </div>
      </div>
    </div>
  );
}
