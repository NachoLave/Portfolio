import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import Funko from './Funko.jsx'

/* Interpolación suave entre keyframes (uno por sección) */
function sample(keys, p) {
  const n = keys.length - 1
  const x = THREE.MathUtils.clamp(p, 0, 1) * n
  const i = Math.min(Math.floor(x), n - 1)
  const f = x - i
  const s = f * f * (3 - 2 * f)
  return keys[i] + (keys[i + 1] - keys[i]) * s
}

// Coreografía del funko: [hero, sobre mí, skills, proyectos, contacto]
const KX = [1.15, -1.25, 1.25, -1.45, 0]
const KY = [-0.25, -0.3, -0.3, 0.05, -1.05]
const KZ = [0, 0.35, 0.3, -0.6, 0.35]
const KRY = [-0.35, 0.55, -0.55, 0.7, Math.PI * 2] // giro completo llegando al final
const KS = [1, 0.95, 0.95, 0.72, 0.9]

/* Paletas de los dos modos del portfolio */
const THEMES = {
  dev: { bg: '#070a11', l1: '#00ffae', l2: '#4cc9f0', ring: '#00ffae', stars: '#8fd8ff', screen: 'code' },
  cyber: { bg: '#0c0710', l1: '#ff2e4d', l2: '#00ff66', ring: '#ff2e4d', stars: '#7dffa0', screen: 'alert' },
}

function StarField({ count = 1200, color = '#8fd8ff' }) {
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r = 18 + Math.random() * 45
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      arr[i * 3 + 1] = r * Math.cos(phi)
      arr[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta) - 10
    }
    return arr
  }, [count])
  const ref = useRef()
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.008
  })
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.07} color={color} sizeAttenuation transparent opacity={0.75} />
    </points>
  )
}

/* Plataforma flotante con aro neón donde está sentado el funko */
function Platform({ color = '#00ffae' }) {
  const ring = useRef()
  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (ring.current) ring.current.material.emissiveIntensity = 1.6 + Math.sin(t * 2.4) * 0.5
  })
  return (
    <group position={[0, -0.17, -0.38]}>
      <mesh receiveShadow>
        <cylinderGeometry args={[0.62, 0.52, 0.12, 32]} />
        <meshStandardMaterial color="#14181f" roughness={0.4} metalness={0.5} />
      </mesh>
      <mesh ref={ring} position={[0, -0.02, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.6, 0.018, 12, 48]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.6} />
      </mesh>
    </group>
  )
}

export default function PortfolioScene({ scrollRef, theme = 'dev' }) {
  const T = THEMES[theme] ?? THEMES.dev
  const group = useRef()
  const smooth = useRef(0)

  useFrame((state, delta) => {
    // suavizado del progreso de scroll
    smooth.current += (scrollRef.current - smooth.current) * Math.min(1, delta * 6)
    const p = smooth.current
    const t = state.clock.elapsedTime

    if (group.current) {
      group.current.position.x = sample(KX, p)
      group.current.position.y = sample(KY, p) + Math.sin(t * 1.3) * 0.04
      group.current.position.z = sample(KZ, p)
      group.current.rotation.y = sample(KRY, p) + Math.sin(t * 0.6) * 0.05
      const s = sample(KS, p)
      group.current.scale.setScalar(s)
    }

    // parallax sutil de cámara con el mouse
    const px = state.pointer.x * 0.25
    const py = state.pointer.y * 0.15
    state.camera.position.x += (px - state.camera.position.x) * 0.05
    state.camera.position.y += (0.75 + py - state.camera.position.y) * 0.05
    state.camera.lookAt(0, 0.55, 0)
  })

  return (
    <>
      <color attach="background" args={[T.bg]} />
      <fog attach="fog" args={[T.bg, 8, 28]} />
      <ambientLight intensity={0.55} />
      <directionalLight
        position={[3, 5, 4]}
        intensity={1.4}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <pointLight position={[-3, 1, 2]} intensity={6} color={T.l1} distance={12} />
      <pointLight position={[3, -1, 3]} intensity={5} color={T.l2} distance={12} />

      <StarField color={T.stars} />

      <group ref={group}>
        <Funko pose="sitting" screen={T.screen} />
        <Platform color={T.ring} />
      </group>
    </>
  )
}
