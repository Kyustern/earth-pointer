import { useState, useEffect } from 'react'
import { useStore } from '../store/useStore'
import { FormattedAircraftData, State } from '../scripts/pull-airplanes'

export const FlightSidebar = () => {
  const selectionMode = useStore(state => state.selectionMode)
  const setSelectionMode = useStore(state => state.setSelectionMode)
  const setSelectedFlight = useStore(state => state.setSelectedFlight)
  const [flights, setFlights] = useState<FormattedAircraftData | null>()
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Fetch flight data from assets
  useEffect(() => {
    const fetchFlights = async () => {
      try {
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 500))
        
        const response = await fetch('/src/assets/adsb_sample.json')
        if (!response.ok) {
          throw new Error('Failed to fetch flight data')
        }
        
        const data: FormattedAircraftData = await response.json()
        
        // Transform the data to match our expected format
        // const transformedFlights = Object.values(data).map((flight: State) => ({
        //   ...flight,
        //   id: flight.callsign.trim()
        // }))
        
        setFlights(data)
        setLoading(false)
      } catch (err) {
        console.error('Error fetching flights:', err)
        setError('Failed to load flight data')
        setLoading(false)
      }
    }
    
    if (selectionMode === 'airplane') fetchFlights()
  }, [selectionMode])

  const handleFlightSelect = (flight: State) => {
    setSelectedFlight(flight)
    setSelectionMode(null)
  }

  if (selectionMode !== 'airplane') return null

  if (loading) return (
        <div className="flex items-center justify-center h-[70vh]">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-sidebar-primary"></div>
          <span className="ml-2">Loading flights...</span>
        </div>
      )

        if (error) return (
        <div className="text-red-500 p-4 h-[70vh] flex items-center justify-center">
          {error}
          <button
            onClick={() => window.location.reload()}
            className="mt-2 text-sm underline hover:text-red-400"
          >
            Retry
          </button>
        </div>
      )

      if (flights) return (
    <div className="fixed left-[10%] top-0 h-full w-64 sidebar text-sidebar-foreground p-4 z-20 shadow-lg dark-theme">
      <h2 className="text-lg font-semibold mb-4">Select Flight</h2>
      
        <div className="space-y-2 overflow-y-auto h-[70vh] sidebar-accent rounded-lg p-2">
          {Object.values(flights).map((flight) => (
            <button
              key={flight.callsign}
              onClick={() => handleFlightSelect(flight)}
              className="w-full text-left p-2 rounded flight-item hover:bg-sidebar-primary hover:bg-opacity-20 transition-colors"
            >
              <div className="font-medium">{flight.callsign.trim()}</div>
              <div className="text-sm text-gray-400">{flight.latitude.toFixed(4)}°N, {flight.longitude.toFixed(4)}°E</div>
              <div className="text-xs text-gray-500">Alt: {Math.round(flight.baro_altitude)}m</div>
            </button>
          ))}
        </div>        
      
      {/* Close button */}
      <button
        onClick={() => setSelectionMode(null)}
        className="absolute top-4 right-4 accent text-sidebar-primary-foreground px-2 py-1 rounded hover:bg-opacity-80 transition-colors"
      >
        ×
      </button>
    </div>
  )
}