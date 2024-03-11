interface RichTextNode {
  id?: string;
  __class?: string;
  duplicatedFrom?: string[];
  parentid?: string;
  gridItemFillCellWidth?: boolean;
  gridItemFillCellHeight?: boolean;
  left?: number | null;
  top?: number | null;
  centerAnchorX?: number;
  centerAnchorY?: number;
  widthType?: number;
  heightType?: number;
  width?: number;
  height?: number;
  html?: string;
  visible?: boolean;
  userSelect?: "none";

  stylePresetHeading1?: string;
  stylePresetHeading2?: string;
  stylePresetHeading3?: string;
  stylePresetParagraph?: string;
  stylePresetInlineCode?: string;

  textContent?: {
    type?: "variableReference" | "computedValue";
    id?: string;
    providerId?: string;
    outputType?: "string";
    startValue?: {
      type?: "variableReference";
      id?: string;
      providerId?: string;
    };
    transforms?: ValueTransform[];
  };
}

interface ValueTransform {
  id: string;
  type: "valueTransform";
  name: string;
  locale: string;
  dateStyle: "medium";
}
