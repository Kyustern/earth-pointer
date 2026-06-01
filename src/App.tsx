import { Sidebar } from './components/layout/Sidebar'
import { MainScene } from './components/layout/MainScene'
import { useEffect, useState } from 'react'
import { useStore } from '@/store/useStore'
import { Flights } from './scripts/scrap-airplane'

function App() {
  const setFlights = useStore(state => state.setFlights)
  const [isLoading, setIsLoading] = useState(false)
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
        
        const data: Flights = await response.json()
        
        // Transform the data to match our expected format
        // const transformedFlights = Object.values(data).map((flight: State) => ({
        //   ...flight,
        //   id: flight.callsign.trim()
        // }))
        
        setFlights(data)
        setIsLoading(false)
      } catch (err) {
        console.error('Error fetching flights:', err)
        setIsLoading(false)
      }
    }
    
    fetchFlights()
  }, [setFlights])

  return (
    <div className="grid grid-cols-[10%_90%]">
      <Sidebar />
      <MainScene />
    </div>
  )
}

export default App