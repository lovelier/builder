enum EdgeSide {
  Top = 1,
  Right = 2,
  Bottom = 4,
  Left = 8,
  All = Top | Right | Bottom | Left,

  // TopLeft = 1,
  // TopRight = 2,
  // BottomLeft = 4,
  // BottomRight = 8,
  // AllCorner =
}

const IconEdgeAllSide: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10">
    <path
      d="M2.75.75a2 2 0 0 0-2 2v4.5a2 2 0 0 0 2 2h4.5a2 2 0 0 0 2-2v-4.5a2 2 0 0 0-2-2Z"
      fill="transparent"
      strokeWidth="1.5"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    ></path>
  </svg>
);

const IconEdgePerSide: React.FC<{ side?: EdgeSide }> = ({ side }) => {
  side ??= EdgeSide.All;
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12">
      <path
        d="M 3 0.75 C 3 0.336 3.336 0 3.75 0 L 8.25 0 C 8.664 0 9 0.336 9 0.75 L 9 0.75 C 9 1.164 8.664 1.5 8.25 1.5 L 3.75 1.5 C 3.336 1.5 3 1.164 3 0.75 Z"
        fill="currentColor"
        opacity={side & EdgeSide.Top ? "1" : "0.2"}
      ></path>
      <path
        d="M 10.5 3.75 C 10.5 3.336 10.836 3 11.25 3 L 11.25 3 C 11.664 3 12 3.336 12 3.75 L 12 8.25 C 12 8.664 11.664 9 11.25 9 L 11.25 9 C 10.836 9 10.5 8.664 10.5 8.25 Z"
        fill="currentColor"
        opacity={side & EdgeSide.Right ? "1" : "0.2"}
      ></path>
      <path
        d="M 3 11.25 C 3 10.836 3.336 10.5 3.75 10.5 L 8.25 10.5 C 8.664 10.5 9 10.836 9 11.25 L 9 11.25 C 9 11.664 8.664 12 8.25 12 L 3.75 12 C 3.336 12 3 11.664 3 11.25 Z"
        fill="currentColor"
        opacity={side & EdgeSide.Bottom ? "1" : "0.2"}
      ></path>
      <path
        d="M 0 3.75 C 0 3.336 0.336 3 0.75 3 L 0.75 3 C 1.164 3 1.5 3.336 1.5 3.75 L 1.5 8.25 C 1.5 8.664 1.164 9 0.75 9 L 0.75 9 C 0.336 9 0 8.664 0 8.25 Z"
        fill="currentColor"
        opacity={side & EdgeSide.Left ? "1" : "0.2"}
      ></path>
    </svg>
  );
};

const IconEdgePerCorner: React.FC<{ side?: EdgeSide }> = ({ side }) => {
  side ??= EdgeSide.All;
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10">
      <path
        d="M 0.75 3.5 L 0.75 2.75 C 0.75 1.645 1.645 0.75 2.75 0.75 L 3.5 0.75"
        fill="transparent"
        strokeWidth="1.5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={side & EdgeSide.Top ? "1" : "0.2"}
      ></path>
      <path
        d="M 9.25 3.5 L 9.25 2.75 C 9.25 1.645 8.355 0.75 7.25 0.75 L 6.5 0.75"
        fill="transparent"
        strokeWidth="1.5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={side & EdgeSide.Right ? "1" : "0.2"}
      ></path>
      <path
        d="M 9.25 6.5 L 9.25 7.25 C 9.25 8.355 8.355 9.25 7.25 9.25 L 6.5 9.25"
        fill="transparent"
        strokeWidth="1.5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={side & EdgeSide.Bottom ? "1" : "0.2"}
      ></path>
      <path
        d="M 0.75 6.5 L 0.75 7.25 C 0.75 8.355 1.645 9.25 2.75 9.25 L 3.5 9.25"
        fill="transparent"
        strokeWidth="1.5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={side & EdgeSide.Left ? "1" : "0.2"}
      ></path>
    </svg>
  );
};

export { EdgeSide, IconEdgeAllSide, IconEdgePerSide, IconEdgePerCorner };
