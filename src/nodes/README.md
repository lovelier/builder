# 节点数据结构定义

本目录包含了结合Figma和Framer优势的混合节点数据结构定义。

## 设计理念

### Figma优势

- **简洁性**: 结构清晰，易于解析
- **标准化**: 行业标准，兼容性好
- **性能**: 扁平化结构，解析快速

### Framer优势

- **功能丰富**: 内置动画、交互、响应式
- **开发友好**: 直接生成代码
- **现代化**: 支持现代Web开发需求

## 文件结构

```
src/nodes/
├── BaseNode.ts          # 基础节点接口和通用属性
├── ContainerNodes.ts    # 容器类节点 (Root, Page, Frame, Group, Component, Instance)
├── ContentNodes.ts      # 内容类节点 (Text, Image, Video, Audio, Shape, Icon, Path, CodeComponent)
├── InteractiveNodes.ts  # 交互类节点 (Input, Button, Slider, Switch, Select, Checkbox, Radio)
├── DataNodes.ts         # 数据类节点 (Table, Chart, Calendar, Map, Form, CodeBlock)
├── index.ts            # 统一导出和工具函数
└── README.md           # 说明文档
```

## 节点类型分类

### 1. 容器类节点

- **RootNode**: 项目根节点
- **PageNode**: 页面节点
- **FrameNode**: 框架/画板节点
- **GroupNode**: 组节点
- **ComponentNode**: 组件节点
- **InstanceNode**: 实例节点
- **FormNode**: 表单容器节点

### 2. 内容类节点

- **TextNode**: 文本节点
- **ImageNode**: 图片节点
- **VideoNode**: 视频节点
- **AudioNode**: 音频节点
- **ShapeNode**: 形状节点
- **IconNode**: 图标节点
- **PathNode**: 路径节点
- **CodeComponentNode**: 代码组件节点

### 3. 交互类节点

- **InputNode**: 输入框节点
- **ButtonNode**: 按钮节点
- **SliderNode**: 滑块节点
- **SwitchNode**: 开关节点
- **SelectNode**: 选择器节点
- **CheckboxNode**: 复选框节点
- **RadioNode**: 单选框节点

### 4. 数据类节点

- **TableNode**: 表格节点
- **ChartNode**: 图表节点
- **CalendarNode**: 日历节点
- **MapNode**: 地图节点
- **FormNode**: 表单节点
- **CodeBlockNode**: 代码块节点

## 核心特性

### 1. 统一的基础结构

所有节点都继承自`BaseNode`，包含：

- 基础属性 (id, name, type, parentId)
- 位置属性 (x, y, width, height, constraints)
- 样式属性 (fills, strokes, effects, opacity)
- 布局属性 (layoutMode, padding, spacing)
- 变换属性 (rotation, scale, skew)

### 2. Framer增强功能

- **动画系统**: 进入、退出、悬停、循环动画
- **交互系统**: 点击、悬停、键盘、触摸事件
- **响应式系统**: 断点、变体、约束
- **状态管理**: 节点状态和事件处理

### 3. 类型安全

- 完整的TypeScript类型定义
- 类型守卫函数
- 节点验证函数
- 工厂函数

## 使用示例

### 创建节点

```typescript
import { createNode } from "./nodes";

// 创建根节点
const rootNode = createNode("ROOT", "root-1", "My Project");

// 创建页面节点
const pageNode = createNode("PAGE", "page-1", "Home Page", "root-1");

// 创建框架节点
const frameNode = createNode("FRAME", "frame-1", "Desktop", "page-1");

// 创建文本节点
const textNode = createNode("TEXT", "text-1", "Heading", "frame-1");
```

### 类型检查

```typescript
import {
  isContainerNode,
  isContentNode,
  isInteractiveNode,
  isDataNode,
} from "./nodes";

if (isContainerNode(node)) {
  // node 是容器节点
  console.log("Children:", node.children);
}

if (isContentNode(node)) {
  // node 是内容节点
  console.log("Content type:", node.type);
}
```

### 节点验证

```typescript
import { validateNode } from "./nodes";

const validation = validateNode(node);
if (!validation.isValid) {
  console.error("Node validation failed:", validation.errors);
}
```

## 扩展指南

### 添加新节点类型

1. 在相应的分类文件中定义接口
2. 在`index.ts`中添加类型到联合类型
3. 在`createNode`函数中添加创建逻辑
4. 添加相应的类型守卫函数

### 添加新属性

1. 在`BaseNode.ts`中添加基础属性
2. 在特定节点类型中添加特定属性
3. 更新验证函数
4. 更新工厂函数

## 最佳实践

1. **保持一致性**: 所有节点都遵循相同的基础结构
2. **类型安全**: 使用TypeScript类型系统确保类型安全
3. **验证**: 始终验证节点数据的有效性
4. **文档**: 为新功能添加完整的文档
5. **测试**: 为节点创建和验证函数编写测试

## 与Figma/Framer的兼容性

### Figma兼容

- 使用Figma的节点类型命名
- 保持Figma的约束系统
- 支持Figma的布局模式

### Framer兼容

- 支持Framer的动画系统
- 集成Framer的交互功能
- 保持Framer的响应式特性

### 混合优势

- 结合两者的优点
- 提供更丰富的功能
- 保持向后兼容性
