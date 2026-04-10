import { useState, useEffect, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Stars } from '@react-three/drei'
import * as THREE from 'three'
import { EarthGrid } from './components/EarthGrid'
import { EarthContinents } from './components/EarthContinents'
import { EarthCities } from './components/EarthCities'
import { ObserverMarker } from './components/ObserverMarker'
import { SpinningEarth } from './components/SpinningEarth'
import { Sidebar } from './components/Sidebar'
import { AirplaneMarker } from './components/AirplaneMarker'
import { ConnectionLine } from './components/ConnectionLine'
import { useStore } from './store/useStore'

function App() {
  const [count, setCount] = useState(0)
  const setObserverPosition = useStore(state => state.setObserverPosition)
  const controlsRef = useRef<any>(null)

  // Set default position to Toulouse
  useEffect(() => {
    setObserverPosition({ lat: 43.6047, lon: 1.4442 })
  }, [setObserverPosition])

  // Auto-zoom to observer position
  useEffect(() => {
    if (controlsRef.current) {
      const timer = setTimeout(() => {
        controlsRef.current.target.set(0, 0, 0)
        controlsRef.current.update()
      }, 1000)
      return () => clearTimeout(timer)
    }
  }, [controlsRef])

  return (
    <div className="w-screen h-screen">
      <Sidebar />
      <div className="ml-80 w-[calc(100%-20rem)] h-full">
        <Canvas camera={{ position: [0, 0, 10], fov: 75 }} onCreated={({ gl }) => {
          gl.setAnimationLoop(null)
          const animate = () => {
            controlsRef.current?.update()
            requestAnimationFrame(animate)
          }
          animate()
        }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} />
          <SpinningEarth>
            <mesh>
              <sphereGeometry args={[5, 32, 32]} />
              <meshStandardMaterial color="lightgrey" />
            </mesh>
            <EarthGrid />
            <EarthContinents />
            <EarthCities />
            <ObserverMarker />
            <AirplaneMarker />
            <ConnectionLine />
          </SpinningEarth>
          <OrbitControls 
            ref={controlsRef}
            enableDamping 
            dampingFactor={0.25}
            minDistance={8}
            maxDistance={20}
          />
          <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        </Canvas>
      </div>
    </div>
  )
}

export default App