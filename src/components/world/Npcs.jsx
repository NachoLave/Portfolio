import { useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { weaponStats } from './game.js'

const SHIRTS = ['#e07a5f', '#3d8bfd', '#f2cc8f', '#81b29a', '#9d4edd', '#06d6a0']
const SKINS = ['#f0c590', '#d9a06b', '#b07b4f', '#f4d7b0']
const HAIRS = ['#15110e', '#4a3622', '#8a5a2b', '#3c3c3c']
const WORLD_LIMIT = 37

/**
 * Figura estilo funko (cabezona, proporcional al personaje principal).
 * Los refs quedan guardados en el objeto mutable `p`.
 */
function Person({ p }) {
  return (
    <group ref={(el) => (p.g = el)} scale={p.size}>
      {/* cabeza grande */}
      <group position={[0, 1.85, 0]}>
        <mesh castShadow scale={[1, 0.95, 0.92]}>
          <sphereGeometry args={[0.42, 20, 16]} />
          <meshStandardMaterial color={p.skin} roughness={0.7} />
        </mesh>
        {/* pelo */}
        <mesh position={[0, 0.07, -0.07]} scale={[1.02, 0.97, 0.97]}>
          <sphereGeometry args={[0.42, 20, 16]} />
          <meshStandardMaterial color={p.hair} roughness={0.95} />
        </mesh>
        {p.aggressive && (
          <>
            {/* gorra del rival */}
            <mesh position={[0, 0.3, 0.05]} scale={[1, 0.45, 1]}>
              <sphereGeometry args={[0.4, 14, 10]} />
              <meshStandardMaterial color="#1d1d22" roughness={0.8} />
            </mesh>
            <mesh position={[0, 0.18, 0.4]} rotation={[0.25, 0, 0]}>
              <boxGeometry args={[0.5, 0.04, 0.3]} />
              <meshStandardMaterial color="#1d1d22" roughness={0.8} />
            </mesh>
          </>
        )}
        {/* ojos grandes negros */}
        {[1, -1].map((s) => (
          <mesh key={s} position={[0.14 * s, 0, 0.36]}>
            <sphereGeometry args={[0.065, 12, 10]} />
            <meshStandardMaterial color="#0a0a0a" roughness={0.2} />
          </mesh>
        ))}
        {/* cejas (los rivales las tienen enojadas) */}
        <mesh position={[0.14, 0.11, 0.37]} rotation={[0, 0, p.aggressive ? -0.45 : -0.06]}>
          <boxGeometry args={[0.13, 0.032, 0.03]} />
          <meshStandardMaterial color={p.hair} />
        </mesh>
        <mesh position={[-0.14, 0.11, 0.37]} rotation={[0, 0, p.aggressive ? 0.45 : 0.06]}>
          <boxGeometry args={[0.13, 0.032, 0.03]} />
          <meshStandardMaterial color={p.hair} />
        </mesh>
        {/* orejas */}
        <mesh position={[0.4, -0.02, 0]} scale={[0.5, 1, 0.8]}>
          <sphereGeometry args={[0.07, 10, 8]} />
          <meshStandardMaterial color={p.skin} roughness={0.7} />
        </mesh>
        <mesh position={[-0.4, -0.02, 0]} scale={[0.5, 1, 0.8]}>
          <sphereGeometry args={[0.07, 10, 8]} />
          <meshStandardMaterial color={p.skin} roughness={0.7} />
        </mesh>
      </group>
      {/* torso */}
      <mesh position={[0, 1.22, 0]} castShadow>
        <cylinderGeometry args={[0.17, 0.25, 0.6, 12]} />
        <meshStandardMaterial color={p.shirt} roughness={0.85} />
      </mesh>
      {/* caderas */}
      <mesh position={[0, 0.92, 0]}>
        <sphereGeometry args={[0.23, 12, 10]} />
        <meshStandardMaterial color={p.pants} roughness={0.9} />
      </mesh>
      {/* brazos */}
      <group ref={(el) => (p.armL = el)} position={[0.29, 1.42, 0]}>
        <mesh position={[0, -0.24, 0]}>
          <cylinderGeometry args={[0.055, 0.048, 0.48, 10]} />
          <meshStandardMaterial color={p.skin} roughness={0.75} />
        </mesh>
        <mesh position={[0, -0.5, 0]}>
          <sphereGeometry args={[0.06, 10, 8]} />
          <meshStandardMaterial color={p.skin} roughness={0.75} />
        </mesh>
      </group>
      <group ref={(el) => (p.armR = el)} position={[-0.29, 1.42, 0]}>
        <mesh position={[0, -0.24, 0]}>
          <cylinderGeometry args={[0.055, 0.048, 0.48, 10]} />
          <meshStandardMaterial color={p.skin} roughness={0.75} />
        </mesh>
        <mesh position={[0, -0.5, 0]}>
          <sphereGeometry args={[0.06, 10, 8]} />
          <meshStandardMaterial color={p.skin} roughness={0.75} />
        </mesh>
      </group>
      {/* piernas */}
      <group ref={(el) => (p.legL = el)} position={[0.13, 0.9, 0]}>
        <mesh position={[0, -0.42, 0]} castShadow>
          <cylinderGeometry args={[0.085, 0.075, 0.84, 10]} />
          <meshStandardMaterial color={p.pants} roughness={0.9} />
        </mesh>
        <mesh position={[0, -0.85, 0.06]}>
          <boxGeometry args={[0.14, 0.09, 0.26]} />
          <meshStandardMaterial color={p.shoes} roughness={0.6} />
        </mesh>
      </group>
      <group ref={(el) => (p.legR = el)} position={[-0.13, 0.9, 0]}>
        <mesh position={[0, -0.42, 0]} castShadow>
          <cylinderGeometry args={[0.085, 0.075, 0.84, 10]} />
          <meshStandardMaterial color={p.pants} roughness={0.9} />
        </mesh>
        <mesh position={[0, -0.85, 0.06]}>
          <boxGeometry args={[0.14, 0.09, 0.26]} />
          <meshStandardMaterial color={p.shoes} roughness={0.6} />
        </mesh>
      </group>
    </group>
  )
}

/**
 * Gente del mundo: peatones que pasean y 3 "rivales" (gorra, remera roja y
 * cejas enojadas) que te persiguen y pelean. A todos les podés pegar con F:
 * con dos trompadas caen KO y se levantan a los segundos.
 */
export default function People({ gameRef, count = 14 }) {
  const people = useMemo(() => {
    let s = 5
    const rnd = () => {
      s = (s * 16807) % 2147483647
      return s / 2147483647
    }
    return [...Array(count)].map((_, i) => {
      const aggressive = i < 3
      const circle = !aggressive && i % 3 === 2
      const x = (i % 2 ? 1 : -1) * (9.3 + rnd() * 1.6)
      const z = -30 + rnd() * 60
      return {
        aggressive,
        patrol: circle ? 'circle' : 'side',
        laneX: x,
        r: 11 + rnd() * 2.5,
        speed: 1.4 + rnd() * 1.2,
        size: 0.92 + rnd() * 0.18, // variedad de alturas, escala acorde al funko
        phase: rnd() * Math.PI * 2,
        shirt: aggressive ? '#d11f3f' : SHIRTS[Math.floor(rnd() * SHIRTS.length)],
        skin: SKINS[Math.floor(rnd() * SKINS.length)],
        hair: HAIRS[Math.floor(rnd() * HAIRS.length)],
        pants: rnd() > 0.5 ? '#2b3b5e' : '#3c4048',
        shoes: rnd() > 0.5 ? '#f5f5f5' : '#2a2e36',
        // estado mutable
        x: aggressive ? Math.cos(rnd() * 6.28) * 12 : x,
        z: aggressive ? Math.sin(rnd() * 6.28) * 12 - 10 : z,
        a: rnd() * Math.PI * 2,
        dir: rnd() > 0.5 ? 1 : -1,
        rotY: 0,
        state: 'patrol', // patrol | wander | chase | flee | down
        hp: 100,
        timer: 0,
        nextHit: 0,
        punchT: 0,
        walkAmt: 0,
        target: [0, 0],
        fall: 0,
      }
    })
  }, [count])

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime
    const P = gameRef.current
    const punching = P.punch
    P.punch = false
    const px = P.playerPos.x
    const pz = P.playerPos.z
    const canFight = P.playerMode === 'walk' && P.zone === 'street'

    people.forEach((p) => {
      if (!p.g) return
      let moving = 0

      const dxp = px - p.x
      const dzp = pz - p.z
      const dPlayer = Math.hypot(dxp, dzp)

      // ===== golpe del jugador (con el arma equipada) =====
      const W = weaponStats(P)
      if (punching && canFight && dPlayer < W.range && p.state !== 'down') {
        const facing = Math.sin(P.playerRotY) * -dxp + Math.cos(P.playerRotY) * -dzp
        if (facing < -0.2) {
          p.hp -= W.dmg
          if (p.hp <= 0) {
            p.state = 'down'
            p.timer = t + 7
            p.hp = 100
            if (p.aggressive) P.stats.koRivals++
            P.msg = `${W.icon} ¡KO!`
            P.msgUntil = t + 1.8
          } else {
            p.state = p.aggressive ? 'chase' : 'flee'
            p.timer = t + (p.aggressive ? 0 : 3)
            const kb = 0.9 / Math.max(0.3, dPlayer)
            p.x -= dxp * kb
            p.z -= dzp * kb
          }
        }
      }

      // ===== máquina de estados =====
      if (p.state === 'down') {
        p.fall = Math.min(1, p.fall + dt * 4)
        if (t > p.timer) {
          p.state = p.aggressive ? 'chase' : 'wander'
          p.target = [p.x + (Math.random() - 0.5) * 10, p.z + (Math.random() - 0.5) * 10]
        }
      } else {
        p.fall = Math.max(0, p.fall - dt * 3)
      }

      if (p.state === 'patrol') {
        if (p.patrol === 'side') {
          p.z += p.dir * p.speed * dt
          if (Math.abs(p.z) > 33) p.dir *= -1
          p.x = p.laneX
          p.rotY = p.dir > 0 ? 0 : Math.PI
        } else {
          p.a += (p.speed / p.r) * dt * p.dir
          p.x = Math.cos(p.a) * p.r
          p.z = Math.sin(p.a) * p.r - 10
          p.rotY = Math.atan2(-Math.sin(p.a) * p.dir, Math.cos(p.a) * p.dir)
        }
        moving = 1
        if (p.aggressive && canFight && dPlayer < 8) p.state = 'chase'
      } else if (p.state === 'chase') {
        if (!canFight || dPlayer > 12) {
          p.state = 'wander'
          p.target = [p.x + (Math.random() - 0.5) * 10, p.z + (Math.random() - 0.5) * 10]
        } else if (dPlayer > 1.55) {
          p.x += (dxp / dPlayer) * 2.6 * dt
          p.z += (dzp / dPlayer) * 2.6 * dt
          p.rotY = Math.atan2(dxp, dzp)
          moving = 1.4
        } else {
          p.rotY = Math.atan2(dxp, dzp)
          if (t > p.nextHit) {
            p.nextHit = t + 1.4
            p.punchT = 1
            P.hp -= 9
            P.lastHitAt = t
          }
        }
      } else if (p.state === 'flee') {
        if (t > p.timer) {
          p.state = 'wander'
          p.target = [p.x + (Math.random() - 0.5) * 12, p.z + (Math.random() - 0.5) * 12]
        } else if (dPlayer > 0.1) {
          p.x -= (dxp / dPlayer) * 3.4 * dt
          p.z -= (dzp / dPlayer) * 3.4 * dt
          p.rotY = Math.atan2(-dxp, -dzp)
          moving = 1.6
        }
      } else if (p.state === 'wander') {
        const dx = p.target[0] - p.x
        const dz = p.target[1] - p.z
        const d = Math.hypot(dx, dz)
        if (d < 0.5) {
          p.target = [p.x + (Math.random() - 0.5) * 14, p.z + (Math.random() - 0.5) * 14]
        } else {
          p.x += (dx / d) * p.speed * dt
          p.z += (dz / d) * p.speed * dt
          p.rotY = Math.atan2(dx, dz)
          moving = 1
        }
        if (p.aggressive && canFight && dPlayer < 8) p.state = 'chase'
      }

      // límites del mundo y del obelisco
      const rW = Math.hypot(p.x, p.z)
      if (rW > WORLD_LIMIT) {
        p.x *= WORLD_LIMIT / rW
        p.z *= WORLD_LIMIT / rW
        p.target = [p.x * 0.5, p.z * 0.5]
      }
      const rO = Math.hypot(p.x, p.z + 10)
      if (rO < 3.4) {
        p.x += (p.x / rO) * (3.4 - rO)
        p.z += ((p.z + 10) / rO) * (3.4 - rO)
      }

      // ===== aplicar al grupo =====
      p.g.position.set(p.x, 0, p.z)
      p.g.rotation.y = p.rotY
      p.g.rotation.x = -1.5 * p.fall // caída hacia atrás
      p.g.position.y = p.fall * 0.05

      // animación de piernas y brazos
      p.walkAmt += ((moving ? 1 : 0) - p.walkAmt) * Math.min(1, dt * 8)
      const w = Math.sin(t * 6.5 * (moving > 1 ? 1.4 : 1) + p.phase) * 0.5 * p.walkAmt
      if (p.legL) p.legL.rotation.x = w
      if (p.legR) p.legR.rotation.x = -w
      if (p.armL) p.armL.rotation.x = -w * 0.8
      if (p.armR) {
        if (p.punchT > 0) {
          p.punchT = Math.max(0, p.punchT - dt * 3)
          p.armR.rotation.x = -1.6 * Math.sin((1 - p.punchT) * Math.PI)
        } else {
          p.armR.rotation.x = w * 0.8
        }
      }
    })
  })

  return (
    <group>
      {people.map((p, i) => (
        <Person key={i} p={p} />
      ))}
    </group>
  )
}
