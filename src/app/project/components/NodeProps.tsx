"user client";

import useProjectStore from "@/store/project";
import { getNodeById } from "../../../store/project";
import { FunctionComponent, ReactNode } from "react";

export default function NodeProps(props: { nodeId: string }) {
  const node = useProjectStore((state) => getNodeById(state, props.nodeId));

  return (
    <div className="flex flex-col gap-2 text-sm py-3">
      <PositionView nodeId={props.nodeId} />
      <SizeView nodeId={props.nodeId} />
      <LayoutView nodeId={props.nodeId} />
      <EffectsView nodeId={props.nodeId} />
      <OverlaysView nodeId={props.nodeId} />
      <StylesView nodeId={props.nodeId} />
      <TransformsView nodeId={props.nodeId} />
      <ComponentView nodeId={props.nodeId} />
    </div>
  );
}

const PropTitle: FunctionComponent<{ title: string; children?: ReactNode }> = ({
  title,
  children,
}) => (
  <div className="flex flex-row justify-between px-3">
    <div>{title}</div>
    <div>{children}</div>
  </div>
);

const PositionView: FunctionComponent<{ nodeId: string }> = ({ nodeId }) => (
  <PropTitle title="Position">123</PropTitle>
);

const SizeView: FunctionComponent<{ nodeId: string }> = ({ nodeId }) => (
  <PropTitle title="Size">123</PropTitle>
);
const LayoutView: FunctionComponent<{ nodeId: string }> = ({ nodeId }) => (
  <PropTitle title="Layout">123</PropTitle>
);
const EffectsView: FunctionComponent<{ nodeId: string }> = ({ nodeId }) => (
  <PropTitle title="Effects">123</PropTitle>
);
const OverlaysView: FunctionComponent<{ nodeId: string }> = ({ nodeId }) => (
  <PropTitle title="Overlays">123</PropTitle>
);
const StylesView: FunctionComponent<{ nodeId: string }> = ({ nodeId }) => (
  <PropTitle title="Styles">123</PropTitle>
);
const TransformsView: FunctionComponent<{ nodeId: string }> = ({ nodeId }) => (
  <PropTitle title="Transforms">123</PropTitle>
);
const ComponentView: FunctionComponent<{ nodeId: string }> = ({ nodeId }) => (
  <PropTitle title="Component">123</PropTitle>
);
