export const CircuitBoardDirectionDestination = {
  circuitBoard: "circuitBoard",
} as const;

export type CircuitBoardDirectionDestination =
  (typeof CircuitBoardDirectionDestination)[keyof typeof CircuitBoardDirectionDestination];
