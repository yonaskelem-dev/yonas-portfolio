import React from "react";

type ProjectMockupProps = {
  title: string;
  heading: string;
  menu: string[];
};

const ProjectMockup: React.FC<ProjectMockupProps> = ({
  title,
  heading,
  menu,
}) => (
  <svg
    viewBox="0 0 800 500"
    role="img"
    aria-label={`${title} interface preview`}
  >
    <rect width="800" height="500" fill="#080808" />
    <rect width="800" height="36" fill="#0e0e0e" />
    <circle cx="18" cy="18" r="5" fill="#333" />
    <circle cx="36" cy="18" r="5" fill="#333" />
    <circle cx="54" cy="18" r="5" fill="#333" />
    <rect x="250" y="9" width="300" height="18" rx="9" fill="#171717" />
    <rect x="0" y="36" width="210" height="464" fill="#0b0b0b" />
    <line x1="210" y1="36" x2="210" y2="500" stroke="#222" />
    <text
      x="30"
      y="84"
      fontSize="15"
      fontWeight="700"
      fill="#fff"
      fontFamily="system-ui,sans-serif"
    >
      {title}
    </text>
    {menu.map((item, index) => (
      <g key={item}>
        <rect
          x="30"
          y={130 + index * 34}
          width="150"
          height="24"
          rx="6"
          fill={index === 0 ? "#1c1c1c" : "#0e0e0e"}
        />
        <text
          x="44"
          y={146 + index * 34}
          fontSize="11"
          fill="#999"
          fontFamily="system-ui,sans-serif"
        >
          {item}
        </text>
      </g>
    ))}
    <text
      x="250"
      y="96"
      fontSize="22"
      fontWeight="700"
      fill="#fff"
      fontFamily="system-ui,sans-serif"
    >
      {heading}
    </text>
    <rect x="250" y="112" width="260" height="8" rx="4" fill="#333" />
    <rect x="250" y="132" width="180" height="8" rx="4" fill="#262626" />
    <rect x="250" y="152" width="70" height="24" rx="12" fill="#fff" />
    {[0, 1, 2].map((index) => (
      <g key={index}>
        <rect
          x={250 + index * 190}
          y="190"
          width="170"
          height="90"
          rx="8"
          fill="#111"
          stroke="#222"
        />
        <rect
          x={266 + index * 190}
          y="206"
          width="80"
          height="8"
          rx="4"
          fill="#444"
        />
        <rect
          x={266 + index * 190}
          y="230"
          width="110"
          height="18"
          rx="4"
          fill="#2a2a2a"
        />
      </g>
    ))}
    <rect
      x="250"
      y="310"
      width="550"
      height="200"
      rx="8"
      fill="#0e0e0e"
      stroke="#222"
    />
  </svg>
);

export default ProjectMockup;
