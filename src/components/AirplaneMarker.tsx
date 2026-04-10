import { useState, useEffect } from 'react'
import * as THREE from 'three'
import { useStore } from '../store/useStore'

export const AirplaneMarker = () => {
  const [position, setPosition] = useState<THREE.Vector3>(new THREE.Vector3())
  const selectedFlight = useStore(state => state.selectedFlight)

  useEffect(() => {
    if (selectedFlight) {
      // Convert GPS coordinates to 3D position on sphere with altitude
      const earthRadius = 5
      const altitudeScale = 0.1 // Scale factor for altitude visualization
      
      const latRad = THREE.MathUtils.degToRad(selectedFlight.lat)
      const lonRad = THREE.MathUtils.degToRad(selectedFlight.lon)
      
      // Calculate position on earth surface
      const surfaceX = earthRadius * Math.cos(latRad) * Math.sin(lonRad)
      const surfaceY = earthRadius * Math.sin(latRad)
      const surfaceZ = earthRadius * Math.cos(latRad) * Math.cos(lonRad)
      
      // Add altitude (scaled for visualization)
      const altitudeOffset = selectedFlight.alt * altitudeScale
      const x = surfaceX + altitudeOffset * Math.cos(latRad) * Math.sin(lonRad)
      const y = surfaceY + altitudeOffset * Math.sin(latRad)
      const z = surfaceZ + altitudeOffset * Math.cos(latRad) * Math.cos(lonRad)
      
      setPosition(new THREE.Vector3(x, y, z))
    }
  }, [selectedFlight])

  if (!selectedFlight) return null

  return (
    <mesh position={position}>
      <coneGeometry args={[0.1, 0.3, 32]} />
      <meshStandardMaterial color="green" />
    </mesh>
  )
}