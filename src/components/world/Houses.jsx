import * as THREE from 'three'
import { WallSign } from './Billboards.jsx'
import { useContent } from '../../data/store.js'

/* Casita con puerta brillante a la que se puede entrar (E) */
export function House({ sign, color = '#b08968', signColor = '#00ffae', ...props }) {
  return (
    <group {...props}>
      {/* paredes */}
      <mesh position={[0, 1.5, 0]} castShadow receiveShadow>
        <boxGeometry args={[4.2, 3, 4]} />
        <meshStandardMaterial color={color} roughness={0.9} />
      </mesh>
      {/* techo */}
      <mesh position={[0, 3.7, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[3.3, 1.5, 4]} />
        <meshStandardMaterial color="#8c3b2e" roughness={0.9} flatShading />
      </mesh>
      {/* puerta con marco brillante (el frente mira a +z local) */}
      <mesh position={[0, 1, 2.03]}>
        <planeGeometry args={[1.15, 1.95]} />
        <meshStandardMaterial color={signColor} emissive={signColor} emissiveIntensity={0.9} />
      </mesh>
      <mesh position={[0, 0.95, 2.05]}>
        <boxGeometry args={[0.95, 1.75, 0.08]} />
        <meshStandardMaterial color="#2a2e36" roughness={0.7} />
      </mesh>
      <mesh position={[0.3, 0.95, 2.1]}>
        <sphereGeometry args={[0.045, 8, 8]} />
        <meshStandardMaterial color="#d9c06a" metalness={0.7} roughness={0.3} />
      </mesh>
      {/* ventanas */}
      <mesh position={[-1.3, 1.8, 2.01]}>
        <planeGeometry args={[0.85, 0.85]} />
        <meshStandardMaterial color="#ffeb99" emissive="#ffe9a3" emissiveIntensity={0.8} />
      </mesh>
      <mesh position={[1.3, 1.8, 2.01]}>
        <planeGeometry args={[0.85, 0.85]} />
        <meshStandardMaterial color="#ffeb99" emissive="#ffe9a3" emissiveIntensity={0.8} />
      </mesh>
      {/* cartel sobre la puerta */}
      <WallSign title={sign} color={signColor} width={2.6} height={0.8} position={[0, 2.6, 2.06]} />
    </group>
  )
}

function Table({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.7, 0]} castShadow>
        <cylinderGeometry args={[0.55, 0.55, 0.06, 16]} />
        <meshStandardMaterial color="#7a5b3a" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.35, 0]}>
        <cylinderGeometry args={[0.06, 0.08, 0.7, 8]} />
        <meshStandardMaterial color="#4a3622" roughness={0.85} />
      </mesh>
      {[0.7, -0.7].map((x) => (
        <mesh key={x} position={[x, 0.3, 0]} castShadow>
          <cylinderGeometry args={[0.2, 0.22, 0.6, 10]} />
          <meshStandardMaterial color="#5a4530" roughness={0.85} />
        </mesh>
      ))}
    </group>
  )
}

/**
 * Interior de un edificio: una caja con materiales BackSide (sólo se ve desde
 * adentro) ubicada lejos de la calle. Se entra/sale por teletransporte (E).
 */
export function Interior({ center, kind }) {
  const { projects: PROJECTS } = useContent()
  const [cx, , cz] = center
  return (
    <group position={[cx, 0, cz]}>
      {/* paredes + techo */}
      <mesh position={[0, 1.8, 0]}>
        <boxGeometry args={[8, 3.6, 8]} />
        <meshStandardMaterial color={kind === 'casa' ? '#9b8a76' : '#7c6a55'} side={THREE.BackSide} roughness={0.95} />
      </mesh>
      {/* piso */}
      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[8, 8]} />
        <meshStandardMaterial color={kind === 'casa' ? '#8a6a48' : '#6b5138'} roughness={0.9} />
      </mesh>
      <pointLight position={[0, 3, 0]} intensity={26} distance={11} color="#ffe9c4" />

      {/* puerta de salida (pared +z) */}
      <mesh position={[0, 1.05, 3.95]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[1.15, 2]} />
        <meshStandardMaterial color="#00ffae" emissive="#00ffae" emissiveIntensity={0.7} />
      </mesh>
      <mesh position={[0, 1, 3.9]} rotation={[0, Math.PI, 0]}>
        <boxGeometry args={[0.95, 1.8, 0.06]} />
        <meshStandardMaterial color="#2a2e36" roughness={0.7} />
      </mesh>

      {kind === 'casa' ? (
        <>
          {/* cama */}
          <mesh position={[-2.6, 0.35, -2.4]} castShadow>
            <boxGeometry args={[1.7, 0.5, 2.6]} />
            <meshStandardMaterial color="#4263a5" roughness={0.9} />
          </mesh>
          <mesh position={[-2.6, 0.65, -3.3]}>
            <boxGeometry args={[1.3, 0.18, 0.6]} />
            <meshStandardMaterial color="#f0f0f0" roughness={0.9} />
          </mesh>
          {/* escritorio con setup */}
          <mesh position={[2.6, 0.78, -2.8]} castShadow>
            <boxGeometry args={[2.4, 0.08, 1]} />
            <meshStandardMaterial color="#6b4f2e" roughness={0.8} />
          </mesh>
          {[1.6, 3.6].map((x) => (
            <mesh key={x} position={[x - 0, 0.39, -2.8]}>
              <boxGeometry args={[0.08, 0.78, 0.9]} />
              <meshStandardMaterial color="#4a3622" roughness={0.85} />
            </mesh>
          ))}
          {/* monitores con código */}
          <WallSign title="while(true)" subtitle="aprender()" color="#00ffae" width={1.1} height={0.65} position={[2.2, 1.35, -3.1]} rotation={[0, 0, 0]} />
          <WallSign title="$ npm run dev" subtitle="ready in 300ms" color="#4cc9f0" width={0.95} height={0.6} position={[3.3, 1.32, -3.05]} rotation={[0, -0.25, 0]} />
          {/* silla gamer */}
          <mesh position={[2.6, 0.45, -1.7]} castShadow>
            <boxGeometry args={[0.6, 0.12, 0.6]} />
            <meshStandardMaterial color="#1d2129" roughness={0.7} />
          </mesh>
          <mesh position={[2.6, 0.95, -1.4]} rotation={[0.12, 0, 0]}>
            <boxGeometry args={[0.6, 0.9, 0.12]} />
            <meshStandardMaterial color="#d11f3f" roughness={0.7} />
          </mesh>
          {/* alfombra */}
          <mesh position={[0, 0.02, 0.5]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[1.6, 24]} />
            <meshStandardMaterial color="#23406e" roughness={1} />
          </mesh>
          {/* posters de proyectos */}
          {PROJECTS.slice(0, 3).map((p, i) => (
            <WallSign
              key={p.title}
              title={p.title}
              subtitle={p.tags[0]}
              color={['#00ffae', '#4cc9f0', '#ffd166'][i]}
              width={1.7}
              height={0.95}
              position={[-3.95, 1.9, -2 + i * 2]}
              rotation={[0, Math.PI / 2, 0]}
            />
          ))}
        </>
      ) : (
        <>
          {/* mostrador del café */}
          <mesh position={[-2.9, 0.6, 0]} castShadow>
            <boxGeometry args={[1.1, 1.2, 4.6]} />
            <meshStandardMaterial color="#5a4530" roughness={0.85} />
          </mesh>
          {/* máquina de espresso */}
          <mesh position={[-2.9, 1.5, -0.6]} castShadow>
            <boxGeometry args={[0.7, 0.6, 0.8]} />
            <meshStandardMaterial color="#c0c4cc" metalness={0.7} roughness={0.3} />
          </mesh>
          <mesh position={[-2.9, 1.86, -0.6]}>
            <cylinderGeometry args={[0.1, 0.1, 0.12, 10]} />
            <meshStandardMaterial color="#2a2e36" roughness={0.6} />
          </mesh>
          {/* mesas */}
          <Table position={[1.4, 0, -1.6]} />
          <Table position={[1.6, 0, 1.8]} />
          {/* pizarra de menú */}
          <WallSign
            title='café ".code"'
            subtitle="café gratis para devs ☕"
            color="#ffd166"
            width={2.6}
            height={1.3}
            position={[0, 2.1, -3.95]}
          />
        </>
      )}
    </group>
  )
}
