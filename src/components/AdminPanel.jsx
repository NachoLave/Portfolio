import { useRef, useState } from 'react'
import { getContent, setContent, resetContent, generateContentJs } from '../data/store.js'

/**
 * ⚙️ Panel de administrador: editá tu perfil, proyectos, skills y las
 * publicidades del mundo 3D sin tocar código. Los cambios se aplican en vivo
 * y quedan guardados en este navegador (localStorage).
 */

const EMPTY_PROJECT = { title: 'Nuevo proyecto', description: '', tags: [], link: '#' }
const EMPTY_AD = { title: 'NUEVO CARTEL', subtitle: '', color: '#00ffae' }

function clone(x) {
  return JSON.parse(JSON.stringify(x))
}

export default function AdminPanel({ onClose }) {
  const [draft, setDraft] = useState(() => clone(getContent()))
  const [tab, setTab] = useState('proyectos')
  const [toast, setToast] = useState('')
  const fileRef = useRef()

  const up = (fn) => {
    const d = clone(draft)
    fn(d)
    setDraft(d)
  }
  const flash = (msg) => {
    setToast(msg)
    setTimeout(() => setToast(''), 2200)
  }

  const save = () => {
    setContent(draft)
    flash('💾 Guardado: los cambios ya están aplicados')
  }
  const reset = () => {
    if (!window.confirm('¿Volver a los valores originales del código? Se pierden los cambios del navegador.')) return
    resetContent()
    setDraft(clone(getContent()))
    flash('↩️ Restaurado a los valores originales')
  }
  const exportJson = () => {
    const blob = new Blob([JSON.stringify(draft, null, 2)], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'portfolio-contenido.json'
    a.click()
    URL.revokeObjectURL(a.href)
  }
  const importJson = (e) => {
    const f = e.target.files?.[0]
    if (!f) return
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result)
        const merged = { ...clone(getContent()), ...data }
        setDraft(merged)
        setContent(merged)
        flash('⬆️ Importado y aplicado')
      } catch {
        flash('❌ El archivo no es un JSON válido')
      }
    }
    reader.readAsText(f)
    e.target.value = ''
  }
  const copyJs = async () => {
    setContent(draft)
    try {
      await navigator.clipboard.writeText(generateContentJs())
      flash('📋 Copiado: pegalo en src/data/content.js para hacerlo permanente')
    } catch {
      exportJson()
      flash('No se pudo copiar; te descargué el JSON en su lugar')
    }
  }

  return (
    <div className="admin-overlay">
      <div className="admin-panel">
        <header className="admin-head">
          <h2>⚙️ Administrador</h2>
          <div className="admin-actions">
            <button className="primary" onClick={save}>
              💾 Guardar
            </button>
            <button onClick={exportJson} title="Descarga un respaldo JSON">
              ⬇️ Exportar
            </button>
            <button onClick={() => fileRef.current?.click()} title="Carga un respaldo JSON">
              ⬆️ Importar
            </button>
            <input ref={fileRef} type="file" accept=".json" hidden onChange={importJson} />
            <button onClick={copyJs} title="Copia un content.js listo para pegar en el código">
              📋 content.js
            </button>
            <button onClick={reset}>↩️ Original</button>
            <button className="close" onClick={onClose}>
              ✕
            </button>
          </div>
        </header>

        <p className="admin-note">
          Los cambios se aplican en vivo y quedan guardados <b>en este navegador</b>. Para que sean permanentes en el
          código: <b>📋 content.js</b> y pegalo en <code>src/data/content.js</code>.
        </p>

        <nav className="admin-tabs">
          {[
            ['proyectos', '🧪 Proyectos'],
            ['perfil', '👤 Perfil'],
            ['skills', '🛠️ Skills'],
            ['ads', '📺 Publicidades'],
          ].map(([id, label]) => (
            <button key={id} className={tab === id ? 'on' : ''} onClick={() => setTab(id)}>
              {label}
            </button>
          ))}
        </nav>

        <div className="admin-body">
          {/* ===== PROYECTOS ===== */}
          {tab === 'proyectos' && (
            <>
              {draft.projects.map((p, i) => (
                <div key={i} className="admin-card">
                  <div className="admin-card-head">
                    <b>#{i + 1}</b>
                    <div>
                      <button disabled={i === 0} onClick={() => up((d) => d.projects.splice(i - 1, 0, d.projects.splice(i, 1)[0]))}>
                        ↑
                      </button>
                      <button
                        disabled={i === draft.projects.length - 1}
                        onClick={() => up((d) => d.projects.splice(i + 1, 0, d.projects.splice(i, 1)[0]))}
                      >
                        ↓
                      </button>
                      <button className="danger" onClick={() => up((d) => d.projects.splice(i, 1))}>
                        🗑
                      </button>
                    </div>
                  </div>
                  <label>
                    Título
                    <input value={p.title} onChange={(e) => up((d) => (d.projects[i].title = e.target.value))} />
                  </label>
                  <label>
                    Descripción
                    <textarea
                      rows={3}
                      value={p.description}
                      onChange={(e) => up((d) => (d.projects[i].description = e.target.value))}
                    />
                  </label>
                  <div className="admin-row">
                    <label>
                      Tags (separados por coma)
                      <input
                        value={p.tags.join(', ')}
                        onChange={(e) =>
                          up((d) => (d.projects[i].tags = e.target.value.split(',').map((t) => t.trim()).filter(Boolean)))
                        }
                      />
                    </label>
                    <label>
                      Link (URL del repo o demo)
                      <input value={p.link} onChange={(e) => up((d) => (d.projects[i].link = e.target.value))} />
                    </label>
                  </div>
                </div>
              ))}
              <button className="admin-add" onClick={() => up((d) => d.projects.push(clone(EMPTY_PROJECT)))}>
                ＋ Agregar proyecto
              </button>
            </>
          )}

          {/* ===== PERFIL ===== */}
          {tab === 'perfil' && (
            <div className="admin-card">
              <label>
                Nombre
                <input value={draft.profile.name} onChange={(e) => up((d) => (d.profile.name = e.target.value))} />
              </label>
              <div className="admin-row">
                <label>
                  Rol 1 (modo ciberseguridad)
                  <input value={draft.profile.roles[0]} onChange={(e) => up((d) => (d.profile.roles[0] = e.target.value))} />
                </label>
                <label>
                  Rol 2 (modo desarrollador)
                  <input value={draft.profile.roles[1]} onChange={(e) => up((d) => (d.profile.roles[1] = e.target.value))} />
                </label>
              </div>
              <label>
                Sobre mí (un párrafo por línea en blanco)
                <textarea
                  rows={7}
                  value={draft.profile.about.join('\n\n')}
                  onChange={(e) =>
                    up((d) => (d.profile.about = e.target.value.split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean)))
                  }
                />
              </label>
              <div className="admin-row">
                <label>
                  Email
                  <input value={draft.profile.email} onChange={(e) => up((d) => (d.profile.email = e.target.value))} />
                </label>
                <label>
                  Ubicación
                  <input value={draft.profile.location} onChange={(e) => up((d) => (d.profile.location = e.target.value))} />
                </label>
              </div>
              <div className="admin-row">
                <label>
                  GitHub (URL)
                  <input value={draft.profile.github} onChange={(e) => up((d) => (d.profile.github = e.target.value))} />
                </label>
                <label>
                  LinkedIn (URL)
                  <input value={draft.profile.linkedin} onChange={(e) => up((d) => (d.profile.linkedin = e.target.value))} />
                </label>
              </div>
            </div>
          )}

          {/* ===== SKILLS ===== */}
          {tab === 'skills' &&
            Object.entries(draft.skills).map(([area, items]) => (
              <div key={area} className="admin-card">
                <label>
                  Área
                  <input
                    value={area}
                    onChange={(e) =>
                      up((d) => {
                        const entries = Object.entries(d.skills).map(([k, v]) => (k === area ? [e.target.value, v] : [k, v]))
                        d.skills = Object.fromEntries(entries)
                      })
                    }
                  />
                </label>
                <label>
                  Skills (una por línea)
                  <textarea
                    rows={8}
                    value={items.join('\n')}
                    onChange={(e) => up((d) => (d.skills[area] = e.target.value.split('\n').map((s) => s.trim()).filter(Boolean)))}
                  />
                </label>
              </div>
            ))}

          {/* ===== PUBLICIDADES ===== */}
          {tab === 'ads' && (
            <>
              <p className="admin-note">Aparecen en los carteles de la avenida y los techos del mundo 3D.</p>
              {draft.billboards.map((ad, i) => (
                <div key={i} className="admin-card">
                  <div className="admin-card-head">
                    <b>Cartel #{i + 1}</b>
                    <button className="danger" onClick={() => up((d) => d.billboards.splice(i, 1))}>
                      🗑
                    </button>
                  </div>
                  <div className="admin-row">
                    <label>
                      Título
                      <input value={ad.title} onChange={(e) => up((d) => (d.billboards[i].title = e.target.value))} />
                    </label>
                    <label>
                      Subtítulo
                      <input value={ad.subtitle} onChange={(e) => up((d) => (d.billboards[i].subtitle = e.target.value))} />
                    </label>
                    <label className="color-label">
                      Color
                      <input type="color" value={ad.color} onChange={(e) => up((d) => (d.billboards[i].color = e.target.value))} />
                    </label>
                  </div>
                </div>
              ))}
              <button className="admin-add" onClick={() => up((d) => d.billboards.push(clone(EMPTY_AD)))}>
                ＋ Agregar cartel
              </button>
            </>
          )}
        </div>

        {toast && <div className="admin-toast">{toast}</div>}
      </div>
    </div>
  )
}
