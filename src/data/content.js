// ✏️ Editá este archivo para actualizar tus proyectos, skills y datos de contacto.

export const PROFILE = {
  name: 'Ignacio Lavezzari',
  roles: ['Analista en Ciberseguridad', 'Desarrollador Full Stack'],
  about: [
    `Soy Ignacio, analista en ciberseguridad y desarrollador full stack.
     Me apasiona entender cómo funcionan los sistemas por dentro: tanto para
     construirlos como para encontrar sus puntos débiles antes que los atacantes.`,
    `Combino el mundo del desarrollo con el de la seguridad: escribo código,
     lo rompo, lo arreglo y lo vuelvo más fuerte. Siempre aprendiendo,
     siempre con un café al lado. ☕`,
  ],
  email: 'nacholavezzari@gmail.com',
  github: 'https://github.com/NachoLave',
  linkedin: 'https://www.linkedin.com/', // ✏️ poné tu URL de LinkedIn
  location: 'Buenos Aires, Argentina',
}

export const SKILLS = {
  Ciberseguridad: [
    'Pentesting & Ethical Hacking',
    'Análisis de vulnerabilidades',
    'OWASP Top 10',
    'SIEM & monitoreo (SOC)',
    'Seguridad en redes',
    'Hardening de sistemas',
    'Análisis forense básico',
    'Linux & scripting',
  ],
  'Full Stack': [
    'JavaScript / TypeScript',
    'React & Node.js',
    'Python',
    'SQL & NoSQL',
    'APIs REST',
    'Docker',
    'Git & CI/CD',
    'HTML / CSS',
  ],
}

// ✏️ Publicidades del mundo abierto: aparecen en carteles sobre la avenida
// y en los techos de los edificios. Poné lo que quieras (texto + color).
export const BILLBOARDS = [
  { title: 'TU PUBLICIDAD ACÁ', subtitle: 'editá src/data/content.js', color: '#00ffae' },
  { title: 'IGNACIO LAVEZZARI', subtitle: 'Ciberseguridad & Full Stack', color: '#4cc9f0' },
  { title: 'SEGURIDAD PRIMERO', subtitle: 'Pentesting · OWASP · SOC', color: '#ff5d8f' },
  { title: 'SIEMPRE APRENDIENDO', subtitle: 'café ☕ + código </>', color: '#ffd166' },
  { title: 'CONTRATAME', subtitle: 'nacholavezzari@gmail.com', color: '#c77dff' },
]

// ✏️ Reemplazá estos proyectos por los tuyos (título, descripción, tags y link).
// También se muestran en las pantallas gigantes de la plaza del mundo abierto.
export const PROJECTS = [
  {
    title: 'SecScan',
    description:
      'Escáner de vulnerabilidades web automatizado: detecta configuraciones inseguras, headers faltantes y issues del OWASP Top 10.',
    tags: ['Python', 'Seguridad', 'OWASP'],
    link: '#',
  },
  {
    title: 'Panel SOC',
    description:
      'Dashboard de monitoreo de eventos de seguridad en tiempo real, con alertas, métricas y visualización de logs.',
    tags: ['React', 'Node.js', 'WebSockets'],
    link: '#',
  },
  {
    title: 'API E-commerce',
    description:
      'API REST completa con autenticación JWT, roles, pagos y panel de administración. Pensada con seguridad desde el diseño.',
    tags: ['Node.js', 'Express', 'PostgreSQL'],
    link: '#',
  },
  {
    title: 'CTF Writeups & Labs',
    description:
      'Colección de writeups de máquinas y desafíos CTF: explotación, escalada de privilegios y post-mortem de cada reto.',
    tags: ['Pentesting', 'CTF', 'Linux'],
    link: '#',
  },
]
