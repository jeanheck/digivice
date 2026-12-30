import { ImageCatalog } from "@/ui/catalogs/image.catalog";
import { SearchItemConverter } from "@/presentation/presenters/converter/search-item.converter";
import { MapService } from "@/presentation/services/map.service";
import { CircuitBoardRoutesRepository } from "@/presentation/repositories/circuit-board-routes.repository";
import type { CircuitBoardRouteRaw } from "@/presentation/repositories/tables/raws/circuit-board/circuit-board-route.raw";
import type { SearchItemViewModel } from "@/presentation/viewmodels/search/search-item.viewmodel";
import type { MapFrameSlideViewModel } from "@/presentation/viewmodels/map-frame/map-frame-slide.viewmodel";
import type { CircuitBoardDiagramViewModel } from "@/presentation/viewmodels/circuit-board/circuit-board-diagram.viewmodel";
import type { CircuitBoardHoleViewModel } from "@/presentation/viewmodels/circuit-board/circuit-board-hole.viewmodel";
import type {
  CircuitBoardModalMode,
  CircuitBoardModalViewModel,
} from "@/presentation/viewmodels/circuit-board/circuit-board-modal.viewmodel";
import type { CircuitBoardPlayerLocationViewModel } from "@/presentation/viewmodels/circuit-board/circuit-board-player-location.viewmodel";
import type { Player } from "@/state/models";
import type { MobiusDesertSpecialAreaTheme } from "@/shared/types/mobius-desert-special-area-theme.type";

type Translate = (key: string) => string;

export class CircuitBoardModalPresenter {
  public static isInsideCircuitBoard(mapId: string): boolean {
    return MapService.getThemeByMapId(mapId) === "circuitBoard";
  }

  public static resolvePlayerLocation(
    player: Player,
    lastLocation: CircuitBoardPlayerLocationViewModel | null,
  ): CircuitBoardPlayerLocationViewModel {
    if (lastLocation !== null && MapService.getThemeByMapId(player.mapId) === "previousMap") {
      return lastLocation;
    }

    return {
      mapId: player.mapId,
      mapVariant: player.mapVariant,
      seabedRoute: player.seabedRoute,
    };
  }

  public static getEntryAreaTheme(surfaceMapId: string): MobiusDesertSpecialAreaTheme {
    const theme = MapService.getThemeByMapId(surfaceMapId);

    if (theme === "asuka") {
      return "asuka";
    }

    if (theme === "amaterasu") {
      return "amaterasu";
    }

    return "other";
  }

  public static getSearchItems(
    translateMap: (mapId: string) => string,
    translate: Translate,
  ): SearchItemViewModel[] {
    const surfaceMapIds = new Set<string>();
    const items: SearchItemViewModel[] = [];

    for (const route of CircuitBoardRoutesRepository.getAll()) {
      items.push({
        id: route.id,
        name: translate(route.labelKey),
        kind: "location",
        kindLabelKey: "circuitBoard.searchKind.route",
      });

      for (const entry of route.entries) {
        surfaceMapIds.add(entry.surfaceMapId);
      }
    }

    for (const mapId of [...surfaceMapIds].sort((left, right) => {
      return translateMap(left).localeCompare(translateMap(right));
    })) {
      const sector = MapService.getSectorByMapId(mapId);
      const sectorName =
        sector !== null ? translate(MapService.getSectorLabelKey(sector)) : null;
      const serverName = translate(MapService.getServerLabelKeyByMapId(mapId));

      const locationItem = SearchItemConverter.convertLocation(
        mapId,
        translateMap(mapId),
        sectorName,
        serverName,
      );

      if (sectorName !== null) {
        locationItem.searchTerms = [sectorName];
      }

      items.push(locationItem);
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
    const holes = this.getHolesForSurfaceMap(surfaceOrCircuitMapId, translate);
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
        ? CircuitBoardRoutesRepository.getById(selectedHole.routeId)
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
    selectedCellMapId: string | null,
    translateMap: (mapId: string) => string,
    translate: Translate,
  ): CircuitBoardModalViewModel {
    const route = CircuitBoardRoutesRepository.getById(routeId);
    if (route === undefined) {
      return this.emptyView("searchRoute", "circuitBoard.routeNotFound");
    }

    const inside = this.isInsideCircuitBoard(playerMapId);
    const currentCellId = inside
      ? this.resolveCurrentCellId(route, playerMapId, playerMapVariant, playerSeabedRoute)
      : null;
    const previewMapId = selectedCellMapId ?? (inside ? playerMapId : null);

    return {
      mode: "searchRoute",
      leftMapSlide: null,
      leftDiagram: this.buildDiagram(route, currentCellId, translateMap, translate),
      rightMapSlide: previewMapId !== null ? this.buildMapSlide(previewMapId, []) : null,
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
    const holes = this.getHolesForSurfaceMap(mapId, translate);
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
        ? CircuitBoardRoutesRepository.getById(selectedHole.routeId)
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
        ? CircuitBoardRoutesRepository.getByRouteValue(seabedRoute)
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
    translate: Translate,
  ): CircuitBoardHoleViewModel[] {
    return CircuitBoardRoutesRepository.getEntriesForSurfaceMap(surfaceMapId).map(
      ({ route, entry }) => {
        return {
          entryId: entry.id,
          routeId: route.id,
          routeValue: route.routeValue,
          surfaceMapId: entry.surfaceMapId,
          label: translate(route.labelKey),
          pin: { x: entry.pin.x, y: entry.pin.y },
        };
      },
    );
  }

  private static resolveSelectedEntryId(
    holes: CircuitBoardHoleViewModel[],
    selectedEntryId: string | null,
  ): string | null {
    const firstHole = holes[0];
    if (firstHole === undefined) {
      return null;
    }

    if (holes.length === 1) {
      return firstHole.entryId;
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
    const diagramCellSizePx = 64;
    const diagramCellHalfPx = diagramCellSizePx / 2;
    const diagramEdgePaddingPx = 8;

    const cellNodes = route.cells.map((cell) => {
      return {
        id: cell.id,
        kind: "cell" as const,
        label: "",
        targetMapId: cell.mapId,
        x: cell.x,
        y: cell.y,
        isCurrent: currentCellId === cell.id,
        areaTheme: null,
      };
    });

    const entryNodes = route.entries.map((entry) => {
      return {
        id: entry.id,
        kind: "entry" as const,
        label: translateMap(entry.surfaceMapId),
        targetMapId: entry.surfaceMapId,
        x: entry.x,
        y: entry.y,
        isCurrent: false,
        areaTheme: this.getEntryAreaTheme(entry.surfaceMapId),
      };
    });

    const nodes = [...cellNodes, ...entryNodes];
    const minX = Math.min(...nodes.map((node) => node.x));
    const maxX = Math.max(...nodes.map((node) => node.x));
    const minY = Math.min(...nodes.map((node) => node.y));
    const maxY = Math.max(...nodes.map((node) => node.y));
    const offsetX = minX - diagramCellHalfPx - diagramEdgePaddingPx;
    const offsetY = minY - diagramCellHalfPx - diagramEdgePaddingPx;

    const normalizedNodes = nodes.map((node) => {
      return {
        ...node,
        x: node.x - offsetX,
        y: node.y - offsetY,
      };
    });

    const nodesById = new Map(
      normalizedNodes.map((node) => {
        return [node.id, { x: node.x, y: node.y }];
      }),
    );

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
      width: maxX - minX + diagramCellSizePx + diagramEdgePaddingPx * 2,
      height: maxY - minY + diagramCellSizePx + diagramEdgePaddingPx * 2,
      nodes: normalizedNodes,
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
    return CircuitBoardRoutesRepository.getAll().find((route) => {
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
