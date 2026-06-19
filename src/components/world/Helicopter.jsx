import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

/* Helicóptero que sobrevuela la ciudad en círculos */
export default function Helicopter({ radius = 26, height = 18, speed = 0.22, dir = 1, color = '#d1495b' }) {
  const g = useRef()
  const rotor = useRef()
  const tailRotor = useRef()

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime
    const a = t * speed * dir
    if (g.current) {
      g.current.position.set(Math.cos(a) * radius, height + Math.sin(t * 0.8) * 0.7, Math.sin(a) * radius - 10)
      g.current.rotation.y = Math.atan2(-Math.sin(a) * dir, Math.cos(a) * dir)
      g.current.rotation.z = -0.1 * dir
    }
    if (rotor.current) rotor.current.rotation.y += dt * 28
    if (tailRotor.current) tailRotor.current.rotation.x += dt * 30
  })

  return (
    <group ref={g}>
      {/* cabina */}
      <mesh scale={[1, 0.82, 1.5]} castShadow>
        <sphereGeometry args={[0.75, 16, 12]} />
        <meshStandardMaterial color={color} metalness={0.45} roughness={0.35} />
      </mesh>
      {/* vidrio frontal */}
      <mesh position={[0, 0.08, 0.78]} scale={[0.8, 0.6, 0.7]}>
        <sphereGeometry args={[0.62, 14, 10]} />
        <meshStandardMaterial color="#a9d7ef" metalness={0.7} roughness={0.08} transparent opacity={0.85} />
      </mesh>
      {/* cola */}
      <mesh position={[0, 0.15, -1.7]} castShadow>
        <boxGeometry args={[0.16, 0.16, 2.0]} />
        <meshStandardMaterial color={color} metalness={0.45} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.42, -2.6]} castShadow>
        <boxGeometry args={[0.08, 0.5, 0.4]} />
        <meshStandardMaterial color={color} metalness={0.45} roughness={0.35} />
      </mesh>
      {/* rotor de cola */}
      <group ref={tailRotor} position={[0.09, 0.42, -2.6]}>
        <mesh>
          <boxGeometry args={[0.03, 0.7, 0.06]} />
          <meshStandardMaterial color="#23252b" />
        </mesh>
      </group>
      {/* rotor principal */}
      <group ref={rotor} position={[0, 0.72, 0]}>
        <mesh>
          <cylinderGeometry args={[0.06, 0.08, 0.22, 8]} />
          <meshStandardMaterial color="#23252b" />
        </mesh>
        <mesh position={[0, 0.08, 0]}>
          <boxGeometry args={[4.6, 0.035, 0.18]} />
          <meshStandardMaterial color="#2c2e33" />
        </mesh>
        <mesh position={[0, 0.08, 0]} rotation={[0, Math.PI / 2, 0]}>
          <boxGeometry args={[4.6, 0.035, 0.18]} />
          <meshStandardMaterial color="#2c2e33" />
        </mesh>
      </group>
      {/* patines */}
      {[0.45, -0.45].map((x) => (
        <group key={x}>
          <mesh position={[x, -0.75, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.045, 0.045, 2.2, 8]} />
            <meshStandardMaterial color="#9aa0a8" metalness={0.6} roughness={0.4} />
          </mesh>
          <mesh position={[x, -0.55, 0.5]} rotation={[0, 0, 0.3 * Math.sign(x)]}>
            <cylinderGeometry args={[0.03, 0.03, 0.45, 6]} />
            <meshStandardMaterial color="#9aa0a8" metalness={0.6} roughness={0.4} />
          </mesh>
          <mesh position={[x, -0.55, -0.5]} rotation={[0, 0, 0.3 * Math.sign(x)]}>
            <cylinderGeometry args={[0.03, 0.03, 0.45, 6]} />
            <meshStandardMaterial color="#9aa0a8" metalness={0.6} roughness={0.4} />
          </mesh>
        </group>
      ))}
    </group>
  )
}
