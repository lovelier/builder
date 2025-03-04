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

type Concrete<T extends ControlTypeProps> = Required<Pick<T, "key">> &
  Omit<T, "key">;

type TKey = keyof FrameNode | `__${keyof FrameNode}`;
type TValue = string | number | boolean;
type TProps = { [K in TKey]?: any };
type TControls = { [K in TKey]?: ControlTypeProps<ControlType, K, TValue> };

type TOnValueChange = (key: TKey, value: number | string | boolean) => void;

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
  K extends TKey = TKey,
  V extends TValue = TValue
> {
  type: T;
  title: string;
  key?: K;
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

  // ControlType.Edge
  edges?: {
    value: Concrete<ControlTypeProps<ControlType.Number, TKey, number>>;
    perSide: Concrete<ControlTypeProps<ControlType.Boolean, TKey, boolean>>;
    top: Concrete<ControlTypeProps<ControlType.Number, TKey, number>>;
    left: Concrete<ControlTypeProps<ControlType.Number, TKey, number>>;
    right: Concrete<ControlTypeProps<ControlType.Number, TKey, number>>;
    bottom: Concrete<ControlTypeProps<ControlType.Number, TKey, number>>;
  };
}

export interface ControlHeaderProps {
  title: string;
}

// 创建Context
const ControlContext = React.createContext<{
  props?: TProps;
  onValueChange?: TOnValueChange;
}>({});

const ControlSection: React.FC<{
  props: TProps;
  header?: ControlHeaderProps;
  controls?: TControls;
  onValueChange?: TOnValueChange;
  children?: React.ReactNode;
}> = ({ props, header, controls, children, onValueChange }) => {
  const contextValue = {
    onValueChange,
    props,
  };

  return (
    <ControlContext.Provider value={contextValue}>
      <div className="flex flex-col px-3 pb-1 select-none border-t border-t-gray-200">
        {header && <ControlSectionHeader header={header} />}
        {controls && <ControlSectionContent controls={controls} />}
        {children}
      </div>
    </ControlContext.Provider>
  );
};

const ControlSectionHeader: React.FC<{
  //   props: FrameNode;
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
  //   props: FrameNode;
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
  //   props?: FrameNode;
  control?: ControlTypeProps;
  children?: React.ReactNode;
  //   onValueChange?: (props: FrameNode) => void;
}> = ({ prop, control, children }) => {
  const { props, onValueChange } = React.useContext(ControlContext);
  const isHidden = props && control && control.hidden && control.hidden(props);
  if (isHidden) return <></>;
  return (
    <div className="flex flex-row items-center h-9">
      {control != undefined && props != undefined && prop != undefined && (
        <>
          <ControlSectionItemLabel title={control.title} />
          <ControlSectionItemValue>
            <ControlTypeComponent
              prop={prop}
              //   props={props}
              control={control}
              //   onValueChange={onValueChange}
            />
          </ControlSectionItemValue>
        </>
      )}
      {children}
    </div>
  );
};

const ControlSectionItemLabel: React.FC<{ title: string }> = ({ title }) => (
  <div className="flex-1/3 text-gray-500">{title}</div>
);
const ControlSectionItemValue: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => <div className="flex-2/3">{children}</div>;

const ControlTypeComponent: React.FC<{
  prop: TKey;
  //   props: FrameNode;
  control: ControlTypeProps;
  //   onValueChange?: (props: FrameNode) => void;
}> = ({ prop, control }) => {
  const { props, onValueChange } = React.useContext(ControlContext);
  if (props == undefined) return <></>;

  // ControlType.Boolean
  if (control.type == ControlType.Boolean) {
    return (
      <Tabs
        value={`${props[prop] ?? control.defaultValue ?? false}`}
        className="h-7 items-center justify-center"
        onValueChange={(value) => onValueChange?.(prop, value == "true")}
      >
        <TabsList className="grid w-full grid-cols-2 p-0.5">
          <TabsTrigger value="true" className="text-xs">
            {control.enabledTitle ?? "Yes"}
          </TabsTrigger>
          <TabsTrigger value="false" className="text-xs">
            {control.disabledTitle ?? "No"}
          </TabsTrigger>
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
        {control.displayStepper ? (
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
                    control.min ?? Number.POSITIVE_INFINITY
                  )
                )
              }
            >
              +
            </Button>
          </div>
        ) : (
          control.min != undefined &&
          control.max != undefined && (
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
          )
        )}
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
        <SelectTrigger className="text-xs text-nowrap overflow-hidden h-7 px-1.5">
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
      <div className="flex flex-col">
        <div>
          <ControlTypeComponent
            prop={control.edges.value.key}
            // props={props}
            control={control.edges?.value}
            // onValueChange={onValueChange}
          />
        </div>
        <div>456</div>
      </div>
    );
  }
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
