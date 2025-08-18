import * as React from "react";
import { Tabs, TabsList, TabsTrigger } from "./ui/tabs";
import { TextField } from "./textfield";
import { Button } from "./ui/button";
import { Slider } from "./ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { cn } from "@/lib/utils";
import {
  EdgeSide,
  IconEdgeAllSide,
  IconEdgePerCorner,
  IconEdgePerSide,
} from "./icons/framer-edge";

type TKey = keyof FrameNode | `__${keyof FrameNode}`;
type TValue = string | number | boolean;
type TProps = { [K in TKey]?: any };
type TControls = { [K in TKey]?: ControlTypeProps<ControlType, TValue> };

type TOnValueChange = (
  key: TKey,
  value: number | string | boolean,
  props?: TProps
) => void;

enum ControlType {
  Boolean,
  //   Color,
  //   Date,
  Enum,
  //   Font,
  Number,
  //   Object,
  Couple,
  String,
  //   Fill,
  //   File,
  //   EventHandler,
  Edge,
}

export interface ControlTypeProps<
  T extends ControlType = ControlType,
  V extends TValue = TValue
> {
  type: T;
  title: string;
  defaultValue?: V;
  description?: string;
  hidden?: (props: TProps) => boolean;

  // ControlType.Number
  min?: number;
  max?: number;
  unit?: string;
  step?: number;
  displayStepper?: boolean;

  // ControlType.Enum
  displaySegmentedControl?: boolean;
  segmentedControlDirection?: "horizontal" | "vertical";
  options?: string[];
  optionTitles?: (string | React.ReactNode)[];

  // ControlType.File
  allowedFileTypes?: string[];

  // ControlType.String
  placeholder?: string;

  // ControlType.Object
  buttonTitle?: string;
  icon?: string;
  // ControlType.Object / Couple
  controls?: TControls;

  // ControlType.Boolean
  enabledTitle?: string | React.ReactNode;
  disabledTitle?: string | React.ReactNode;
  disabledFirst?: boolean;

  // ControlType.Edge
  edges?: {
    type: "side" | "corner";
    value: ControlTypePropsWithKey<ControlType.Number, number>;
    perSide: ControlTypePropsWithKey<ControlType.Boolean, boolean>;
    top: ControlTypePropsWithKey<ControlType.Number, number>;
    left: ControlTypePropsWithKey<ControlType.Number, number>;
    right: ControlTypePropsWithKey<ControlType.Number, number>;
    bottom: ControlTypePropsWithKey<ControlType.Number, number>;
  };
}

type ControlTypePropsWithKey<
  T extends ControlType = ControlType,
  V extends TValue = TValue
> = ControlTypeProps<T, V> & { prop: TKey };

export interface ControlHeaderProps {
  title: string;
}

// 创建Context
const ControlContext = React.createContext<{
  props: TProps;
  onValueCommit?: TOnValueChange;
}>({ props: {} });

const ControlSection: React.FC<{
  props: TProps;
  header?: ControlHeaderProps;
  controls?: TControls;
  onValueChange?: TOnValueChange;
  children?: React.ReactNode;
}> = ({ props, header, controls, children, onValueChange }) => {
  const contextValue = {
    onValueCommit: onValueChange,
    props,
  };

  return (
    <ControlContext.Provider value={contextValue}>
      <div className="flex flex-col px-3 pb-2 select-none not-first:border-t">
        {header && <ControlSectionHeader header={header} />}
        {controls && <ControlSectionContent controls={controls} />}
        {children}
      </div>
    </ControlContext.Provider>
  );
};

const ControlSectionHeader: React.FC<{
  //   props: TProps;
  header?: ControlHeaderProps;
  children?: React.ReactNode;
  onValueChange?: (props: TProps) => void;
}> = ({ header, children }) => {
  //   const { props } = React.useContext(ControlContext);
  return (
    <div className="flex flex-row justify-between items-center h-12 text-xs font-semibold">
      {header && <div>{header.title}</div>}
      {children}
    </div>
  );
};

const ControlSectionContent: React.FC<{
  //   props: TProps;
  controls?: TControls;
  children?: React.ReactNode;
}> = ({ controls, children }) => {
  return (
    <div className="flex flex-col pl-3 text-xs">
      {controls &&
        Object.keys(controls).map((key, index) => (
          <ControlSectionItem
            key={key}
            prop={key as TKey}
            // props={props}
            control={controls[key as TKey]}
          />
        ))}
      {children}
    </div>
  );
};

const ControlSectionItem: React.FC<{
  prop?: TKey;
  //   props?: TProps;
  control?: ControlTypeProps;
  children?: React.ReactNode;
  //   onValueChange?: (props: TProps) => void;
}> = ({ prop, control, children }) => {
  const { props, onValueCommit } = React.useContext(ControlContext);
  const isHidden = props && control && control.hidden && control.hidden(props);
  if (isHidden) return <></>;
  return (
    <div className="flex flex-row">
      {control != undefined && props != undefined && prop != undefined && (
        <>
          <ControlSectionItemLabel title={control.title} />
          <ControlSectionItemValue>
            <div className="flex flex-col">
              <ControlTypeComponent
                prop={prop}
                //   props={props}
                control={control}
                //   onValueChange={onValueChange}
              />
              {control.description && (
                <div
                  className="text-xs text-muted-foreground pt-1 pb-2.5"
                  dangerouslySetInnerHTML={{ __html: control.description }}
                ></div>
              )}
            </div>
          </ControlSectionItemValue>
        </>
      )}
      {children}
    </div>
  );
};

const ControlSectionItemLabel: React.FC<{ title: string }> = ({ title }) => (
  <div className="flex-1/3 text-gray-500 flex items-center h-9">
    <div>{title}</div>
  </div>
);
const ControlSectionItemValue: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => <div className="flex-2/3">{children}</div>;

const ControlTypeComponent: React.FC<{
  prop: TKey;
  //   props: TProps;
  control: ControlTypeProps;
  onValueChange?: TOnValueChange;
}> = ({ prop, control, onValueChange }) => {
  return control.type == ControlType.Edge ? (
    <ControlTypeComponentContent
      prop={prop}
      control={control}
      onValueChange={onValueChange}
    />
  ) : (
    <div className="flex flex-col items-stretch justify-center h-9">
      <ControlTypeComponentContent
        prop={prop}
        control={control}
        onValueChange={onValueChange}
      />
    </div>
  );
};

const ControlTypeComponentContent: React.FC<{
  prop: TKey;
  //   props: TProps;
  control: ControlTypeProps;
  onValueChange?: TOnValueChange;
}> = ({ prop, control, onValueChange }) => {
  const { props, onValueCommit } = React.useContext(ControlContext);
  if (props == undefined) return <></>;

  onValueChange ??= onValueCommit;

  // ControlType.Boolean
  if (control.type == ControlType.Boolean) {
    const enabled = (
      <TabsTrigger
        value="true"
        className="text-xs [&_svg:not([class*='size-'])]:size-min before:h-4 after:h-4"
      >
        {control.enabledTitle ?? "Yes"}
      </TabsTrigger>
    );
    const disabled = (
      <TabsTrigger
        value="false"
        className="text-xs [&_svg:not([class*='size-'])]:size-min before:h-4 after:h-4"
      >
        {control.disabledTitle ?? "No"}
      </TabsTrigger>
    );
    return (
      <Tabs
        value={`${props[prop] ?? control.defaultValue ?? false}`}
        className="h-7 items-center justify-center"
        onValueChange={(value) => onValueChange?.(prop, value == "true")}
      >
        <TabsList className="grid w-full grid-cols-2 p-0.5">
          {control.disabledFirst ? disabled : enabled}
          {control.disabledFirst ? enabled : disabled}
        </TabsList>
      </Tabs>
    );
  }

  // ControlType.Number
  if (control.type == ControlType.Number) {
    const val = props[prop] ?? control.defaultValue ?? control.min ?? 0;
    return (
      <div className="flex flex-row justify-center items-center gap-1 text-xs">
        <TextField
          className="text-xs md:text-xs h-7 px-1.5 flex-1/2"
          type={`${control.unit ? "number" : "text"}`}
          value={`${val}${control.unit ?? ""}`}
          onValueChange={(value) =>
            onValueChange?.(prop, value == "" ? 0 : parseInt(value))
          }
        />
        {control.displayStepper &&
          (control.min != undefined && control.max != undefined ? (
            <Slider
              className="flex-1/2 **:data-[slot=slider-track]:h-0.5 **:data-[slot=slider-thumb]:size-2.5 **:data-[slot=slider-thumb]:border-primary/50 **:data-[slot=slider-range]:bg-primary/50"
              value={[
                props[prop] ??
                  (control.defaultValue as number) ??
                  control.min ??
                  0,
              ]}
              max={control.max}
              min={control.min}
              step={control.step}
              onValueChange={(value) => onValueChange?.(prop, value[0])}
            />
          ) : (
            <div className="flex-1/2 grid grid-cols-2 p-0.5">
              <Button
                variant="outline"
                size="sm"
                className="rounded-none rounded-l-sm h-7 grow"
                onClick={() =>
                  onValueChange?.(
                    prop,
                    Math.max(
                      val - (control.step ?? 1),
                      control.min ?? Number.NEGATIVE_INFINITY
                    )
                  )
                }
              >
                -
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="rounded-none rounded-r-sm h-7"
                onClick={() =>
                  onValueChange?.(
                    prop,
                    Math.min(
                      val + (control.step ?? 1),
                      control.max ?? Number.POSITIVE_INFINITY
                    )
                  )
                }
              >
                +
              </Button>
            </div>
          ))}
      </div>
    );
  }

  // ControlType.Enum
  if (control.type == ControlType.Enum && control.options) {
    if (control.displaySegmentedControl) {
      return (
        <Tabs
          orientation={control.segmentedControlDirection}
          value={`${
            props[prop] ?? control.defaultValue ?? control.options![0]
          }`}
          className="h-7 items-center justify-center"
          onValueChange={(value) => onValueChange?.(prop, value)}
        >
          <TabsList
            className="grid w-full p-0.5"
            style={{
              gridTemplateColumns: `repeat(${control.options.length}, minmax(0, 1fr))`,
            }}
          >
            {control.options?.map((item, index) => (
              <TabsTrigger
                key={item}
                value={item}
                className="text-xs [&_svg:not([class*='size-'])]:size-min before:h-4 after:h-4"
              >
                {control.optionTitles
                  ? control.optionTitles[index] ?? item
                  : item}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      );
    }

    return (
      <Select
        value={
          props[prop]?.toString() ??
          (control.defaultValue as string) ??
          control.options![0]
        }
        onValueChange={(value) => onValueChange?.(prop, value)}
      >
        <SelectTrigger
          size="sm"
          className="data-[size=sm]:h-7 text-xs text-nowrap overflow-hidden w-full px-1.5 py-1"
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent position="item-aligned">
          {control.options?.map((item, index) => (
            <SelectItem key={`pos_${item}`} className="text-xs" value={item}>
              {control.optionTitles
                ? control.optionTitles[index] ?? item
                : item}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    );
  }

  // ControlType.String
  if (control.type == ControlType.String) {
    return (
      <TextField
        className="text-xs md:text-xs h-7 px-1.5"
        type="text"
        value={props[prop] ?? (control.defaultValue as string) ?? ""}
        placeholder={control.placeholder}
        onValueChange={(value) => onValueChange?.(prop, value)}
      />
    );
  }

  // ControlType.Couple
  if (control.type == ControlType.Couple && control.controls) {
    return (
      <div className="flex flex-row justify-center items-center gap-1 text-xs">
        {Object.keys(
          Object.entries(control.controls).reduce<TControls>(
            (acc, [key, value]) => {
              if (
                Object.keys(acc).length < 2 &&
                (!value.hidden || !value.hidden(props))
              ) {
                acc[key as TKey] = value;
              }
              return acc;
            },
            {} as TControls
          )
        ).map((key, index) => {
          return (
            <div className="flex-1/2" key={key}>
              <ControlTypeComponent
                prop={key as TKey}
                // props={props}
                control={control.controls![key as TKey]!}
                // onValueChange={onValueChange}
              />
            </div>
          );
        })}
      </div>
    );
  }

  // ControlType.Edge
  if (control.type == ControlType.Edge && control.edges) {
    return (
      <ControlEdge
        control={control as { edges: typeof control.edges }}
        // onValueChange={(prop, value) => console.log(prop, value)}
      />
    );
  }
};

const ControlNumber: React.FC<{
  prop: TKey;
  props: TProps;
  control: ControlTypeProps;
  onValueChange?: TOnValueChange;
  className?: string;
  onFocus?: () => void;
  onBlur?: () => void;
}> = ({ props, prop, control, className, onValueChange, onFocus, onBlur }) => {
  const val = props[prop] ?? control.defaultValue ?? control.min ?? 0;
  return (
    <TextField
      className={cn("text-xs md:text-xs h-7 px-1.5 flex-1/2", className)}
      type={`${control.unit ? "text" : "number"}`}
      value={`${val}${control.unit ?? ""}`}
      onBlur={() => onBlur?.()}
      onFocus={() => onFocus?.()}
      onValueChange={(value) =>
        onValueChange?.(prop, value == "" ? 0 : parseInt(value))
      }
    />
  );
};

const ControlEdge: React.FC<{
  control: Required<Pick<ControlTypeProps, "edges">>;
  //   onValueChange?: TOnValueChange;
}> = ({ control }) => {
  const { props, onValueCommit } = React.useContext(ControlContext);
  const [side, setSide] = React.useState(EdgeSide.All);

  React.useEffect(() => {
    setSide(EdgeSide.All);
  }, [props[control.edges.perSide.prop]]);

  return (
    <div className="flex flex-col justify-start">
      <div className="flex flex-row justify-center items-center gap-1 text-xs">
        <div className="flex-1/2">
          <ControlTypeComponent
            prop={control.edges.value.prop}
            // props={props}
            control={control.edges?.value}
            onValueChange={(prop, value) => {
              //   console.log("edge", value);
              if (value != props[control.edges.value.prop]) {
                onValueCommit?.(control.edges.value.prop, value, {
                  [control.edges.perSide.prop]: false,
                });
              }
            }}
          />
        </div>
        <div className="flex-1/2">
          <ControlTypeComponent
            prop={control.edges.perSide.prop}
            // props={props}
            control={{
              ...control.edges?.perSide,
              enabledTitle:
                control.edges.type == "side" ? (
                  <IconEdgePerSide side={side} />
                ) : (
                  <IconEdgePerCorner side={side} />
                ),
              disabledTitle: <IconEdgeAllSide />,
              disabledFirst: true,
            }}
            // onValueChange={onValueChange}
          />
        </div>
      </div>

      {(props[control.edges.perSide.prop] ??
        control.edges.perSide.defaultValue ??
        false) && (
        <div>
          <div className="flex flex-col items-stretch justify-center h-9">
            <div className="grid grid-cols-4 gap-[1px] pb-0.5">
              <ControlNumber
                props={props}
                prop={control.edges.top.prop}
                control={{
                  defaultValue: props[control.edges.value.prop],
                  ...control.edges.top,
                }}
                className="rounded-r-none text-center"
                onFocus={() => setSide(EdgeSide.Top)}
                onBlur={() => setSide(EdgeSide.All)}
                onValueChange={onValueCommit}
              />
              <ControlNumber
                props={props}
                prop={control.edges.right.prop}
                control={{
                  defaultValue: props[control.edges.value.prop],
                  ...control.edges.right,
                }}
                className="rounded-none text-center"
                onFocus={() => setSide(EdgeSide.Right)}
                onBlur={() => setSide(EdgeSide.All)}
                onValueChange={onValueCommit}
              />
              <ControlNumber
                props={props}
                prop={control.edges.bottom.prop}
                control={{
                  defaultValue: props[control.edges.value.prop],
                  ...control.edges.bottom,
                }}
                className="rounded-none text-center"
                onFocus={() => setSide(EdgeSide.Bottom)}
                onBlur={() => setSide(EdgeSide.All)}
                onValueChange={onValueCommit}
              />
              <ControlNumber
                props={props}
                prop={control.edges.left.prop}
                control={{
                  defaultValue: props[control.edges.value.prop],
                  ...control.edges.left,
                }}
                className="rounded-l-none text-center"
                onFocus={() => setSide(EdgeSide.Left)}
                onBlur={() => setSide(EdgeSide.All)}
                onValueChange={onValueCommit}
              />
            </div>
          </div>

          <div className="grid grid-cols-4 text-center text-[9px] py-0.5 text-muted-foreground">
            <div>{control.edges.top.title ?? "T"}</div>
            <div>{control.edges.right.title ?? "R"}</div>
            <div>{control.edges.bottom.title ?? "B"}</div>
            <div>{control.edges.left.title ?? "L"}</div>
          </div>
        </div>
      )}
    </div>
  );
};

export {
  ControlType,
  ControlSection,
  ControlSectionHeader,
  ControlSectionContent,
  ControlSectionItem,
  ControlSectionItemLabel,
  ControlSectionItemValue,
};
