#!/usr/bin/env tsx

/**
 * 文档转换脚本
 * 将 _DocumentNode 结构转换为 DocumentNode 结构
 */

import fs from "fs";
import path from "path";
import {
  AnyNode,
  FrameNode,
  TextNode,
  ImageNode,
  BreakpointNode,
  PageNode,
  RootNode,
  DocumentNode,
  RouteNode,
  BaseNodeProps,
} from "../src/nodes/index";

function convertNodeProps(
  node: BaseNodeProps & { name?: string },
  child: any
): BaseNodeProps & { name?: string } {
  node.name = child.name;
  // position
  node.position = child.position;
  node.left = child.left;
  node.top = child.top;
  node.right = child.right;
  node.bottom = child.bottom;
  node.centerAnchorX = child.centerAnchorX;
  node.centerAnchorY = child.centerAnchorY;
  node.constraintsLocked = child.constraintsLocked;
  node.positionStickyTop = child.positionStickyTop;
  node.zIndex = child.zIndex;
  // size
  node.aspectRatio = child.aspectRatio;
  if (child.widthType != undefined) {
    node.widthType = ["fixed", "relative", "fit-content", "fill"][
      parseInt(child.widthType)
    ] as "fixed" | "relative" | "fit-content" | "fill";
  }
  if (child.heightType != undefined) {
    node.heightType = ["fixed", "relative", "fit-content", "fill", "viewport"][
      parseInt(child.heightType)
    ] as "fixed" | "relative" | "fit-content" | "fill" | "viewport";
  }
  node.width = child.width;
  node.height = child.height;
  node.minWidth = child.minWidth;
  node.maxWidth = child.maxWidth;
  node.minHeight = child.minHeight;
  node.maxHeight = child.maxHeight;
  node.intrinsicWidth = child.intrinsicWidth;
  node.intrinsicHeight = child.intrinsicHeight;
  node.gridItemColumnSpan = child.gridItemColumnSpan;
  node.gridItemRowSpan = child.gridItemRowSpan;
  node.gridItemFillCellWidth = child.gridItemFillCellWidth;
  node.gridItemFillCellHeight = child.gridItemFillCellHeight;
  node.gridItemHorizontalAlignment = child.gridItemHorizontalAlignment;
  node.gridItemVerticalAlignment = child.gridItemVerticalAlignment;

  // style
  node.locked = child.locked;
  node.visible = child.visible;
  node.opacity = child.opacity;
  node.overflow = child.overflow;
  node.overflowX = child.overflowX;
  node.overflowY = child.overflowY;
  node.blendingMode = child.blendingMode;
  node.fillEnabled = child.fillEnabled;
  if (
    child.fillType ||
    child.fillColor ||
    child.fillImage ||
    child.fillImageResize ||
    child.fillConicGradient ||
    child.fillLinearGradient ||
    child.fillRadialGradient
  ) {
    node.fill = {
      fillType: child.fillType,
      fillColor: child.fillColor,
      fillImage: child.fillImage,
      fillImageResize: child.fillImageResize,
      fillConicGradient: child.fillConicGradient,
      fillLinearGradient: child.fillLinearGradient,
      fillRadialGradient: child.fillRadialGradient,
    };
  }
  node.blur = child.blur;
  node.backgroundBlur = child.backgroundBlur;
  node.brightness = child.brightness;
  node.contrast = child.contrast;
  node.grayscale = child.grayscale;
  node.hueRotate = child.hueRotate;
  node.invert = child.invert;
  node.saturate = child.saturate;
  node.sepia = child.sepia;
  node.overscrollBehavior = child.overscrollBehavior;
  node.radius = child.radius;
  node.radiusPerCorner = child.radiusPerCorner;
  node.radiusTopLeft = child.radiusTopLeft;
  node.radiusTopRight = child.radiusTopRight;
  node.radiusBottomRight = child.radiusBottomRight;
  node.radiusBottomLeft = child.radiusBottomLeft;
  node.borderEnabled = child.borderEnabled;
  node.borderColor = child.borderColor;
  node.borderStyle = child.borderStyle;
  node.borderWidth = child.borderWidth;
  node.borderPerSide = child.borderPerSide;
  node.borderTop = child.borderTop;
  node.borderRight = child.borderRight;
  node.borderBottom = child.borderBottom;
  node.borderLeft = child.borderLeft;

  // layout
  node.layout = child.layout;
  node.gap = child.gap;
  node.stackAlignment = child.stackAlignment;
  node.stackDirection = child.stackDirection;
  node.stackDistribution = child.stackDistribution;
  node.stackWrapEnabled = child.stackWrapEnabled;
  node.gridRowCount = child.gridRowCount;
  node.gridColumnCount = child.gridColumnCount;
  node.gridAlignment = child.gridAlignment;
  node.gridColumnWidthType = child.gridColumnWidthType;
  node.gridColumnWidth = child.gridColumnWidth;
  node.gridColumnMinWidth = child.gridColumnMinWidth;
  node.gridRowHeightType = child.gridRowHeightType;
  node.gridRowHeight = child.gridRowHeight;
  node.padding = child.padding;
  node.paddingPerSide = child.paddingPerSide;
  node.paddingTop = child.paddingTop;
  node.paddingRight = child.paddingRight;
  node.paddingBottom = child.paddingBottom;
  node.paddingLeft = child.paddingLeft;

  // transform
  node.scale = child.scale;
  node.skewX = child.skewX;
  node.skewY = child.skewY;
  node.rotation = child.rotation;
  // node.rotate3d = child.rotate3d;
  node.rotateX = child.rotateX;
  node.rotateY = child.rotateY;
  node.perspective = child.perspective;
  node.translateZ = child.translateZ;
  node.transformOriginX = child.transformOriginX;
  node.transformOriginY = child.transformOriginY;
  node.backfaceVisibility = child.backfaceVisibility;
  node.transformStylePreserve3d = child.transformStylePreserve3d;

  if (child.itemsOrder) {
    node.children = child.itemsOrder;
  }

  return node;
}

function convertNodes(
  children: any[],
  pageNodes: Record<string, AnyNode>
): string[] | undefined {
  var result: string[] = [];
  for (const child of children) {
    var node: AnyNode | undefined;
    switch (child.__class) {
      // case "BreakpointNode":
      //   node = {
      //     type: "BREAKPOINT",
      //     breakpoint: {
      //       width: child.width,
      //       height: child.height,
      //     },
      //   } as BreakpointNode;
      //   break;
      case "FrameNode":
        if (child.isBreakpoint || child.originalid) {
          node = {
            type: "BREAKPOINT",
            originalId: child.originalid,
            overrides: child.replicaInfo?.overrides
              ? (Object.fromEntries(
                  Object.entries(child.replicaInfo.overrides).map(
                    ([key, value]: [string, any]) => [
                      key,
                      convertNodeProps({}, value),
                    ]
                  )
                ) as Record<string, BaseNodeProps>)
              : undefined,
          } as BreakpointNode;
        } else {
          node = {
            type: "FRAME",
          } as FrameNode;
        }
        break;
      case "RichTextNode":
        node = {
          type: "TEXT",
          html: child.html,
        } as TextNode;
        break;
      //   case "ImageNode":
      //     node = {
      //       type: "IMAGE",
      //     } as ImageNode;
      //     break;
      default:
        continue;
    }

    node.id = child.id;
    node.parentId = child.parentid;
    convertNodeProps(node, child);

    if (child.children) {
      var nodes = convertNodes(child.children, pageNodes);
      if (nodes && nodes.length > 0) {
        node.children = nodes;
      }
    }

    result.push(node.id);
    pageNodes[node.id] = node;
  }
  return result;
}

function convertPageNode(node: any): PageNode {
  var nodes: Record<string, AnyNode> = {};
  var children: string[] | undefined;
  if (node.children) {
    children = convertNodes(node.children, nodes);
  }
  return {
    id: node.id,
    name: node.name,
    parentId: node.parentid,
    children: children,
    nodes: nodes,
  } as PageNode;
}

function convertRouteNodes(
  nodes: any[],
  routes: RouteNode[],
  pages: Record<string, PageNode>
) {
  for (const node of nodes) {
    var result: RouteNode = {
      id: node.id,
      name: pages[node.webPageId]?.name,
      parentId: node.parentid,
      segment: node.segment,
      pageId: node.webPageId,
      isFolder: false,
    };
    routes.push(result);
    if (node.children !== undefined) {
      result.isFolder = true;
      if (node.children.length > 0) {
        convertRouteNodes(node.children, routes, pages);
      }
    }
  }
}

// _DocumentNode 到 DocumentNode 的转换函数
export function convertDocumentNode(_docNode: any): DocumentNode {
  // 转换 children 为 pages 结构
  const pages: Record<string, PageNode> = {};
  const routes: RouteNode[] = [];

  if (_docNode.root.children && Array.isArray(_docNode.root.children)) {
    // 将 children 数组转换为页面结构
    // 假设每个 child 是一个页面，或者创建一个默认页面包含所有 children
    for (const child of _docNode.root.children) {
      if (child.__class === "WebPageNode") {
        const pageNode = convertPageNode(child);
        pages[pageNode.id] = pageNode;
      }
    }

    const homePageNode = pages[_docNode.root.homePageNodeId];
    if (homePageNode) {
      routes.push({
        id: "home",
        name: "Home",
        parentId: "routeSegmentRoot",
        segment: "",
        pageId: homePageNode.id,
        isFolder: false,
      });
    }

    // routes
    for (const child of _docNode.root.children) {
      if (child.__class === "RouteSegmentRootNode") {
        convertRouteNodes(child.children, routes, pages);
      }
    }

    // const defaultPageId = "default-page";
    // const nodes: Record<string, AnyNode> = {};

    // _docNode.root.children.forEach((child: any, index: number) => {
    //   // 如果 child 有 id，使用它；否则生成一个
    //   const nodeId = child.id || `node-${index}`;
    //   nodes[nodeId] = child;
    // });

    // // 创建默认页面
    // pages[defaultPageId] = {
    //   id: defaultPageId,
    //   name: "Default Page",
    //   parentId: _docNode.root.id,
    //   children: _docNode.root.children.map(
    //     (child: any) =>
    //       child.id || `node-${_docNode.root.children.indexOf(child)}`
    //   ),
    //   nodes: nodes,
    // };
  }

  const rootNode = {
    id: _docNode.root.id,
    homePageId: _docNode.root.homePageNodeId,
    thumbnailNodeId: _docNode.root.thumbnailNodeId,
    routes: routes,
    pages: pages,
  } as RootNode;

  const documentNode = {
    v: _docNode.v,
    name: _docNode.name,
    header: _docNode.header,
    version: _docNode.version,
    hash: _docNode.hash,
    root: rootNode,
  } as DocumentNode;

  return documentNode;
}

interface ConversionOptions {
  inputFile: string;
  outputFile?: string;
  verbose?: boolean;
}

class DocumentConverter {
  private options: ConversionOptions;

  constructor(options: ConversionOptions) {
    this.options = {
      outputFile: options.inputFile.replace(".json", "-converted.json"),
      verbose: false,
      ...options,
    };
  }

  /**
   * 执行转换
   */
  async convert(): Promise<void> {
    try {
      this.log("开始文档转换...");

      // 读取输入文件
      const inputPath = path.resolve(this.options.inputFile);
      this.log(`读取文件: ${inputPath}`);

      if (!fs.existsSync(inputPath)) {
        throw new Error(`输入文件不存在: ${inputPath}`);
      }

      const rawData = fs.readFileSync(inputPath, "utf8");
      const _docNode = JSON.parse(rawData);

      this.log("文件读取成功");
      this.logConversionInfo(_docNode);

      // 执行转换
      this.log("开始转换数据结构...");
      const documentNode = convertDocumentNode(_docNode);

      this.log("转换完成");
      this.logConversionResult(documentNode);

      // 保存转换结果
      const outputPath = path.resolve(
        this.options.outputFile || "converted.json"
      );
      this.log(`保存转换结果到: ${outputPath}`);

      fs.writeFileSync(outputPath, JSON.stringify(documentNode, null, 2));

      this.log("转换完成！");
      this.logPageSummary(documentNode);
    } catch (error) {
      console.error("转换过程中发生错误:", error);
      process.exit(1);
    }
  }

  /**
   * 记录转换前的信息
   */
  private logConversionInfo(_docNode: any): void {
    if (!this.options.verbose) return;

    console.log("\n=== 转换前数据结构 ===");
    console.log(`版本: ${_docNode.v}`);
    console.log(`文档版本: ${_docNode.version}`);
    console.log(`哈希值: ${_docNode.hash}`);
    console.log(`根节点ID: ${_docNode.root.id}`);
    console.log(`根节点名称: ${_docNode.root.name || "未命名"}`);
    console.log(
      `子节点数量: ${_docNode.root.children ? _docNode.root.children.length : 0}`
    );

    if (_docNode.root.children) {
      console.log("\n子节点类型统计:");
      const typeCount: Record<string, number> = {};
      _docNode.root.children.forEach((child: any) => {
        typeCount[child.__class] = (typeCount[child.__class] || 0) + 1;
      });
      Object.entries(typeCount).forEach(([type, count]) => {
        console.log(`  ${type}: ${count}个`);
      });
    }
  }

  /**
   * 记录转换后的信息
   */
  private logConversionResult(documentNode: any): void {
    if (!this.options.verbose) return;

    console.log("\n=== 转换后数据结构 ===");
    console.log(`版本: ${documentNode.v}`);
    console.log(`文档名称: ${documentNode.name}`);
    console.log(`文档版本: ${documentNode.version}`);
    console.log(`哈希值: ${documentNode.hash}`);
    console.log(`根节点ID: ${documentNode.root.id}`);
    console.log(`首页ID: ${documentNode.root.homePageId}`);
    console.log(`缩略图ID: ${documentNode.root.thumbnailNodeId}`);
    console.log(`页面数量: ${Object.keys(documentNode.root.pages).length}`);
    console.log(`路由数量: ${documentNode.root.routes.length}`);
  }

  /**
   * 记录页面摘要
   */
  private logPageSummary(documentNode: any): void {
    console.log("\n=== 页面摘要 ===");
    Object.entries(documentNode.root.pages).forEach(
      ([pageId, page]: [string, any]) => {
        const nodeCount = Object.keys(page.nodes).length;
        console.log(`📄 ${page.name} (${pageId})`);
        console.log(`   - 节点数量: ${nodeCount}`);
        console.log(
          `   - 子节点: ${page.children ? page.children.length : 0}个`
        );
      }
    );

    if (documentNode.root.routes.length > 0) {
      console.log("\n=== 路由信息 ===");
      documentNode.root.routes.forEach((route: any) => {
        console.log(`🛣️  ${route.name} (${route.id})`);
        console.log(
          `   - 子路由: ${route.children ? route.children.length : 0}个`
        );
      });
    }
  }

  /**
   * 记录日志
   */
  private log(message: string): void {
    console.log(`[转换器] ${message}`);
  }
}

/**
 * 主函数
 */
async function main(): Promise<void> {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.log(
      "用法: tsx convert-document.ts <输入文件> [输出文件] [--verbose]"
    );
    console.log("");
    console.log("参数:");
    console.log("  <输入文件>    要转换的 JSON 文件路径");
    console.log("  [输出文件]    转换后的输出文件路径（可选）");
    console.log("  --verbose     显示详细的转换信息");
    console.log("");
    console.log("示例:");
    console.log("  tsx convert-document.ts public/data/34375.json");
    console.log(
      "  tsx convert-document.ts public/data/34375.json public/data/converted.json --verbose"
    );
    process.exit(0);
  }

  const inputFile = args[0];
  const outputFile = args[1] && !args[1].startsWith("--") ? args[1] : undefined;
  const verbose = args.includes("--verbose");

  const converter = new DocumentConverter({
    inputFile,
    outputFile,
    verbose,
  });

  await converter.convert();
}

// 运行主函数
if (require.main === module) {
  main().catch(console.error);
}

export { DocumentConverter };
