import type { MapSector } from "@/shared/types/map-sector.type";

export type CircuitBoardDirectionServer = "asuka" | "amaterasu";

export interface CircuitBoardDirectionServerSummaryViewModel {
  server: CircuitBoardDirectionServer;
  sectors: MapSector[];
  exitIds: string[];
}

export interface CircuitBoardCellDirectionsViewModel {
  up: CircuitBoardDirectionServerSummaryViewModel[];
  down: CircuitBoardDirectionServerSummaryViewModel[];
  left: CircuitBoardDirectionServerSummaryViewModel[];
  right: CircuitBoardDirectionServerSummaryViewModel[];
}
