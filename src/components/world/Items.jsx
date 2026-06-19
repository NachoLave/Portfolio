import { useMemo } from 'react'
import { useFrame } from '@react-three/fiber'

/* Ítems del inventario desparramados por el mundo (reaparecen a los 30s) */
const SPAWNS = [
  { type: 'cafe', pos: [8, 0, 2] },
  { type: 'cafe', pos: [-8, 0, -22] },
  { type: 'cafe', pos: [219, 0, 1] }, // adentro del café
  { type: 'cafe', pos: [221.5, 0, -1.2] },
  { type: 'mate', pos: [6, 0, -26] },
  { type: 'mate', pos: [-7, 0, 12] },
  { type: 'mate', pos: [199, 0, -1.5] }, // en la casa
  { type: 'usb', pos: [10.2, 0, -10] },
  { type: 'usb', pos: [-10.2, 0, 16] },
  { type: 'usb', pos: [0, 0, -21] },
]

const PICKUP_MSG = {
  cafe: '☕ Café (tecla 1: velocidad x1.6 por 8s)',
  mate: '🧉 Mate (tecla 2: +30 de vida)',
  usb: '💾 USB con backups (coleccionable)',
}

function ItemMesh({ type }) {
  if (type === 'cafe') {
    return (
      <group>
        <mesh castShadow>
          <cylinderGeometry args={[0.11, 0.09, 0.24, 12]} />
          <meshStandardMaterial color="#f5f5f5" roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.121, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.095, 12]} />
          <meshStandardMaterial color="#5a3a22" roughness={0.8} />
        </mesh>
        <mesh position={[0.13, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.06, 0.018, 8, 14]} />
          <meshStandardMaterial color="#f5f5f5" roughness={0.4} />
        </mesh>
      </group>
    )
  }
  if (type === 'mate') {
    return (
      <group>
        <mesh castShadow>
          <sphereGeometry args={[0.13, 12, 10]} />
          <meshStandardMaterial color="#7a5230" roughness={0.85} />
        </mesh>
        <mesh position={[0.05, 0.16, 0]} rotation={[0, 0, -0.35]}>
          <cylinderGeometry args={[0.015, 0.015, 0.22, 8]} />
          <meshStandardMaterial color="#c0c4cc" metalness={0.8} roughness={0.25} />
        </mesh>
      </group>
    )
  }
  return (
    <group>
      <mesh castShadow>
        <boxGeometry args={[0.12, 0.06, 0.24]} />
        <meshStandardMaterial color="#3d8bfd" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0, 0.15]}>
        <boxGeometry args={[0.09, 0.045, 0.07]} />
        <meshStandardMaterial color="#c0c4cc" metalness={0.8} roughness={0.25} />
      </mesh>
    </group>
  )
}

export default function Items({ gameRef }) {
  const items = useMemo(() => SPAWNS.map((s) => ({ ...s, active: true, respawnAt: 0, g: null })), [])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    const P = gameRef.current
    items.forEach((it) => {
      if (!it.g) return
      if (!it.active && t > it.respawnAt) it.active = true
      it.g.visible = it.active
      if (!it.active) return
      it.g.rotation.y = t * 1.6
      it.g.position.y = 0.55 + Math.sin(t * 2 + it.pos[0]) * 0.12
      if (P.playerMode === 'walk' && Math.hypot(P.playerPos.x - it.pos[0], P.playerPos.z - it.pos[2]) < 1.3) {
        it.active = false
        it.respawnAt = t + 30
        P.inv[it.type]++
        if (it.type === 'cafe') P.stats.cafes++
        if (it.type === 'usb') P.stats.usb++
        P.msg = PICKUP_MSG[it.type]
        P.msgUntil = t + 2.6
      }
    })
  })

  return (
    <group>
      {items.map((it, i) => (
        <group key={i} ref={(el) => (it.g = el)} position={[it.pos[0], 0.55, it.pos[2]]}>
          <ItemMesh type={it.type} />
          {/* halo */}
          <mesh position={[0, -0.45, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.28, 0.36, 20]} />
            <meshBasicMaterial color="#00ffae" transparent opacity={0.5} />
          </mesh>
        </group>
      ))}
    </group>
  )
}
