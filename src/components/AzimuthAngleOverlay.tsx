import { useMemo } from 'react'
import * as THREE from 'three'
import { useStore } from '../store/useStore'
import { gpsToScenePosition } from '../utilities/cameraUtils'
import { kmToSceneUnits, SCENE_EARTH_RADIUS } from '../utilities/unitConversions'

const NORTH_POLE = new THREE.Vector3(0, SCENE_EARTH_RADIUS, 0)
const SEGMENTS = 48

export const AzimuthAngleOverlay = () => {
  const observerPosition = useStore(state => state.observerPosition)
  const selectedFlight = useStore(state => state.selectedFlight)

  const overlay = useMemo(() => {
    if (!observerPosition || !selectedFlight) return null

    const observerPoint = gpsToScenePosition(
      observerPosition.latitude,
      observerPosition.longitude,
      observerPosition.baro_altitude
    )
    const flightPoint = gpsToScenePosition(
      selectedFlight.latitude,
      selectedFlight.longitude,
      selectedFlight.baro_altitude
    )

    const up = observerPoint.clone().normalize()
    const north = NORTH_POLE.clone().sub(up.clone().multiplyScalar(NORTH_POLE.dot(up))).normalize()
    const east = new THREE.Vector3().crossVectors(north, up).normalize()
    const toFlight = flightPoint.clone().sub(observerPoint)
    const horizontalFlightDirection = toFlight.sub(up.clone().multiplyScalar(toFlight.dot(up))).normalize()

    const signedAzimuth = Math.atan2(
      horizontalFlightDirection.dot(east),
      horizontalFlightDirection.dot(north)
    )
    const azimuth = signedAzimuth < 0 ? signedAzimuth + Math.PI * 2 : signedAzimuth

    const radius = kmToSceneUnits(500)
    const surfaceOffset = up.clone().multiplyScalar(kmToSceneUnits(2))
    const center = observerPoint.clone().add(surfaceOffset)

    const vertices: number[] = []
    for (let index = 0; index < SEGMENTS; index += 1) {
      const startAngle = (azimuth * index) / SEGMENTS
      const endAngle = (azimuth * (index + 1)) / SEGMENTS
      const startPoint = center.clone().add(
        north.clone().multiplyScalar(Math.cos(startAngle) * radius)
          .add(east.clone().multiplyScalar(Math.sin(startAngle) * radius))
      )
      const endPoint = center.clone().add(
        north.clone().multiplyScalar(Math.cos(endAngle) * radius)
          .add(east.clone().multiplyScalar(Math.sin(endAngle) * radius))
      )

      vertices.push(center.x, center.y, center.z)
      vertices.push(startPoint.x, startPoint.y, startPoint.z)
      vertices.push(endPoint.x, endPoint.y, endPoint.z)
    }

    const sectorGeometry = new THREE.BufferGeometry()
    sectorGeometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3))
    sectorGeometry.computeVertexNormals()

    const northRayGeometry = new THREE.BufferGeometry().setFromPoints([
      center,
      center.clone().add(north.clone().multiplyScalar(radius)),
    ])
    const flightRayGeometry = new THREE.BufferGeometry().setFromPoints([
      center,
      center.clone().add(horizontalFlightDirection.clone().multiplyScalar(radius)),
    ])

    return {
      sectorGeometry,
      northRayGeometry,
      flightRayGeometry,
    }
  }, [observerPosition, selectedFlight])

  if (!overlay) return null

  return (
    <group>
      <mesh geometry={overlay.sectorGeometry}>
        <meshBasicMaterial color="#facc15" transparent opacity={0.22} side={THREE.DoubleSide} />
      </mesh>
      <line geometry={overlay.northRayGeometry}>
        <lineBasicMaterial color="#38bdf8" transparent opacity={0.8} />
      </line>
      <line geometry={overlay.flightRayGeometry}>
        <lineBasicMaterial color="#facc15" transparent opacity={0.9} />
      </line>
    </group>
  )
}
