import type { CoordinatesViewModel } from "@/presentation/viewmodels/quest/coordinates.viewmodel";

export interface MapFramePinViewModel {
  id?: string;
  coordinates: CoordinatesViewModel;
  label?: string | null;
}
