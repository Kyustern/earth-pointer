import { useMemo } from 'react'
import * as THREE from 'three'

export const EarthGrid = () => {
  const gridLines = useMemo(() => {
    const group = new THREE.Group()
    
    // Create latitude lines (horizontal)
    for (let lat = -80; lat <= 80; lat += 10) {
      const radius = 5 * Math.cos(THREE.MathUtils.degToRad(lat))
      const height = 5 * Math.sin(THREE.MathUtils.degToRad(lat))
      
      const points = []
      for (let lon = -180; lon <= 180; lon += 5) {
        const x = radius * Math.sin(THREE.MathUtils.degToRad(lon))
        const y = height
        const z = radius * Math.cos(THREE.MathUtils.degToRad(lon))
        points.push(new THREE.Vector3(x, y, z))
      }
      
      const geometry = new THREE.BufferGeometry().setFromPoints(points)
      const material = new THREE.LineBasicMaterial({ color: 0x888888, transparent: true, opacity: 0.6 })
      const line = new THREE.Line(geometry, material)
      group.add(line)
    }
    
    // Create longitude lines (vertical)
    for (let lon = -180; lon <= 180; lon += 10) {
      const points = []
      for (let lat = -90; lat <= 90; lat += 5) {
        const radius = 5 * Math.cos(THREE.MathUtils.degToRad(lat))
        const height = 5 * Math.sin(THREE.MathUtils.degToRad(lat))
        const x = radius * Math.sin(THREE.MathUtils.degToRad(lon))
        const y = height
        const z = radius * Math.cos(THREE.MathUtils.degToRad(lon))
        points.push(new THREE.Vector3(x, y, z))
      }
      
      const geometry = new THREE.BufferGeometry().setFromPoints(points)
      const material = new THREE.LineBasicMaterial({ color: 0x888888, transparent: true, opacity: 0.6 })
      const line = new THREE.Line(geometry, material)
      group.add(line)
    }
    
    return group
  }, [])
  
  return <primitive object={gridLines} />
}