import { useState } from 'react'
import { useStore } from '../store/useStore'
import { FlightSidebar } from './FlightSidebar'

export const Sidebar = () => {
  const [latitude, setLatitude] = useState('43.6047')
  const [longitude, setLongitude] = useState('1.4442')
  const observerPosition = useStore(state => state.observerPosition)
  const setObserverPosition = useStore(state => state.setObserverPosition)
  const setMode = useStore(state => state.setMode)
  const [isValid, setIsValid] = useState(true)


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    const lat = parseFloat(latitude)
    const lon = parseFloat(longitude)
    
    // Basic validation
    if (isNaN(lat) || isNaN(lon) || lat < -90 || lat > 90 || lon < -180 || lon > 180) {
      setIsValid(false)
      return
    }
    
    setIsValid(true)
    setObserverPosition({ lat, lon })
  }

  const handleModeSelect = (mode: 'airplane' | 'satellite' | 'spatial') => {
    setMode(mode)
  }

  return (
    <div className="fixed left-0 top-0 h-full w-80 bg-sidebar text-sidebar-foreground p-4 z-10">
      <h1 className="text-xl font-bold mb-4">EarthPointer</h1>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="latitude" className="block text-sm font-medium mb-1">
            Latitude
          </label>
          <input
            type="text"
            id="latitude"
            value={latitude}
            onChange={(e) => setLatitude(e.target.value)}
            className={`w-full px-3 py-2 border rounded-md ${!isValid ? 'border-red-500' : 'border-gray-300'}`}
            placeholder="e.g. 43.6047"
          />
        </div>
        
        <div>
          <label htmlFor="longitude" className="block text-sm font-medium mb-1">
            Longitude
          </label>
          <input
            type="text"
            id="longitude"
            value={longitude}
            onChange={(e) => setLongitude(e.target.value)}
            className={`w-full px-3 py-2 border rounded-md ${!isValid ? 'border-red-500' : 'border-gray-300'}`}
            placeholder="e.g. 1.4442"
          />
        </div>
        
        {!isValid && (
          <p className="text-red-500 text-sm">Please enter valid GPS coordinates</p>
        )}
        
        <button
          type="submit"
          className="w-full bg-sidebar-primary text-sidebar-primary-foreground py-2 px-4 rounded-md hover:bg-opacity-90 transition-colors"
        >
          Update Position
        </button>
      </form>
      
      <div className="mt-8">
        <h2 className="text-lg font-semibold mb-2">Modes</h2>
        <div className="space-y-2">
          <button
            className={`w-full py-2 px-4 rounded-md transition-colors ${observerPosition ? 'bg-sidebar-primary hover:bg-opacity-90' : 'bg-gray-400 cursor-not-allowed'}`}
            onClick={() => handleModeSelect('airplane')}
            disabled={!observerPosition}
          >
            Observer to Airplane
          </button>
          <button
            className={`w-full py-2 px-4 rounded-md transition-colors ${observerPosition ? 'bg-sidebar-primary hover:bg-opacity-90' : 'bg-gray-400 cursor-not-allowed'}`}
            onClick={() => handleModeSelect('satellite')}
            disabled={!observerPosition}
          >
            Observer to Satellite
          </button>
          <button
            className={`w-full py-2 px-4 rounded-md transition-colors ${observerPosition ? 'bg-sidebar-primary hover:bg-opacity-90' : 'bg-gray-400 cursor-not-allowed'}`}
            onClick={() => handleModeSelect('spatial')}
            disabled={!observerPosition}
          >
            Observer to Spatial Body
          </button>
        </div>
      </div>
      
      <FlightSidebar />
    </div>
  )
}