import { Tool } from "@/types/tool";

/**
 * Tool data – matches the 7 cards shown in the reference.
 * The fields are minimal: `name` for display, `gradientClass` for the
 * text gradient, and an optional `color` used by the card SVG.
 */
export const tools: Tool[] = [
  { name: "TypeScript", gradientClass: "c1", color: "#3178c6" },
  { name: "JavaScript", gradientClass: "c2", color: "#1a1405" },
  { name: "Python", gradientClass: "c3", color: "#101820" },
  { name: "FastAPI", gradientClass: "c4", color: "#009688" },
  { name: "Node.js", gradientClass: "c1", color: "#0e2a1a" },
  { name: "PostgreSQL", gradientClass: "c2", color: "#336791" },
  { name: "React", gradientClass: "c3", color: "#0b1e26" },
];
