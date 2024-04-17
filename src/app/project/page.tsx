"use client";

// import usePageStore from "@/store/page-store";
// import AppEditor from "../../editors/app-editor";
import useProjectStore from "@/store/project";
import { CSSProperties, FunctionComponent } from "react";

const getNodeStyle = (node: FrameNode): CSSProperties => {
  const style: CSSProperties = {};
  if (node.width) style.width = node.width;
  // grid
  if (node.layout == "stack") {
    style.display = "flex";
  } else if (node.layout == "grid") {
    style.display = "grid";
  } else {
  }
  return style;
};

const FrameView: FunctionComponent<{ node: FrameNode }> = ({ node }) => {
  console.log(node);

  const style = getNodeStyle(node);
  // if (node.width) style.width = node.width;

  return (
    <div className="relative" style={style}>
      <header
        className="absolute w-full flex items-center min-h-8 rounded-xl p-3 text-[#0099ff] bg-[#0099ff19] will-change-transform font-semibold"
        style={{
          transform: "translateX(0px) translateY(-100%) translateY(-12px)",
        }}
      >
        <div className="">header</div>
      </header>
      <div>
        <div className=""></div>
        page, {node.height}
      </div>
    </div>
  );
};

export default function EditorPage() {
  // return <AppEditor />;
  const pages = useProjectStore((state) => state.pages);
  const page = pages[0].children[0];

  return (
    <div className="flex items-center justify-center h-full scale-50">
      <FrameView node={page} />
    </div>
  );
}
