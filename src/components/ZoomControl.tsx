import { useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { Html } from "@react-three/drei";

type ZoomControlProps = {
  controlsRef: React.RefObject<any>
  zoomStep?: number
  minZoom?: number
  maxZoom?: number
}

export const ZoomControl = ({
  controlsRef,
  zoomStep = 5,
  minZoom = 2,
  maxZoom = 100
}: ZoomControlProps) => {
  const { camera } = useThree()

  const handleZoomIn = () => {
    if (controlsRef.current) {
      const currentDistance = controlsRef.current.getDistance()
      const newDistance = Math.max(minZoom, currentDistance - zoomStep)
      controlsRef.current.dollyIn(zoomStep)
      controlsRef.current.update()
    }
  }

  const handleZoomOut = () => {
    if (controlsRef.current) {
      const currentDistance = controlsRef.current.getDistance()
      const newDistance = Math.min(maxZoom, currentDistance + zoomStep)
      controlsRef.current.dollyOut(zoomStep)
      controlsRef.current.update()
    }
  }

  const handleReset = () => {
    if (controlsRef.current) {
      const defaultDistance = 10
      const currentDistance = controlsRef.current.getDistance()
      const delta = currentDistance - defaultDistance

      if (delta > 0) {
        controlsRef.current.dollyOut(-delta)
      } else {
        controlsRef.current.dollyIn(-delta)
      }
      controlsRef.current.update()
    }
  }

  return (
    <Html>
      <div className="absolute bottom-4 left-4 bg-black/70 text-white p-2 rounded flex gap-2 items-center">
        <button
          onClick={handleZoomIn}
          className="px-3 py-1 bg-blue-600 hover:bg-blue-700 rounded text-sm font-mono transition-colors"
        >
          +
        </button>
        <button
          onClick={handleZoomOut}
          className="px-3 py-1 bg-blue-600 hover:bg-blue-700 rounded text-sm font-mono transition-colors"
        >
          -
        </button>
        <button
          onClick={handleReset}
          className="px-3 py-1 bg-gray-600 hover:bg-gray-700 rounded text-sm font-mono transition-colors"
        >
          Reset
        </button>
      </div>
    </Html>
  )
}
