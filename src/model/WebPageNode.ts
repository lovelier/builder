interface WebPageNode {
  id: string;
  __class?: string;
  parentid: string | undefined;
  name: string | undefined;
  baseVariantId: string | undefined;
  pagePath?: string;

  children?: string[];
  // children?: FrameNode[];
  // _children?: string[];
}
