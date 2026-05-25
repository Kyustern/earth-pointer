import { useState, useEffect, useMemo } from 'react'
import * as THREE from 'three'
import {Vector3} from '@react-three/fiber'
import { useStore } from '../store/useStore'
import { kmToSceneUnits, metersToSceneUnits } from '../utilities/unitConversions'
import { feetToKm } from '../utilities/conversions'

export const AirplaneMarker = () => {
  // const [position, setPosition] = useState<THREE.Vector3>(new THREE.Vector3())
  const selectedFlight = useStore(state => state.selectedFlight)

  const position = useMemo(() => {
    if (selectedFlight) {
      // Convert GPS coordinates to 3D position on sphere with altitude
      const earthRadius = 5
      const altitudeScale = 1 // Scale factor for altitude visualization
      
      const latRad = THREE.MathUtils.degToRad(selectedFlight.latitude)
      const lonRad = THREE.MathUtils.degToRad(selectedFlight.longitude)
      
      // Calculate position on earth surface
      const surfaceX = earthRadius * Math.cos(latRad) * Math.sin(lonRad)
      const surfaceY = earthRadius * Math.sin(latRad)
      const surfaceZ = earthRadius * Math.cos(latRad) * Math.cos(lonRad)
      
      // Add altitude (scaled for visualization)
      // const altitudeOffset = selectedFlight.baro_altitude * altitudeScale
      const altitudeOffset = metersToSceneUnits(selectedFlight.baro_altitude * altitudeScale)
      const x = surfaceX + altitudeOffset * Math.cos(latRad) * Math.sin(lonRad)
      const y = surfaceY + altitudeOffset * Math.sin(latRad)
      const z = surfaceZ + altitudeOffset * Math.cos(latRad) * Math.cos(lonRad)
      
      return new THREE.Vector3(x, y, z)
    }
  }, [selectedFlight])

  if (!selectedFlight) return null

  return (
    <mesh position={position}>
      <sphereGeometry args={[kmToSceneUnits(1), 32, 32]} />
  
      <meshStandardMaterial color="green" />
    </mesh>
  )
}
