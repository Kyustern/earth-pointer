import { useMemo } from 'react'
import * as THREE from 'three'

export const EarthCities = () => {
  const cities = useMemo(() => {
    const group = new THREE.Group()
    
    // French cities with their approximate GPS coordinates
    const cityData = [
      { name: 'Toulouse', lat: 43.6047, lon: 1.4442 },
      { name: 'Montauban', lat: 44.0167, lon: 1.3500 },
      { name: 'Pau', lat: 43.3000, lon: -0.3667 },
      { name: 'Royan', lat: 45.6267, lon: -1.0200 },
      { name: 'Paris', lat: 48.8566, lon: 2.3522 },
      { name: 'Lyon', lat: 45.7640, lon: 4.8357 },
      { name: 'Marseille', lat: 43.2965, lon: 5.3698 },
      { name: 'Bordeaux', lat: 44.8378, lon: -0.5792 }
    ]
    
    cityData.forEach(city => {
      // Convert GPS coordinates to 3D position on sphere
      const radius = 5
      const latRad = THREE.MathUtils.degToRad(city.lat)
      const lonRad = THREE.MathUtils.degToRad(city.lon)
      
      const x = radius * Math.cos(latRad) * Math.sin(lonRad)
      const y = radius * Math.sin(latRad)
      const z = radius * Math.cos(latRad) * Math.cos(lonRad)
      
      // Create city marker (small sphere)
      const cityMarker = new THREE.Mesh(
        new THREE.SphereGeometry(0.05, 16, 16),
        new THREE.MeshBasicMaterial({ color: 0xff0000 })
      )
      cityMarker.position.set(x, y, z)
      group.add(cityMarker)
      
      // Add city name label (simplified - in a real app you'd use HTML overlay or sprite)
      console.log(`City ${city.name} at:`, { x, y, z })
    })
    
    return group
  }, [])
  
  return <primitive object={cities} />
}