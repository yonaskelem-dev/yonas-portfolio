import React from "react";

const Gem: React.FC = () => (
  <svg className="gem" viewBox="0 0 140 150" aria-hidden="true">
    <defs>
      <pattern
        id="gem-grid-pattern"
        width="48"
        height="48"
        patternUnits="userSpaceOnUse"
      >
        <rect
          width="48"
          height="48"
          rx="9"
          fill="none"
          stroke="var(--gem-grid-line)"
          strokeWidth="2"
        />
      </pattern>
    </defs>
    <rect
      className="gem-backdrop"
      width="140"
      height="150"
      rx="20"
    />
    <rect
      className="gem-grid"
      width="140"
      height="150"
      rx="20"
    />
    <polygon points="38,14 102,14 88,52 52,52" fill="#ffe9b0" />
    <polygon points="38,14 52,52 10,52" fill="#ffb86b" />
    <polygon points="102,14 130,52 88,52" fill="#ff8a6b" />
    <polygon points="10,52 52,52 70,138" fill="#e05a47" />
    <polygon points="52,52 88,52 70,138" fill="#f4a259" />
    <polygon points="88,52 130,52 70,138" fill="#5bbd9e" />
    <path
      className="spark"
      d="M126 8l3 8 8 3-8 3-3 8-3-8-8-3 8-3Z"
      fill="#fff"
    />
    <path
      className="spark b"
      d="M12 24l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z"
      fill="#fff"
    />
  </svg>
);

export default Gem;
