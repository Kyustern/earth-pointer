import { useState, useEffect } from 'react'
import * as THREE from 'three'
import { useStore } from '../store/useStore'

export const ConnectionLine = () => {
  const [line, setLine] = useState<THREE.Line | null>(null)
  const observerPosition = useStore(state => state.observerPosition)
  const selectedFlight = useStore(state => state.selectedFlight)

  useEffect(() => {
    if (observerPosition && selectedFlight) {
      // Convert observer GPS to 3D position
      const earthRadius = 5
      const obsLatRad = THREE.MathUtils.degToRad(observerPosition.lat)
      const obsLonRad = THREE.MathUtils.degToRad(observerPosition.lon)
      
      const obsX = earthRadius * Math.cos(obsLatRad) * Math.sin(obsLonRad)
      const obsY = earthRadius * Math.sin(obsLatRad)
      const obsZ = earthRadius * Math.cos(obsLatRad) * Math.cos(obsLonRad)
      
      // Convert flight GPS to 3D position with altitude
      const flightLatRad = THREE.MathUtils.degToRad(selectedFlight.lat)
      const flightLonRad = THREE.MathUtils.degToRad(selectedFlight.lon)
      const altitudeScale = 0.1
      const altitudeOffset = selectedFlight.alt * altitudeScale
      
      const flightX = (earthRadius + altitudeOffset) * Math.cos(flightLatRad) * Math.sin(flightLonRad)
      const flightY = (earthRadius + altitudeOffset) * Math.sin(flightLatRad)
      const flightZ = (earthRadius + altitudeOffset) * Math.cos(flightLatRad) * Math.cos(flightLonRad)
      
      // Create line geometry
      const points = [
        new THREE.Vector3(obsX, obsY, obsZ),
        new THREE.Vector3(flightX, flightY, flightZ)
      ]
      
      const geometry = new THREE.BufferGeometry().setFromPoints(points)
      const material = new THREE.LineBasicMaterial({ color: 0xffff00, linewidth: 2 })
      const newLine = new THREE.Line(geometry, material)
      
      setLine(newLine)
    } else {
      setLine(null)
    }
  }, [observerPosition, selectedFlight])

  if (!line) return null

  return <primitive object={line} />
}