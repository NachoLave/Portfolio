import { useMemo } from 'react'
import * as THREE from 'three'

function makeBillboardTexture(title, subtitle, color) {
  const c = document.createElement('canvas')
  c.width = 512
  c.height = 256
  const ctx = c.getContext('2d')
  ctx.fillStyle = '#0b0f16'
  ctx.fillRect(0, 0, 512, 256)
  ctx.strokeStyle = color
  ctx.lineWidth = 10
  ctx.strokeRect(9, 9, 494, 238)
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = color
  let size = 52
  ctx.font = `bold ${size}px "Space Grotesk", sans-serif`
  while (ctx.measureText(title).width > 455 && size > 20) {
    size -= 4
    ctx.font = `bold ${size}px "Space Grotesk", sans-serif`
  }
  ctx.fillText(title, 256, subtitle ? 102 : 128)
  if (subtitle) {
    ctx.fillStyle = '#dbe4f0'
    let s2 = 26
    ctx.font = `${s2}px "JetBrains Mono", monospace`
    while (ctx.measureText(subtitle).width > 455 && s2 > 12) {
      s2 -= 2
      ctx.font = `${s2}px "JetBrains Mono", monospace`
    }
    ctx.fillText(subtitle, 256, 176)
  }
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

/* Cartel plano para colgar en paredes (interiores y frentes) */
export function WallSign({ title, subtitle, color = '#00ffae', width = 2, height = 1, ...props }) {
  const tex = useMemo(() => makeBillboardTexture(title, subtitle, color), [title, subtitle, color])
  return (
    <group {...props}>
      <mesh>
        <boxGeometry args={[width + 0.12, height + 0.12, 0.06]} />
        <meshStandardMaterial color="#1d2129" roughness={0.6} />
      </mesh>
      <mesh position={[0, 0, 0.035]}>
        <planeGeometry args={[width, height]} />
        <meshBasicMaterial map={tex} toneMapped={false} />
      </mesh>
    </group>
  )
}

/**
 * Cartel publicitario sobre un poste. El contenido sale de
 * src/data/content.js (BILLBOARDS y PROYECTOS) — editalo a gusto.
 * `position` es el punto de apoyo en el piso; `elevation` la altura del panel.
 */
export default function Billboard({
  title,
  subtitle,
  color = '#00ffae',
  width = 5.5,
  height = 2.75,
  elevation = 5,
  ...props
}) {
  const tex = useMemo(() => makeBillboardTexture(title, subtitle, color), [title, subtitle, color])
  return (
    <group {...props}>
      <mesh position={[0, elevation / 2, -0.2]} castShadow>
        <cylinderGeometry args={[0.13, 0.18, elevation, 10]} />
        <meshStandardMaterial color="#3a3f47" metalness={0.5} roughness={0.5} />
      </mesh>
      <group position={[0, elevation + height / 2 - 0.3, 0]}>
        <mesh castShadow>
          <boxGeometry args={[width + 0.35, height + 0.35, 0.18]} />
          <meshStandardMaterial color="#1d2129" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0, 0.1]}>
          <planeGeometry args={[width, height]} />
          <meshBasicMaterial map={tex} toneMapped={false} />
        </mesh>
      </group>
    </group>
  )
}
