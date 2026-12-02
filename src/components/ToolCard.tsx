import React from "react";
import ToolArt from "@/components/ToolArt";
import type { Tool } from "@/types/tool";

/**
 * Position data for each tool card – values are taken directly from the
 * reference HTML/CSS (see `reference.html`). They correspond to the CSS
 * custom properties used by the `.card` rule.
 */
const positions = [
  // name order matches `tools.ts`
  {
    x: "-38vw",
    y: "-4vh",
    r: "-7deg",
    s: "360",
    sg: "-1",
    d: "-600px",
    z: "0px",
  }, // TypeScript
  { x: "38vw", y: "2vh", r: "7deg", s: "360", sg: "1", d: "-520px", z: "0px" }, // JavaScript
  {
    x: "-31vw",
    y: "-24vh",
    r: "8deg",
    s: "300",
    sg: "-1",
    d: "-700px",
    z: "-40px",
  }, // Python
  {
    x: "25vw",
    y: "33vh",
    r: "-8deg",
    s: "320",
    sg: "1",
    d: "-440px",
    z: "20px",
  }, // FastAPI
  {
    x: "-25vw",
    y: "36vh",
    r: "-12deg",
    s: "300",
    sg: "-1",
    d: "-380px",
    z: "30px",
  }, // Node.js
  {
    x: "33vw",
    y: "-24vh",
    r: "9deg",
    s: "300",
    sg: "1",
    d: "-760px",
    z: "-40px",
  }, // PostgreSQL
  {
    x: "-46vw",
    y: "30vh",
    r: "-4deg",
    s: "220",
    sg: "-1",
    d: "-650px",
    z: "-150px",
  }, // React
];

interface ToolCardProps {
  tool: Tool;
  index: number; // position in the tools array
  cardRef: (element: HTMLDivElement | null) => void;
}

const ToolCard: React.FC<ToolCardProps> = ({ tool, index, cardRef }) => {
  const pos = positions[index] ?? positions[0];
  const style = {
    "--x": pos.x,
    "--y": pos.y,
    "--r": pos.r,
    "--s": pos.s,
    "--sg": pos.sg,
    "--d": pos.d,
    "--z": pos.z,
    "--k": 0, // default scroll‑linked value, overridden by hook
  } as React.CSSProperties;

  return (
    <div className="tool-card" ref={cardRef} style={style}>
      <ToolArt tool={tool} />
    </div>
  );
};

export default ToolCard;
