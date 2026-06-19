import { useSyncExternalStore } from 'react'
import { PROFILE, SKILLS, BILLBOARDS, PROJECTS } from './content.js'

/**
 * Store de contenido editable desde el panel de administrador (⚙️).
 * - Los valores por defecto salen de src/data/content.js
 * - Los cambios del admin se guardan en localStorage de este navegador
 * - Exportá/Importá JSON para respaldar, o "Copiar content.js" para
 *   hacer los cambios permanentes en el código fuente.
 */

const KEY = 'portfolio-admin-content-v1'

const DEFAULTS = {
  profile: PROFILE,
  skills: SKILLS,
  billboards: BILLBOARDS,
  projects: PROJECTS,
}

function clone(x) {
  return JSON.parse(JSON.stringify(x))
}

function load() {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) {
      const saved = JSON.parse(raw)
      return { ...clone(DEFAULTS), ...saved }
    }
  } catch {
    /* localStorage puede no estar disponible (file:// estricto, etc.) */
  }
  return clone(DEFAULTS)
}

let state = load()
const listeners = new Set()

export function getContent() {
  return state
}

export function setContent(next) {
  state = clone(next)
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    /* sin persistencia: igual aplica en vivo */
  }
  listeners.forEach((l) => l())
}

export function resetContent() {
  try {
    localStorage.removeItem(KEY)
  } catch {
    /* noop */
  }
  state = clone(DEFAULTS)
  listeners.forEach((l) => l())
}

function subscribe(fn) {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

/* Hook reactivo: funciona también adentro del <Canvas> de three.js */
export function useContent() {
  return useSyncExternalStore(subscribe, getContent)
}

/* Genera el texto de un content.js nuevo con los datos actuales,
   para pegarlo en src/data/content.js y hacer los cambios permanentes */
export function generateContentJs() {
  const s = state
  const j = (x) => JSON.stringify(x, null, 2)
  return `// ✏️ Generado desde el panel de administrador del portfolio.
// Reemplazá TODO el contenido de src/data/content.js por este archivo.

export const PROFILE = ${j(s.profile)}

export const SKILLS = ${j(s.skills)}

export const BILLBOARDS = ${j(s.billboards)}

export const PROJECTS = ${j(s.projects)}
`
}
