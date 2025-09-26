/**
 * 数据类节点 - 结合Figma和Framer的数据功能
 */

import {
  BaseNode,
  // AnimationProps,
  // InteractionProps,
  // ResponsiveProps,
} from "./BaseNode";

// // 表格节点 (来自Framer)
// export interface TableNode extends BaseNode {
//   type: "TABLE";
//   name: string;
//   parentId: string;

//   // 表格内容
//   tableContent: {
//     data: Array<Record<string, any>>;
//     columns: Array<{
//       key: string;
//       title: string;
//       width?: number;
//       minWidth?: number;
//       maxWidth?: number;
//       sortable?: boolean;
//       filterable?: boolean;
//       resizable?: boolean;
//       align?: "LEFT" | "CENTER" | "RIGHT";
//       render?: string; // 自定义渲染函数
//     }>;
//     pagination?: {
//       pageSize: number;
//       currentPage: number;
//       total: number;
//       showSizeChanger?: boolean;
//       showQuickJumper?: boolean;
//     };
//   };

//   // 表格属性
//   tableProperties: {
//     bordered: boolean;
//     striped: boolean;
//     hoverable: boolean;
//     selectable: boolean;
//     sortable: boolean;
//     filterable: boolean;
//     resizable: boolean;
//     loading: boolean;
//     emptyText?: string;
//   };

//   // 表格样式
//   tableStyle: {
//     headerBackgroundColor: string;
//     headerTextColor: string;
//     rowBackgroundColor: string;
//     rowHoverColor: string;
//     rowSelectedColor: string;
//     borderColor: string;
//     textColor: string;
//     fontSize: number;
//     rowHeight: number;
//   };

//   // 表格状态
//   tableState: {
//     selectedRows: string[];
//     sortColumn?: string;
//     sortDirection?: "ASC" | "DESC";
//     filters: Record<string, any>;
//     loading: boolean;
//   };

//   // 表格事件
//   tableEvents?: {
//     onRowClick?: string;
//     onRowDoubleClick?: string;
//     onRowSelect?: string;
//     onSort?: string;
//     onFilter?: string;
//     onPageChange?: string;
//     onPageSizeChange?: string;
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

// // 图表节点 (来自Framer)
// export interface ChartNode extends BaseNode {
//   type: "CHART";
//   name: string;
//   parentId: string;

//   // 图表内容
//   chartContent: {
//     chartType:
//       | "BAR"
//       | "LINE"
//       | "PIE"
//       | "AREA"
//       | "SCATTER"
//       | "RADAR"
//       | "DOUGHNUT"
//       | "POLAR_AREA";
//     data: Array<Record<string, any>>;
//     labels?: string[];
//     datasets: Array<{
//       label: string;
//       data: number[];
//       backgroundColor?: string | string[];
//       borderColor?: string | string[];
//       borderWidth?: number;
//       fill?: boolean;
//       tension?: number;
//     }>;
//   };

//   // 图表属性
//   chartProperties: {
//     responsive: boolean;
//     maintainAspectRatio: boolean;
//     animation: boolean;
//     interaction: boolean;
//     legend: boolean;
//     tooltips: boolean;
//     scales?: {
//       x?: {
//         display: boolean;
//         title?: string;
//         min?: number;
//         max?: number;
//       };
//       y?: {
//         display: boolean;
//         title?: string;
//         min?: number;
//         max?: number;
//       };
//     };
//   };

//   // 图表样式
//   chartStyle: {
//     backgroundColor: string;
//     borderColor: string;
//     textColor: string;
//     gridColor: string;
//     legendColor: string;
//     fontSize: number;
//     fontFamily: string;
//   };

//   // 图表状态
//   chartState: {
//     loading: boolean;
//     error?: string;
//     selectedData?: any;
//   };

//   // 图表事件
//   chartEvents?: {
//     onClick?: string;
//     onHover?: string;
//     onLegendClick?: string;
//     onDataSelect?: string;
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

// // 日历节点 (来自Framer)
// export interface CalendarNode extends BaseNode {
//   type: "CALENDAR";
//   name: string;
//   parentId: string;

//   // 日历内容
//   calendarContent: {
//     view: "MONTH" | "WEEK" | "DAY" | "AGENDA";
//     currentDate: string; // ISO date string
//     events: Array<{
//       id: string;
//       title: string;
//       start: string; // ISO date string
//       end: string; // ISO date string
//       allDay?: boolean;
//       color?: string;
//       description?: string;
//     }>;
//     locale?: string;
//     timezone?: string;
//   };

//   // 日历属性
//   calendarProperties: {
//     selectable: boolean;
//     editable: boolean;
//     deletable: boolean;
//     draggable: boolean;
//     resizable: boolean;
//     showWeekends: boolean;
//     showTime: boolean;
//     showNavigation: boolean;
//     showToday: boolean;
//     firstDayOfWeek: 0 | 1; // 0 = Sunday, 1 = Monday
//   };

//   // 日历样式
//   calendarStyle: {
//     backgroundColor: string;
//     textColor: string;
//     headerColor: string;
//     weekendColor: string;
//     todayColor: string;
//     selectedColor: string;
//     eventColor: string;
//     borderColor: string;
//     fontSize: number;
//     fontFamily: string;
//   };

//   // 日历状态
//   calendarState: {
//     selectedDate?: string;
//     selectedEvents: string[];
//     viewMode: "MONTH" | "WEEK" | "DAY" | "AGENDA";
//     loading: boolean;
//   };

//   // 日历事件
//   calendarEvents?: {
//     onDateSelect?: string;
//     onEventClick?: string;
//     onEventCreate?: string;
//     onEventUpdate?: string;
//     onEventDelete?: string;
//     onViewChange?: string;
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

// // 地图节点 (来自Framer)
// export interface MapNode extends BaseNode {
//   type: "MAP";
//   name: string;
//   parentId: string;

//   // 地图内容
//   mapContent: {
//     mapType: "ROADMAP" | "SATELLITE" | "HYBRID" | "TERRAIN";
//     center: {
//       lat: number;
//       lng: number;
//     };
//     zoom: number;
//     markers: Array<{
//       id: string;
//       lat: number;
//       lng: number;
//       title: string;
//       description?: string;
//       icon?: string;
//       color?: string;
//     }>;
//     polylines?: Array<{
//       id: string;
//       path: Array<{ lat: number; lng: number }>;
//       color: string;
//       weight: number;
//     }>;
//     polygons?: Array<{
//       id: string;
//       path: Array<{ lat: number; lng: number }>;
//       fillColor: string;
//       strokeColor: string;
//       strokeWeight: number;
//     }>;
//   };

//   // 地图属性
//   mapProperties: {
//     draggable: boolean;
//     zoomable: boolean;
//     scrollable: boolean;
//     clickable: boolean;
//     streetView: boolean;
//     fullscreen: boolean;
//     controls: boolean;
//     gestureHandling: "AUTO" | "COOPERATIVE" | "GREEDY" | "NONE";
//   };

//   // 地图样式
//   mapStyle: {
//     backgroundColor: string;
//     textColor: string;
//     markerColor: string;
//     polylineColor: string;
//     polygonFillColor: string;
//     polygonStrokeColor: string;
//   };

//   // 地图状态
//   mapState: {
//     loading: boolean;
//     error?: string;
//     selectedMarker?: string;
//     userLocation?: {
//       lat: number;
//       lng: number;
//     };
//   };

//   // 地图事件
//   mapEvents?: {
//     onMapClick?: string;
//     onMarkerClick?: string;
//     onMarkerHover?: string;
//     onZoomChange?: string;
//     onCenterChange?: string;
//     onUserLocationChange?: string;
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

// // 表单节点 (来自Framer)
// export interface FormNode extends BaseNode {
//   type: "FORM";
//   name: string;
//   parentId: string;

//   // 表单内容
//   formContent: {
//     fields: Array<{
//       id: string;
//       name: string;
//       type:
//         | "TEXT"
//         | "EMAIL"
//         | "PASSWORD"
//         | "NUMBER"
//         | "TEL"
//         | "URL"
//         | "DATE"
//         | "TIME"
//         | "SELECT"
//         | "CHECKBOX"
//         | "RADIO"
//         | "TEXTAREA"
//         | "FILE";
//       label: string;
//       placeholder?: string;
//       required: boolean;
//       validation?: Array<{
//         type:
//           | "REQUIRED"
//           | "MIN_LENGTH"
//           | "MAX_LENGTH"
//           | "PATTERN"
//           | "MIN"
//           | "MAX"
//           | "EMAIL"
//           | "URL"
//           | "CUSTOM";
//         value?: any;
//         message: string;
//       }>;
//       options?: Array<{
//         value: string;
//         label: string;
//         disabled?: boolean;
//       }>;
//     }>;
//     submitButton?: {
//       text: string;
//       loading?: boolean;
//       disabled?: boolean;
//     };
//     resetButton?: {
//       text: string;
//       disabled?: boolean;
//     };
//   };

//   // 表单属性
//   formProperties: {
//     method: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
//     action?: string;
//     enctype?:
//       | "application/x-www-form-urlencoded"
//       | "multipart/form-data"
//       | "text/plain";
//     novalidate: boolean;
//     autocomplete: "ON" | "OFF";
//     disabled: boolean;
//     readonly: boolean;
//   };

//   // 表单样式
//   formStyle: {
//     backgroundColor: string;
//     borderColor: string;
//     textColor: string;
//     labelColor: string;
//     errorColor: string;
//     successColor: string;
//     buttonColor: string;
//     buttonTextColor: string;
//     fontSize: number;
//     fontFamily: string;
//     spacing: number;
//   };

//   // 表单状态
//   formState: {
//     values: Record<string, any>;
//     errors: Record<string, string>;
//     touched: Record<string, boolean>;
//     isSubmitting: boolean;
//     isValid: boolean;
//     isDirty: boolean;
//   };

//   // 表单事件
//   formEvents?: {
//     onSubmit?: string;
//     onReset?: string;
//     onChange?: string;
//     onBlur?: string;
//     onFocus?: string;
//     onValidate?: string;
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

//   // 子节点
//   children: string[];
// }

// // 代码块节点 (来自Framer)
// export interface CodeBlockNode extends BaseNode {
//   type: "CODE_BLOCK";
//   name: string;
//   parentId: string;

//   // 代码内容
//   codeContent: {
//     code: string;
//     language: string;
//     theme: "LIGHT" | "DARK" | "AUTO";
//     showLineNumbers: boolean;
//     showLineHighlight: boolean;
//     wrapLines: boolean;
//     readOnly: boolean;
//   };

//   // 代码属性
//   codeProperties: {
//     fontSize: number;
//     fontFamily: string;
//     tabSize: number;
//     insertSpaces: boolean;
//     wordWrap: boolean;
//     minimap: boolean;
//     folding: boolean;
//     bracketMatching: boolean;
//     autoIndent: boolean;
//   };

//   // 代码样式
//   codeStyle: {
//     backgroundColor: string;
//     textColor: string;
//     keywordColor: string;
//     stringColor: string;
//     commentColor: string;
//     numberColor: string;
//     functionColor: string;
//     variableColor: string;
//     lineNumberColor: string;
//     selectionColor: string;
//   };

//   // 代码状态
//   codeState: {
//     selectedText?: string;
//     cursorPosition?: {
//       line: number;
//       column: number;
//     };
//     scrollPosition?: {
//       x: number;
//       y: number;
//     };
//   };

//   // 代码事件
//   codeEvents?: {
//     onChange?: string;
//     onSelectionChange?: string;
//     onCursorChange?: string;
//     onScrollChange?: string;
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
