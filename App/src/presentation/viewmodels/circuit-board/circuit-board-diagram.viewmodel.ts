export type CircuitBoardDiagramNodeKind = "cell" | "entry";

export interface CircuitBoardDiagramNodeViewModel {
  id: string;
  kind: CircuitBoardDiagramNodeKind;
  label: string;
  x: number;
  y: number;
  isCurrent: boolean;
}

export interface CircuitBoardDiagramEdgeViewModel {
  id: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export interface CircuitBoardDiagramViewModel {
  routeId: string;
  routeLabel: string;
  width: number;
  height: number;
  nodes: CircuitBoardDiagramNodeViewModel[];
  edges: CircuitBoardDiagramEdgeViewModel[];
}
