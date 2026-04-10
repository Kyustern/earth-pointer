import { useState } from 'react'
import { useStore } from '../store/useStore'

export const FlightSidebar = () => {
  const mode = useStore(state => state.mode)
  const setSelectedFlight = useStore(state => state.setSelectedFlight)
  const [isOpen, setIsOpen] = useState(true)

  // Mock flight data for European flights
  const mockFlights = [
    { id: 'AFR123', from: 'Paris', to: 'Madrid', lat: 45.8333, lon: 0.5667, alt: 10000 },
    { id: 'LUF456', from: 'Frankfurt', to: 'London', lat: 50.1167, lon: 8.6833, alt: 11000 },
    { id: 'RYR789', from: 'Barcelona', to: 'Rome', lat: 41.3833, lon: 2.1833, alt: 9500 },
    { id: 'EZY321', from: 'Amsterdam', to: 'Lisbon', lat: 52.3667, lon: 4.9, alt: 10500 },
    { id: 'BA654', from: 'Munich', to: 'Vienna', lat: 48.1333, lon: 11.5667, alt: 9800 }
  ]

  const handleFlightSelect = (flight: any) => {
    setSelectedFlight(flight)
    setIsOpen(false)
  }

  if (mode !== 'airplane' || !isOpen) return null

  return (
    <div className="fixed left-80 top-0 h-full w-64 bg-sidebar text-sidebar-foreground p-4 z-20 shadow-lg">
      <h2 className="text-lg font-semibold mb-4">Select Flight</h2>
      
      <div className="space-y-2 overflow-y-auto h-[calc(100%-4rem)]">
        {mockFlights.map((flight) => (
          <button
            key={flight.id}
            onClick={() => handleFlightSelect(flight)}
            className="w-full text-left p-2 rounded hover:bg-sidebar-accent transition-colors"
          >
            <div className="font-medium">{flight.id}</div>
            <div className="text-sm text-gray-400">{flight.from} → {flight.to}</div>
            <div className="text-xs text-gray-500">Alt: {flight.alt}m</div>
          </button>
        ))}
      </div>
      
      <button
        onClick={() => setIsOpen(false)}
        className="absolute top-4 right-4 text-xl hover:text-red-500"
      >
        ×
      </button>
    </div>
  )
}