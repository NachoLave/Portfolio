import { useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import PortfolioScene from './components/PortfolioScene.jsx'
import Overlay from './components/Overlay.jsx'
import OpenWorld from './components/OpenWorld.jsx'
import { CyberFx, DevFx } from './components/ModeFx.jsx'
import AdminPanel from './components/AdminPanel.jsx'

export default function App() {
  const [mode, setMode] = useState('portfolio') // 'portfolio' | 'world'
  const [theme, setTheme] = useState('cyber') // 'cyber' | 'dev'
  const [admin, setAdmin] = useState(false)
  const scrollRef = useRef(0)

  useEffect(() => {
    if (mode !== 'portfolio') return
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      scrollRef.current = max > 0 ? window.scrollY / max : 0
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [mode])

  useEffect(() => {
    document.body.classList.toggle('theme-cyber', theme === 'cyber')
  }, [theme])

  if (mode === 'world') {
    return <OpenWorld onExit={() => setMode('portfolio')} />
  }

  return (
    <>
      <div className="canvas-bg">
        <Canvas shadows dpr={[1, 2]} camera={{ position: [0, 0.75, 4.4], fov: 42 }}>
          <PortfolioScene scrollRef={scrollRef} theme={theme} />
        </Canvas>
      </div>

      {theme === 'cyber' ? <CyberFx /> : <DevFx />}

      <Overlay theme={theme} />

      {/* selector de modo */}
      <div className="mode-switch">
        <button className={theme === 'cyber' ? 'on' : ''} onClick={() => setTheme('cyber')}>
          🛡️ Ciberseguridad
        </button>
        <button className={theme === 'dev' ? 'on' : ''} onClick={() => setTheme('dev')}>
          💻 Desarrollador
        </button>
        <button className="world-btn" onClick={() => setMode('world')}>
          🌎 Mundo libre
        </button>
        <button className="admin-btn" title="Panel de administrador" onClick={() => setAdmin(true)}>
          ⚙️
        </button>
      </div>

      <button className="world-tab" onClick={() => setMode('world')} title="Entrar al mundo 3D">
        🕹️ MUNDO LIBRE · OBELISCO
      </button>

      {admin && <AdminPanel onClose={() => setAdmin(false)} />}
    </>
  )
}
