import { useEffect, useRef } from 'react'
import { useContent } from '../data/store.js'

/* Hook simple: agrega .show a los .reveal cuando entran en pantalla */
function useReveal(rootRef) {
  useEffect(() => {
    const els = rootRef.current?.querySelectorAll('.reveal') ?? []
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('show')),
      { threshold: 0.18 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [rootRef])
}

export default function Overlay({ theme = 'dev' }) {
  const ref = useRef()
  useReveal(ref)
  const cyber = theme === 'cyber'
  const { profile: PROFILE, skills: SKILLS, projects: PROJECTS } = useContent()

  return (
    <main ref={ref}>
      {/* ===== HERO ===== */}
      <section className="section hero" id="inicio">
        <div className="content">
          <p className="kicker reveal">{cyber ? '~$ sudo ./blue-team --defend' : '~$ whoami'}</p>
          <h1 className="reveal">
            IGNACIO
            <br />
            <span className="accent">LAVEZZARI</span>
          </h1>
          <p className="subtitle reveal">
            {cyber ? (
              <>
                🛡️ {PROFILE.roles[0]} <span className="dot">●</span> neutralizando amenazas en vivo
              </>
            ) : (
              <>
                💻 {PROFILE.roles[1]} <span className="dot">●</span> construyendo cosas con código
              </>
            )}
          </p>
          <p className="hint reveal">▼ Scrolleá para conocerme (mi funko te acompaña)</p>
        </div>
      </section>

      {/* ===== SOBRE MÍ ===== */}
      <section className="section right" id="sobre-mi">
        <div className="content card">
          <h2 className="reveal">
            <span className="num">01.</span> Sobre mí
          </h2>
          {PROFILE.about.map((p, i) => (
            <p key={i} className="reveal">
              {p}
            </p>
          ))}
          <p className="reveal mono small">📍 {PROFILE.location}</p>
        </div>
      </section>

      {/* ===== SKILLS ===== */}
      <section className="section left" id="skills">
        <div className="content card">
          <h2 className="reveal">
            <span className="num">02.</span> Skills
          </h2>
          <div className="skills-grid">
            {Object.entries(SKILLS).map(([area, items]) => (
              <div key={area} className="skill-col reveal">
                <h3>{area === 'Ciberseguridad' ? '🛡️ ' : '💻 '}{area}</h3>
                <ul>
                  {items.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PROYECTOS ===== */}
      <section className="section projects" id="proyectos">
        <div className="content wide">
          <h2 className="reveal">
            <span className="num">03.</span> Proyectos
          </h2>
          <div className="projects-grid">
            {PROJECTS.map((p) => (
              <a key={p.title} className="project-card reveal" href={p.link} target="_blank" rel="noreferrer">
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <div className="tags">
                  {p.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CONTACTO ===== */}
      <section className="section contact" id="contacto">
        <div className="content center">
          <h2 className="reveal">
            <span className="num">04.</span> Contacto
          </h2>
          <p className="reveal">¿Tenés un proyecto o una vulnerabilidad que te quita el sueño? Hablemos.</p>
          <div className="contact-links reveal">
            <a href={`mailto:${PROFILE.email}`}>✉️ {PROFILE.email}</a>
            <a href={PROFILE.github} target="_blank" rel="noreferrer">
              ⌥ GitHub
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
              in LinkedIn
            </a>
          </div>
          <p className="footer reveal mono small">
            © {new Date().getFullYear()} Ignacio Lavezzari — hecho con React, Three.js y ☕
          </p>
        </div>
      </section>
    </main>
  )
}
