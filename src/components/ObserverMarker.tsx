import { useState, useEffect } from 'react'
import * as THREE from 'three'
import { useStore } from '../store/useStore'

export const ObserverMarker = () => {
  const [position, setPosition] = useState<THREE.Vector3>(new THREE.Vector3())
  const observerPosition = useStore(state => state.observerPosition)

  useEffect(() => {
    if (observerPosition) {
      // Convert GPS coordinates to 3D position on sphere
      const radius = 5
      const latRad = THREE.MathUtils.degToRad(observerPosition.lat)
      const lonRad = THREE.MathUtils.degToRad(observerPosition.lon)
      
      const x = radius * Math.cos(latRad) * Math.sin(lonRad)
      const y = radius * Math.sin(latRad)
      const z = radius * Math.cos(latRad) * Math.cos(lonRad)
      
      setPosition(new THREE.Vector3(x, y, z))
    }
  }, [observerPosition])

  if (!observerPosition) return null

  return (
    <mesh position={position}>
      <sphereGeometry args={[0.1, 16, 16]} />
      <meshBasicMaterial color="blue" />
    </mesh>
  )
}