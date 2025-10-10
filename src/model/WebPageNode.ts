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

interface _DocumentNode {
  v: number;
  version: number;
  hash: number;
  header: number[];
  root: _RootNode;
}

interface _RootNode {
  id: string;
  name?: string;
  __class?: string;
  parentid?: string;
  originalid?: string;
  homePageNodeId: string;
  thumbnailNodeId: string;
  children?: FrameNode[];
}
