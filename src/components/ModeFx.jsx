import { useEffect, useRef, useState } from 'react'

/* ===== Lluvia tipo Matrix (modo ciberseguridad) ===== */
function MatrixRain() {
  const ref = useRef()
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    let raf
    let w = (canvas.width = window.innerWidth)
    let h = (canvas.height = window.innerHeight)
    const resize = () => {
      w = canvas.width = window.innerWidth
      h = canvas.height = window.innerHeight
    }
    window.addEventListener('resize', resize)
    const chars = '01アイウエオ$#@&%<>/{}[];'
    let drops = Array(Math.floor(w / 16))
      .fill(0)
      .map(() => Math.random() * -60)
    let last = 0
    const tick = (ts) => {
      raf = requestAnimationFrame(tick)
      if (ts - last < 55) return
      last = ts
      ctx.fillStyle = 'rgba(5, 7, 10, 0.14)'
      ctx.fillRect(0, 0, w, h)
      ctx.font = '14px monospace'
      if (drops.length !== Math.floor(w / 16)) {
        drops = Array(Math.floor(w / 16))
          .fill(0)
          .map(() => Math.random() * -60)
      }
      drops.forEach((y, i) => {
        ctx.fillStyle = Math.random() > 0.97 ? '#d6ffe6' : '#00ff66'
        ctx.fillText(chars[Math.floor(Math.random() * chars.length)], i * 16, y * 16)
        drops[i] = y * 16 > h && Math.random() > 0.975 ? 0 : y + 1
      })
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])
  return <canvas ref={ref} className="matrix-rain" />
}

/* ===== Popups de malware que van siendo bloqueados ===== */
const THREATS = [
  { name: 'RANSOMWARE.exe', text: 'Encriptando tus archivos...' },
  { name: 'trojan_dropper.bin', text: 'Instalando payload...' },
  { name: 'phishing_kit.html', text: 'Robando credenciales...' },
  { name: 'keylogger.sys', text: 'Capturando pulsaciones...' },
  { name: 'botnet_c2.py', text: 'Conectando al C&C...' },
  { name: 'cryptominer.wasm', text: 'Minando con tu CPU...' },
]

function RansomPopups() {
  const [pops, setPops] = useState([])
  useEffect(() => {
    let id = 0
    const spawn = () => {
      const t = THREATS[Math.floor(Math.random() * THREATS.length)]
      const pop = { id: id++, ...t, top: 12 + Math.random() * 52, left: 4 + Math.random() * 58 }
      setPops((p) => [...p.slice(-1), pop])
      setTimeout(() => setPops((p) => p.filter((x) => x.id !== pop.id)), 5400)
    }
    const first = setTimeout(spawn, 1200)
    const iv = setInterval(spawn, 4300)
    return () => {
      clearTimeout(first)
      clearInterval(iv)
    }
  }, [])
  return (
    <div className="fx-layer">
      {pops.map((p) => (
        <div key={p.id} className="ransom-pop" style={{ top: `${p.top}%`, left: `${p.left}%` }}>
          <div className="rp-head">
            ⚠ {p.name}
            <span>✕</span>
          </div>
          <div className="rp-body">
            <p>{p.text}</p>
            <div className="rp-bar">
              <div />
            </div>
          </div>
          <div className="rp-stamp">🛡️ BLOQUEADO POR IGNACIO</div>
        </div>
      ))}
    </div>
  )
}

/* ===== Terminal con log en vivo (SOC o build, según el modo) ===== */
function TerminalTicker({ lines, title }) {
  const [out, setOut] = useState(() => [lines[0]])
  const idx = useRef(1)
  useEffect(() => {
    setOut([lines[0]])
    idx.current = 1
    const iv = setInterval(() => {
      setOut((o) => [...o.slice(-5), lines[idx.current % lines.length]])
      idx.current++
    }, 1700)
    return () => clearInterval(iv)
  }, [lines])
  return (
    <div className="ticker">
      <div className="ticker-head">
        <i /> {title}
      </div>
      {out.map((l, i) => (
        <div key={`${idx.current}-${i}`} className="ticker-line">
          {l}
        </div>
      ))}
      <div className="ticker-line cursor">▊</div>
    </div>
  )
}

const CYBER_LINES = [
  '🔴 ALERTA: intento de intrusión desde 185.220.xx.xx',
  '🛡️ firewall: IP bloqueada en 0.3s',
  '🔍 escaneo de puertos detectado → honeypot activado',
  '⚔️ ransomware aislado en cuarentena',
  '🧠 analizando muestra en sandbox...',
  '🔐 credenciales rotadas · MFA forzado',
  '📊 SIEM: 1.402 eventos correlacionados',
  '✓ amenaza neutralizada — SOC en verde',
]

const DEV_LINES = [
  '$ npm create portfolio@latest',
  '▸ compilando <Funko /> ... ✓',
  '✓ 58 módulos transformados en 3.2s',
  '$ git commit -m "feat: mundo abierto"',
  '$ docker build -t nacho/api .',
  '✓ tests: 42 passed, 0 failed',
  '$ npm run deploy',
  '🚀 deploy a producción exitoso',
]

export function CyberFx() {
  return (
    <>
      <MatrixRain />
      <RansomPopups />
      <TerminalTicker title="soc@nacho — monitor de amenazas" lines={CYBER_LINES} />
    </>
  )
}

export function DevFx() {
  return <TerminalTicker title="nacho@dev — build log" lines={DEV_LINES} />
}
