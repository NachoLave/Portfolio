import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'

function Wheel({ position, r = 0.32 }) {
  return (
    <mesh position={position} rotation={[0, 0, Math.PI / 2]} castShadow>
      <cylinderGeometry args={[r, r, 0.22, 14]} />
      <meshStandardMaterial color="#16171a" roughness={0.8} />
    </mesh>
  )
}

/* Descapotable manejable (mira hacia +z), con lugar para el funko */
export function CarMesh({ color = '#d1495b' }) {
  return (
    <group>
      {/* chasis */}
      <mesh position={[0, 0.42, 0]} castShadow>
        <boxGeometry args={[1.45, 0.34, 3.0]} />
        <meshStandardMaterial color={color} metalness={0.5} roughness={0.35} />
      </mesh>
      {/* capot y baúl */}
      <mesh position={[0, 0.62, 1.05]} castShadow>
        <boxGeometry args={[1.35, 0.14, 0.9]} />
        <meshStandardMaterial color={color} metalness={0.5} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.62, -1.15]} castShadow>
        <boxGeometry args={[1.35, 0.14, 0.7]} />
        <meshStandardMaterial color={color} metalness={0.5} roughness={0.35} />
      </mesh>
      {/* laterales del habitáculo */}
      <mesh position={[0.67, 0.66, -0.15]} castShadow>
        <boxGeometry args={[0.12, 0.22, 1.5]} />
        <meshStandardMaterial color={color} metalness={0.5} roughness={0.35} />
      </mesh>
      <mesh position={[-0.67, 0.66, -0.15]} castShadow>
        <boxGeometry args={[0.12, 0.22, 1.5]} />
        <meshStandardMaterial color={color} metalness={0.5} roughness={0.35} />
      </mesh>
      {/* parabrisas */}
      <mesh position={[0, 0.86, 0.58]} rotation={[-0.35, 0, 0]}>
        <boxGeometry args={[1.25, 0.42, 0.05]} />
        <meshStandardMaterial color="#a9d7ef" metalness={0.7} roughness={0.08} transparent opacity={0.7} />
      </mesh>
      {/* asiento + respaldo */}
      <mesh position={[0, 0.55, -0.55]}>
        <boxGeometry args={[1.0, 0.16, 0.55]} />
        <meshStandardMaterial color="#26282e" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.78, -0.85]} rotation={[0.15, 0, 0]}>
        <boxGeometry args={[1.0, 0.45, 0.14]} />
        <meshStandardMaterial color="#26282e" roughness={0.9} />
      </mesh>
      {/* volante */}
      <mesh position={[0, 0.78, 0.18]} rotation={[1.15, 0, 0]}>
        <torusGeometry args={[0.16, 0.025, 10, 22]} />
        <meshStandardMaterial color="#1b1c20" roughness={0.6} />
      </mesh>
      {/* luces */}
      <mesh position={[0.45, 0.55, 1.51]}>
        <boxGeometry args={[0.25, 0.1, 0.04]} />
        <meshStandardMaterial color="#fff7cf" emissive="#ffeb99" emissiveIntensity={1.2} />
      </mesh>
      <mesh position={[-0.45, 0.55, 1.51]}>
        <boxGeometry args={[0.25, 0.1, 0.04]} />
        <meshStandardMaterial color="#fff7cf" emissive="#ffeb99" emissiveIntensity={1.2} />
      </mesh>
      <mesh position={[0.45, 0.55, -1.51]}>
        <boxGeometry args={[0.25, 0.08, 0.04]} />
        <meshStandardMaterial color="#ff5050" emissive="#ff2222" emissiveIntensity={1} />
      </mesh>
      <mesh position={[-0.45, 0.55, -1.51]}>
        <boxGeometry args={[0.25, 0.08, 0.04]} />
        <meshStandardMaterial color="#ff5050" emissive="#ff2222" emissiveIntensity={1} />
      </mesh>
      <Wheel position={[0.75, 0.32, 1.0]} />
      <Wheel position={[-0.75, 0.32, 1.0]} />
      <Wheel position={[0.75, 0.32, -1.0]} />
      <Wheel position={[-0.75, 0.32, -1.0]} />
    </group>
  )
}

/* Moto manejable (mira hacia +z) */
export function MotoMesh({ color = '#2f6fed' }) {
  return (
    <group>
      {/* cuadro */}
      <mesh position={[0, 0.52, 0]} castShadow>
        <boxGeometry args={[0.2, 0.18, 1.1]} />
        <meshStandardMaterial color="#23252b" metalness={0.5} roughness={0.5} />
      </mesh>
      {/* tanque */}
      <mesh position={[0, 0.68, 0.18]} scale={[1, 0.75, 1.5]} castShadow>
        <sphereGeometry args={[0.17, 12, 10]} />
        <meshStandardMaterial color={color} metalness={0.55} roughness={0.3} />
      </mesh>
      {/* asiento */}
      <mesh position={[0, 0.7, -0.28]} castShadow>
        <boxGeometry args={[0.26, 0.09, 0.55]} />
        <meshStandardMaterial color="#1b1c20" roughness={0.9} />
      </mesh>
      {/* horquilla y manubrio */}
      <mesh position={[0, 0.62, 0.52]} rotation={[0.4, 0, 0]} castShadow>
        <cylinderGeometry args={[0.035, 0.035, 0.6, 8]} />
        <meshStandardMaterial color="#9aa0a8" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.9, 0.42]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.025, 0.025, 0.55, 8]} />
        <meshStandardMaterial color="#23252b" metalness={0.6} roughness={0.4} />
      </mesh>
      {/* faro */}
      <mesh position={[0, 0.78, 0.58]}>
        <sphereGeometry args={[0.07, 10, 8]} />
        <meshStandardMaterial color="#fff7cf" emissive="#ffeb99" emissiveIntensity={1.3} />
      </mesh>
      {/* caño de escape */}
      <mesh position={[0.14, 0.42, -0.35]} rotation={[1.45, 0, 0]} castShadow>
        <cylinderGeometry args={[0.045, 0.055, 0.7, 8]} />
        <meshStandardMaterial color="#b9bcc2" metalness={0.8} roughness={0.25} />
      </mesh>
      {/* ruedas */}
      <mesh position={[0, 0.32, 0.55]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.3, 0.3, 0.12, 14]} />
        <meshStandardMaterial color="#16171a" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.32, -0.5]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.3, 0.3, 0.14, 14]} />
        <meshStandardMaterial color="#16171a" roughness={0.8} />
      </mesh>
    </group>
  )
}

/* Auto de tráfico con techo (NPC) */
function TrafficCarMesh({ color }) {
  return (
    <group>
      <mesh position={[0, 0.42, 0]} castShadow>
        <boxGeometry args={[1.5, 0.45, 3.1]} />
        <meshStandardMaterial color={color} metalness={0.45} roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.82, -0.15]} castShadow>
        <boxGeometry args={[1.3, 0.42, 1.6]} />
        <meshStandardMaterial color={color} metalness={0.45} roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.82, 0.68]} rotation={[-0.3, 0, 0]}>
        <boxGeometry args={[1.2, 0.38, 0.05]} />
        <meshStandardMaterial color="#a9d7ef" metalness={0.7} roughness={0.1} />
      </mesh>
      <mesh position={[0, 0.82, -0.97]} rotation={[0.3, 0, 0]}>
        <boxGeometry args={[1.2, 0.38, 0.05]} />
        <meshStandardMaterial color="#a9d7ef" metalness={0.7} roughness={0.1} />
      </mesh>
      <mesh position={[0, 0.5, 1.56]}>
        <boxGeometry args={[1.0, 0.12, 0.05]} />
        <meshStandardMaterial color="#fff7cf" emissive="#ffeb99" emissiveIntensity={1} />
      </mesh>
      <mesh position={[0, 0.5, -1.56]}>
        <boxGeometry args={[1.0, 0.1, 0.05]} />
        <meshStandardMaterial color="#ff5050" emissive="#ff2222" emissiveIntensity={0.9} />
      </mesh>
      <Wheel position={[0.78, 0.32, 1.05]} />
      <Wheel position={[-0.78, 0.32, 1.05]} />
      <Wheel position={[0.78, 0.32, -1.05]} />
      <Wheel position={[-0.78, 0.32, -1.05]} />
    </group>
  )
}

/* Tráfico: autos que recorren la 9 de Julio en ambos sentidos */
export function Traffic({ count = 9 }) {
  const refs = useRef([])
  const cars = useMemo(() => {
    const lanes = [-6.2, -3.6, 3.6, 6.2]
    const colors = ['#d1495b', '#3d8bfd', '#f2cc8f', '#5f6caf', '#62b35f', '#c9c9c9', '#e0823d']
    let s = 99
    const rnd = () => {
      s = (s * 16807) % 2147483647
      return s / 2147483647
    }
    return [...Array(count)].map((_, i) => {
      const lane = lanes[i % lanes.length]
      return {
        lane,
        dir: lane < 0 ? 1 : -1, // mano derecha
        z: -45 + rnd() * 90,
        speed: 6 + rnd() * 5,
        color: colors[Math.floor(rnd() * colors.length)],
      }
    })
  }, [count])

  useFrame((_, dt) => {
    cars.forEach((c, i) => {
      const g = refs.current[i]
      if (!g) return
      c.z += c.dir * c.speed * dt
      if (c.z > 47) c.z = -47
      if (c.z < -47) c.z = 47
      g.position.set(c.lane, 0, c.z)
    })
  })

  return (
    <group>
      {cars.map((c, i) => (
        <group key={i} ref={(el) => (refs.current[i] = el)} rotation={[0, c.dir > 0 ? 0 : Math.PI, 0]}>
          <TrafficCarMesh color={c.color} />
        </group>
      ))}
    </group>
  )
}
