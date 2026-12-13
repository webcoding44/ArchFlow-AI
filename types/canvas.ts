import type { Node, Edge } from "@xyflow/react"

export const NODE_SHAPES = [
  "rectangle",
  "diamond",
  "circle",
  "pill",
  "cylinder",
  "hexagon",
] as const

export type NodeShape = (typeof NODE_SHAPES)[number]

export const NODE_COLORS = [
  { fill: "#18253A", text: "#E6EEF8" },
  { fill: "#102B45", text: "#78C8FF" },
  { fill: "#2C2345", text: "#C3B7FF" },
  { fill: "#382A18", text: "#FFC978" },
  { fill: "#3A2028", text: "#FF9CA8" },
  { fill: "#3B2035", text: "#FFA4D4" },
  { fill: "#173528", text: "#87E4B4" },
  { fill: "#15343A", text: "#73DED8" },
] as const

export const SHAPE_DEFAULTS: Record<NodeShape, { width: number; height: number }> = {
  rectangle: { width: 160, height: 80 },
  diamond: { width: 160, height: 120 },
  circle: { width: 100, height: 100 },
  pill: { width: 160, height: 72 },
  cylinder: { width: 120, height: 100 },
  hexagon: { width: 140, height: 120 },
}

export interface CanvasNodeData extends Record<string, unknown> {
  label: string
  color?: string
  textColor?: string
  shape?: NodeShape
}

export interface CanvasEdgeData extends Record<string, unknown> {
  label?: string
}

export type CanvasNode = Node<CanvasNodeData, "canvasNode">
export type CanvasEdge = Edge<CanvasEdgeData, "canvasEdge">
