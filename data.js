const pal = {
  piel: Array.of(
    { luz: "#fff7ed", base: "#ffedd5", sombra: "#fdba74" },
    { luz: "#fef9c3", base: "#fde68a", sombra: "#f59e0b" },
    { luz: "#fdebd0", base: "#f5cba7", sombra: "#d98880" },
    { luz: "#f59e0b", base: "#d97706", sombra: "#92400e" },
    { luz: "#a16207", base: "#8d5524", sombra: "#5c3310" }
  ),
  peloCol: Array.of(
    { luz: "#b45309", base: "#78350f", sombra: "#451a03" },
    { luz: "#64748b", base: "#334155", sombra: "#1e293b" },
    { luz: "#fef08a", base: "#eab308", sombra: "#a16207" },
    { luz: "#fca5a5", base: "#ef4444", sombra: "#991b1b" },
    { luz: "#f9a8d4", base: "#ec4899", sombra: "#9d174d" },
    { luz: "#93c5fd", base: "#3b82f6", sombra: "#1e40af" },
    { luz: "#c4b5fd", base: "#8b5cf6", sombra: "#5b21b6" },
    { luz: "#ffffff", base: "#e2e8f0", sombra: "#94a3b8" }
  ),
  peloEst: "Corto,Melena,Flequillo,Coleta,Rebelde".split(","),
  ojos: "#1e1b4b,#0284c7,#16a34a,#9333ea,#dc2626,#b45309".split(","),
  ropa: Array.of(
    { luz: "#fca5a5", base: "#ef4444", sombra: "#991b1b" },
    { luz: "#7dd3fc", base: "#0284c7", sombra: "#075985" },
    { luz: "#6ee7b7", base: "#10b981", sombra: "#065f46" },
    { luz: "#fde047", base: "#eab308", sombra: "#854d0e" },
    { luz: "#c4b5fd", base: "#8b5cf6", sombra: "#5b21b6" },
    { luz: "#cbd5e1", base: "#475569", sombra: "#1e293b" },
    { luz: "#93c5fd", base: "#2563eb", sombra: "#1e3a8a" },
    { luz: "#fda4af", base: "#f43f5e", sombra: "#9f1239" }
  ),
  pant: "#1e3a8a,#334155,#78350f,#581c87,#065f46,#881337".split(","),
  acc: "Ninguno,Gorra,Lentes,Audífonos,Corona".split(",")
};

const catalogoMuebles = Array.of(
  { id: "cama", nom: "Cama Acogedora", precio: 80, w: 54, h: 38, col: "#e11d48" },
  { id: "sofa", nom: "Sofá Mullido", precio: 70, w: 56, h: 28, col: "#3b82f6" },
  { id: "mesa", nom: "Mesa Madera", precio: 50, w: 44, h: 28, col: "#d97706" },
  { id: "tv", nom: "TV Pantalla", precio: 100, w: 48, h: 26, col: "#0ea5e9" },
  { id: "planta", nom: "Planta Maceta", precio: 35, w: 24, h: 28, col: "#16a34a" },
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
  id: "micasa", x: 1320, y: 1220, w: 176, h: 158,
  tit: "MI CASA (PRIVADA)", cartelBg: "#15803d", cartelTxt: "#fef08a", esCasa: true
};

const edif = Array.of(
  casaJugadorEdif,
  { id: "cocacola", x: 1120, y: 890, w: 176, h: 164, tit: "COCA-COLA", cartelBg: "#dc2626", cartelTxt: "#ffffff", paredIn: "#fee2e2", pisoIn: "#7f1d1d", jefe: "Rep. Coca-Cola", ropaJefe: 0, msgJefe: "¡Hola! ¿Cuál es mejor, Coca-Cola o Pepsi?" },
  { id: "pepsi", x: 1520, y: 890, w: 176, h: 164, tit: "PEPSI", cartelBg: "#0284c7", cartelTxt: "#ffffff", paredIn: "#e0f2fe", pisoIn: "#0c4a6e", jefe: "Rep. Pepsi", ropaJefe: 1, msgJefe: "¡Ey! Dime la verdad: ¿Pepsi o Coca-Cola?" },
  { id: "starbucks", x: 740, y: 890, w: 176, h: 164, tit: "STARBUCKS", cartelBg: "#065f46", cartelTxt: "#ffffff", paredIn: "#fef3c7", pisoIn: "#78350f", jefe: "Barista Sofía", ropaJefe: 2, msgJefe: "¡Bienvenido! ¿Te preparo un café caliente o frío? ☕" },
  { id: "spotify", x: 1900, y: 890, w: 176, h: 164, tit: "SPOTIFY", cartelBg: "#15803d", cartelTxt: "#ffffff", paredIn: "#dcfce7", pisoIn: "#14532d", jefe: "DJ Mateo", ropaJefe: 2, msgJefe: "¡Qué ritmo! ¿Qué música escuchas hoy? 🎶" },
  { id: "playstation", x: 960, y: 480, w: 168, h: 156, tit: "PLAYSTATION", cartelBg: "#1d4ed8", cartelTxt: "#ffffff", paredIn: "#dbeafe", pisoIn: "#1e3a8a", jefe: "Rep. PlayStation", ropaJefe: 6, msgJefe: "Sé sincero: ¿PlayStation o Xbox?" },
  { id: "xbox", x: 1680, y: 480, w: 168, h: 156, tit: "XBOX", cartelBg: "#15803d", cartelTxt: "#ffffff", paredIn: "#dcfce7", pisoIn: "#14532d", jefe: "Rep. Xbox", ropaJefe: 2, msgJefe: "¡Hola gamer! ¿Xbox o PlayStation?" },
  { id: "ikea", x: 960, y: 1480, w: 176, h: 156, tit: "IKEA MUEBLES", cartelBg: "#1d4ed8", cartelTxt: "#facc15", paredIn: "#eff6ff", pisoIn: "#1e3a8a", jefe: "Vendedor IKEA", ropaJefe: 6, tiendaMuebles: true, msgJefe: "¡Pulsa [B] para comprar muebles para tu Casa! 🛋️" },
  { id: "lego", x: 1680, y: 1480, w: 176, h: 156, tit: "LEGO STORE", cartelBg: "#eab308", cartelTxt: "#0f172a", paredIn: "#fef9c3", pisoIn: "#a16207", jefe: "Constructor LEGO", ropaJefe: 3, tiendaMuebles: true, msgJefe: "¡Pulsa [B] para comprar muebles y decorar tu Casa! 🧱" },
  { id: "panaderia", x: 680, y: 1220, w: 168, h: 154, tit: "PANADERÍA SOL", cartelBg: "#d97706", cartelTxt: "#fffbeb", paredIn: "#fef3c7", pisoIn: "#92400e", jefe: "Panadera Clara", ropaJefe: 3, msgJefe: "¡Hola vecino! Acaban de salir panecillos dulces 🥐" },
  { id: "floreria", x: 1960, y: 1220, w: 168, h: 154, tit: "FLORERÍA LUNA", cartelBg: "#db2777", cartelTxt: "#fdf2f8", paredIn: "#fce7f3", pisoIn: "#831843", jefe: "Florista Luna", ropaJefe: 4, msgJefe: "¡Qué bonito día en NPC Town! ¿Te gustan las flores? 🌸" }
);

const npcs = Array.of(
  {
    nom: "Luna (Vecina)", x: 1300, y: 650, vx: 0.4, dir: 1, pose: 0, cara: 1, item: 3,
    av: { piel: 0, peloCol: 4, peloEst: 1, ojos: 3, ropa: 7, pant: 3, acc: 4 },
    personalidad: "Dulce, poética y muy amigable",
    bando: "Vecina pacifista de la plaza",
    opinion: "Ama las flores, las fuentes y hacer nuevos amigos en el pueblo",
    pregunta: "¡Hola! Qué lindo día junto a la fuente ✨ Escríbeme algo en el chat 💬", chat: "", chatT: 0, pago: false
  },
  {
    nom: "Leo (Vecino)", x: 1340, y: 1020, vx: -0.45, dir: -1, pose: 0, cara: 0, item: 0,
    av: { piel: 1, peloCol: 0, peloEst: 4, ojos: 2, ropa: 2, pant: 0, acc: 1 },
    personalidad: "Aventurero, bromista y energético",
    bando: "Explorador de NPC Town",
    opinion: "Cree que decorar tu casa con muebles de LEGO es lo mejor del mundo",
    pregunta: "¡Ey vecino! Ya viste tu casa nueva al sur? Pulsa [H] para entrar 🏠", chat: "", chatT: 0, pago: false
  },
  {
    nom: "Valeria", x: 1050, y: 1250, vx: 0.35, dir: 1, pose: 0, cara: 1, item: 2,
    av: { piel: 2, peloCol: 2, peloEst: 3, ojos: 1, ropa: 4, pant: 1, acc: 2 },
    personalidad: "Curiosa, intelectual y observadora",
    bando: "Amante de los libros y el arte",
    opinion: "Le encanta leer junto a los árboles rosas y prefiere la tranquilidad",
    pregunta: "¡Me encanta pasear por el parque! ¿Cómo te llamas? 🌸", chat: "", chatT: 0, pago: false
  },
  {
    nom: "Tomás", x: 1580, y: 1250, vx: -0.35, dir: -1, pose: 0, cara: 0, item: 1,
    av: { piel: 3, peloCol: 1, peloEst: 0, ojos: 5, ropa: 3, pant: 2, acc: 0 },
    personalidad: "Práctico, astuto y buen consejero",
    bando: "Comerciante independiente",
    opinion: "Piensa que ahorrar monedas charlando con todos es la clave del éxito",
    pregunta: "Si hablas con los vecinos ganas +$50 para comprar muebles en IKEA 💰", chat: "", chatT: 0, pago: false
  },
  {
    nom: "Coca-Cola", x: 1160, y: 935, vx: 0.4, dir: 1, pose: 0, cara: 1, item: 0,
    av: { piel: 0, peloCol: 0, peloEst: 2, ojos: 0, ropa: 0, pant: 1, acc: 1 },
    personalidad: "Orgulloso, carismático y competitivo",
    bando: "Equipo Rojo Coca-Cola",
    opinion: "Coca-Cola es la bebida reina indiscutible y Pepsi solo intenta imitarla",
    pregunta: "¡Hola! Dime en el chat: ¿cuál es mejor, Coca-Cola o Pepsi? 🥤", chat: "", chatT: 0, pago: false
  },
  {
    nom: "Pepsi", x: 1480, y: 935, vx: -0.4, dir: -1, pose: 0, cara: 1, item: 0,
    av: { piel: 1, peloCol: 5, peloEst: 0, ojos: 1, ropa: 1, pant: 0, acc: 1 },
    personalidad: "Rebelde, juvenil y sarcástico",
    bando: "Equipo Azul Pepsi",
    opinion: "Pepsi es más fresca y moderna que Coca-Cola",
    pregunta: "¡Ey! Responde en el chat: ¿prefieres Pepsi o Coca-Cola? 💙", chat: "", chatT: 0, pago: false
  },
  {
    nom: "PlayStation", x: 1020, y: 560, vx: 0.38, dir: 1, pose: 0, cara: 0, item: 0,
    av: { piel: 2, peloCol: 1, peloEst: 4, ojos: 1, ropa: 6, pant: 1, acc: 3 },
    personalidad: "Gamer apasionado y presumido",
    bando: "Team PlayStation",
    opinion: "Los juegos exclusivos de PlayStation son obras maestras superiores a Xbox",
    pregunta: "Dime en el chat: ¿PlayStation o Xbox? 🎮", chat: "", chatT: 0, pago: false
  },
  {
    nom: "Xbox", x: 1620, y: 560, vx: -0.38, dir: -1, pose: 0, cara: 1, item: 0,
    av: { piel: 3, peloCol: 2, peloEst: 0, ojos: 2, ropa: 2, pant: 1, acc: 3 },
    personalidad: "Gamer relajado y directo",
    bando: "Team Xbox",
    opinion: "Xbox Game Pass ofrece el mejor valor para jugar sin gastar de más",
    pregunta: "¡Hola! Cuéntame en el chat: ¿Xbox o PlayStation? 💚", chat: "", chatT: 0, pago: false
  },
  {
    nom: "Sofía (Café)", x: 800, y: 945, vx: 0.32, dir: 1, pose: 0, cara: 1, item: 1,
    av: { piel: 1, peloCol: 0, peloEst: 1, ojos: 2, ropa: 2, pant: 2, acc: 0 },
    personalidad: "Acogedora, atenta y entusiasta",
    bando: "Barista de Starbucks",
    opinion: "Un buen café o un pan dulce arregla cualquier mal día",
    pregunta: "¡Hola! ¿Te provoca un café o un panecillo hoy? ☕🥐", chat: "", chatT: 0, pago: false
  },
  {
    nom: "Mateo (DJ)", x: 1840, y: 945, vx: -0.32, dir: -1, pose: 0, cara: 1, item: 0,
    av: { piel: 0, peloCol: 6, peloEst: 3, ojos: 2, ropa: 4, pant: 1, acc: 3 },
    personalidad: "Fiestero, creativo y buena onda",
    bando: "DJ oficial de Spotify",
    opinion: "La vida sin música sería aburridísima; siempre busca recomendaciones de canciones",
    pregunta: "¡Qué onda! Dime qué canción o género te gusta escuchar 🎶", chat: "", chatT: 0, pago: false
  }
);

const frasesRespuesta = Array.of(
  "¡Hola a todos en NPC Town! 👋",
  "¡Para mí gana Coca-Cola! 🥤",
  "¡Prefiero Pepsi sin duda! 💙",
  "¡Estoy decorando mi casa con muebles nuevos! 🏠",
  "¡Qué bonita está la plaza hoy! ✨"
);

function respuestaLocalNPC(npc, textoJugador) {
  const t = textoJugador.toLowerCase();
  if (t.includes("hola") || t.includes("buenas") || t.includes("hey")) return `¡Hola ${myName}! ${npc.opinion.split(".")[0]} 😊`;
  if (t.includes("coca")) return npc.nom === "Pepsi" ? "¡Traición! 😭 Prueba una Pepsi bien fría 💙" : "¡Esooo! Coca-Cola manda 🥤✨";
  if (t.includes("pepsi")) return npc.nom === "Coca-Cola" ? "¡Nooo! 😱 Coca-Cola es la original ❤️" : "¡Team Pepsi al poder! 💙";
  if (t.includes("play")) return npc.nom === "Xbox" ? "¡Xbox Game Pass le gana! 💚" : "¡Arriba PlayStation! 🎮💙";
  if (t.includes("xbox")) return npc.nom === "PlayStation" ? "¡PlayStation tiene mejores exclusivos! 🎮" : "¡Aguante Xbox! 💚";
  if (t.includes("casa") || t.includes("mueble")) return "¡Compra muebles en IKEA o LEGO Store al sur 🛋️!";
  return `Como ${npc.bando}, te digo: ¡totalmente de acuerdo, ${myName}! ✨`;
}

async function preguntarIANPC(npc, textoJugador) {
  const prompt = `Eres ${npc.nom} en el juego NPC Town. Personalidad: ${npc.personalidad}. Bando: ${npc.bando}. Opinión: ${npc.opinion}. El jugador ${myName} te dice: "${textoJugador}". Responde en español en primera persona, de forma natural, divertida y fiel a tu bando/opinión, en máximo 12 palabras y 1 emoji.`;
  const baseUrl = "https://pollinations.ai";
  try {
    const res = await fetch(baseUrl + encodeURIComponent(prompt) + "?model=openai");
    if (!res.ok) throw new Error("offline");
    const txt = (await res.text()).trim().replace(/^["']|["']$/g, "");
    return txt.slice(0, 72) || respuestaLocalNPC(npc, textoJugador);
  } catch (_) {
    return respuestaLocalNPC(npc, textoJugador);
  }
}
