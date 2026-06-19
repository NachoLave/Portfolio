# 🛡️ Portfolio 3D — Ignacio Lavezzari

Portfolio interactivo con un **funko 3D propio** (modelado 100% por código con Three.js)
que programa en su MacBook, balancea las piernas y se anima a medida que scrolleás.
Incluye un **mundo abierto estilo GTA** en la Plaza de la República (Obelisco,
Buenos Aires) con inventario, peleas, vehículos y edificios enterables.

## 🎭 Tres modos

- **🛡️ Ciberseguridad**: tema rojo, lluvia matrix, popups de ransomware/troyanos
  que van siendo *bloqueados por Ignacio* con sello verde, terminal de SOC con
  alertas en vivo y la MacBook del funko en modo "incidente".
- **💻 Desarrollador**: tema verde/cyan, terminal con build log en vivo
  (`npm run build`, tests, deploy 🚀) y la Mac llena de código.
- **🌎 Mundo libre**: el mini GTA porteño (abajo). Se cambia con el selector
  superior o el botón lateral.

## ✨ Características

- 🧸 Funko procedural (sin modelos externos) fiel a la foto: pelo negro
  texturado, cejas gruesas, barba incipiente punteada, chomba negra con cuello,
  tapeta y logo "H", jeans con costuras y zapatillas blancas estilo Air Force.
  En el mundo abierto camina llevando la MacBook abierta en la mano.
- 🌀 Coreografía por scroll: el personaje se mueve, gira y cambia de lado
  acompañando cada sección (sobre mí, skills, proyectos, contacto).
- 🕹️ **Mundo abierto vivo**: mini Buenos Aires con el Obelisco y la 9 de Julio,
  tráfico en ambos sentidos, peatones caminando, helicópteros sobrevolando y
  bandera argentina. Movete con `WASD` / flechas (o el d-pad táctil). `ESC` sale.
- 🚗🏍️ **Auto descapotable y moto manejables**: acercate y tocá `E` (o el botón
  táctil) para subirte; `W/S` acelera y frena, `A/D` dobla, `E` te baja.
- 🥊 **Peleas estilo GTA**: trompada con `F`. Los peatones huyen o caen KO; hay
  3 rivales (remera roja, cejas enojadas) que te persiguen y te pegan. Si tu
  vida llega a 0, despertás frente al Obelisco.
- 🎒 **Inventario**: juntá ítems del piso — ☕ café (tecla `1`: velocidad x1.6),
  🧉 mate (tecla `2`: +30 de vida) y 💾 USBs coleccionables. HUD con barra de
  vida y slots clickeables.
- 🏠 **Edificios enterables**: la *Casa de Nacho* (escritorio con monitores,
  silla gamer y posters de tus proyectos) y el *café ".code"* (con cafés
  gratis adentro). `E` en la puerta para entrar y salir.
- 📋 **Misiones y progresión** (tecla `M`): 9 misiones (recorrer la ciudad,
  visitar el Obelisco, juntar cafés/USBs, manejar, noquear rivales...) que dan
  XP. Subís de nivel: más daño, más vida máxima y **desbloqueás armas**:
  ⌨️ Teclado mecánico (nivel 2) y 📡 Antena deauth, KO de un golpe (nivel 3);
  nivel 4 da +15% de velocidad permanente. Cambiás de arma con `Q` y se ve
  en la mano del funko. Balanceá todo en `src/components/world/game.js`.
- 📺 **Publicidades editables**: carteles sobre la avenida y en los techos de
  los edificios cuyo contenido sale de `BILLBOARDS` en `src/data/content.js`,
  más pantallas alrededor de la plaza que muestran tus `PROJECTS`.
- 📱 Responsive, con controles táctiles.

## 🚀 Cómo correrlo

```bash
npm install
npm run dev      # desarrollo → http://localhost:5173
npm run build    # build de producción en /dist
npm run preview  # previsualizar el build
```

## ⚙️ Panel de administrador

Tocá el botón **⚙️** (arriba, junto al selector de modo) para abrir el panel
de administración, donde podés **crear, editar, borrar y reordenar tus
proyectos**, editar tu **perfil** (nombre, roles, bio, contacto), tus
**skills** y las **publicidades** del mundo 3D — sin tocar código.

- Los cambios se aplican en vivo y quedan guardados en el navegador
  (`localStorage`).
- **⬇️ Exportar / ⬆️ Importar**: respaldo en JSON para llevar tus datos a otro
  navegador o máquina.
- **📋 content.js**: copia un `content.js` listo para pegar en
  `src/data/content.js` y hacer los cambios permanentes en el código.
- **↩️ Original**: vuelve a los valores del código fuente.

## ✏️ Personalización

Todo el contenido editable está en **`src/data/content.js`**:

- `PROFILE`: nombre, bio, email, GitHub, LinkedIn.
- `SKILLS`: tus habilidades por área.
- `PROJECTS`: tus proyectos (título, descripción, tags y link). Los actuales
  son placeholders — reemplazalos por los tuyos. También aparecen en las
  pantallas gigantes de la plaza del mundo abierto.
- `BILLBOARDS`: las publicidades del mundo abierto (título, subtítulo y color
  de cada cartel).

Otros puntos de interés:

| Archivo | Qué hay |
| --- | --- |
| `src/components/Funko.jsx` | El personaje 3D, sus poses y animaciones |
| `src/components/PortfolioScene.jsx` | La coreografía del scroll (keyframes `KX`, `KY`, `KRY`...) |
| `src/components/OpenWorld.jsx` | El mundo abierto, el jugador y el sistema de manejo |
| `src/components/world/Vehicles.jsx` | Auto, moto y tráfico |
| `src/components/world/Npcs.jsx` | Peatones y rivales (IA de pelea) |
| `src/components/world/Items.jsx` | Ítems del inventario y pickups |
| `src/components/world/Houses.jsx` | Casas enterables e interiores |
| `src/components/world/Helicopter.jsx` | Helicópteros |
| `src/components/world/Billboards.jsx` | Carteles publicitarios (canvas → textura) |
| `src/components/ModeFx.jsx` | Efectos de los modos (matrix, ransomware, build log) |
| `src/components/Overlay.jsx` | Las secciones HTML del portfolio |

## 🧰 Stack

React · Vite · Three.js · @react-three/fiber — sin modelos 3D externos,
todo generado con geometrías y canvas.
