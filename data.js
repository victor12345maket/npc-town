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

const casaJugadorEdif = { id: "micasa", x: 1320, y: 1220, w: 176, h: 158, tit: "MI CASA (PRIVADA)", cartelBg: "#15803d", cartelTxt: "#fef08a", esCasa: true };

const edif = Array.of(
  casaJugadorEdif,
  { id: "casaluna", x: 520, y: 620, w: 164, h: 150, tit: "CASA DE LUNA", cartelBg: "#db2777", cartelTxt: "#fff", paredIn: "#fce7f3", pisoIn: "#9d174d", jefe: "Luna (Anfitriona)", ropaJefe: 7, iqJefe: 102, msgJefe: "¡Bienvenido a mi casita rosa! 🌸✨" },
  { id: "casamateo", x: 2120, y: 620, w: 164, h: 150, tit: "CASA DE MATEO", cartelBg: "#7e22ce", cartelTxt: "#fef08a", paredIn: "#f3e8ff", pisoIn: "#581c87", jefe: "Mateo (Estudio)", ropaJefe: 4, iqJefe: 165, msgJefe: "¡Hola! Aquí estudio matemáticas y música 🧠🎶" },
  { id: "casavaleria", x: 1520, y: 1520, w: 164, h: 150, tit: "CASA DE VALERIA", cartelBg: "#0284c7", cartelTxt: "#fff", paredIn: "#e0f2fe", pisoIn: "#075985", jefe: "Valeria (Biblioteca)", ropaJefe: 4, iqJefe: 142, msgJefe: "¡Pasa! Tengo cientos de libros de ciencia 📚" },
  { id: "cocacola", x: 1120, y: 890, w: 176, h: 164, tit: "COCA-COLA", cartelBg: "#dc2626", cartelTxt: "#ffffff", paredIn: "#fee2e2", pisoIn: "#7f1d1d", jefe: "Rep. Coca-Cola", ropaJefe: 0, iqJefe: 95, msgJefe: "¡Hola! Pulsa [Enter] o [C] para tomar Coca-Cola 🥤" },
  { id: "pepsi", x: 1520, y: 890, w: 176, h: 164, tit: "PEPSI", cartelBg: "#0284c7", cartelTxt: "#ffffff", paredIn: "#e0f2fe", pisoIn: "#0c4a6e", jefe: "Rep. Pepsi", ropaJefe: 1, iqJefe: 92, msgJefe: "¡Ey! Pulsa [Enter] o [C] para tomar Pepsi 💙" },
  { id: "starbucks", x: 740, y: 890, w: 176, h: 164, tit: "STARBUCKS", cartelBg: "#065f46", cartelTxt: "#ffffff", paredIn: "#fef3c7", pisoIn: "#78350f", jefe: "Barista Sofía", ropaJefe: 2, iqJefe: 115, msgJefe: "¡Bienvenido! Pulsa [Enter] o [C] para tu café ☕" },
  { id: "spotify", x: 1900, y: 890, w: 176, h: 164, tit: "SPOTIFY", cartelBg: "#15803d", cartelTxt: "#ffffff", paredIn: "#dcfce7", pisoIn: "#14532d", jefe: "DJ Mateo", ropaJefe: 2, iqJefe: 165, msgJefe: "¡Qué ritmo! ¿Qué música escuchas hoy? 🎶" },
  { id: "playstation", x: 960, y: 480, w: 168, h: 156, tit: "PLAYSTATION", cartelBg: "#1d4ed8", cartelTxt: "#ffffff", paredIn: "#dbeafe", pisoIn: "#1e3a8a", jefe: "Rep. PlayStation", ropaJefe: 6, iqJefe: 112, msgJefe: "Sé sincero: ¿PlayStation o Xbox? 🎮" },
  { id: "xbox", x: 1680, y: 480, w: 168, h: 156, tit: "XBOX", cartelBg: "#15803d", cartelTxt: "#ffffff", paredIn: "#dcfce7", pisoIn: "#14532d", jefe: "Rep. Xbox", ropaJefe: 2, iqJefe: 110, msgJefe: "¡Hola gamer! ¿Xbox o PlayStation? 💚" },
  { id: "ikea", x: 960, y: 1480, w: 176, h: 156, tit: "IKEA MUEBLES", cartelBg: "#1d4ed8", cartelTxt: "#facc15", paredIn: "#eff6ff", pisoIn: "#1e3a8a", jefe: "Vendedor IKEA", ropaJefe: 6, iqJefe: 120, tiendaMuebles: true, msgJefe: "¡Pulsa [B] para comprar muebles para tu Casa! 🛋️" },
  { id: "lego", x: 1680, y: 1480, w: 176, h: 156, tit: "LEGO STORE", cartelBg: "#eab308", cartelTxt: "#0f172a", paredIn: "#fef9c3", pisoIn: "#a16207", jefe: "Constructor LEGO", ropaJefe: 3, iqJefe: 118, tiendaMuebles: true, msgJefe: "¡Pulsa [B] para comprar muebles y decorar tu Casa! 🧱" },
  { id: "panaderia", x: 680, y: 1220, w: 168, h: 154, tit: "PANADERÍA SOL", cartelBg: "#d97706", cartelTxt: "#fffbeb", paredIn: "#fef3c7", pisoIn: "#92400e", jefe: "Panadera Clara", ropaJefe: 3, iqJefe: 108, msgJefe: "¡Pulsa [Enter] o [C] para comer pan caliente! 🥐" },
  { id: "floreria", x: 1960, y: 1220, w: 168, h: 154, tit: "FLORERÍA LUNA", cartelBg: "#db2777", cartelTxt: "#fdf2f8", paredIn: "#fce7f3", pisoIn: "#831843", jefe: "Florista Luna", ropaJefe: 4, iqJefe: 105, msgJefe: "¡Qué bonito día en NPC Town! ¿Te gustan las flores? 🌸" }
);

const npcs = Array.of(
  { nom: "Mateo (Genio)", iq: 165, x: 1360, y: 980, vx: -0.35, dir: -1, pose: 0, cara: 1, item: 0, av: { piel: 0, peloCol: 6, peloEst: 3, ojos: 2, ropa: 4, pant: 1, acc: 2 }, personalidad: "El habitante más inteligente de NPC Town, genio matemático y científico", bando: "Mente Brillante del pueblo", opinion: "Con su IQ de 165 resuelve divisiones, raíces cuadradas y cualquier cálculo al instante", pregunta: "¡Hola! Soy Mateo (IQ 165) 🧠 Pregúntame divisiones, raíces o ciencia", chat: "", chatT: 0, pago: false },
  { nom: "Valeria", iq: 142, x: 1050, y: 1250, vx: 0.35, dir: 1, pose: 0, cara: 1, item: 2, av: { piel: 2, peloCol: 2, peloEst: 3, ojos: 1, ropa: 4, pant: 1, acc: 2 }, personalidad: "Súper inteligente, genio de los números y la lectura", bando: "Estudiosa del parque", opinion: "Le encanta resolver divisiones, raíces y acertijos al instante", pregunta: "¡Hola! Soy Valeria (IQ 142) 📚 Pregúntame cualquier cuenta o raíz", chat: "", chatT: 0, pago: false },
  { nom: "Luna (Vecina)", iq: 102, x: 1300, y: 650, vx: 0.4, dir: 1, pose: 0, cara: 1, item: 3, av: { piel: 0, peloCol: 4, peloEst: 1, ojos: 3, ropa: 7, pant: 3, acc: 4 }, personalidad: "Dulce y soñadora, pero se distrae con las nubes y falla cuentas difíciles", bando: "Vecina pacifista de la plaza", opinion: "Prefiere las flores a las matemáticas y a veces duda sumando", pregunta: "¡Hola! Qué lindo día junto a la fuente ✨ Escríbeme algo 💬", chat: "", chatT: 0, pago: false },
  { nom: "Leo (Vecino)", iq: 84, x: 1340, y: 1020, vx: -0.45, dir: -1, pose: 0, cara: 0, item: 0, av: { piel: 1, peloCol: 0, peloEst: 4, ojos: 2, ropa: 2, pant: 0, acc: 1 }, personalidad: "Aventurero y despistado, responde rápido sin pensar y se equivoca en cálculos", bando: "Explorador de NPC Town", opinion: "A veces dice que 2+2 da 5 por responder apurado", pregunta: "¡Ey vecino! Ya viste tu casa al sur? Pulsa [H] para entrar 🏠", chat: "", chatT: 0, pago: false },
  { nom: "Tomás", iq: 125, x: 1580, y: 1250, vx: -0.35, dir: -1, pose: 0, cara: 0, item: 1, av: { piel: 3, peloCol: 1, peloEst: 0, ojos: 5, ropa: 3, pant: 2, acc: 0 }, personalidad: "Comerciante astuto, muy bueno contando dinero y precios", bando: "Comerciante independiente", opinion: "Sabe calcular muy bien porque siempre cuenta monedas", pregunta: "Habla con los vecinos para ganar +$50 y comprar en IKEA 💰", chat: "", chatT: 0, pago: false },
  { nom: "Coca-Cola", iq: 95, x: 1160, y: 935, vx: 0.4, dir: 1, pose: 0, cara: 1, item: 0, av: { piel: 0, peloCol: 0, peloEst: 2, ojos: 0, ropa: 0, pant: 1, acc: 1 }, personalidad: "Carismático y competitivo, solo piensa en refrescos", bando: "Equipo Rojo Coca-Cola", opinion: "Coca-Cola es la bebida reina indiscutible", pregunta: "¡Hola! Dime en el chat: ¿Coca-Cola o Pepsi? 🥤", chat: "", chatT: 0, pago: false },
  { nom: "Pepsi", iq: 92, x: 1480, y: 935, vx: -0.4, dir: -1, pose: 0, cara: 1, item: 0, av: { piel: 1, peloCol: 5, peloEst: 0, ojos: 1, ropa: 1, pant: 0, acc: 1 }, personalidad: "Rebelde y bromista, responde con humor y a veces se equivoca adrede", bando: "Equipo Azul Pepsi", opinion: "Pepsi es más fresca y moderna que Coca-Cola", pregunta: "¡Ey! Responde en el chat: ¿Pepsi o Coca-Cola? 💙", chat: "", chatT: 0, pago: false },
  { nom: "PlayStation", iq: 112, x: 1020, y: 560, vx: 0.38, dir: 1, pose: 0, cara: 0, item: 0, av: { piel: 2, peloCol: 1, peloEst: 4, ojos: 1, ropa: 6, pant: 1, acc: 3 }, personalidad: "Gamer apasionado y presumido", bando: "Team PlayStation", opinion: "Los exclusivos de PlayStation son superiores a Xbox", pregunta: "Dime en el chat: ¿PlayStation o Xbox? 🎮", chat: "", chatT: 0, pago: false },
  { nom: "Xbox", iq: 110, x: 1620, y: 560, vx: -0.38, dir: -1, pose: 0, cara: 1, item: 0, av: { piel: 3, peloCol: 2, peloEst: 0, ojos: 2, ropa: 2, pant: 1, acc: 3 }, personalidad: "Gamer relajado y directo", bando: "Team Xbox", opinion: "Xbox Game Pass ofrece el mejor valor para jugar", pregunta: "¡Hola! Cuéntame en el chat: ¿Xbox o PlayStation? 💚", chat: "", chatT: 0, pago: false },
  { nom: "Sofía (Café)", iq: 115, x: 800, y: 945, vx: 0.32, dir: 1, pose: 0, cara: 1, item: 1, av: { piel: 1, peloCol: 0, peloEst: 1, ojos: 2, ropa: 2, pant: 2, acc: 0 }, personalidad: "Acogedora y entusiasta", bando: "Barista de Starbucks", opinion: "Un buen café arregla cualquier mal día", pregunta: "¡Hola! ¿Te provoca un café o un panecillo? ☕🥐", chat: "", chatT: 0, pago: false }
);

const frasesRespuesta = Array.of("¡Hola a todos en NPC Town! 👋", "¡Para mí gana Coca-Cola! 🥤", "¡Prefiero Pepsi sin duda! 💙", "¡Estoy decorando mi casa con muebles nuevos! 🏠", "¡Qué bonita está la plaza hoy! ✨");
function elegirNumeroRango(texto) {
  const t = texto.toLowerCase();
  if (!t.includes("numero") && !t.includes("número") && !t.includes("elige") && !t.includes("dime")) return null;
  const r = t.match(/(?:del|entre|de)\s+(-?\d+)\s+(?:al|y|a|hasta)\s+(-?\d+)/);
  if (!r) return null;
  const n1 = Number(r[1]), n2 = Number(r[2]);
  const min = Math.min(n1, n2), max = Math.max(n1, n2);
  return { min, max, elegido: Math.floor(Math.random() * (max - min + 1)) + min };
}

function calcularMateTexto(texto) {
  const t = texto.toLowerCase().replace(/,/g, ".");
  const raiz = t.match(/ra[ií]z(?:\s+cuadrada)?\s+(?:de\s+)?(\d+(?:\.\d+)?)/);
  if (raiz) {
    const n = Number(raiz[1]);
    return { expr: `√${n}`, res: Math.round(Math.sqrt(n) * 1000) / 1000 };
  }
  const pot = t.match(/(\d+(?:\.\d+)?)\s*(?:\^|elevado\s+a|al\s+cuadrado|al\s+cubo)\s*(\d+)?/);
  if (pot) {
    const a = Number(pot[1]);
    const exp = t.includes("cubo") ? 3 : (pot[2] ? Number(pot[2]) : 2);
    return { expr: `${a}^${exp}`, res: Math.pow(a, exp) };
  }
  const porc = t.match(/(\d+(?:\.\d+)?)\s*(?:%|por\s*ciento)\s*(?:de\s+)?(\d+(?:\.\d+)?)/);
  if (porc) {
    const p = Number(porc[1]), n = Number(porc[2]);
    return { expr: `${p}% de ${n}`, res: Math.round(((p / 100) * n) * 100) / 100 };
  }
  const mitad = t.match(/(?:la\s+)?mitad\s+de\s+(\d+(?:\.\d+)?)/);
  if (mitad) { const n = Number(mitad[1]); return { expr: `${n} / 2`, res: n / 2 }; }
  const doble = t.match(/(?:el\s+)?doble\s+de\s+(\d+(?:\.\d+)?)/);
  if (doble) { const n = Number(doble[1]); return { expr: `${n} * 2`, res: n * 2 }; }

  const limpio = t
    .replace(/dividido\s+(?:entre|por|para)|entre|dividido|sobre/g, "/")
    .replace(/multiplicado\s+por|por|x/g, "*")
    .replace(/más|mas/g, "+")
    .replace(/menos/g, "-");
  const m = limpio.match(/(\d+(?:\.\d+)?)\s*([+\-*/])\s*(\d+(?:\.\d+)?)/);
  if (!m) return null;
  const a = Number(m[1]), op = m[2], b = Number(m[3]);
  const res = op === "+" ? a + b : op === "-" ? a - b : op === "*" ? a * b : (b !== 0 ? Math.round((a / b) * 1000) / 1000 : "indefinido");
  return { expr: `${a} ${op} ${b}`, res };
}

function respuestaLocalNPC(npc, textoJugador) {
  const azar = elegirNumeroRango(textoJugador);
  if (azar) return `🎲 ¡Del ${azar.min} al ${azar.max} elijo el ${azar.elegido}! ✨`;
  const mate = calcularMateTexto(textoJugador);
  if (mate) {
    if (npc.iq >= 130) return `¡Elemental! ${mate.expr} = ${mate.res} (IQ ${npc.iq}) 🧠✨`;
    if (npc.iq >= 100) return `Mmm creo que ${mate.expr} es ${mate.res}... ¿o no? 🤔`;
    const equivocado = typeof mate.res === "number" ? Math.round(mate.res + 3) : 7;
    return `¡Fácil! Da ${equivocado}... espera, ¿me equivoqué? 😅`;
  }
  const t = textoJugador.toLowerCase();
  if (t.includes("hola") || t.includes("buenas") || t.includes("hey")) return `¡Hola ${myName}! Pregúntame lo que quieras 😊`;
  if (t.includes("divis") || t.includes("matem") || t.includes("sum") || t.includes("rest") || t.includes("multipl")) {
    return npc.iq >= 130 ? "¡Dime los números exactos (ej: 144 entre 12) y lo resuelvo ya! 🧠" : "¡Uy! Para cuentas difíciles mejor pregúntale a Mateo (IQ 165) 😅";
  }
  if (t.includes("pepsi") && t.includes("coca")) return npc.nom.includes("Pepsi") ? "¡Pepsi le gana por goleada a Coca-Cola! 💙🔥" : "¡Jamás! Coca-Cola es mil veces mejor ❤️🥤";
  if (t.includes("coca")) return npc.nom.includes("Pepsi") ? "¡Traición! 😭 Prueba una Pepsi helada 💙" : "¡Esooo! Nada supera una Coca-Cola 🥤✨";
  if (t.includes("pepsi")) return npc.nom.includes("Coca-Cola") ? "¡Nooo! 😱 Coca-Cola es la reina ❤️" : "¡Team Pepsi al poder! 💙";
  if (t.includes("play")) return npc.nom.includes("Xbox") ? "¡Xbox Game Pass tiene mejores juegos! 💚" : "¡Arriba PlayStation y sus exclusivas! 🎮💙";
  if (t.includes("xbox")) return npc.nom.includes("PlayStation") ? "¡PlayStation manda en consolas! 🎮" : "¡Aguante Xbox! 💚";
  if (npc.iq >= 140) return `¡Buena pregunta, ${myName}! Mi cerebro de IQ ${npc.iq} está listo para resolver lo que sea 🧠`;
  if (npc.iq < 95) return `¡Jaja me agarraste distraído mirando las nubes, ${myName}! 😅`;
  return `¡Qué buena charla en NPC Town, ${myName}! ${npc.opinion.split(".")[0]} ✨`;
}

async function preguntarIANPC(npc, textoJugador) {
  if (elegirNumeroRango(textoJugador) || calcularMateTexto(textoJugador)) return respuestaLocalNPC(npc, textoJugador);
  const nivel = npc.iq >= 150 ? "Eres un genio absoluto (IQ " + npc.iq + "), respondes con sabiduría."
    : npc.iq >= 125 ? "Eres muy inteligente (IQ " + npc.iq + "), respondes con claridad."
    : "Tienes IQ " + npc.iq + ", respondes divertido y relajado.";
  const prompt = `Responde en español como ${npc.nom} (${npc.personalidad}). ${nivel} El usuario ${myName} te dice: "${textoJugador}". Contesta directamente a su pregunta o tema en máximo 12 palabras y 1 emoji.`;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 6500);
  try {
    const res = await fetch("https://pollinations.ai" + encodeURIComponent(prompt) + "?model=openai&seed=" + Math.floor(Math.random() * 99999), { signal: ctrl.signal });
    clearTimeout(timer);
    if (!res.ok) throw new Error("offline");
    const txt = (await res.text()).trim().replace(/^["']|["']$/g, "");
    if (!txt || txt.toLowerCase().includes("error") || txt.toLowerCase().includes("<!doctype")) throw new Error("bad");
    return txt.slice(0, 84);
  } catch (_) {
    clearTimeout(timer);
    return respuestaLocalNPC(npc, textoJugador);
  }
}
