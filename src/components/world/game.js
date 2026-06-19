// Definiciones del "modo GTA": armas, misiones y niveles.
// ✏️ Editá acá para balancear el juego o agregar misiones.

export const WEAPONS = [
  { id: 'fists', icon: '👊', name: 'Puños', dmg: 40, range: 2.1 },
  { id: 'keyboard', icon: '⌨️', name: 'Teclado mecánico', dmg: 65, range: 2.4, minLevel: 2 },
  { id: 'antenna', icon: '📡', name: 'Antena deauth', dmg: 100, range: 3.0, minLevel: 3 },
]

/* XP acumulada necesaria para cada nivel (índice = nivel actual) */
export const LEVELS = [0, 100, 220, 360, 500]
export const MAX_LEVEL = LEVELS.length

export const UNLOCKS = {
  2: 'Desbloqueaste ⌨️ Teclado mecánico (Q para equipar)',
  3: 'Desbloqueaste 📡 Antena deauth: KO de un golpe (Q)',
  4: 'Velocidad +15% permanente',
  5: '👑 Sos Leyenda del Obelisco',
}

export const MISSIONS = [
  { id: 'walk', icon: '🚶', name: 'Recorré la ciudad', desc: 'Caminá 150 metros', target: 150, get: (s) => Math.min(150, Math.floor(s.dist)), xp: 60 },
  { id: 'obelisco', icon: '🗼', name: 'Turista', desc: 'Acercate al Obelisco', target: 1, get: (s) => (s.obelisco ? 1 : 0), xp: 40 },
  { id: 'cafes', icon: '☕', name: 'Cafeinómano', desc: 'Juntá 3 cafés', target: 3, get: (s) => s.cafes, xp: 60 },
  { id: 'usb', icon: '💾', name: 'Coleccionista', desc: 'Juntá 3 USBs con backups', target: 3, get: (s) => s.usb, xp: 80 },
  { id: 'auto', icon: '🚗', name: 'Piloto', desc: 'Manejá el descapotable', target: 1, get: (s) => (s.car ? 1 : 0), xp: 50 },
  { id: 'moto', icon: '🏍️', name: 'Motoquero', desc: 'Manejá la moto', target: 1, get: (s) => (s.moto ? 1 : 0), xp: 50 },
  { id: 'casa', icon: '🏠', name: 'Hogar dulce hogar', desc: 'Entrá a la casa de Nacho', target: 1, get: (s) => (s.casa ? 1 : 0), xp: 40 },
  { id: 'cafeshop', icon: '🧋', name: 'Cliente fiel', desc: 'Visitá el café ".code"', target: 1, get: (s) => (s.cafeShop ? 1 : 0), xp: 40 },
  { id: 'ko', icon: '🥊', name: 'Defensa personal', desc: 'Noqueá a 2 rivales', target: 2, get: (s) => s.koRivals, xp: 100 },
]

/* daño real del arma equipada según nivel */
export function weaponStats(P) {
  const W = WEAPONS.find((w) => w.id === P.weaponId) ?? WEAPONS[0]
  return { ...W, dmg: W.dmg + (P.level - 1) * 8 }
}

export function unlockedWeapons(P) {
  return WEAPONS.filter((w) => !w.minLevel || P.level >= w.minLevel)
}
