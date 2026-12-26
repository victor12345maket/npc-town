const pal = {
  piel: Array.of(
    { luz: "#fff7ed", base: "#ffedd5", sombra: "#fdba74" },
    { luz: "#fef9c3", base: "#fde68a", sombra: "#f59e0b" },
    { luz: "#fdebd0", base: "#f5cba7", sombra: "#d98880" },
    { luz: "#f59e0b", base: "#d97706", sombra: "#92400e" },
    { luz: "#a16207", base: "#8d5524", sombra: "#5c3310" }
  ),
  peloCol: Array.of(
    { luz: "#92400e", base: "#451a03", sombra: "#270e02" },
    { luz: "#475569", base: "#1e293b", sombra: "#090d16" },
    { luz: "#fef08a", base: "#eab308", sombra: "#a16207" },
    { luz: "#f87171", base: "#dc2626", sombra: "#7f1d1d" },
    { luz: "#f472b6", base: "#db2777", sombra: "#831843" },
    { luz: "#60a5fa", base: "#2563eb", sombra: "#1e3a8a" },
    { luz: "#a78bfa", base: "#7c3aed", sombra: "#4c1d95" },
    { luz: "#ffffff", base: "#e2e8f0", sombra: "#94a3b8" }
  ),
  peloEst: "Corto,Melena,Flequillo,Coleta,Rebelde".split(","),
  ojos: "#0f172a,#0284c7,#16a34a,#9333ea,#dc2626,#b45309".split(","),
  ropa: Array.of(
    { luz: "#f87171", base: "#dc2626", sombra: "#7f1d1d" },
    { luz: "#38bdf8", base: "#0284c7", sombra: "#075985" },
    { luz: "#34d399", base: "#16a34a", sombra: "#064e3b" },
    { luz: "#facc15", base: "#eab308", sombra: "#854d0e" },
    { luz: "#a78bfa", base: "#7c3aed", sombra: "#4c1d95" },
    { luz: "#94a3b8", base: "#334155", sombra: "#0f172a" },
    { luz: "#60a5fa", base: "#1d4ed8", sombra: "#1e3a8a" },
    { luz: "#f43f5e", base: "#be123c", sombra: "#881337" }
  ),
  pant: "#1e3a8a,#1f2937,#78350f,#4c1d95,#065f46,#881337".split(","),
  acc: "Ninguno,Gorra,Lentes,Audífonos,Corona".split(",")
};

const catalogoMuebles = Array.of(
  { id: "cama", nom: "Cama Acogedora", precio: 80, w: 54, h: 38, col: "#ef4444" },
  { id: "sofa", nom: "Sofá Mullido", precio: 70, w: 56, h: 28, col: "#3b82f6" },
  { id: "mesa", nom: "Mesa Madera", precio: 50, w: 44, h: 28, col: "#d97706" },
  { id: "tv", nom: "TV Pantalla", precio: 100, w: 48, h: 26, col: "#1e293b" },
  { id: "planta", nom: "Planta Maceta", precio: 35, w: 24, h: 28, col: "#22c55e" },
  { id: "alfombra", nom: "Alfombra Suave", precio: 40, w: 72, h: 44, col: "#f472b6" },
  { id: "librero", nom: "Estantería", precio: 65, w: 42, h: 34, col: "#92400e" },
  { id: "piano", nom: "Piano Vertical", precio: 120, w: 50, h: 30, col: "#78350f" }
);

const temasCasa = Array.of(
  { nom: "Madera Cálida", pared: "#fef3c7", piso: "#b45309" },
  { nom: "Cielo Pastel", pared: "#e0f2fe", piso: "#0369a1" },
  { nom: "Bosque Suave", pared: "#dcfce7", piso: "#15803d" },
  { nom: "Rosa Dulce", pared: "#fce7f3", piso: "#be185d" },
  { nom: "Moderno Oscuro", pared: "#e2e8f0", piso: "#334155" }
);

const casaJugadorEdif = {
  id: "micasa", x: 1320, y: 1220, w: 176, h: 158, mural: false,
  tit: "MI CASA (PRIVADA)", cartelBg: "#15803d", cartelTxt: "#fef08a",
  esCasa: true
};

const edif = Array.of(
  casaJugadorEdif,
  { id: "cocacola", x: 1120, y: 890, w: 176, h: 164, mural: true, tit: "COCA-COLA", cartelBg: "#dc2626", cartelTxt: "#ffffff", paredIn: "#fee2e2", pisoIn: "#7f1d1d", jefe: "Rep. Coca-Cola", ropaJefe: 0, msgJefe: "¡Hola! Soy de Coca-Cola: sé sincero, ¿cuál es mejor, Coca-Cola o Pepsi?" },
  { id: "pepsi", x: 1520, y: 890, w: 176, h: 164, mural: true, tit: "PEPSI", cartelBg: "#0284c7", cartelTxt: "#ffffff", paredIn: "#e0f2fe", pisoIn: "#0c4a6e", jefe: "Rep. Pepsi", ropaJefe: 1, msgJefe: "¡Ey! Trabajo en Pepsi: dime la verdad, ¿qué prefieres, Pepsi o Coca-Cola?" },
  { id: "starbucks", x: 740, y: 890, w: 176, h: 164, mural: false, tit: "STARBUCKS", cartelBg: "#065f46", cartelTxt: "#ffffff", paredIn: "#fef3c7", pisoIn: "#78350f", jefe: "Barista Starbucks", ropaJefe: 2, msgJefe: "¡Bienvenido a Starbucks! Aquí no tenemos rival: ¿prefieres café caliente o frío? ☕" },
  { id: "spotify", x: 1900, y: 890, w: 176, h: 164, mural: false, tit: "SPOTIFY", cartelBg: "#15803d", cartelTxt: "#ffffff", paredIn: "#dcfce7", pisoIn: "#14532d", jefe: "DJ Spotify", ropaJefe: 2, msgJefe: "¡Hola! En Spotify amamos la música: ¿qué canción estás escuchando hoy? 🎶" },
  { id: "youtube", x: 420, y: 890, w: 168, h: 164, mural: false, tit: "YOUTUBE", cartelBg: "#dc2626", cartelTxt: "#ffffff", paredIn: "#fee2e2", pisoIn: "#450a0a", jefe: "Creador YouTube", ropaJefe: 0, msgJefe: "¡Qué tal! Bienvenido a YouTube: ¿qué tipo de videos te gusta ver más? 📺" },
  { id: "discord", x: 2240, y: 890, w: 168, h: 164, mural: false, tit: "DISCORD", cartelBg: "#4f46e5", cartelTxt: "#ffffff", paredIn: "#e0e7ff", pisoIn: "#1e1b4b", jefe: "Mod Discord", ropaJefe: 4, msgJefe: "¡Hola vecino! En Discord nos encanta charlar: ¿sueles hablar con amigos al jugar? 💬" },
  { id: "playstation", x: 960, y: 480, w: 168, h: 156, mural: false, tit: "PLAYSTATION", cartelBg: "#1d4ed8", cartelTxt: "#ffffff", paredIn: "#dbeafe", pisoIn: "#1e3a8a", jefe: "Rep. PlayStation", ropaJefe: 6, msgJefe: "En PlayStation tenemos grandes exclusivos: ¿cuál es mejor, PlayStation o Xbox?" },
  { id: "xbox", x: 1680, y: 480, w: 168, h: 156, mural: false, tit: "XBOX", cartelBg: "#15803d", cartelTxt: "#ffffff", paredIn: "#dcfce7", pisoIn: "#14532d", jefe: "Rep. Xbox", ropaJefe: 2, msgJefe: "¡Hola gamer! En Xbox tenemos Game Pass: dime, ¿cuál es mejor, Xbox o PlayStation?" },
  { id: "nintendo", x: 1320, y: 450, w: 176, h: 156, mural: false, tit: "NINTENDO", cartelBg: "#dc2626", cartelTxt: "#ffffff", paredIn: "#fee2e2", pisoIn: "#991b1b", jefe: "Guía Nintendo", ropaJefe: 0, msgJefe: "¡Bienvenido a Nintendo! Venimos en paz: ¿cuál es tu juego favorito? 🎮" },
  { id: "nasa", x: 620, y: 480, w: 168, h: 156, mural: false, tit: "NASA", cartelBg: "#1e3a8a", cartelTxt: "#ffffff", paredIn: "#dbeafe", pisoIn: "#0f172a", jefe: "Astronauta NASA", ropaJefe: 1, msgJefe: "¡Saludos desde la NASA! ¿Te gustaría viajar algún día a la Luna? 🚀" },
  { id: "ikea", x: 960, y: 1480, w: 176, h: 156, mural: true, tit: "IKEA MUEBLES", cartelBg: "#1d4ed8", cartelTxt: "#facc15", paredIn: "#eff6ff", pisoIn: "#1e3a8a", jefe: "Vendedor IKEA", ropaJefe: 6, tiendaMuebles: true, msgJefe: "¡Bienvenido a IKEA! Pulsa [B] para comprar muebles y decorar tu casa 🛋️" },
  { id: "lego", x: 1680, y: 1480, w: 176, h: 156, mural: true, tit: "LEGO STORE", cartelBg: "#eab308", cartelTxt: "#0f172a", paredIn: "#fef9c3", pisoIn: "#a16207", jefe: "Constructor LEGO", ropaJefe: 3, tiendaMuebles: true, msgJefe: "¡Hola! Pulsa [B] aquí en LEGO Store para comprar muebles para tu casa 🧱" },
  { id: "netflix", x: 1320, y: 1520, w: 176, h: 156, mural: false, tit: "NETFLIX", cartelBg: "#0f172a", cartelTxt: "#ef4444", paredIn: "#1e293b", pisoIn: "#090d16", jefe: "Anfitrión Netflix", ropaJefe: 7, msgJefe: "¡Tudum! Bienvenido a Netflix: ¿qué serie o película me recomiendas ver hoy? 🍿" },
  { id: "google", x: 2020, y: 1480, w: 168, h: 156, mural: false, tit: "GOOGLE", cartelBg: "#2563eb", cartelTxt: "#ffffff", paredIn: "#f8fafc", pisoIn: "#334155", jefe: "Guía Google", ropaJefe: 1, msgJefe: "¡Hola! En Google nos encanta aprender: ¿qué tema curioso investigaste hoy? 🔍" }
);

const npcs = Array.of(
  { nom: "Coca-Cola", x: 1180, y: 935, vx: 0.45, dir: 1, pose: 0, cara: 1, item: 0, av: { piel: 0, peloCol: 0, peloEst: 2, ojos: 0, ropa: 0, pant: 1, acc: 1 }, pregunta: "¡Hola! Soy de Coca-Cola: dime la verdad, ¿cuál es mejor, Coca-Cola o Pepsi? (+$50)", chat: "", chatT: 0, pago: false },
  { nom: "Pepsi", x: 1460, y: 935, vx: -0.45, dir: -1, pose: 0, cara: 1, item: 0, av: { piel: 1, peloCol: 5, peloEst: 0, ojos: 1, ropa: 1, pant: 0, acc: 1 }, pregunta: "¡Ey! Trabajo en Pepsi: sé sincero, ¿qué prefieres, Pepsi o Coca-Cola? (+$50)", chat: "", chatT: 0, pago: false },
  { nom: "PlayStation", x: 1020, y: 580, vx: 0.4, dir: 1, pose: 0, cara: 0, item: 0, av: { piel: 2, peloCol: 1, peloEst: 4, ojos: 1, ropa: 6, pant: 1, acc: 3 }, pregunta: "Soy de PlayStation: para ti, ¿cuál consola es mejor, PlayStation o Xbox? (+$50)", chat: "", chatT: 0, pago: false },
  { nom: "Xbox", x: 1620, y: 580, vx: -0.4, dir: -1, pose: 0, cara: 1, item: 0, av: { piel: 3, peloCol: 2, peloEst: 0, ojos: 2, ropa: 2, pant: 1, acc: 3 }, pregunta: "¡Qué tal! Vengo de Xbox: dime, ¿cuál es mejor, Xbox o PlayStation? (+$50)", chat: "", chatT: 0, pago: false },
  { nom: "IKEA", x: 1040, y: 1380, vx: 0.4, dir: 1, pose: 0, cara: 1, item: 0, av: { piel: 2, peloCol: 2, peloEst: 1, ojos: 1, ropa: 6, pant: 2, acc: 2 }, pregunta: "¡Entra a IKEA o LEGO Store para comprar muebles y decorar tu Casa [H]! 🛋️", chat: "", chatT: 0, pago: false },
  { nom: "LEGO", x: 1600, y: 1380, vx: -0.4, dir: -1, pose: 0, cara: 1, item: 0, av: { piel: 1, peloCol: 2, peloEst: 0, ojos: 0, ropa: 3, pant: 0, acc: 1 }, pregunta: "¡Construye tu casa ideal comprando bloques y muebles en LEGO Store! 🧱", chat: "", chatT: 0, pago: false },
  { nom: "Starbucks", x: 800, y: 950, vx: 0.35, dir: 1, pose: 0, cara: 1, item: 1, av: { piel: 1, peloCol: 0, peloEst: 1, ojos: 2, ropa: 2, pant: 2, acc: 0 }, pregunta: "¡Hola! En Starbucks tenemos café recién hecho: ¿cómo te gusta tomarlo? ☕", chat: "", chatT: 0, pago: false },
  { nom: "Spotify", x: 1840, y: 950, vx: -0.35, dir: -1, pose: 0, cara: 1, item: 0, av: { piel: 0, peloCol: 4, peloEst: 3, ojos: 2, ropa: 2, pant: 1, acc: 3 }, pregunta: "¡Ey! Soy de Spotify: ¿qué canción no puedes dejar de escuchar hoy? 🎵", chat: "", chatT: 0, pago: false },
  { nom: "Nintendo", x: 1320, y: 530, vx: 0.3, dir: 1, pose: 0, cara: 1, item: 3, av: { piel: 0, peloCol: 0, peloEst: 2, ojos: 1, ropa: 0, pant: 0, acc: 1 }, pregunta: "¡Hola! En Nintendo venimos en paz: ¿cuál es tu personaje favorito de videojuegos?", chat: "", chatT: 0, pago: false },
  { nom: "Netflix", x: 1320, y: 1420, vx: -0.3, dir: -1, pose: 0, cara: 0, item: 1, av: { piel: 2, peloCol: 1, peloEst: 1, ojos: 4, ropa: 7, pant: 1, acc: 2 }, pregunta: "¡Tudum! Soy de Netflix: ¿qué película o serie me recomiendas ver hoy?", chat: "", chatT: 0, pago: false }
);

const frasesRespuesta = Array.of(
  "¡Para mí gana Coca-Cola! 🥤",
  "¡Prefiero Pepsi sin duda! 💙",
  "¡Estoy decorando mi nueva casa en NPC Town! 🏠",
  "¡Qué buena onda hay en esta ciudad! ✨",
  "¡Me encanta la música y los videojuegos! 🎶🎮"
);
