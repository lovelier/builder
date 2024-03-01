interface WebPageNode {
  id: string;
  parentId: string | undefined;
  name: string | undefined;
  baseVariantId: string | undefined;
  children: FrameNode[];
}
