import React from "react";
import type { Tool } from "@/types/tool";

const ToolArt: React.FC<{ tool: Tool }> = ({ tool }) => {
  if (tool.name === "TypeScript") {
    return (
      <svg viewBox="0 0 300 220" role="img" aria-label="TypeScript">
        <rect width="300" height="220" fill="#3178c6" />
        <text
          x="280"
          y="196"
          textAnchor="end"
          fontSize="150"
          fontWeight="800"
          fontFamily="Arial,Helvetica,sans-serif"
          fill="#fff"
        >
          TS
        </text>
      </svg>
    );
  }
  if (tool.name === "JavaScript") {
    return (
      <svg viewBox="0 0 300 220" role="img" aria-label="JavaScript">
        <rect width="300" height="220" fill="#1a1405" />
        <g stroke="#8a6a1a" strokeWidth="3" fill="none">
          <path d="M10 30h60l20 20h50M10 70h40l16 16M200 20h80M230 60h50l10 10M20 190h70l14-14" />
        </g>
        <g fill="#c98a1a">
          <circle cx="70" cy="30" r="6" />
          <circle cx="140" cy="50" r="6" />
          <circle cx="50" cy="70" r="6" />
          <circle cx="280" cy="20" r="6" />
        </g>
        <text
          x="285"
          y="196"
          textAnchor="end"
          fontSize="150"
          fontWeight="800"
          fontFamily="Arial,Helvetica,sans-serif"
          fill="#f7df1e"
        >
          JS
        </text>
      </svg>
    );
  }
  if (tool.name === "Python") {
    return (
      <svg viewBox="0 0 300 220" role="img" aria-label="Python">
        <rect width="300" height="220" fill="#101820" />
        <g transform="translate(150 84) scale(.68) translate(-150 -110)">
          <path
            d="M150 40h-20a30 30 0 0 0-30 30v22h60v10H80a30 30 0 0 0-30 30v22a30 30 0 0 0 30 30h14v-26a30 30 0 0 1 30-30h50a24 24 0 0 0 24-24V70a30 30 0 0 0-30-30h-18Z"
            fill="#3776ab"
          />
          <path
            d="M150 180h20a30 30 0 0 0 30-30v-22h-60v-10h50l0 0h30a30 30 0 0 0 30-30V66a30 30 0 0 0-30-30h-14v26a30 30 0 0 1-30 30h-50a24 24 0 0 0-24 24v50a30 30 0 0 0 30 30h18Z"
            fill="#ffd43b"
            transform="translate(-30 4) scale(.9)"
          />
          <circle cx="122" cy="62" r="7" fill="#fff" />
          <circle cx="178" cy="158" r="7" fill="#fff" />
        </g>
        <text
          x="150"
          y="198"
          textAnchor="middle"
          fontSize="46"
          fontWeight="800"
          fontFamily="Arial,Helvetica,sans-serif"
          fill="#ffd43b"
        >
          Python
        </text>
      </svg>
    );
  }
  if (tool.name === "FastAPI") {
    return (
      <svg viewBox="0 0 300 220" role="img" aria-label="FastAPI">
        <rect width="300" height="220" fill="#009688" />
        <g transform="translate(150 84) scale(.68) translate(-150 -110)">
          <circle
            cx="150"
            cy="110"
            r="78"
            fill="none"
            stroke="#fff"
            strokeWidth="10"
          />
          <path d="M162 50 108 118h36l-8 52 56-70h-38Z" fill="#fff" />
        </g>
        <text
          x="150"
          y="198"
          textAnchor="middle"
          fontSize="48"
          fontWeight="800"
          fontFamily="Arial,Helvetica,sans-serif"
          fill="#fff"
        >
          FastAPI
        </text>
      </svg>
    );
  }
  if (tool.name === "Node.js") {
    return (
      <svg viewBox="0 0 300 220" role="img" aria-label="Node.js">
        <defs>
          <linearGradient id="ng" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#0e2a1a" />
            <stop offset="1" stopColor="#2f7d3c" />
          </linearGradient>
        </defs>
        <rect width="300" height="220" fill="url(#ng)" />
        <g transform="translate(150 82) scale(.62) translate(-150 -115)">
          <path d="M150 36 218 75v80l-68 39-68-39V75Z" fill="#5fa04e" />
          <path
            d="M150 36 218 75v80l-68 39-68-39V75Z"
            fill="none"
            stroke="#fff"
            strokeWidth="5"
            opacity=".5"
          />
          <text
            x="150"
            y="132"
            textAnchor="middle"
            fontSize="62"
            fontWeight="800"
            fontFamily="Arial,Helvetica,sans-serif"
            fill="#fff"
          >
            JS
          </text>
        </g>
        <text
          x="150"
          y="198"
          textAnchor="middle"
          fontSize="48"
          fontWeight="800"
          fontFamily="Arial,Helvetica,sans-serif"
          fill="#fff"
        >
          Node.js
        </text>
      </svg>
    );
  }
  if (tool.name === "PostgreSQL") {
    return (
      <svg viewBox="0 0 300 220" role="img" aria-label="PostgreSQL">
        <rect width="300" height="220" fill="#336791" />
        <g transform="translate(150 80) scale(.62) translate(-140 -100)">
          <circle cx="140" cy="95" r="58" fill="#fff" />
          <ellipse
            cx="98"
            cy="70"
            rx="26"
            ry="34"
            fill="#dfe9f2"
            stroke="#336791"
            strokeWidth="4"
          />
          <circle cx="150" cy="82" r="7" fill="#336791" />
          <path
            d="M170 112c18 6 34 24 22 52-8 18-26 16-30 4"
            fill="none"
            stroke="#fff"
            strokeWidth="14"
            strokeLinecap="round"
          />
        </g>
        <text
          x="150"
          y="198"
          textAnchor="middle"
          fontSize="40"
          fontWeight="800"
          fontFamily="Arial,Helvetica,sans-serif"
          fill="#fff"
        >
          PostgreSQL
        </text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 300 220" role="img" aria-label="React">
      <rect width="300" height="220" fill="#0b1e26" />
      <g transform="translate(150 80) scale(.62) translate(-150 -110)">
        <g fill="none" stroke="#61dafb" strokeWidth="7">
          <ellipse cx="150" cy="110" rx="88" ry="33" />
          <ellipse
            cx="150"
            cy="110"
            rx="88"
            ry="33"
            transform="rotate(60 150 110)"
          />
          <ellipse
            cx="150"
            cy="110"
            rx="88"
            ry="33"
            transform="rotate(120 150 110)"
          />
        </g>
        <circle cx="150" cy="110" r="12" fill="#61dafb" />
      </g>
      <text
        x="150"
        y="198"
        textAnchor="middle"
        fontSize="48"
        fontWeight="800"
        fontFamily="Arial,Helvetica,sans-serif"
        fill="#61dafb"
      >
        React
      </text>
    </svg>
  );
};

export default ToolArt;
