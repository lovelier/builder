type PathNode = _PathNode &
  PositionProps &
  SizeProps &
  EffectProps &
  StyleProps &
  TransformProps &
  CursorProps &
  ScrollSectionProps &
  AccessibilityProps;

interface _PathNode {
  id: string;
  __class?: string;
  parentid?: string;
}
