import { create } from 'zustand'

type Coordinates = {
  lat: number
  lon: number
  alt?: number
}

type StoreState = {
  observerPosition: Coordinates | null
  setObserverPosition: (position: Coordinates) => void
  selectedFlight: any | null
  setSelectedFlight: (flight: any) => void
  mode: 'airplane' | 'satellite' | 'spatial' | null
  setMode: (mode: 'airplane' | 'satellite' | 'spatial' | null) => void
}

export const useStore = create<StoreState>((set) => ({
  observerPosition: null,
  setObserverPosition: (position) => set({ observerPosition: position }),
  selectedFlight: null,
  setSelectedFlight: (flight) => set({ selectedFlight: flight }),
  mode: null,
  setMode: (mode) => set({ mode: mode })
}))