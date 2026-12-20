import type { MapFrameSlideViewModel } from "@/presentation/viewmodels/map-frame/map-frame-slide.viewmodel";
import type { CircuitBoardDiagramViewModel } from "@/presentation/viewmodels/circuit-board/circuit-board-diagram.viewmodel";
import type { CircuitBoardHoleViewModel } from "@/presentation/viewmodels/circuit-board/circuit-board-hole.viewmodel";

export type CircuitBoardModalMode = "outside" | "inside" | "searchMap" | "searchRoute";

export interface CircuitBoardModalViewModel {
  mode: CircuitBoardModalMode;
  leftMapSlide: MapFrameSlideViewModel | null;
  leftDiagram: CircuitBoardDiagramViewModel | null;
  rightMapSlide: MapFrameSlideViewModel | null;
  rightDiagram: CircuitBoardDiagramViewModel | null;
  holes: CircuitBoardHoleViewModel[];
  rightMessageKey: string | null;
  selectedEntryId: string | null;
}
