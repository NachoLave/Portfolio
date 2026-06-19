import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const SKIN = '#f0c590'
const SKIN_DARK = '#dca96f'
const HAIR = '#15110e'
const SHIRT = '#17171c'
const SHIRT_DARK = '#101014'
const JEANS = '#2b3b5e'
const JEANS_DARK = '#22304d'
const JEANS_SEAM = '#41547e'
const SNEAKER = '#f5f5f5'
const SOLE = '#e9e8e2'

/* Textura para la pantalla de la MacBook, generada con canvas.
   mode "code": líneas de código de colores. mode "alert": consola de
   incidente con alertas rojas (para el modo ciberseguridad). */
function useCodeTexture(mode = 'code') {
  return useMemo(() => {
    const c = document.createElement('canvas')
    c.width = 256
    c.height = 256
    const ctx = c.getContext('2d')
    ctx.fillStyle = mode === 'alert' ? '#10070a' : '#0b0f14'
    ctx.fillRect(0, 0, 256, 256)
    const colors =
      mode === 'alert'
        ? ['#ff2e4d', '#ff5d5d', '#ffd166', '#ff2e4d', '#e8ecf4']
        : ['#00ffae', '#4cc9f0', '#c77dff', '#ffd166', '#56d364']
    let y = 14
    while (y < 250) {
      const indent = 8 + Math.floor(Math.random() * 4) * 14
      let x = indent
      const words = 1 + Math.floor(Math.random() * 3)
      for (let w = 0; w < words && x < 230; w++) {
        const len = 18 + Math.random() * 60
        ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)]
        ctx.globalAlpha = 0.65 + Math.random() * 0.35
        ctx.fillRect(x, y, len, 6)
        x += len + 10
      }
      y += 14
    }
    if (mode === 'alert') {
      // triángulos de advertencia intercalados
      ctx.globalAlpha = 1
      ctx.fillStyle = '#ffd166'
      ctx.font = 'bold 22px monospace'
      ;[40, 120, 200].forEach((yy, i) => ctx.fillText('⚠', 18 + i * 30, yy))
      ctx.fillStyle = '#ff2e4d'
      ctx.fillRect(0, 88, 256, 22)
      ctx.fillStyle = '#ffffff'
      ctx.font = 'bold 13px monospace'
      ctx.fillText('>> THREAT BLOCKED <<', 52, 103)
    }
    ctx.globalAlpha = 1
    const tex = new THREE.CanvasTexture(c)
    tex.wrapT = THREE.RepeatWrapping
    tex.wrapS = THREE.ClampToEdgeWrapping
    return tex
  }, [mode])
}

/* Piel de la cabeza con barba incipiente punteada, como la foto */
function useHeadTexture() {
  return useMemo(() => {
    const c = document.createElement('canvas')
    c.width = 512
    c.height = 512
    const ctx = c.getContext('2d')
    ctx.fillStyle = SKIN
    ctx.fillRect(0, 0, 512, 512)
    // banda de barba en la zona de la mandíbula (uv.y bajo = abajo de la esfera)
    for (let i = 0; i < 1600; i++) {
      const px = Math.random() * 512
      const py = 295 + Math.random() * 100
      const fade = 1 - Math.abs(py - 345) / 55 // más densa en el centro de la banda
      ctx.fillStyle = `rgba(45, 33, 22, ${(0.08 + Math.random() * 0.2) * Math.max(0.2, fade)})`
      ctx.fillRect(px, py, 2.4, 2.4)
    }
    const tex = new THREE.CanvasTexture(c)
    tex.colorSpace = THREE.SRGBColorSpace
    return tex
  }, [])
}

/* Teclado de la Mac dibujado en canvas */
function useKeyboardTexture() {
  return useMemo(() => {
    const c = document.createElement('canvas')
    c.width = 256
    c.height = 128
    const ctx = c.getContext('2d')
    ctx.fillStyle = '#2a2d33'
    ctx.fillRect(0, 0, 256, 128)
    ctx.fillStyle = '#42464e'
    for (let r = 0; r < 5; r++) {
      for (let k = 0; k < 13; k++) {
        ctx.fillRect(6 + k * 19, 8 + r * 19, 15, 14)
      }
    }
    // barra espaciadora
    ctx.fillRect(70, 103, 116, 14)
    const tex = new THREE.CanvasTexture(c)
    tex.colorSpace = THREE.SRGBColorSpace
    return tex
  }, [])
}

/* MacBook abierta, origen en el centro de la base. La pantalla se levanta
   del lado +z (lejos del personaje, que queda del lado -z). */
function MacBook({ codeTexture, scale = 1 }) {
  const keysTexture = useKeyboardTexture()
  return (
    <group scale={scale}>
      {/* base de aluminio */}
      <mesh>
        <boxGeometry args={[0.56, 0.025, 0.4]} />
        <meshStandardMaterial color="#c7cad1" metalness={0.75} roughness={0.3} />
      </mesh>
      {/* teclado */}
      <mesh position={[0, 0.0135, 0.045]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.46, 0.19]} />
        <meshBasicMaterial map={keysTexture} toneMapped={false} />
      </mesh>
      {/* trackpad */}
      <mesh position={[0, 0.0135, -0.125]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.18, 0.11]} />
        <meshStandardMaterial color="#b3b6bd" metalness={0.6} roughness={0.4} />
      </mesh>
      {/* pantalla: bisagra en el borde +z, inclinada hacia atrás */}
      <group position={[0, 0.012, 0.19]} rotation={[0.26, 0, 0]}>
        <mesh position={[0, 0.19, 0]}>
          <boxGeometry args={[0.56, 0.38, 0.018]} />
          <meshStandardMaterial color="#c7cad1" metalness={0.75} roughness={0.3} />
        </mesh>
        {/* bezel negro */}
        <mesh position={[0, 0.19, -0.0098]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[0.53, 0.35]} />
          <meshStandardMaterial color="#0a0c10" roughness={0.4} />
        </mesh>
        {/* display con código (cara que mira al personaje) */}
        <mesh position={[0, 0.19, -0.0112]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[0.49, 0.31]} />
          <meshBasicMaterial map={codeTexture} toneMapped={false} />
        </mesh>
        {/* logo manzana en la tapa */}
        <mesh position={[0, 0.19, 0.0095]}>
          <circleGeometry args={[0.05, 24]} />
          <meshStandardMaterial color="#eceef1" emissive="#ffffff" emissiveIntensity={0.35} />
        </mesh>
      </group>
    </group>
  )
}

/* Zapatilla blanca tipo Air Force: suela gruesa, puntera y cordones */
function Sneaker() {
  return (
    <group>
      <mesh>
        <boxGeometry args={[0.15, 0.09, 0.26]} />
        <meshStandardMaterial color={SNEAKER} roughness={0.45} />
      </mesh>
      {/* puntera redondeada */}
      <mesh position={[0, 0.015, 0.11]} scale={[1, 0.75, 1]}>
        <sphereGeometry args={[0.075, 12, 10]} />
        <meshStandardMaterial color={SNEAKER} roughness={0.45} />
      </mesh>
      {/* caña / tobillo */}
      <mesh position={[0, 0.07, -0.06]}>
        <cylinderGeometry args={[0.062, 0.07, 0.07, 12]} />
        <meshStandardMaterial color={SNEAKER} roughness={0.45} />
      </mesh>
      {/* cordones cruzados */}
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} position={[0, 0.062 - i * 0.014, 0.02 + i * 0.022]} rotation={[-0.5, 0, i % 2 ? 0.12 : -0.12]}>
          <boxGeometry args={[0.085, 0.013, 0.018]} />
          <meshStandardMaterial color="#ffffff" roughness={0.6} />
        </mesh>
      ))}
      {/* línea lateral gris (guiño al swoosh) */}
      <mesh position={[0.077, -0.005, 0]} rotation={[0, 0, -0.18]}>
        <boxGeometry args={[0.004, 0.022, 0.16]} />
        <meshStandardMaterial color="#c9c9c9" roughness={0.6} />
      </mesh>
      <mesh position={[-0.077, -0.005, 0]} rotation={[0, 0, 0.18]}>
        <boxGeometry args={[0.004, 0.022, 0.16]} />
        <meshStandardMaterial color="#c9c9c9" roughness={0.6} />
      </mesh>
      {/* suela gruesa AF1 */}
      <mesh position={[0, -0.062, 0.01]}>
        <boxGeometry args={[0.165, 0.05, 0.3]} />
        <meshStandardMaterial color={SOLE} roughness={0.65} />
      </mesh>
      <mesh position={[0, -0.04, 0.01]}>
        <boxGeometry args={[0.168, 0.012, 0.303]} />
        <meshStandardMaterial color="#d8d7d0" roughness={0.65} />
      </mesh>
    </group>
  )
}

function Leg({ side, refs }) {
  const s = side === 'left' ? 1 : -1
  return (
    <group position={[0.16 * s, 0.02, 0]} ref={refs.hip}>
      {/* muslo (apunta hacia -y en reposo) */}
      <mesh position={[0, -0.19, 0]}>
        <cylinderGeometry args={[0.1, 0.095, 0.38, 14]} />
        <meshStandardMaterial color={JEANS} roughness={0.9} />
      </mesh>
      {/* costura lateral del jean */}
      <mesh position={[0.1 * s, -0.19, 0]}>
        <boxGeometry args={[0.012, 0.36, 0.02]} />
        <meshStandardMaterial color={JEANS_SEAM} roughness={0.9} />
      </mesh>
      {/* rodilla y pantorrilla */}
      <group position={[0, -0.38, 0]} ref={refs.knee}>
        <mesh position={[0, -0.16, 0]}>
          <cylinderGeometry args={[0.092, 0.085, 0.34, 14]} />
          <meshStandardMaterial color={JEANS} roughness={0.9} />
        </mesh>
        <mesh position={[0.09 * s, -0.16, 0]}>
          <boxGeometry args={[0.012, 0.32, 0.018]} />
          <meshStandardMaterial color={JEANS_SEAM} roughness={0.9} />
        </mesh>
        {/* botamanga */}
        <mesh position={[0, -0.3, 0]}>
          <cylinderGeometry args={[0.095, 0.098, 0.06, 14]} />
          <meshStandardMaterial color={JEANS_DARK} roughness={0.9} />
        </mesh>
        {/* zapatilla */}
        <group position={[0, -0.37, 0.05]}>
          <Sneaker />
        </group>
      </group>
    </group>
  )
}

/* children se renderizan dentro del grupo del codo (para llevar la Mac en la mano) */
function Arm({ side, refs, children }) {
  const s = side === 'left' ? 1 : -1
  return (
    <group position={[0.27 * s, 0.64, 0.02]} ref={refs.shoulder}>
      {/* manga corta de la chomba */}
      <mesh position={[0, -0.06, 0]}>
        <cylinderGeometry args={[0.085, 0.095, 0.16, 12]} />
        <meshStandardMaterial color={SHIRT} roughness={0.85} />
      </mesh>
      {/* costura del borde de la manga */}
      <mesh position={[0, -0.135, 0]}>
        <cylinderGeometry args={[0.087, 0.09, 0.018, 12]} />
        <meshStandardMaterial color={SHIRT_DARK} roughness={0.85} />
      </mesh>
      {/* brazo superior */}
      <mesh position={[0, -0.15, 0]}>
        <cylinderGeometry args={[0.055, 0.05, 0.2, 12]} />
        <meshStandardMaterial color={SKIN} roughness={0.7} />
      </mesh>
      {/* codo + antebrazo + mano */}
      <group position={[0, -0.24, 0]} ref={refs.elbow}>
        <mesh position={[0, -0.1, 0]}>
          <cylinderGeometry args={[0.05, 0.045, 0.2, 12]} />
          <meshStandardMaterial color={SKIN} roughness={0.7} />
        </mesh>
        <mesh position={[0, -0.21, 0]} ref={refs.hand}>
          <sphereGeometry args={[0.07, 14, 12]} />
          <meshStandardMaterial color={SKIN} roughness={0.7} />
        </mesh>
        {children}
      </group>
    </group>
  )
}

/* Logo "H" bordado en el pecho izquierdo, como la chomba de la foto */
function LogoH() {
  return (
    <group position={[0.13, 0.56, 0.215]} rotation={[0, 0.55, 0]}>
      <mesh position={[-0.016, 0, 0]}>
        <boxGeometry args={[0.011, 0.05, 0.012]} />
        <meshStandardMaterial color="#71747b" roughness={0.5} />
      </mesh>
      <mesh position={[0.016, 0, 0]}>
        <boxGeometry args={[0.011, 0.05, 0.012]} />
        <meshStandardMaterial color="#71747b" roughness={0.5} />
      </mesh>
      <mesh>
        <boxGeometry args={[0.036, 0.011, 0.012]} />
        <meshStandardMaterial color="#71747b" roughness={0.5} />
      </mesh>
    </group>
  )
}

/**
 * Funko procedural de Ignacio, fiel a la foto: pelo negro texturado, cejas
 * gruesas, barba incipiente, chomba negra con cuello/tapeta/logo H, jeans con
 * costuras y zapatillas blancas tipo Air Force.
 *
 * pose: "sitting" (piernas colgando; con la Mac en la falda si showLaptop)
 *       | "walking" (mundo abierto: lleva la Mac abierta en la mano izquierda)
 * motionRef: ref con { speed: 0..1 } para la intensidad de caminata.
 * punchRef: ref con { v: 0..1 }; ponelo en 1 para que tire una trompada.
 * screen: "code" | "alert" (pantalla de la Mac normal o en modo incidente).
 * heldItem: "keyboard" | "antenna" | null — arma en la mano derecha.
 */
export default function Funko({
  pose = 'sitting',
  showLaptop = true,
  motionRef,
  punchRef,
  screen = 'code',
  heldItem = null,
  ...props
}) {
  const root = useRef()
  const head = useRef()
  const body = useRef()
  const legL = { hip: useRef(), knee: useRef() }
  const legR = { hip: useRef(), knee: useRef() }
  const armL = { shoulder: useRef(), elbow: useRef(), hand: useRef() }
  const armR = { shoulder: useRef(), elbow: useRef(), hand: useRef() }
  const codeTexture = useCodeTexture(screen)
  const headTexture = useHeadTexture()

  /* mechones que le dan textura al pelo */
  const hairBumps = useMemo(() => {
    const out = []
    let s = 13
    const rnd = () => {
      s = (s * 16807) % 2147483647
      return s / 2147483647
    }
    for (let i = 0; i < 80 && out.length < 34; i++) {
      const th = rnd() * Math.PI * 2
      const ph = rnd() * 1.45
      const x = 0.545 * Math.sin(ph) * Math.cos(th)
      const y = 0.09 + 0.545 * Math.cos(ph)
      const z = -0.09 + 0.545 * Math.sin(ph) * Math.sin(th)
      if (y < 0.36 && z > 0.02) continue // que no tapen la cara
      out.push([x, y, z, 0.045 + rnd() * 0.05])
    }
    return out
  }, [])

  useEffect(() => {
    root.current?.traverse((o) => {
      if (o.isMesh) o.castShadow = true
    })
  }, [])

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    // la pantalla "scrollea" código
    codeTexture.offset.y = (t * 0.06) % 1

    if (pose === 'sitting') {
      // piernas hacia adelante, pantorrillas colgando y balanceándose
      legL.hip.current.rotation.x = -Math.PI / 2 + 0.08
      legR.hip.current.rotation.x = -Math.PI / 2 + 0.08
      legL.knee.current.rotation.x = Math.PI / 2 - 0.15 + Math.sin(t * 2.6) * 0.4
      legR.knee.current.rotation.x = Math.PI / 2 - 0.15 + Math.sin(t * 2.6 + Math.PI) * 0.4

      // brazos hacia el teclado (o el volante, si no hay laptop)
      armL.shoulder.current.rotation.set(-0.32, 0, -0.32)
      armR.shoulder.current.rotation.set(-0.32, 0, 0.32)
      armL.elbow.current.rotation.x = -0.62
      armR.elbow.current.rotation.x = -0.62
      // manos tipeando
      const bob = showLaptop ? 0.022 : 0.006
      armL.hand.current.position.y = -0.21 + Math.abs(Math.sin(t * 9)) * bob
      armR.hand.current.position.y = -0.21 + Math.abs(Math.sin(t * 9 + Math.PI / 2)) * bob

      // cabeza mirando la pantalla, con micro movimientos
      head.current.rotation.x = 0.14 + Math.sin(t * 1.4) * 0.03
      head.current.rotation.z = Math.sin(t * 0.7) * 0.04
      body.current.position.y = Math.sin(t * 1.2) * 0.012
    } else {
      // caminata: intensidad según velocidad real del jugador
      const speed = motionRef?.current?.speed ?? 0
      const w = t * 9
      const swing = Math.sin(w) * 0.55 * speed
      legL.hip.current.rotation.x = swing
      legR.hip.current.rotation.x = -swing
      legL.knee.current.rotation.x = Math.max(0, -Math.sin(w)) * 0.7 * speed
      legR.knee.current.rotation.x = Math.max(0, Math.sin(w)) * 0.7 * speed

      // brazo izquierdo: sostiene la MacBook abierta contra el pecho
      armL.shoulder.current.rotation.set(-0.45, 0, -0.18)
      armL.elbow.current.rotation.x = -1.3
      armL.hand.current.position.y = -0.21

      // brazo derecho: balancea al caminar, al bolsillo cuando está quieto
      const sw = Math.sin(w) * 0.7 * speed
      armR.shoulder.current.rotation.set(sw + 0.15 * (1 - speed), 0, 0.12 + 0.2 * (1 - speed))
      armR.elbow.current.rotation.x = -0.25 * speed - 0.55 * (1 - speed)
      armR.hand.current.position.y = -0.21

      // ¡trompada! (modo GTA)
      const pv = punchRef?.current?.v ?? 0
      if (pv > 0) {
        punchRef.current.v = Math.max(0, pv - delta * 2.8)
        const ext = Math.sin((1 - pv) * Math.PI)
        armR.shoulder.current.rotation.set(-1.5 * ext, 0, 0.05)
        armR.elbow.current.rotation.x = -0.3 * (1 - ext)
        body.current.rotation.y = -0.25 * ext
      } else {
        body.current.rotation.y = 0
      }

      head.current.rotation.x = Math.sin(t * 1.5) * 0.04
      head.current.rotation.z = Math.sin(t * 0.8) * 0.03
      body.current.position.y = Math.abs(Math.sin(w)) * 0.05 * speed
    }
  })

  return (
    <group ref={root} {...props}>
      <group ref={body}>
        {/* ===== CABEZA ===== */}
        <group ref={head} position={[0, 1.08, 0]}>
          <mesh scale={[1, 0.96, 0.94]}>
            <sphereGeometry args={[0.55, 32, 28]} />
            <meshStandardMaterial map={headTexture} roughness={0.65} />
          </mesh>
          {/* pelo corto negro (esfera desplazada hacia atrás/arriba) */}
          <mesh position={[0, 0.09, -0.09]} scale={[1.02, 0.98, 0.98]}>
            <sphereGeometry args={[0.55, 32, 28]} />
            <meshStandardMaterial color={HAIR} roughness={0.95} />
          </mesh>
          {/* mechones para dar textura */}
          {hairBumps.map(([x, y, z, sc], i) => (
            <mesh key={i} position={[x, y, z]} scale={[1, 0.7, 1]}>
              <sphereGeometry args={[sc, 8, 6]} />
              <meshStandardMaterial color={HAIR} roughness={0.95} />
            </mesh>
          ))}
          {/* flequillo corto */}
          <mesh position={[0, 0.33, 0.33]} rotation={[0.55, 0, 0]}>
            <boxGeometry args={[0.66, 0.16, 0.18]} />
            <meshStandardMaterial color={HAIR} roughness={0.95} />
          </mesh>
          {/* patillas con degradé (fade) */}
          <mesh position={[0.47, 0.02, 0.1]} rotation={[0, 0.35, 0]}>
            <boxGeometry args={[0.07, 0.26, 0.16]} />
            <meshStandardMaterial color={HAIR} roughness={0.95} />
          </mesh>
          <mesh position={[-0.47, 0.02, 0.1]} rotation={[0, -0.35, 0]}>
            <boxGeometry args={[0.07, 0.26, 0.16]} />
            <meshStandardMaterial color={HAIR} roughness={0.95} />
          </mesh>
          <mesh position={[0.49, -0.12, 0.08]} rotation={[0, 0.35, 0]}>
            <boxGeometry args={[0.045, 0.1, 0.12]} />
            <meshStandardMaterial color="#3a2f25" transparent opacity={0.55} roughness={1} />
          </mesh>
          <mesh position={[-0.49, -0.12, 0.08]} rotation={[0, -0.35, 0]}>
            <boxGeometry args={[0.045, 0.1, 0.12]} />
            <meshStandardMaterial color="#3a2f25" transparent opacity={0.55} roughness={1} />
          </mesh>
          {/* orejas */}
          <mesh position={[0.53, -0.02, 0]} scale={[0.5, 1, 0.8]}>
            <sphereGeometry args={[0.09, 12, 10]} />
            <meshStandardMaterial color={SKIN} roughness={0.65} />
          </mesh>
          <mesh position={[-0.53, -0.02, 0]} scale={[0.5, 1, 0.8]}>
            <sphereGeometry args={[0.09, 12, 10]} />
            <meshStandardMaterial color={SKIN} roughness={0.65} />
          </mesh>
          {/* ojos grandes negros estilo funko */}
          {[1, -1].map((s) => (
            <group key={s} position={[0.185 * s, 0.02, 0.46]}>
              <mesh>
                <sphereGeometry args={[0.092, 18, 16]} />
                <meshStandardMaterial color="#0a0a0a" roughness={0.15} />
              </mesh>
              <mesh position={[0.028 * s, 0.032, 0.07]}>
                <sphereGeometry args={[0.022, 10, 8]} />
                <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.4} />
              </mesh>
            </group>
          ))}
          {/* cejas gruesas y angulosas */}
          <mesh position={[0.19, 0.17, 0.47]} rotation={[0, 0, -0.08]}>
            <boxGeometry args={[0.19, 0.05, 0.04]} />
            <meshStandardMaterial color={HAIR} roughness={0.9} />
          </mesh>
          <mesh position={[-0.19, 0.17, 0.47]} rotation={[0, 0, 0.08]}>
            <boxGeometry args={[0.19, 0.05, 0.04]} />
            <meshStandardMaterial color={HAIR} roughness={0.9} />
          </mesh>
          {/* nariz */}
          <mesh position={[0, -0.06, 0.52]} scale={[0.8, 1, 0.9]}>
            <sphereGeometry args={[0.05, 12, 10]} />
            <meshStandardMaterial color={SKIN_DARK} roughness={0.7} />
          </mesh>
        </group>

        {/* ===== CUERPO: chomba negra ===== */}
        <mesh position={[0, 0.42, 0]}>
          <cylinderGeometry args={[0.21, 0.32, 0.56, 18]} />
          <meshStandardMaterial color={SHIRT} roughness={0.85} />
        </mesh>
        {/* cuello de la chomba: banda + solapas al frente */}
        <mesh position={[0, 0.7, 0]}>
          <cylinderGeometry args={[0.165, 0.21, 0.09, 16]} />
          <meshStandardMaterial color={SHIRT_DARK} roughness={0.85} />
        </mesh>
        <mesh position={[0.1, 0.655, 0.185]} rotation={[0.35, 0.25, 0.55]}>
          <boxGeometry args={[0.15, 0.075, 0.025]} />
          <meshStandardMaterial color={SHIRT_DARK} roughness={0.85} />
        </mesh>
        <mesh position={[-0.1, 0.655, 0.185]} rotation={[0.35, -0.25, -0.55]}>
          <boxGeometry args={[0.15, 0.075, 0.025]} />
          <meshStandardMaterial color={SHIRT_DARK} roughness={0.85} />
        </mesh>
        {/* tapeta con botones */}
        <mesh position={[0, 0.585, 0.218]} rotation={[0.12, 0, 0]}>
          <boxGeometry args={[0.07, 0.17, 0.018]} />
          <meshStandardMaterial color={SHIRT_DARK} roughness={0.85} />
        </mesh>
        <mesh position={[0, 0.62, 0.232]}>
          <sphereGeometry args={[0.014, 8, 8]} />
          <meshStandardMaterial color="#dddddd" />
        </mesh>
        <mesh position={[0, 0.56, 0.24]}>
          <sphereGeometry args={[0.014, 8, 8]} />
          <meshStandardMaterial color="#dddddd" />
        </mesh>
        {/* logo H en el pecho */}
        <LogoH />

        {/* caderas / jean con cintura */}
        <mesh position={[0, 0.1, 0]}>
          <sphereGeometry args={[0.3, 18, 14]} />
          <meshStandardMaterial color={JEANS} roughness={0.9} />
        </mesh>
        <mesh position={[0, 0.17, 0]}>
          <cylinderGeometry args={[0.265, 0.28, 0.05, 18]} />
          <meshStandardMaterial color={JEANS_DARK} roughness={0.9} />
        </mesh>
        <mesh position={[0, 0.17, 0.27]}>
          <sphereGeometry args={[0.016, 8, 8]} />
          <meshStandardMaterial color="#a8843c" metalness={0.6} roughness={0.4} />
        </mesh>

        <Arm side="left" refs={armL}>
          {pose === 'walking' && (
            <group position={[0, -0.26, 0.06]} rotation={[1.75, 0, 0]}>
              <MacBook codeTexture={codeTexture} scale={0.85} />
            </group>
          )}
        </Arm>
        <Arm side="right" refs={armR}>
          {pose === 'walking' && heldItem === 'keyboard' && (
            <group position={[0, -0.26, 0.03]} rotation={[1.5, 0, 0.1]}>
              <mesh>
                <boxGeometry args={[0.36, 0.035, 0.16]} />
                <meshStandardMaterial color="#23252b" roughness={0.6} />
              </mesh>
              <mesh position={[0, 0.02, 0]}>
                <boxGeometry args={[0.32, 0.012, 0.12]} />
                <meshStandardMaterial color="#3a3d44" roughness={0.7} />
              </mesh>
              {[0, 1, 2].map((i) => (
                <mesh key={i} position={[-0.09 + i * 0.09, 0.029, 0]}>
                  <boxGeometry args={[0.07, 0.008, 0.1]} />
                  <meshStandardMaterial
                    color={['#00ffae', '#4cc9f0', '#c77dff'][i]}
                    emissive={['#00ffae', '#4cc9f0', '#c77dff'][i]}
                    emissiveIntensity={0.5}
                  />
                </mesh>
              ))}
            </group>
          )}
          {pose === 'walking' && heldItem === 'antenna' && (
            <group position={[0, -0.24, 0.04]} rotation={[1.25, 0, 0]}>
              <mesh>
                <boxGeometry args={[0.08, 0.2, 0.05]} />
                <meshStandardMaterial color="#23252b" roughness={0.6} />
              </mesh>
              <mesh position={[0, 0.32, 0]}>
                <cylinderGeometry args={[0.013, 0.018, 0.5, 8]} />
                <meshStandardMaterial color="#9aa0a8" metalness={0.7} roughness={0.3} />
              </mesh>
              <mesh position={[0, 0.58, 0]}>
                <sphereGeometry args={[0.035, 10, 8]} />
                <meshStandardMaterial color="#ff2e4d" emissive="#ff2e4d" emissiveIntensity={1.5} />
              </mesh>
            </group>
          )}
        </Arm>
        <Leg side="left" refs={legL} />
        <Leg side="right" refs={legR} />

        {pose === 'sitting' && showLaptop && (
          <group position={[0, 0.21, 0.34]}>
            <MacBook codeTexture={codeTexture} />
          </group>
        )}
      </group>
    </group>
  )
}
