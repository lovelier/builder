"user client";

import useProjectStore from "@/store/project";
import { getNodeById } from "../../../store/project";
import {
  FunctionComponent,
  HTMLInputTypeAttribute,
  ReactNode,
  useEffect,
  useState,
} from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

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

const SectionWrapper: FunctionComponent<{
  title: string;
  children?: ReactNode;
}> = ({ title, children }) => (
  <div className="flex flex-col">
    <div className="flex flex-row justify-between px-3">
      <div>{title}</div>
      {/* <div>{children}</div> */}
    </div>
    <div className="flex flex-col pl-5 pr-3 text-xs gap-0.5">{children}</div>
  </div>
);

const SectionTitle: FunctionComponent<{
  title: string;
  children?: ReactNode;
}> = ({ title, children }) => (
  <div className="flex flex-row justify-between px-3">
    <div>{title}</div>
    <div>{children}</div>
  </div>
);

const PositionView: FunctionComponent<{ nodeId: string }> = ({ nodeId }) => {
  const props = useProjectStore((state) => {
    var node = getNodeById(state, nodeId)!;
    return {
      position: node.position ?? "relative",
      top: node.top,
      left: node.left,
      right: node.right,
      bottom: node.bottom,
      centerAnchorX: node.centerAnchorX,
      centerAnchorY: node.centerAnchorY,
      constraintsLocked: node.constraintsLocked,
      positionStickyTop: node.positionStickyTop ?? 0,
      zIndex: node.zIndex,
    };
  });

  const updateNode = useProjectStore((state) => state.updateNode);

  const [positionStickyTopStr, setPositionStickyTopStr] = useState(
    props.positionStickyTop.toString()
  );

  const positions = ["absolute", "relative", "fixed", "sticky"];

  console.log("update", props.positionStickyTop, positionStickyTopStr);

  return (
    <SectionWrapper title="Position">
      <div className="flex flex-row items-center">
        <div className="flex-1/3">Type</div>
        <div className="flex-2/3 text-xs">
          <Select
            value={props.position}
            onValueChange={(value: NodePositionAttribute) =>
              updateNode(nodeId, { position: value })
            }
          >
            <SelectTrigger className="text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {positions?.map((item) => (
                <SelectItem
                  key={`pos_${item}`}
                  className="text-xs"
                  value={item}
                >
                  {item[0].toUpperCase() + item.substring(1)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      {/* sticky */}
      {props.position == "sticky" && (
        <div className="flex flex-row items-center">
          <div className="flex-1/3">Top</div>
          <div className="flex flex-row justify-center items-center flex-2/3 gap-1 text-xs">
            <div>
              <InputWrapper
                type="number"
                value={props.positionStickyTop.toString()}
                onValueChanged={(value) =>
                  updateNode(nodeId, {
                    positionStickyTop: value == "" ? 0 : parseInt(value),
                  })
                }
              />
            </div>
            <div className="flex flex-row">
              <Button
                variant="outline"
                size="sm"
                className="rounded-none rounded-l-sm"
                onClick={() =>
                  updateNode(nodeId, {
                    positionStickyTop: props.positionStickyTop - 1,
                  })
                }
              >
                -
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="rounded-none rounded-r-sm"
                onClick={() =>
                  updateNode(nodeId, {
                    positionStickyTop: props.positionStickyTop + 1,
                  })
                }
              >
                +
              </Button>
            </div>
          </div>
        </div>
      )}
    </SectionWrapper>
  );
};

const SizeView: FunctionComponent<{ nodeId: string }> = ({ nodeId }) => (
  <SectionWrapper title="Size">123</SectionWrapper>
);
const LayoutView: FunctionComponent<{ nodeId: string }> = ({ nodeId }) => (
  <SectionWrapper title="Layout">123</SectionWrapper>
);
const EffectsView: FunctionComponent<{ nodeId: string }> = ({ nodeId }) => (
  <SectionWrapper title="Effects">123</SectionWrapper>
);
const OverlaysView: FunctionComponent<{ nodeId: string }> = ({ nodeId }) => (
  <SectionWrapper title="Overlays">123</SectionWrapper>
);
const StylesView: FunctionComponent<{ nodeId: string }> = ({ nodeId }) => (
  <SectionWrapper title="Styles">123</SectionWrapper>
);
const TransformsView: FunctionComponent<{ nodeId: string }> = ({ nodeId }) => (
  <SectionWrapper title="Transforms">123</SectionWrapper>
);
const ComponentView: FunctionComponent<{ nodeId: string }> = ({ nodeId }) => (
  <SectionWrapper title="Component">123</SectionWrapper>
);

const InputWrapper: FunctionComponent<{
  type: HTMLInputTypeAttribute;
  value: string;
  onValueChanged: (value: string) => void;
}> = ({ value, type, onValueChanged }) => {
  const [val, setVal] = useState(value);
  // 缓存val值，用于触发hook
  const [cache, setCache] = useState(value);

  useEffect(() => {
    setVal(value);
  }, [value, cache]);

  return (
    <Input
      className="text-xs"
      value={val}
      type={type}
      onBlur={(e) => {
        setCache(val);
        onValueChanged(val);
      }}
      onChange={(e) => setVal(e.target.value)}
    />
  );
};
