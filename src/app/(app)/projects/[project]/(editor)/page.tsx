"use client";

import useDocumentStore from "@/store/document";
import useProjectStore, { getNodeById } from "@/store/project";
import useStudioStore from "@/store/studio";
// import { BreakpointView, ViewContainer } from "./components/CanvasRoot";
import { BreakpointView, ViewContainer } from "./coms/CanvasRoot";
import NodeProps from "./components/NodeProps";
import { FunctionComponent } from "react";
import { Card, CardContent } from "@/components/ui/card";

// export default function EditorPage() {
//   // return <AppEditor />;
//   // const showTools = useStudioStore((state) => !state.moving && !state.scaling);

//   const pages = useProjectStore((state) => state.pages);
//   const page = useProjectStore((state) => getNodeById(state, pages[0]));
//   const nodeId = page?.children?.[0];

//   return (
//     // <div className="absolute inset-0">
//     <ViewContainer>
//       {/* <div className="flex flex-row gap-60"> */}
//       <BreakpointView key={nodeId} nodeId={nodeId!} />
//       {/* <BreakpointView nodeId={nodeId!} /> */}
//       {/* </div> */}
//     </ViewContainer>
//     // {/* <HudView /> */}
//     // {/* <NodePropsWrapper /> */}
//     // </div>
//   );
// }

export default function EditorPage() {
  // return <AppEditor />;
  // const showTools = useStudioStore((state) => !state.moving && !state.scaling);

  const nodes = useDocumentStore((state) => state.getCurrentPage()?.children);
  const nodeId = nodes?.[0];

  return (
    // <div className="absolute inset-0">
    <ViewContainer>
      {/* <div className="flex flex-row gap-60"> */}
      {nodes?.map((nodeId) => (
        <BreakpointView key={nodeId} nodeId={nodeId} />
      ))}
      {/* <BreakpointView nodeId={nodeId!} /> */}
      {/* <div>123</div> */}
      {/* </div> */}
    </ViewContainer>
    // {/* <HudView /> */}
    // {/* <NodePropsWrapper /> */}
    // </div>
  );
}

// const NodePropsWrapper: FunctionComponent = () => {
//   // const { hovered, selected, captured, grabbing, showTools } = useStudioStore(
//   //   (state) => ({
//   //     hovered: state.hovered,
//   //     selected: state.selected,
//   //     captured: state.captured,
//   //     grabbing: state.grabbing,
//   //     showTools: !state.moving && !state.scaling,
//   //   })
//   // );
//   const node = useStudioStore((state) => state.selected);
//   return node ? (
//     <div className="fixed right-5 top-5 bottom-5 w-80 rounded-xl border bg-background">
//       {/* <Card className="h-full">
//         <CardContent> */}
//       <NodeProps nodeId={node.id!} />
//       {/* </CardContent>
//       </Card> */}
//     </div>
//   ) : (
//     <></>
//   );
// };
