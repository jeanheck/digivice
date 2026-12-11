import { ImageCatalog } from "@/ui/catalogs/image.catalog";
import { MapService } from "@/presentation/services/map.service";
import { CircuitBoardRoutesMockRepository } from "@/presentation/repositories/circuit-board-routes-mock.repository";
import type { CircuitBoardRouteRaw } from "@/presentation/repositories/tables/raws/circuit-board/circuit-board-route.mock.raw";
import type { SearchItemViewModel } from "@/presentation/viewmodels/search/search-item.viewmodel";
import type { MapFrameSlideViewModel } from "@/presentation/viewmodels/map-frame/map-frame-slide.viewmodel";
import type { CircuitBoardDiagramViewModel } from "@/presentation/viewmodels/circuit-board/circuit-board-diagram.viewmodel";
import type { CircuitBoardHoleViewModel } from "@/presentation/viewmodels/circuit-board/circuit-board-hole.viewmodel";
import type {
  CircuitBoardModalMode,
  CircuitBoardModalViewModel,
} from "@/presentation/viewmodels/circuit-board/circuit-board-modal.viewmodel";

type Translate = (key: string) => string;

export class CircuitBoardModalPresenter {
  public static isInsideCircuitBoard(mapId: string): boolean {
    return MapService.getThemeByMapId(mapId) === "circuitBoard";
  }

  public static getSearchItems(
    translateMap: (mapId: string) => string,
    translate: Translate,
  ): SearchItemViewModel[] {
    const mapIds = new Set<string>();
    const items: SearchItemViewModel[] = [];

    for (const route of CircuitBoardRoutesMockRepository.getAll()) {
      items.push({
        id: route.id,
        name: translate(route.labelKey),
        kind: "location",
        kindLabelKey: "circuitBoard.searchKind.route",
      });

      for (const entry of route.entries) {
        mapIds.add(entry.surfaceMapId);
      }
      for (const cell of route.cells) {
        mapIds.add(cell.mapId);
      }
    }

    for (const mapId of [...mapIds].sort((left, right) => {
      return translateMap(left).localeCompare(translateMap(right));
    })) {
      items.push({
        id: mapId,
        name: translateMap(mapId),
        kind: "location",
        kindLabelKey: "circuitBoard.searchKind.map",
      });
    }

    return items;
  }

  public static resolveOpenMode(mapId: string): CircuitBoardModalMode {
    return this.isInsideCircuitBoard(mapId) ? "inside" : "outside";
  }

  public static getDefaultViewModel(
    mapId: string,
    mapVariant: number | null,
    seabedRoute: number | null,
    selectedEntryId: string | null,
    translateMap: (mapId: string) => string,
    translate: Translate,
  ): CircuitBoardModalViewModel {
    if (this.isInsideCircuitBoard(mapId)) {
      return this.getInsideViewModel(
        mapId,
        mapVariant,
        seabedRoute,
        translateMap,
        translate,
      );
    }

    return this.getOutsideViewModel(mapId, selectedEntryId, translateMap, translate);
  }

  public static getSearchMapViewModel(
    surfaceOrCircuitMapId: string,
    playerMapId: string,
    playerMapVariant: number | null,
    playerSeabedRoute: number | null,
    selectedEntryId: string | null,
    translateMap: (mapId: string) => string,
    translate: Translate,
  ): CircuitBoardModalViewModel {
    const holes = this.getHolesForSurfaceMap(surfaceOrCircuitMapId, translateMap, translate);
    const leftMapSlide = this.buildMapSlide(surfaceOrCircuitMapId, holes);

    if (holes.length === 0) {
      const routeForCircuitTile = this.findRouteContainingCircuitTile(
        surfaceOrCircuitMapId,
        playerMapVariant,
      );
      if (routeForCircuitTile !== undefined) {
        return {
          mode: "searchMap",
          leftMapSlide,
          leftDiagram: null,
          rightMapSlide: null,
          rightDiagram: this.buildDiagram(
            routeForCircuitTile,
            this.resolveCurrentCellId(
              routeForCircuitTile,
              playerMapId,
              playerMapVariant,
              playerSeabedRoute,
            ),
            translateMap,
            translate,
          ),
          holes: [],
          rightMessageKey: null,
          selectedEntryId: null,
        };
      }

      return {
        mode: "searchMap",
        leftMapSlide,
        leftDiagram: null,
        rightMapSlide: null,
        rightDiagram: null,
        holes: [],
        rightMessageKey: "circuitBoard.noEntryFromHere",
        selectedEntryId: null,
      };
    }

    const effectiveEntryId = this.resolveSelectedEntryId(holes, selectedEntryId);
    const selectedHole = holes.find((hole) => {
      return hole.entryId === effectiveEntryId;
    });
    const route =
      selectedHole !== undefined
        ? CircuitBoardRoutesMockRepository.getById(selectedHole.routeId)
        : undefined;

    return {
      mode: "searchMap",
      leftMapSlide,
      leftDiagram: null,
      rightMapSlide: null,
      rightDiagram:
        route !== undefined
          ? this.buildDiagram(route, null, translateMap, translate)
          : null,
      holes,
      rightMessageKey: null,
      selectedEntryId: effectiveEntryId,
    };
  }

  public static getSearchRouteViewModel(
    routeId: string,
    playerMapId: string,
    playerMapVariant: number | null,
    playerSeabedRoute: number | null,
    translateMap: (mapId: string) => string,
    translate: Translate,
  ): CircuitBoardModalViewModel {
    const route = CircuitBoardRoutesMockRepository.getById(routeId);
    if (route === undefined) {
      return this.emptyView("searchRoute", "circuitBoard.routeNotFound");
    }

    const inside = this.isInsideCircuitBoard(playerMapId);
    const currentCellId = inside
      ? this.resolveCurrentCellId(route, playerMapId, playerMapVariant, playerSeabedRoute)
      : null;

    return {
      mode: "searchRoute",
      leftMapSlide: null,
      leftDiagram: this.buildDiagram(route, currentCellId, translateMap, translate),
      rightMapSlide: inside ? this.buildMapSlide(playerMapId, []) : null,
      rightDiagram: null,
      holes: [],
      rightMessageKey: null,
      selectedEntryId: null,
    };
  }

  private static getOutsideViewModel(
    mapId: string,
    selectedEntryId: string | null,
    translateMap: (mapId: string) => string,
    translate: Translate,
  ): CircuitBoardModalViewModel {
    const holes = this.getHolesForSurfaceMap(mapId, translateMap, translate);
    const leftMapSlide = this.buildMapSlide(mapId, holes);

    if (holes.length === 0) {
      return {
        mode: "outside",
        leftMapSlide,
        leftDiagram: null,
        rightMapSlide: null,
        rightDiagram: null,
        holes: [],
        rightMessageKey: "circuitBoard.noEntryFromHere",
        selectedEntryId: null,
      };
    }

    const effectiveEntryId = this.resolveSelectedEntryId(holes, selectedEntryId);
    const selectedHole = holes.find((hole) => {
      return hole.entryId === effectiveEntryId;
    });
    const route =
      selectedHole !== undefined
        ? CircuitBoardRoutesMockRepository.getById(selectedHole.routeId)
        : undefined;

    return {
      mode: "outside",
      leftMapSlide,
      leftDiagram: null,
      rightMapSlide: null,
      rightDiagram:
        holes.length === 1 || selectedHole !== undefined
          ? route !== undefined
            ? this.buildDiagram(route, null, translateMap, translate)
            : null
          : null,
      holes,
      rightMessageKey: null,
      selectedEntryId: effectiveEntryId,
    };
  }

  private static getInsideViewModel(
    mapId: string,
    mapVariant: number | null,
    seabedRoute: number | null,
    translateMap: (mapId: string) => string,
    translate: Translate,
  ): CircuitBoardModalViewModel {
    const route =
      seabedRoute !== null
        ? CircuitBoardRoutesMockRepository.getByRouteValue(seabedRoute)
        : this.findRouteContainingCircuitTile(mapId, mapVariant);

    if (route === undefined) {
      return {
        mode: "inside",
        leftMapSlide: null,
        leftDiagram: null,
        rightMapSlide: this.buildMapSlide(mapId, []),
        rightDiagram: null,
        holes: [],
        rightMessageKey: "circuitBoard.routeNotFound",
        selectedEntryId: null,
      };
    }

    const currentCellId = this.resolveCurrentCellId(route, mapId, mapVariant, seabedRoute);

    return {
      mode: "inside",
      leftMapSlide: null,
      leftDiagram: this.buildDiagram(route, currentCellId, translateMap, translate),
      rightMapSlide: this.buildMapSlide(mapId, []),
      rightDiagram: null,
      holes: [],
      rightMessageKey: null,
      selectedEntryId: null,
    };
  }

  private static getHolesForSurfaceMap(
    surfaceMapId: string,
    translateMap: (mapId: string) => string,
    translate: Translate,
  ): CircuitBoardHoleViewModel[] {
    return CircuitBoardRoutesMockRepository.getEntriesForSurfaceMap(surfaceMapId).map(
      ({ route, entry }) => {
        const base = translateMap(entry.surfaceMapId);
        const hint =
          entry.hintKey !== undefined ? ` (${translate(entry.hintKey)})` : "";

        return {
          entryId: entry.id,
          routeId: route.id,
          routeValue: route.routeValue,
          surfaceMapId: entry.surfaceMapId,
          label: `${base}${hint}`,
          pin: { x: entry.pin.x, y: entry.pin.y },
        };
      },
    );
  }

  private static resolveSelectedEntryId(
    holes: CircuitBoardHoleViewModel[],
    selectedEntryId: string | null,
  ): string | null {
    if (holes.length === 0) {
      return null;
    }

    if (holes.length === 1) {
      return holes[0].entryId;
    }

    if (
      selectedEntryId !== null &&
      holes.some((hole) => {
        return hole.entryId === selectedEntryId;
      })
    ) {
      return selectedEntryId;
    }

    return null;
  }

  private static buildMapSlide(
    mapId: string,
    holes: CircuitBoardHoleViewModel[],
  ): MapFrameSlideViewModel {
    const imageName = MapService.getImageNameByMapId(mapId);

    return {
      imageUrl: ImageCatalog.getLocationImageUrl(imageName),
      pins: holes.map((hole) => {
        return {
          id: hole.entryId,
          coordinates: { x: hole.pin.x, y: hole.pin.y },
          label: hole.label,
        };
      }),
    };
  }

  private static buildDiagram(
    route: CircuitBoardRouteRaw,
    currentCellId: string | null,
    translateMap: (mapId: string) => string,
    translate: Translate,
  ): CircuitBoardDiagramViewModel {
    const nodesById = new Map<string, { x: number; y: number }>();
    let maxX = 0;
    let maxY = 0;

    const cellNodes = route.cells.map((cell) => {
      nodesById.set(cell.id, { x: cell.x, y: cell.y });
      maxX = Math.max(maxX, cell.x);
      maxY = Math.max(maxY, cell.y);
      return {
        id: cell.id,
        kind: "cell" as const,
        label: cell.label ?? cell.mapId,
        x: cell.x,
        y: cell.y,
        isCurrent: currentCellId === cell.id,
      };
    });

    const entryNodes = route.entries.map((entry) => {
      nodesById.set(entry.id, { x: entry.x, y: entry.y });
      maxX = Math.max(maxX, entry.x);
      maxY = Math.max(maxY, entry.y);
      const base = translateMap(entry.surfaceMapId);
      const hint = entry.hintKey !== undefined ? ` (${translate(entry.hintKey)})` : "";
      return {
        id: entry.id,
        kind: "entry" as const,
        label: `${base}${hint}`,
        x: entry.x,
        y: entry.y,
        isCurrent: false,
      };
    });

    const edges = route.edges.flatMap((edge, index) => {
      const fromNode = nodesById.get(edge.from);
      const toNode = nodesById.get(edge.to);
      if (fromNode === undefined || toNode === undefined) {
        return [];
      }
      return [
        {
          id: `${route.id}-e${index}`,
          x1: fromNode.x,
          y1: fromNode.y,
          x2: toNode.x,
          y2: toNode.y,
        },
      ];
    });

    return {
      routeId: route.id,
      routeLabel: translate(route.labelKey),
      width: maxX + 110,
      height: maxY + 110,
      nodes: [...cellNodes, ...entryNodes],
      edges,
    };
  }

  private static resolveCurrentCellId(
    route: CircuitBoardRouteRaw,
    mapId: string,
    mapVariant: number | null,
    seabedRoute: number | null,
  ): string | null {
    if (seabedRoute !== null && route.routeValue !== seabedRoute) {
      return null;
    }

    const match = route.cells.find((cell) => {
      if (cell.mapId !== mapId) {
        return false;
      }
      if (mapVariant === null) {
        return true;
      }
      return cell.mapVariant === mapVariant;
    });

    return match?.id ?? null;
  }

  private static findRouteContainingCircuitTile(
    mapId: string,
    mapVariant: number | null,
  ): CircuitBoardRouteRaw | undefined {
    return CircuitBoardRoutesMockRepository.getAll().find((route) => {
      return route.cells.some((cell) => {
        if (cell.mapId !== mapId) {
          return false;
        }
        if (mapVariant === null) {
          return true;
        }
        return cell.mapVariant === mapVariant;
      });
    });
  }

  private static emptyView(
    mode: CircuitBoardModalMode,
    messageKey: string,
  ): CircuitBoardModalViewModel {
    return {
      mode,
      leftMapSlide: null,
      leftDiagram: null,
      rightMapSlide: null,
      rightDiagram: null,
      holes: [],
      rightMessageKey: messageKey,
      selectedEntryId: null,
    };
  }
}
