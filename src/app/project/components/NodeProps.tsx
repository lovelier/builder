"user client";

import useProjectStore from "@/store/project";
import { getNodeById } from "../../../store/project";
import { FunctionComponent } from "react";

export default function NodeProps(props: { nodeId: string }) {
  const node = useProjectStore((state) => getNodeById(state, props.nodeId));

  return <div></div>;
}

const PositionView: FunctionComponent = () => <div></div>;
const SizeView: FunctionComponent = () => <div></div>;
const LayoutView: FunctionComponent = () => <div></div>;
const EffectsView: FunctionComponent = () => <div></div>;
const OverlaysView: FunctionComponent = () => <div></div>;
const StylesView: FunctionComponent = () => <div></div>;
const TransformsView: FunctionComponent = () => <div></div>;
const ComponentView: FunctionComponent = () => <div></div>;
