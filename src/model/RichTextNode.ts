interface TextProps {
  html?: string;
  paragraphSpacing?: number;
  shadows?: TextShadow[];

  // presets
  stylePresetHeading1?: string;
  stylePresetHeading2?: string;
  stylePresetHeading3?: string;
  stylePresetHeading4?: string;
  stylePresetHeading5?: string;
  stylePresetHeading6?: string;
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

interface TextShadow {
  blur: number;
  color: string;
  x: number;
  y: number;
  id: string;
}

type RichTextNode = _RichTextNode &
  PositionProps &
  SizeProps &
  EffectProps &
  StyleProps &
  TransformProps &
  CursorProps &
  ScrollSectionProps &
  AccessibilityProps &
  TextProps;

interface _RichTextNode {
  id?: string;
  __class?: string;
  duplicatedFrom?: string[];
  parentid?: string;

  linkTextColor?: string;
  linkTextDecoration?: "underline";
}

interface ValueTransform {
  id: string;
  type: "valueTransform";
  name: string;
  locale: string;
  dateStyle: "medium";
}
