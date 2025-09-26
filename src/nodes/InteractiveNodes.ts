/**
 * 交互类节点 - 结合Figma和Framer的交互功能
 */

import {
  BaseNode,
  // AnimationProps,
  // InteractionProps,
  // ResponsiveProps,
} from "./BaseNode";

// // 输入节点 (来自Framer)
// export interface InputNode extends BaseNode {
//   type: "INPUT";
//   name: string;
//   parentId: string;

//   // 输入类型
//   inputType:
//     | "TEXT"
//     | "EMAIL"
//     | "PASSWORD"
//     | "NUMBER"
//     | "TEL"
//     | "URL"
//     | "SEARCH"
//     | "DATE"
//     | "TIME"
//     | "DATETIME_LOCAL"
//     | "MONTH"
//     | "WEEK"
//     | "COLOR"
//     | "RANGE"
//     | "FILE"
//     | "HIDDEN";

//   // 输入内容
//   inputContent: {
//     value: string;
//     placeholder: string;
//     defaultValue?: string;
//   };

//   // 输入属性
//   inputProperties: {
//     required: boolean;
//     disabled: boolean;
//     readonly: boolean;
//     maxLength?: number;
//     minLength?: number;
//     min?: number;
//     max?: number;
//     step?: number;
//     pattern?: string;
//     autocomplete:
//       | "ON"
//       | "OFF"
//       | "NAME"
//       | "EMAIL"
//       | "USERNAME"
//       | "NEW_PASSWORD"
//       | "CURRENT_PASSWORD"
//       | "ORGANIZATION_TITLE"
//       | "ORGANIZATION"
//       | "STREET_ADDRESS"
//       | "ADDRESS_LINE1"
//       | "ADDRESS_LINE2"
//       | "ADDRESS_LINE3"
//       | "ADDRESS_LEVEL1"
//       | "ADDRESS_LEVEL2"
//       | "ADDRESS_LEVEL3"
//       | "ADDRESS_LEVEL4"
//       | "COUNTRY"
//       | "COUNTRY_NAME"
//       | "POSTAL_CODE"
//       | "CC_NAME"
//       | "CC_GIVEN_NAME"
//       | "CC_ADDITIONAL_NAME"
//       | "CC_FAMILY_NAME"
//       | "CC_NUMBER"
//       | "CC_EXP"
//       | "CC_EXP_MONTH"
//       | "CC_EXP_YEAR"
//       | "CC_CSC"
//       | "CC_TYPE"
//       | "TRANSACTION_CURRENCY"
//       | "TRANSACTION_AMOUNT"
//       | "LANGUAGE"
//       | "BDAY"
//       | "BDAY_DAY"
//       | "BDAY_MONTH"
//       | "BDAY_YEAR"
//       | "SEX"
//       | "TEL_COUNTRY_CODE"
//       | "TEL_NATIONAL"
//       | "TEL_AREA_CODE"
//       | "TEL_LOCAL"
//       | "TEL_LOCAL_PREFIX"
//       | "TEL_LOCAL_SUFFIX"
//       | "TEL_EXTENSION"
//       | "IMPP"
//       | "URL"
//       | "PHOTO";
//     multiple?: boolean;
//     accept?: string;
//     capture?: "USER" | "ENVIRONMENT";
//   };

//   // 验证规则
//   validationRules?: Array<{
//     type:
//       | "REQUIRED"
//       | "MIN_LENGTH"
//       | "MAX_LENGTH"
//       | "PATTERN"
//       | "MIN"
//       | "MAX"
//       | "STEP"
//       | "CUSTOM";
//     value?: any;
//     message: string;
//     customValidator?: string;
//   }>;

//   // 输入状态
//   inputState: {
//     isFocused: boolean;
//     isValid: boolean;
//     errorMessage: string;
//     isLoading: boolean;
//     isDirty: boolean;
//     isTouched: boolean;
//   };

//   // 输入事件
//   inputEvents?: {
//     onChange?: string;
//     onFocus?: string;
//     onBlur?: string;
//     onKeyDown?: string;
//     onKeyUp?: string;
//     onInput?: string;
//     onInvalid?: string;
//     onValid?: string;
//   };

//   // 约束
//   constraints: {
//     horizontal: "LEFT" | "CENTER" | "RIGHT" | "LEFT_RIGHT" | "SCALE";
//     vertical: "TOP" | "CENTER" | "BOTTOM" | "TOP_BOTTOM" | "SCALE";
//   };

//   // 布局尺寸
//   layoutSizing: {
//     horizontal: "FIXED" | "HUG" | "FILL";
//     vertical: "FIXED" | "HUG" | "FILL";
//   };
// }

// 按钮节点 (来自Framer)
export interface ButtonNode extends BaseNode {
  type: "BUTTON";
  name: string;
  parentId: string;

  // 按钮内容
  buttonContent: {
    text: string;
    icon?: string;
    iconPosition: "LEFT" | "RIGHT" | "TOP" | "BOTTOM";
    loading?: boolean;
    loadingText?: string;
  };

  // 按钮类型
  buttonType: "BUTTON" | "SUBMIT" | "RESET";

  // 按钮变体
  buttonVariant:
    | "PRIMARY"
    | "SECONDARY"
    | "TERTIARY"
    | "DANGER"
    | "SUCCESS"
    | "WARNING"
    | "INFO"
    | "GHOST"
    | "LINK";

  // 按钮大小
  buttonSize: "SMALL" | "MEDIUM" | "LARGE" | "XLARGE";

  // 按钮状态
  buttonState: {
    isPressed: boolean;
    isHovered: boolean;
    isFocused: boolean;
    isDisabled: boolean;
    isLoading: boolean;
  };

  // 按钮事件
  buttonEvents?: {
    onClick?: string;
    onDoubleClick?: string;
    onMouseDown?: string;
    onMouseUp?: string;
    onMouseEnter?: string;
    onMouseLeave?: string;
    onFocus?: string;
    onBlur?: string;
    onKeyDown?: string;
    onKeyUp?: string;
  };

  // // 约束
  // constraints: {
  //   horizontal: "LEFT" | "CENTER" | "RIGHT" | "LEFT_RIGHT" | "SCALE";
  //   vertical: "TOP" | "CENTER" | "BOTTOM" | "TOP_BOTTOM" | "SCALE";
  // };

  // // 布局尺寸
  // layoutSizing: {
  //   horizontal: "FIXED" | "HUG" | "FILL";
  //   vertical: "FIXED" | "HUG" | "FILL";
  // };
}

// // 滑块节点 (来自Framer)
// export interface SliderNode extends BaseNode {
//   type: "SLIDER";
//   name: string;
//   parentId: string;

//   // 滑块内容
//   sliderContent: {
//     min: number;
//     max: number;
//     value: number;
//     step: number;
//     defaultValue?: number;
//   };

//   // 滑块属性
//   sliderProperties: {
//     orientation: "HORIZONTAL" | "VERTICAL";
//     disabled: boolean;
//     readonly: boolean;
//     showValue: boolean;
//     showTicks: boolean;
//     showLabels: boolean;
//     continuous: boolean;
//   };

//   // 滑块样式
//   sliderStyle: {
//     trackColor: string;
//     fillColor: string;
//     thumbColor: string;
//     thumbSize: number;
//     trackHeight: number;
//     tickSize: number;
//     labelSize: number;
//   };

//   // 滑块状态
//   sliderState: {
//     isDragging: boolean;
//     isHovered: boolean;
//     isFocused: boolean;
//     isDisabled: boolean;
//   };

//   // 滑块事件
//   sliderEvents?: {
//     onChange?: string;
//     onDragStart?: string;
//     onDragEnd?: string;
//     onFocus?: string;
//     onBlur?: string;
//   };

//   // 约束
//   constraints: {
//     horizontal: "LEFT" | "CENTER" | "RIGHT" | "LEFT_RIGHT" | "SCALE";
//     vertical: "TOP" | "CENTER" | "BOTTOM" | "TOP_BOTTOM" | "SCALE";
//   };

//   // 布局尺寸
//   layoutSizing: {
//     horizontal: "FIXED" | "HUG" | "FILL";
//     vertical: "FIXED" | "HUG" | "FILL";
//   };
// }

// // 开关节点 (来自Framer)
// export interface SwitchNode extends BaseNode {
//   type: "SWITCH";
//   name: string;
//   parentId: string;

//   // 开关内容
//   switchContent: {
//     checked: boolean;
//     defaultValue?: boolean;
//   };

//   // 开关属性
//   switchProperties: {
//     disabled: boolean;
//     readonly: boolean;
//     size: "SMALL" | "MEDIUM" | "LARGE";
//     label?: string;
//     labelPosition: "LEFT" | "RIGHT" | "TOP" | "BOTTOM";
//   };

//   // 开关样式
//   switchStyle: {
//     onColor: string;
//     offColor: string;
//     thumbColor: string;
//     trackColor: string;
//     borderColor?: string;
//     borderWidth?: number;
//   };

//   // 开关状态
//   switchState: {
//     isPressed: boolean;
//     isHovered: boolean;
//     isFocused: boolean;
//     isDisabled: boolean;
//   };

//   // 开关事件
//   switchEvents?: {
//     onChange?: string;
//     onFocus?: string;
//     onBlur?: string;
//   };

//   // 约束
//   constraints: {
//     horizontal: "LEFT" | "CENTER" | "RIGHT" | "LEFT_RIGHT" | "SCALE";
//     vertical: "TOP" | "CENTER" | "BOTTOM" | "TOP_BOTTOM" | "SCALE";
//   };

//   // 布局尺寸
//   layoutSizing: {
//     horizontal: "FIXED" | "HUG" | "FILL";
//     vertical: "FIXED" | "HUG" | "FILL";
//   };
// }

// // 选择器节点 (来自Framer)
// export interface SelectNode extends BaseNode {
//   type: "SELECT";
//   name: string;
//   parentId: string;

//   // 选择器内容
//   selectContent: {
//     options: Array<{
//       value: string;
//       label: string;
//       disabled?: boolean;
//       group?: string;
//     }>;
//     value: string;
//     defaultValue?: string;
//     placeholder?: string;
//   };

//   // 选择器属性
//   selectProperties: {
//     multiple: boolean;
//     disabled: boolean;
//     readonly: boolean;
//     searchable: boolean;
//     clearable: boolean;
//     creatable: boolean;
//     size: "SMALL" | "MEDIUM" | "LARGE";
//   };

//   // 选择器样式
//   selectStyle: {
//     backgroundColor: string;
//     borderColor: string;
//     textColor: string;
//     placeholderColor: string;
//     hoverColor: string;
//     selectedColor: string;
//     disabledColor: string;
//   };

//   // 选择器状态
//   selectState: {
//     isOpen: boolean;
//     isFocused: boolean;
//     isHovered: boolean;
//     isDisabled: boolean;
//     searchQuery: string;
//   };

//   // 选择器事件
//   selectEvents?: {
//     onChange?: string;
//     onFocus?: string;
//     onBlur?: string;
//     onOpen?: string;
//     onClose?: string;
//     onSearch?: string;
//   };

//   // 约束
//   constraints: {
//     horizontal: "LEFT" | "CENTER" | "RIGHT" | "LEFT_RIGHT" | "SCALE";
//     vertical: "TOP" | "CENTER" | "BOTTOM" | "TOP_BOTTOM" | "SCALE";
//   };

//   // 布局尺寸
//   layoutSizing: {
//     horizontal: "FIXED" | "HUG" | "FILL";
//     vertical: "FIXED" | "HUG" | "FILL";
//   };
// }

// // 复选框节点 (来自Framer)
// export interface CheckboxNode extends BaseNode {
//   type: "CHECKBOX";
//   name: string;
//   parentId: string;

//   // 复选框内容
//   checkboxContent: {
//     checked: boolean;
//     indeterminate?: boolean;
//     defaultValue?: boolean;
//   };

//   // 复选框属性
//   checkboxProperties: {
//     disabled: boolean;
//     readonly: boolean;
//     size: "SMALL" | "MEDIUM" | "LARGE";
//     label?: string;
//     labelPosition: "LEFT" | "RIGHT" | "TOP" | "BOTTOM";
//   };

//   // 复选框样式
//   checkboxStyle: {
//     checkedColor: string;
//     uncheckedColor: string;
//     checkmarkColor: string;
//     borderColor: string;
//     backgroundColor: string;
//     disabledColor: string;
//   };

//   // 复选框状态
//   checkboxState: {
//     isPressed: boolean;
//     isHovered: boolean;
//     isFocused: boolean;
//     isDisabled: boolean;
//   };

//   // 复选框事件
//   checkboxEvents?: {
//     onChange?: string;
//     onFocus?: string;
//     onBlur?: string;
//   };

//   // 约束
//   constraints: {
//     horizontal: "LEFT" | "CENTER" | "RIGHT" | "LEFT_RIGHT" | "SCALE";
//     vertical: "TOP" | "CENTER" | "BOTTOM" | "TOP_BOTTOM" | "SCALE";
//   };

//   // 布局尺寸
//   layoutSizing: {
//     horizontal: "FIXED" | "HUG" | "FILL";
//     vertical: "FIXED" | "HUG" | "FILL";
//   };
// }

// // 单选框节点 (来自Framer)
// export interface RadioNode extends BaseNode {
//   type: "RADIO";
//   name: string;
//   parentId: string;

//   // 单选框内容
//   radioContent: {
//     value: string;
//     checked: boolean;
//     defaultValue?: string;
//     group: string;
//   };

//   // 单选框属性
//   radioProperties: {
//     disabled: boolean;
//     readonly: boolean;
//     size: "SMALL" | "MEDIUM" | "LARGE";
//     label?: string;
//     labelPosition: "LEFT" | "RIGHT" | "TOP" | "BOTTOM";
//   };

//   // 单选框样式
//   radioStyle: {
//     checkedColor: string;
//     uncheckedColor: string;
//     dotColor: string;
//     borderColor: string;
//     backgroundColor: string;
//     disabledColor: string;
//   };

//   // 单选框状态
//   radioState: {
//     isPressed: boolean;
//     isHovered: boolean;
//     isFocused: boolean;
//     isDisabled: boolean;
//   };

//   // 单选框事件
//   radioEvents?: {
//     onChange?: string;
//     onFocus?: string;
//     onBlur?: string;
//   };

//   // 约束
//   constraints: {
//     horizontal: "LEFT" | "CENTER" | "RIGHT" | "LEFT_RIGHT" | "SCALE";
//     vertical: "TOP" | "CENTER" | "BOTTOM" | "TOP_BOTTOM" | "SCALE";
//   };

//   // 布局尺寸
//   layoutSizing: {
//     horizontal: "FIXED" | "HUG" | "FILL";
//     vertical: "FIXED" | "HUG" | "FILL";
//   };
// }
