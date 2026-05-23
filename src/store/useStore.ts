import { create } from 'zustand'
import { State } from '../scripts/pull-airplanes'

// type Coordinates = {
//   lat: number
//   lon: number
//   baro_alt: number
// }

type Coordinates = Pick<State, "baro_altitude" | "latitude" |"longitude">

type StoreState = {
  observerPosition: Coordinates | null
  setObserverPosition: (position: Coordinates) => void
  selectedFlight: State | null
  setSelectedFlight: (flight: State) => void
  selectionMode: 'airplane' | 'satellite' | 'spatial' | null
  setSelectionMode: (mode: 'airplane' | 'satellite' | 'spatial' | null) => void
  darkness: number
  setDarkness: (darkness: number) => void
}

export const useStore = create<StoreState>((set) => ({
  observerPosition: null,
  setObserverPosition: (position) => set({ observerPosition: position }),
  selectedFlight: null,
  setSelectedFlight: (flight) => set({ selectedFlight: flight }),
  selectionMode: null,
  setSelectionMode: (mode) => set({ selectionMode: mode }),
  darkness: 0.5,
  setDarkness: (darkness) => set({darkness})
}))