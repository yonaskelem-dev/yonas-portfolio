import React from "react";
const WorkDoneTitle: React.FC = () => (
  <svg viewBox="0 0 520 320" className="wsvg" aria-label="Work Done" role="img">
    <rect x="10" y="15" width="500" height="130" fill="#0f9f9a" />
    <rect x="10" y="170" width="500" height="130" fill="#0f9f9a" />
    <g
      fill="#fff"
      stroke="#075b5b"
      strokeWidth="5"
      paintOrder="stroke"
      strokeLinejoin="round"
      fontFamily="'Bricolage Grotesque',Arial,sans-serif"
      fontWeight="800"
      fontSize="150"
    >
      <text x="10" y="140" textLength="500" lengthAdjust="spacingAndGlyphs">
        WORK
      </text>
      <text x="10" y="295" textLength="500" lengthAdjust="spacingAndGlyphs">
        DONE
      </text>
    </g>
  </svg>
);

export default WorkDoneTitle;
