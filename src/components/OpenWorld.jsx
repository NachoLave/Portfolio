import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import Funko from './Funko.jsx'
import Billboard from './world/Billboards.jsx'
import { CarMesh, MotoMesh, Traffic } from './world/Vehicles.jsx'
import People from './world/Npcs.jsx'
import Helicopter from './world/Helicopter.jsx'
import Items from './world/Items.jsx'
import { House, Interior } from './world/Houses.jsx'
import { useContent } from '../data/store.js'
import { MISSIONS, LEVELS, MAX_LEVEL, UNLOCKS, unlockedWeapons, WEAPONS } from './world/game.js'

const WORLD_RADIUS = 40
const PROJECT_COLORS = ['#00ffae', '#4cc9f0', '#ffd166', '#c77dff']

/* Lugares a los que se puede entrar con E */
const DOORS = [
  {
    id: 'casa',
    label: 'la casa de Nacho',
    out: [11.4, 9],
    outSpawn: [10.2, 0.86, 9],
    in: [200, 0.86, 2.4],
    center: [200, 0, 0],
  },
  {
    id: 'cafe',
    label: 'el café ".code"',
    out: [-11.4, -1],
    outSpawn: [-10.2, 0.86, -1],
    in: [220, 0.86, 2.4],
    center: [220, 0, 0],
  },
]

/* ===== Obelisco de Buenos Aires (Plaza de la República) ===== */
function Obelisco() {
  return (
    <group position={[0, 0, -10]}>
      <mesh position={[0, 0.15, 0]} castShadow receiveShadow>
        <boxGeometry args={[4.6, 0.3, 4.6]} />
        <meshStandardMaterial color="#cfccc4" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.6, 0.3, 3.6]} />
        <meshStandardMaterial color="#d8d5cd" roughness={0.9} />
      </mesh>
      <mesh position={[0, 9.1, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <cylinderGeometry args={[0.55, 1.5, 17, 4, 1]} />
        <meshStandardMaterial color="#e9e6df" roughness={0.85} flatShading />
      </mesh>
      <mesh position={[0, 18.15, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[0.56, 1.1, 4]} />
        <meshStandardMaterial color="#dedbd3" roughness={0.85} flatShading />
      </mesh>
      {[16.2, 15.4].map((y) => (
        <mesh key={y} position={[0, y, 0.78]}>
          <boxGeometry args={[0.18, 0.3, 0.06]} />
          <meshStandardMaterial color="#20242c" />
        </mesh>
      ))}
      <mesh position={[0, 1.05, 1.42]}>
        <boxGeometry args={[0.6, 0.95, 0.1]} />
        <meshStandardMaterial color="#23272f" />
      </mesh>
    </group>
  )
}

function Flag() {
  const flag = useRef()
  useFrame((state) => {
    if (flag.current) flag.current.rotation.y = Math.sin(state.clock.elapsedTime * 1.8) * 0.18
  })
  return (
    <group position={[7, 0, -16]}>
      <mesh position={[0, 2.5, 0]} castShadow>
        <cylinderGeometry args={[0.05, 0.07, 5, 8]} />
        <meshStandardMaterial color="#9aa0a8" metalness={0.6} roughness={0.4} />
      </mesh>
      <group ref={flag} position={[0, 4.4, 0]}>
        <mesh position={[0.8, 0.34, 0]}>
          <boxGeometry args={[1.6, 0.34, 0.02]} />
          <meshStandardMaterial color="#74acdf" side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0.8, 0, 0]}>
          <boxGeometry args={[1.6, 0.34, 0.02]} />
          <meshStandardMaterial color="#ffffff" side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0.8, -0.34, 0]}>
          <boxGeometry args={[1.6, 0.34, 0.02]} />
          <meshStandardMaterial color="#74acdf" side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0.8, 0, 0.015]}>
          <circleGeometry args={[0.11, 16]} />
          <meshStandardMaterial color="#f6b40e" emissive="#f6b40e" emissiveIntensity={0.3} />
        </mesh>
      </group>
    </group>
  )
}

function Tree({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.5, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.14, 1, 8]} />
        <meshStandardMaterial color="#6b4f2e" roughness={0.95} />
      </mesh>
      <mesh position={[0, 1.35, 0]} castShadow>
        <sphereGeometry args={[0.75, 12, 10]} />
        <meshStandardMaterial color="#3f7d3a" roughness={0.95} />
      </mesh>
    </group>
  )
}

function Lamp({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 1.4, 0]} castShadow>
        <cylinderGeometry args={[0.04, 0.06, 2.8, 8]} />
        <meshStandardMaterial color="#3c4048" metalness={0.5} roughness={0.5} />
      </mesh>
      <mesh position={[0, 2.85, 0]}>
        <sphereGeometry args={[0.14, 10, 8]} />
        <meshStandardMaterial color="#fff3c4" emissive="#ffe9a3" emissiveIntensity={1.4} />
      </mesh>
    </group>
  )
}

/* Ciudad: edificios + publicidades en los techos (editables en content.js) */
function City() {
  const { billboards } = useContent()
  const buildings = useMemo(() => {
    const list = []
    let seed = 42
    const rand = () => {
      seed = (seed * 16807) % 2147483647
      return seed / 2147483647
    }
    for (let gx = -3; gx <= 3; gx++) {
      for (let gz = -3; gz <= 3; gz++) {
        const x = gx * 11 + (rand() - 0.5) * 3
        const z = gz * 11 + (rand() - 0.5) * 3 - 6
        if (Math.abs(x) < 15 || Math.hypot(x, z + 10) < 17) continue
        const h = 4 + rand() * 11
        const tones = ['#8d99ae', '#a5a9b4', '#7f8898', '#b3b7bf', '#99a3ad']
        list.push({ x, z, h, w: 4 + rand() * 3, d: 4 + rand() * 3, color: tones[Math.floor(rand() * tones.length)] })
      }
    }
    return list
  }, [])
  return (
    <group>
      {buildings.map((b, i) => (
        <mesh key={i} position={[b.x, b.h / 2, b.z]} castShadow receiveShadow>
          <boxGeometry args={[b.w, b.h, b.d]} />
          <meshStandardMaterial color={b.color} roughness={0.9} />
        </mesh>
      ))}
      {billboards.length > 0 &&
        buildings
          .filter((b) => b.h > 10)
          .slice(0, 6)
          .map((b, i) => (
          <Billboard
            key={`roof-${i}`}
            {...billboards[i % billboards.length]}
            width={4.5}
            height={2.2}
            elevation={1.4}
            position={[b.x, b.h, b.z]}
            rotation={[0, b.x > 0 ? -Math.PI / 2 : Math.PI / 2, 0]}
          />
        ))}
    </group>
  )
}

/* ===== Jugador: camina, pelea, junta ítems, maneja y entra a los edificios ===== */
function Player({ keysRef, actionRef, punchPendRef, gameRef, setPrompt, weapon }) {
  const walker = useRef()
  const car = useRef()
  const moto = useRef()
  const funkoCar = useRef()
  const funkoMoto = useRef()
  const mode = useRef('walk')
  const vel = useRef(0)
  const motion = useRef({ speed: 0 })
  const punchAnim = useRef({ v: 0 })
  const lastPunch = useRef(0)
  const lastPrompt = useRef('')
  const { camera } = useThree()
  const tmp = useMemo(() => new THREE.Vector3(), [])

  useEffect(() => {
    camera.position.set(0, 3, 14)
  }, [camera])

  const show = (msg) => {
    if (lastPrompt.current !== msg) {
      lastPrompt.current = msg
      setPrompt(msg)
    }
  }

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime
    const P = gameRef.current
    P.time = t
    const k = keysRef.current
    const ix = (k.right ? 1 : 0) - (k.left ? 1 : 0)
    const iz = (k.back ? 1 : 0) - (k.forward ? 1 : 0)

    // regeneración de vida y nocaut
    if (t - P.lastHitAt > 4 && P.hp > 0) P.hp = Math.min(P.maxHp, P.hp + 4 * dt)
    if (P.hp <= 0) {
      P.hp = P.maxHp
      P.zone = 'street'
      mode.current = 'walk'
      walker.current.visible = true
      funkoCar.current.visible = false
      funkoMoto.current.visible = false
      walker.current.position.set(0, 0.86, -3)
      walker.current.rotation.y = Math.PI
      P.msg = '😵 Te noquearon... despertaste frente al Obelisco'
      P.msgUntil = t + 3
    }

    const follow = (obj, dist, h) => {
      const fx = Math.sin(obj.rotation.y)
      const fz = Math.cos(obj.rotation.y)
      tmp.set(obj.position.x - fx * dist, obj.position.y + h, obj.position.z - fz * dist)
      camera.position.lerp(tmp, 1 - Math.exp(-dt * 3))
      camera.lookAt(obj.position.x, obj.position.y + 1.3, obj.position.z)
    }

    if (mode.current === 'walk') {
      const p = walker.current
      P.playerMode = 'walk'
      P.playerPos.copy(p.position)
      P.playerRotY = p.rotation.y

      // trompada (F)
      if (punchPendRef.current) {
        punchPendRef.current = false
        if (t - lastPunch.current > 0.5) {
          lastPunch.current = t
          P.punch = true
          punchAnim.current.v = 1
        }
      }

      // interacciones disponibles
      const door = P.zone === 'street' ? DOORS.find((d) => Math.hypot(p.position.x - d.out[0], p.position.z - d.out[1]) < 2.2) : null
      const exitDoor = P.zone !== 'street' ? DOORS.find((d) => d.id === P.zone && Math.hypot(p.position.x - d.in[0], p.position.z - d.in[2]) < 1.8) : null
      const dCar = P.zone === 'street' ? p.position.distanceTo(car.current.position) : 99
      const dMoto = P.zone === 'street' ? p.position.distanceTo(moto.current.position) : 99

      if (actionRef.current) {
        actionRef.current = false
        if (door) {
          p.position.set(door.in[0], door.in[1], door.in[2] - 0.6)
          p.rotation.y = Math.PI
          P.zone = door.id
          P.stats[door.id === 'casa' ? 'casa' : 'cafeShop'] = true
          P.msg = `🚪 Entraste a ${door.label}`
          P.msgUntil = t + 2
          camera.position.set(door.center[0], 2.4, door.center[2] - 2)
        } else if (exitDoor) {
          p.position.set(...exitDoor.outSpawn)
          p.rotation.y = Math.PI / 2
          P.zone = 'street'
        } else if (dCar < 3.2) {
          mode.current = 'car'
          vel.current = 0
          p.visible = false
          funkoCar.current.visible = true
          P.stats.car = true
          show('🚗 W/S acelerar y frenar · A/D doblar · E para bajarte')
        } else if (dMoto < 3.2) {
          mode.current = 'moto'
          vel.current = 0
          p.visible = false
          funkoMoto.current.visible = true
          P.stats.moto = true
          show('🏍️ W/S acelerar y frenar · A/D doblar · E para bajarte')
        }
      } else {
        const moving = ix !== 0 || iz !== 0
        motion.current.speed += ((moving ? 1 : 0) - motion.current.speed) * Math.min(1, dt * 8)
        if (moving) {
          let boost = t < P.speedBoostUntil ? 1.6 : 1
          if (P.level >= 4) boost *= 1.15 // bonus permanente de nivel 4
          const dir = tmp.set(ix, 0, iz).normalize()
          const target = Math.atan2(dir.x, dir.z)
          let d = target - p.rotation.y
          d = Math.atan2(Math.sin(d), Math.cos(d))
          p.rotation.y += d * Math.min(1, dt * 10)
          P.stats.dist += 6 * boost * dt
          const nx = p.position.x + dir.x * dt * 6 * boost
          const nz = p.position.z + dir.z * dt * 6 * boost
          if (P.zone === 'street') {
            if (Math.hypot(nx, nz) < WORLD_RADIUS - 2 && Math.hypot(nx, nz + 10) > 3.2) {
              p.position.x = nx
              p.position.z = nz
            }
          } else {
            const c = DOORS.find((d2) => d2.id === P.zone).center
            p.position.x = THREE.MathUtils.clamp(nx, c[0] - 3.5, c[0] + 3.5)
            p.position.z = THREE.MathUtils.clamp(nz, c[2] - 3.5, c[2] + 3.5)
          }
        }
        show(
          door
            ? `🚪 E: entrar a ${door.label}`
            : exitDoor
              ? '🚪 E: salir a la calle'
              : dCar < 3.2
                ? '🚗 E: manejar el auto'
                : dMoto < 3.2
                  ? '🏍️ E: manejar la moto'
                  : '',
        )
        if (P.zone === 'street' && Math.hypot(p.position.x, p.position.z + 10) < 7.5) P.stats.obelisco = true
        const indoor = P.zone !== 'street'
        follow(p, indoor ? 3.4 : 5.2, indoor ? 2.1 : 2.9)
      }
    } else {
      const driving = mode.current === 'car' ? car.current : moto.current
      const maxV = mode.current === 'car' ? 14 : 18
      P.playerMode = mode.current
      P.playerPos.copy(driving.position)

      if (actionRef.current) {
        actionRef.current = false
        mode.current = 'walk'
        vel.current = 0
        tmp.set(Math.cos(driving.rotation.y), 0, -Math.sin(driving.rotation.y))
        walker.current.position.copy(driving.position).addScaledVector(tmp, 2.2)
        walker.current.position.y = 0.86
        walker.current.rotation.y = driving.rotation.y
        walker.current.visible = true
        funkoCar.current.visible = false
        funkoMoto.current.visible = false
        show('')
      } else {
        const accel = mode.current === 'car' ? 10 : 14
        if (k.forward) vel.current += accel * dt
        else if (k.back) vel.current -= accel * 0.7 * dt
        else vel.current *= Math.exp(-dt * 1.6)
        vel.current = THREE.MathUtils.clamp(vel.current, -5, maxV)

        if (Math.abs(vel.current) > 0.15) {
          driving.rotation.y -= ix * dt * 1.8 * THREE.MathUtils.clamp(vel.current / 5, -1, 1)
        }
        if (mode.current === 'moto') {
          driving.rotation.z += (-ix * 0.22 * Math.min(1, Math.abs(vel.current) / 6) - driving.rotation.z) * Math.min(1, dt * 6)
        }
        const fx = Math.sin(driving.rotation.y)
        const fz = Math.cos(driving.rotation.y)
        const nx = driving.position.x + fx * vel.current * dt
        const nz = driving.position.z + fz * vel.current * dt
        if (Math.hypot(nx, nz) < WORLD_RADIUS - 2.5 && Math.hypot(nx, nz + 10) > 4.2) {
          driving.position.x = nx
          driving.position.z = nz
        } else {
          vel.current = -vel.current * 0.3
        }
        follow(driving, 8, 3.6)
      }
    }
  })

  return (
    <>
      <group ref={walker} position={[0, 0.86, 6]} rotation={[0, Math.PI, 0]}>
        <Funko pose="walking" motionRef={motion} punchRef={punchAnim} heldItem={weapon === 'fists' ? null : weapon} />
      </group>
      <group ref={car} position={[4.2, 0, 15]} rotation={[0, Math.PI, 0]}>
        <CarMesh color="#d1495b" />
        <group ref={funkoCar} visible={false} position={[0, 0.52, -0.5]} scale={0.75}>
          <Funko pose="sitting" showLaptop={false} />
        </group>
      </group>
      <group ref={moto} position={[-4.2, 0, 17]} rotation={[0, Math.PI + 0.4, 0]}>
        <MotoMesh />
        <group ref={funkoMoto} visible={false} position={[0, 0.66, -0.28]} scale={0.68}>
          <Funko pose="sitting" showLaptop={false} />
        </group>
      </group>
    </>
  )
}

function WorldScene({ keysRef, actionRef, punchPendRef, gameRef, setPrompt, weapon }) {
  const { billboards, projects } = useContent()
  const trees = useMemo(
    () =>
      [...Array(10)].map((_, i) => {
        const a = (i / 10) * Math.PI * 2
        return [Math.cos(a) * 13, 0, Math.sin(a) * 13 - 10]
      }),
    [],
  )
  return (
    <>
      <color attach="background" args={['#9cc8ef']} />
      <fog attach="fog" args={['#9cc8ef', 30, 78]} />
      <ambientLight intensity={0.35} />
      <hemisphereLight args={['#cfe6ff', '#8b8270', 1.15]} />
      <directionalLight
        position={[18, 26, 12]}
        intensity={1.8}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-35}
        shadow-camera-right={35}
        shadow-camera-top={35}
        shadow-camera-bottom={-35}
      />

      {/* suelo, avenida, veredas y plaza */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[WORLD_RADIUS, 48]} />
        <meshStandardMaterial color="#7d8576" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} receiveShadow>
        <planeGeometry args={[16, WORLD_RADIUS * 2]} />
        <meshStandardMaterial color="#43464d" roughness={1} />
      </mesh>
      {[...Array(10)].map((_, i) => (
        <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, -36 + i * 8]}>
          <planeGeometry args={[0.35, 3]} />
          <meshStandardMaterial color="#e8e8e8" roughness={1} />
        </mesh>
      ))}
      {[9.5, -9.5].map((x) => (
        <mesh key={x} rotation={[-Math.PI / 2, 0, 0]} position={[x, 0.015, 0]} receiveShadow>
          <planeGeometry args={[3, WORLD_RADIUS * 2]} />
          <meshStandardMaterial color="#8e8a80" roughness={1} />
        </mesh>
      ))}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, -10]} receiveShadow>
        <circleGeometry args={[8.5, 40]} />
        <meshStandardMaterial color="#b8b2a4" roughness={1} />
      </mesh>

      <Obelisco />
      <Flag />
      <City />
      {trees.map((p, i) => (
        <Tree key={i} position={p} />
      ))}
      <Lamp position={[4.5, 0, -2]} />
      <Lamp position={[-4.5, 0, -2]} />
      <Lamp position={[4.5, 0, -18]} />
      <Lamp position={[-4.5, 0, -18]} />

      {/* casas a las que se puede entrar */}
      <House sign="CASA DE NACHO" signColor="#00ffae" color="#b08968" position={[13.5, 0, 9]} rotation={[0, -Math.PI / 2, 0]} />
      <House sign='café ".code"' signColor="#ffd166" color="#8a7763" position={[-13.5, 0, -1]} rotation={[0, Math.PI / 2, 0]} />
      <Interior center={DOORS[0].center} kind="casa" />
      <Interior center={DOORS[1].center} kind="cafe" />

      {/* vida urbana */}
      <Traffic count={9} />
      <People gameRef={gameRef} count={14} />
      <Items gameRef={gameRef} />
      <Helicopter radius={27} height={19} speed={0.2} dir={1} color="#d1495b" />
      <Helicopter radius={33} height={25} speed={0.16} dir={-1} color="#f2cc8f" />

      {/* publicidades sobre la avenida (editables desde el panel ⚙️ Admin) */}
      {billboards.map((ad, i) => {
        const side = i % 2 ? 1 : -1
        return (
          <Billboard
            key={`ad-${i}`}
            {...ad}
            elevation={4.6 + (i % 3) * 1.2}
            position={[side * 13.2, 0, -32 + i * 15]}
            rotation={[0, side > 0 ? -Math.PI / 2 : Math.PI / 2, 0]}
          />
        )
      })}
      {/* pantallas con tus proyectos alrededor de la plaza */}
      {projects.map((p, i) => {
        const a = Math.PI / 4 + (i * Math.PI) / 2
        const x = Math.cos(a) * 12.5
        const z = Math.sin(a) * 12.5 - 10
        return (
          <Billboard
            key={`proj-${i}`}
            title={p.title}
            subtitle={p.tags.join(' · ')}
            color={PROJECT_COLORS[i % PROJECT_COLORS.length]}
            width={4}
            height={2}
            elevation={2.8}
            position={[x, 0, z]}
            rotation={[0, Math.atan2(x, z + 10), 0]}
          />
        )
      })}

      <Player keysRef={keysRef} actionRef={actionRef} punchPendRef={punchPendRef} gameRef={gameRef} setPrompt={setPrompt} weapon={weapon} />
    </>
  )
}

const KEYMAP = {
  KeyW: 'forward',
  ArrowUp: 'forward',
  KeyS: 'back',
  ArrowDown: 'back',
  KeyA: 'left',
  ArrowLeft: 'left',
  KeyD: 'right',
  ArrowRight: 'right',
}

export default function OpenWorld({ onExit }) {
  const keysRef = useRef({ forward: false, back: false, left: false, right: false })
  const actionRef = useRef(false)
  const punchPendRef = useRef(false)
  const gameRef = useRef({
    playerPos: new THREE.Vector3(0, 0.86, 6),
    playerRotY: Math.PI,
    playerMode: 'walk',
    zone: 'street',
    hp: 100,
    maxHp: 100,
    lastHitAt: -10,
    punch: false,
    speedBoostUntil: 0,
    inv: { cafe: 0, mate: 1, usb: 0 },
    xp: 0,
    level: 1,
    weaponId: 'fists',
    stats: { dist: 0, cafes: 0, usb: 0, koRivals: 0, obelisco: false, car: false, moto: false, casa: false, cafeShop: false },
    done: {},
    msg: '🧉 Arrancás con un mate (tecla 2) · M: misiones',
    msgUntil: 5,
    time: 0,
  })
  const [prompt, setPrompt] = useState('')
  const [weapon, setWeapon] = useState('fists')
  const [showMissions, setShowMissions] = useState(false)
  const [hud, setHud] = useState({
    hp: 100,
    maxHp: 100,
    cafe: 0,
    mate: 1,
    usb: 0,
    msg: '',
    hit: false,
    boost: false,
    level: 1,
    xp: 0,
    xpNext: LEVELS[1],
    weapon: WEAPONS[0],
    missions: [],
    missionsDone: 0,
  })

  const consume = (slot) => {
    const P = gameRef.current
    const t = P.time
    if (slot === 1 && P.inv.cafe > 0) {
      P.inv.cafe--
      P.speedBoostUntil = t + 8
      P.msg = '☕ ¡Cafeína! Velocidad x1.6 durante 8 segundos'
      P.msgUntil = t + 2.5
    } else if (slot === 2 && P.inv.mate > 0) {
      P.inv.mate--
      P.hp = Math.min(100, P.hp + 30)
      P.msg = '🧉 Buen mate: +30 de vida'
      P.msgUntil = t + 2.5
    } else if (slot === 3 && P.inv.usb > 0) {
      P.msg = `💾 Backups coleccionados: ${P.inv.usb}`
      P.msgUntil = t + 2.5
    }
  }

  const cycleWeapon = () => {
    const P = gameRef.current
    const unlocked = unlockedWeapons(P)
    const i = unlocked.findIndex((w) => w.id === P.weaponId)
    const next = unlocked[(i + 1) % unlocked.length]
    P.weaponId = next.id
    P.msg = `${next.icon} ${next.name} equipado (daño ${next.dmg + (P.level - 1) * 8})`
    P.msgUntil = P.time + 2.2
  }

  // sincronizar HUD + evaluar misiones y niveles ~7 veces por segundo
  useEffect(() => {
    const id = setInterval(() => {
      const P = gameRef.current

      // misiones completadas
      MISSIONS.forEach((m) => {
        if (!P.done[m.id] && m.get(P.stats) >= m.target) {
          P.done[m.id] = true
          P.xp += m.xp
          P.msg = `✅ Misión "${m.name}" completada · +${m.xp} XP`
          P.msgUntil = P.time + 3
        }
      })
      // subida de nivel
      while (P.level < MAX_LEVEL && P.xp >= LEVELS[P.level]) {
        P.level++
        P.maxHp = 100 + (P.level - 1) * 15
        P.hp = P.maxHp
        P.msg = `🆙 ¡Nivel ${P.level}! ${UNLOCKS[P.level] ?? ''}`
        P.msgUntil = P.time + 3.5
      }

      setWeapon(P.weaponId)
      const missions = MISSIONS.map((m) => ({
        id: m.id,
        icon: m.icon,
        name: m.name,
        desc: m.desc,
        target: m.target,
        xp: m.xp,
        cur: Math.min(m.target, m.get(P.stats)),
        done: !!P.done[m.id],
      }))
      setHud({
        hp: Math.max(0, Math.round(P.hp)),
        maxHp: P.maxHp,
        cafe: P.inv.cafe,
        mate: P.inv.mate,
        usb: P.inv.usb,
        msg: P.time < P.msgUntil ? P.msg : '',
        hit: P.time - P.lastHitAt < 0.4,
        boost: P.time < P.speedBoostUntil,
        level: P.level,
        xp: P.xp,
        xpNext: P.level < MAX_LEVEL ? LEVELS[P.level] : null,
        weapon: WEAPONS.find((w) => w.id === P.weaponId) ?? WEAPONS[0],
        missions,
        missionsDone: missions.filter((m) => m.done).length,
      })
    }, 140)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    const down = (e) => {
      const k = KEYMAP[e.code]
      if (k) {
        keysRef.current[k] = true
        e.preventDefault()
      }
      if (e.code === 'KeyE') actionRef.current = true
      if (e.code === 'KeyF') punchPendRef.current = true
      if (e.code === 'KeyQ') cycleWeapon()
      if (e.code === 'KeyM') setShowMissions((v) => !v)
      if (e.code === 'Digit1') consume(1)
      if (e.code === 'Digit2') consume(2)
      if (e.code === 'Digit3') consume(3)
      if (e.code === 'Escape') onExit()
    }
    const up = (e) => {
      const k = KEYMAP[e.code]
      if (k) keysRef.current[k] = false
    }
    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    return () => {
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up)
    }
  }, [onExit])

  const press = (dir, value) => (e) => {
    e.preventDefault()
    keysRef.current[dir] = value
  }

  return (
    <div className="world">
      <Canvas shadows dpr={[1, 2]} camera={{ fov: 55, near: 0.1, far: 200 }}>
        <WorldScene keysRef={keysRef} actionRef={actionRef} punchPendRef={punchPendRef} gameRef={gameRef} setPrompt={setPrompt} weapon={weapon} />
      </Canvas>

      {hud.hit && <div className="hit-flash" />}

      <div className="world-ui">
        <button className="exit-btn" onClick={onExit}>
          ← Volver al portfolio
        </button>
        <div className="world-title">
          <strong>Plaza de la República</strong>
          <span>Obelisco · Buenos Aires, Argentina 🇦🇷</span>
        </div>

        {/* HUD: vida + nivel/XP + inventario + arma */}
        <div className="hud">
          <div className="hp-row">
            <span className="hp-label">❤️</span>
            <div className="hp-bar">
              <div
                className="hp-fill"
                style={{
                  width: `${(hud.hp / hud.maxHp) * 100}%`,
                  background: hud.hp / hud.maxHp > 0.4 ? 'var(--accent)' : '#ff5d5d',
                }}
              />
            </div>
            {hud.boost && <span className="boost-tag">☕ x1.6</span>}
          </div>
          <div className="hp-row">
            <span className="lvl-badge">Nv {hud.level}</span>
            <div className="hp-bar xp-bar">
              <div
                className="hp-fill"
                style={{
                  width: hud.xpNext ? `${Math.min(100, (hud.xp / hud.xpNext) * 100)}%` : '100%',
                  background: '#ffd166',
                }}
              />
            </div>
            <span className="xp-text">{hud.xpNext ? `${hud.xp}/${hud.xpNext} XP` : 'MAX 👑'}</span>
          </div>
          <div className="inv-row">
            <button onClick={cycleWeapon} title={`Arma equipada: ${hud.weapon.name} (Q cambia)`}>
              <span className="slot-key">Q</span>
              {hud.weapon.icon}
            </button>
            <button onClick={() => consume(1)} title="Café: velocidad">
              <span className="slot-key">1</span>☕<b>{hud.cafe}</b>
            </button>
            <button onClick={() => consume(2)} title="Mate: +30 vida">
              <span className="slot-key">2</span>🧉<b>{hud.mate}</b>
            </button>
            <button onClick={() => consume(3)} title="USB: coleccionable">
              <span className="slot-key">3</span>💾<b>{hud.usb}</b>
            </button>
            <button onClick={() => setShowMissions((v) => !v)} title="Misiones (M)">
              <span className="slot-key">M</span>📋<b>{hud.missionsDone}/{hud.missions.length}</b>
            </button>
          </div>
        </div>

        {/* panel de misiones */}
        {showMissions && (
          <div className="missions">
            <div className="m-head">
              📋 Misiones · Nivel {hud.level} · {hud.xp} XP
              <button onClick={() => setShowMissions(false)}>✕</button>
            </div>
            <div className="m-list">
              {hud.missions.map((m) => (
                <div key={m.id} className={`m-item${m.done ? ' done' : ''}`}>
                  <div className="m-row">
                    <span>
                      {m.icon} {m.name}
                    </span>
                    <b>{m.done ? '✓' : `${m.cur}/${m.target}`}</b>
                  </div>
                  <small>
                    {m.desc} · +{m.xp} XP
                  </small>
                  <div className="m-bar">
                    <div style={{ width: `${(m.cur / m.target) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {hud.msg && <div className="world-msg">{hud.msg}</div>}
        {prompt && <div className="world-prompt">{prompt}</div>}
        <div className="world-help">WASD: moverte · E: interactuar · F: pelear · Q: arma · M: misiones · ESC: salir</div>
      </div>

      {/* controles táctiles */}
      <div className="touch-actions">
        <button
          className="action-btn punch"
          onPointerDown={(e) => {
            e.preventDefault()
            punchPendRef.current = true
          }}
        >
          👊
        </button>
        <button
          className="action-btn"
          onPointerDown={(e) => {
            e.preventDefault()
            actionRef.current = true
          }}
        >
          E
        </button>
      </div>
      <div className="dpad">
        <button onPointerDown={press('forward', true)} onPointerUp={press('forward', false)} onPointerLeave={press('forward', false)}>
          ▲
        </button>
        <div className="dpad-row">
          <button onPointerDown={press('left', true)} onPointerUp={press('left', false)} onPointerLeave={press('left', false)}>
            ◀
          </button>
          <button onPointerDown={press('back', true)} onPointerUp={press('back', false)} onPointerLeave={press('back', false)}>
            ▼
          </button>
          <button onPointerDown={press('right', true)} onPointerUp={press('right', false)} onPointerLeave={press('right', false)}>
            ▶
          </button>
        </div>
      </div>
    </div>
  )
}
