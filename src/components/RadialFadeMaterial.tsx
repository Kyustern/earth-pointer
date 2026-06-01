import * as THREE from 'three'
import { shaderMaterial } from '@react-three/fiber'

export interface RadialFadeMaterialProps {
  color: string | THREE.Color
  opacity?: number
  side?: THREE.Side
}

const RadialFadeMaterialImpl = shaderMaterial(
  {
    color: new THREE.Color(),
    opacity: 0.5,
  },
  `
    varying vec3 vPosition;
    void main() {
      vPosition = position;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  `
    uniform vec3 color;
    uniform float opacity;
    varying vec3 vPosition;
    void main() {
      float dist = length(vPosition.xz);
      float alpha = smoothstep(0.0, 1.0, dist) * opacity;
      float border = smoothstep(0.8, 1.0, dist) * 0.5;
      gl_FragColor = vec4(color, alpha + border);
    }
  `
)

export const RadialFadeMaterial = ({
  color,
  opacity = 0.5,
  side = THREE.DoubleSide,
}: RadialFadeMaterialProps) => {
  return (
    <RadialFadeMaterialImpl
      color={color instanceof THREE.Color ? color : new THREE.Color(color)}
      opacity={opacity}
      side={side}
      transparent
    />
  )
}
