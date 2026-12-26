const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const W = 640, H = 360;
ctx.imageSmoothingEnabled = false;

const myId = "N-" + Math.floor(1000 + Math.random() * 9000);
let myName = "Vecino_" + myId.slice(2);
const remotos = new Map();

const nameInput = document.getElementById("nameInput");
const chatInput = document.getElementById("chatInput");
const netBadge = document.getElementById("netBadge");
nameInput.value = myName;
nameInput.addEventListener("input", () => { myName = nameInput.value.trim() || "Vecino"; });

let net = null;
try {
  net = new BroadcastChannel("nexomorado_npctown_github");
  net.onmessage = ev => {
    const d = ev.data;
    if (!d || d.id === myId) return;
    if (d.bye) { remotos.delete(d.id); return; }
    remotos.set(d.id, { ...d, ts: Date.now() });
  };
  window.addEventListener("beforeunload", () => net?.postMessage({ id: myId, bye: true }));
} catch (_) {}

const nota = (f, d = 0.25) => {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!window._ac) window._ac = new AC();
    const o = window._ac.createOscillator(), g = window._ac.createGain();
    o.type = "triangle"; o.frequency.value = f;
    g.gain.setValueAtTime(0.07, window._ac.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, window._ac.currentTime + d);
    o.connect(g); g.connect(window._ac.destination); o.start(); o.stop(window._ac.currentTime + d);
  } catch (_) {}
};

// Paletas con sombras y brillos reales para pixel art orgánico
const pal = {
  piel: Array.of(
    { base: "#ffedd5", sombra: "#fed7aa" },
    { base: "#fde68a", sombra: "#f59e0b" },
    { base: "#f5cba7", sombra: "#d98880" },
    { base: "#d97706", sombra: "#92400e" },
    { base: "#8d5524", sombra: "#5c3310" }
  ),
  peloCol: Array.of(
    { base: "#451a03", luz: "#78350f" },
    { base: "#1e293b", luz: "#475569" },
    { base: "#eab308", luz: "#fef08a" },
    { base: "#dc2626", luz: "#f87171" },
    { base: "#db2777", luz: "#f472b6" },
    { base: "#2563eb", luz: "#60a5fa" },
    { base: "#7c3aed", luz: "#a78bfa" },
    { base: "#e2e8f0", luz: "#ffffff" }
  ),
  peloEst: "Corto,Melena,Flequillo,Coleta,Rebelde".split(","),
  ojos: "#0f172a,#0284c7,#16a34a,#9333ea,#dc2626,#b45309".split(","),
  ropa: Array.of(
    { base: "#ef4444", sombra: "#b91c1c" },
    { base: "#0ea5e9", sombra: "#0369a1" },
    { base: "#8b5cf6", sombra: "#6d28d9" },
    { base: "#10b981", sombra: "#047857" },
    { base: "#f97316", sombra: "#c2410c" },
    { base: "#ec4899", sombra: "#be185d" },
    { base: "#334155", sombra: "#0f172a" },
    { base: "#eab308", sombra: "#a16207" }
  ),
  pant: "#1e3a8a,#1f2937,#78350f,#4c1d95,#065f46,#881337".split(","),
  acc: "Ninguno,Gorra,Lentes,Audífonos,Corona".split(",")
};

const state = {
  MW: 2600, MH: 1600,
  px: 1220, py: 875, pz: 0, vz: 0,
  dir: 1, walk: 0, t: 0, cd: 0,
  pose: 0, cara: 0, item: 0,
  msg: "", msgT: 0,
  interior: null, ix: 320, iy: 275,
  editor: false, edRow: 0,
  av: { piel: 0, peloCol: 0, peloEst: 2, ojos: 1, ropa: 0, pant: 0, acc: 0 }
};

const edif = Array.of(
  { id: "cafe", x: 1180, y: 790, w: 148, h: 158, mural: true, tit: "CAFÉ NPC TOWN", paredIn: "#fef3c7", pisoIn: "#92400e", jefe: "Barista_Sol", msgJefe: "¡Bienvenido a NPC Town Café! Pulsa G para llevar café gratis ☕" },
  { id: "nexotech", x: 840, y: 790, w: 148, h: 158, mural: true, tit: "NEXOTECH CORP", paredIn: "#dbeafe", pisoIn: "#1e293b", jefe: "CEO_NexoTech", msgJefe: "En NexoTech somos mucho mejores que ByteCorp: nuestros servidores vuelan 💻" },
  { id: "bytecorp", x: 1520, y: 790, w: 148, h: 158, mural: true, tit: "BYTECORP LABS", paredIn: "#f3e8ff", pisoIn: "#312e81", jefe: "Dir_ByteCorp", msgJefe: "ByteCorp supera a NexoTech en inteligencia artificial y diseño 🚀" },
  { id: "solarcola", x: 500, y: 790, w: 148, h: 158, mural: true, tit: "SOLARCOLA HQ", paredIn: "#fee2e2", pisoIn: "#7f1d1d", jefe: "Gte_SolarCola", msgJefe: "SolarCola le gana a FizzMax en sabor original y frescura 🥤" },
  { id: "fizzmax", x: 1860, y: 790, w: 148, h: 158, mural: true, tit: "FIZZMAX STUDIO", paredIn: "#d1fae5", pisoIn: "#064e3b", jefe: "Gte_FizzMax", msgJefe: "En FizzMax vencemos a SolarCola con energía pura y cero azúcar ⚡" },
  { id: "boutique", x: 2180, y: 790, w: 148, h: 158, mural: false, tit: "BOUTIQUE ESTILO", paredIn: "#fce7f3", pisoIn: "#831843", jefe: "Disenadora_Mia", msgJefe: "¡Pulsa P aquí adentro para personalizar tu avatar humano a tu gusto! 👗" }
);

const postes = Array.of();
for (let px = 420; px <= 2280; px += 170) {
  postes.push({ x: px, y: 805 });
  if (px % 340 === 80) postes.push({ x: px + 40, y: 925 });
}

const macetas = Array.of();
edif.forEach(e => { macetas.push({ x: e.x - 42, y: e.y + 4 }); macetas.push({ x: e.x + 42, y: e.y + 4 }); });

const gatos = Array.of(
  { x: 1295, y: 815, vx: 0.35, dir: 1 },
  { x: 955, y: 815, vx: -0.35, dir: -1 },
  { x: 1635, y: 815, vx: 0.3, dir: 1 }
);

const nNoms = "Tuyul,Sofía,Mateo,Valentina,Lucas,Camila,Diego,Emma,Leo,Mia,Hugo,Sara,Nico,Alma,Gael,Zoe".split(",");
const nFrases = Array.of(
  "¡Hola! Bienvenido a NPC Town 🏮",
  "¿Ya viste los pósters del mural? 📌",
  "Pulsa P para editar tu personaje humano 🎨",
  "Puedes entrar por las puertas con felpudo rojo 🚪",
  "¡Qué acogedor es este callejón al atardecer! ✨",
  "🐱 Me encanta el gatito naranja de la acera"
);

const npcs = nNoms.map((nom, i) => ({
  nom,
  x: 540 + (i * 115) % 1620,
  y: i % 3 === 0 ? 895 : 815 + (i % 2) * 18,
  vx: i % 2 ? 0.42 : -0.42,
  dir: i % 2 ? 1 : -1,
  pose: i % 5 === 0 ? 1 : 0,
  cara: i % 4,
  item: i % 4,
  av: { piel: i % 5, peloCol: (i * 2) % 8, peloEst: i % 5, ojos: i % 6, ropa: (i * 3) % 8, pant: i % 6, acc: i % 5 },
  chat: "", chatT: 0
}));

// Controles de teclado y botones HTML
const keys = {};
window.addEventListener("keydown", e => {
  if (document.activeElement === chatInput || document.activeElement === nameInput) {
    if (e.key === "Enter" && document.activeElement === chatInput) enviarChat();
    return;
  }
  if ("ArrowUp,ArrowDown,ArrowLeft,ArrowRight, ,p,P,e,E,f,F,g,G,r,R,1,2,3,4,5,6,7,8,9".split(",").includes(e.key)) {
    e.preventDefault();
    Reflect.set(keys, e.key, true);
  }
});
window.addEventListener("keyup", e => Reflect.set(keys, e.key, false));

const enviarChat = () => {
  const txt = chatInput.value.trim();
  if (txt) { state.msg = txt; state.msgT = 160; state.cara = 1; chatInput.value = ""; }
  chatInput.blur();
};
document.getElementById("btnSend").onclick = enviarChat;
document.getElementById("btnAvatar").onclick = () => { state.editor = !state.editor; };
document.getElementById("btnPose").onclick = () => { state.pose = (state.pose + 1) % 3; state.cara = state.pose === 2 ? 4 : 0; };
document.getElementById("btnItem").onclick = () => { state.item = (state.item + 1) % 4; };
document.getElementById("btnDoor").onclick = () => { Reflect.set(keys, "r", true); setTimeout(() => Reflect.set(keys, "r", false), 120); };

let edDelta = 0;
canvas.addEventListener("click", e => {
  if (!state.editor) return;
  const r = canvas.getBoundingClientRect();
  const mx = (e.clientX - r.left) * (W / r.width), my = (e.clientY - r.top) * (H / r.height);
  if (mx >= 285 && mx <= 535) {
    const fila = Math.floor((my - 80) / 28);
    if (fila >= 0 && fila < 7) { state.edRow = fila; edDelta = mx < 410 ? -1 : 1; }
  }
});

// ============================================================================
// RENDERIZADOR DE SPRITE HUMANO PIXEL ART DETALLADO (16x24 CELDAS ORGÁNICAS)
// ============================================================================
function drawHumanoDetallado(sx, sy, sySuelo, z, dir, wph, avObj, nom, chatTxt, pose, cara, item, esBot = false, escala = 1) {
  ctx.save();
  ctx.translate(sx, sy);
  if (escala !== 1) ctx.scale(escala, escala);

  if (escala === 1) {
    ctx.fillStyle = "rgba(15, 23, 42, 0.35)";
    ctx.beginPath();
    ctx.ellipse(0, (sySuelo - sy), 9, 3.5, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  const piel = pal.piel.at(avObj.piel);
  const pelo = pal.peloCol.at(avObj.peloCol);
  const estPelo = avObj.peloEst;
  const cOjos = pal.ojos.at(avObj.ojos);
  const ropa = pal.ropa.at(avObj.ropa);
  const cPant = pal.pant.at(avObj.pant);
  const accId = avObj.acc;

  // Helper para dibujar píxeles nítidos en rejilla 1x1
  const px = (x, y, w, h, col) => { ctx.fillStyle = col; ctx.fillRect(x, y, w, h); };

  if (pose === 2) {
    // Acostado relajado con cabeza apoyada y sombra
    px(-17, -10, 34, 10, "#1c1917");
    px(-16, -9, 11, 8, cPant);
    px(-5, -9, 12, 8, ropa.base);
    px(-5, -3, 12, 2, ropa.sombra);
    px(6, -12, 10, 10, "#1c1917");
    px(7, -11, 8, 8, piel.base);
    px(8, -12, 7, 4, pelo.base);
    px(11, -7, 3, 1, "#1c1917");
  } else {
    const bob = (z > 0 || pose === 1) ? 0 : Math.abs(Math.sin(wph)) * 1.6;
    const paso = (z > 0 || pose === 1) ? 0 : Math.round(Math.sin(wph) * 2);
    const so = pose === 1 ? 4 : 0;
    const by = Math.round(-bob + so);

    // 1. Zapatos con suela y piernas articuladas
    if (pose === 0) {
      // Pierna izquierda
      px(-5, -9 + paso, 4, 8, "#1c1917");
      px(-4, -9 + paso, 2, 5, cPant);
      px(-5, -4 + paso, 4, 3, "#334155");
      px(-5, -2 + paso, 4, 1, "#f8fafc");
      // Pierna derecha
      px(1, -9 - paso, 4, 8, "#1c1917");
      px(2, -9 - paso, 2, 5, cPant);
      px(1, -4 - paso, 4, 3, "#334155");
      px(1, -2 - paso, 4, 1, "#f8fafc");
    } else {
      // Sentado con piernas dobladas hacia adelante
      const lx = dir > 0 ? 3 : -9;
      px(lx, -5, 7, 5, "#1c1917");
      px(lx + 1, -4, 4, 3, cPant);
      px(dir > 0 ? 7 : -9, -4, 2, 3, "#f8fafc");
    }

    // 2. Torso con hombros redondeados, cuello, mangas y sombra lateral
    px(-7, -18 + by, 14, 10, "#1c1917");
    px(-6, -17 + by, 12, 8, ropa.base);
    px(-6, -11 + by, 12, 2, ropa.sombra); // Sombra inferior de polera
    px(-2, -19 + by, 4, 2, piel.sombra);  // Cuello

    // Brazos con manitas redondeadas
    const sw = pose === 0 ? -paso : 0;
    px(-8, -17 + by + sw, 2, 7, "#1c1917");
    px(-8, -16 + by + sw, 2, 4, ropa.sombra);
    px(-8, -12 + by + sw, 2, 2, piel.base);

    px(6, -17 + by - sw, 2, 7, "#1c1917");
    px(6, -16 + by - sw, 2, 4, ropa.sombra);
    px(6, -12 + by - sw, 2, 2, piel.base);

    // 3. Cabeza orgánica redondeada (sin esquinas cuadradas)
    px(-6, -31 + by, 12, 12, "#1c1917");
    px(-7, -29 + by, 14, 8, "#1c1917");
    px(-5, -30 + by, 10, 10, piel.base);
    px(-6, -28 + by, 12, 6, piel.base);
    px(-5, -21 + by, 10, 1, piel.sombra); // Sombra mentón

    // 4. Ojos grandes estilo anime/chibi con brillo y rubor
    const ex = dir > 0 ? 1 : -4;
    const ex2 = dir > 0 ? -3 : 1;
    if (cara === 4) {
      px(ex, -25 + by, 3, 1, "#1c1917");
      px(ex2, -25 + by, 2, 1, "#1c1917");
    } else if (cara === 1) {
      px(ex, -26 + by, 3, 2, cOjos);
      px(ex2, -26 + by, 2, 2, cOjos);
      px(ex - 1, -23 + by, 2, 1, "#fb7185"); // Rubor mejilla
    } else {
      px(ex, -27 + by, 3, 3, cOjos);
      px(ex2, -27 + by, 2, 3, cOjos);
      px(ex + (dir > 0 ? 1 : 0), -27 + by, 1, 1, "#ffffff"); // Brillo ocular
      px(ex2, -27 + by, 1, 1, "#ffffff");
      px(ex - 1, -23 + by, 2, 1, "#fda4af");
    }

    // 5. Cabello esculpido con mechones y brillo superior
    px(-6, -32 + by, 12, 4, pelo.base);
    px(-7, -30 + by, 14, 3, pelo.base);
    px(-4, -31 + by, 8, 1, pelo.luz); // Reflejo de luz en el pelo
    // Mechones laterales del rostro
    px(-7, -28 + by, 2, 5, pelo.base);
    px(5, -28 + by, 2, 5, pelo.base);

    if (estPelo === 1) { // Melena larga
      px(-8, -26 + by, 2, 10, pelo.base);
      px(6, -26 + by, 2, 10, pelo.base);
    } else if (estPelo === 2) { // Flequillo frontal
      px(-3, -28 + by, 2, 2, pelo.base);
      px(1, -28 + by, 2, 2, pelo.base);
    } else if (estPelo === 3) { // Coleta trasera
      const cxP = dir > 0 ? -10 : 7;
      px(cxP, -29 + by, 3, 8, pelo.base);
      px(cxP + 1, -28 + by, 1, 5, pelo.luz);
    } else if (estPelo === 4) { // Rebelde con puntas
      px(-5, -34 + by, 2, 2, pelo.base);
      px(0, -35 + by, 2, 3, pelo.base);
      px(4, -34 + by, 2, 2, pelo.base);
    }

    // 6. Accesorios detallados
    if (accId === 1) { // Gorra urbana
      px(-6, -33 + by, 12, 3, "#1e293b");
      px(dir > 0 ? 2 : -9, -31 + by, 7, 2, "#0f172a");
    } else if (accId === 2) { // Lentes oscuros
      px(-5, -26 + by, 10, 2, "#0f172a");
      px(dir > 0 ? 0 : -4, -26 + by, 4, 3, "#020617");
    } else if (accId === 3) { // Audífonos gamer
      px(-8, -28 + by, 2, 5, "#38bdf8");
      px(6, -28 + by, 2, 5, "#38bdf8");
      px(-6, -33 + by, 12, 1, "#0284c7");
    } else if (accId === 4) { // Corona dorada
      px(-4, -35 + by, 8, 3, "#facc15");
      px(-4, -36 + by, 2, 1, "#fef08a");
      px(0, -36 + by, 2, 1, "#fef08a");
      px(3, -36 + by, 1, 1, "#fef08a");
    }

    // 7. Objetos sostenidos en mano
    const ix = dir > 0 ? 7 : -11;
    if (item === 1) { // Taza de café humeante
      px(ix, -15 + by, 4, 4, "#ffffff");
      px(ix + 1, -18 + by, 1, 2, "rgba(255,255,255,0.7)");
    } else if (item === 2) { // Helado de fresa
      px(ix, -17 + by, 4, 3, "#f472b6");
      px(ix + 1, -14 + by, 2, 3, "#d97706");
    } else if (item === 3) { // Girasol
      px(ix + 1, -15 + by, 1, 4, "#22c55e");
      px(ix, -18 + by, 3, 3, "#facc15");
    }
  }

  ctx.restore();

  if (escala === 1) {
    const offY = pose === 2 ? 22 : (pose === 1 ? 39 : 43);
    px(sx - 30, sy - offY, 60, 9, esBot ? "rgba(28,25,23,0.75)" : "rgba(28,25,23,0.92)");
    ctx.fillStyle = esBot ? "#fed7aa" : "#fef08a";
    ctx.font = "bold 7px monospace";
    ctx.fillText(nom, sx - 26, sy - offY + 7);

    if (chatTxt) {
      const bw = Math.min(255, chatTxt.length * 4.8 + 14);
      px(sx - bw / 2, sy - offY - 17, bw, 14, "#fffbeb");
      ctx.strokeStyle = "#451a03";
      ctx.strokeRect(sx - bw / 2, sy - offY - 17, bw, 14);
      ctx.fillStyle = "#451a03";
      ctx.font = "8px monospace";
      ctx.fillText(chatTxt, sx - bw / 2 + 6, sy - offY - 7);
    }
  }
}

// Bucle principal a 60 FPS
function loop() {
  const getK = key => Boolean(Reflect.get(keys, key));
  const izq = getK("ArrowLeft") || getK("a") || getK("A");
  const der = getK("ArrowRight") || getK("d") || getK("D");
  const arr = getK("ArrowUp") || getK("w") || getK("W");
  const abj = getK("ArrowDown") || getK("s") || getK("S");
  const jump = getK(" ");
  const editK = getK("p") || getK("P");
  const poseK = getK("e") || getK("E");
  const chatK = getK("f") || getK("F");
  const doorK = getK("r") || getK("R");
  const itemK = getK("g") || getK("G");

  if (state.cd > 0) state.cd--;
  if (state.msgT > 0) state.msgT--;
  state.t += 0.05;

  if (editK && state.cd === 0) { state.editor = !state.editor; state.cd = 14; }

  const camposEd = "piel,peloEst,peloCol,ojos,ropa,pant,acc".split(",");
  const listasEd = Array.of(pal.piel, pal.peloEst, pal.peloCol, pal.ojos, pal.ropa, pal.pant, pal.acc);
  const puertaCerca = edif.find(e => Math.hypot(state.px - e.x, state.py - (e.y + 10)) < 36);

  if (!state.editor) {
    if (poseK && state.cd === 0) { state.pose = (state.pose + 1) % 3; state.cara = state.pose === 2 ? 4 : 0; state.cd = 14; }
    if (itemK && state.cd === 0) { state.item = (state.item + 1) % 4; state.cd = 14; }
    if (chatK && state.cd === 0) {
      state.msg = state.interior ? state.interior.msgJefe : nFrases.at(Math.floor(Math.random() * nFrases.length));
      state.msgT = 150; state.cara = 1; state.cd = 16;
    }
    "1,2,3,4,5".split(",").forEach((num, idx) => {
      if (getK(num) && state.cd === 0) { state.msg = nFrases.at(idx); state.msgT = 130; state.cara = (idx + 1) % 5; state.cd = 14; }
    });
    Array.of(261.6, 329.6, 392.0, 523.2).forEach((freq, idx) => {
      if (getK(String(idx + 6)) && state.cd === 0) { nota(freq, 0.35); state.msg = "🎹 ♪ ♫ ♪"; state.msgT = 40; state.cd = 8; }
    });

    if (!state.interior) {
      if (puertaCerca && (doorK || arr) && state.cd === 0) {
        state.interior = puertaCerca; state.ix = 320; state.iy = 275; state.pose = 0; state.cd = 18;
      }
    } else {
      const enSalida = Math.hypot(state.ix - 320, state.iy - 295) < 34;
      if ((enSalida && abj && state.cd === 0) || (doorK && state.cd === 0)) {
        state.px = state.interior.x; state.py = state.interior.y + 18; state.interior = null; state.cd = 18;
      }
    }
  } else {
    if (arr && state.cd === 0) { state.edRow = (state.edRow + 6) % 7; state.cd = 10; }
    if (abj && state.cd === 0) { state.edRow = (state.edRow + 1) % 7; state.cd = 10; }
    const delta = edDelta || (izq ? -1 : (der ? 1 : 0));
    if (delta !== 0 && state.cd === 0) {
      const keyCampo = camposEd.at(state.edRow);
      const len = listasEd.at(state.edRow).length;
      Reflect.set(state.av, keyCampo, (Reflect.get(state.av, keyCampo) + delta + len) % len);
      state.cd = 10; edDelta = 0;
    }
  }

  // Renderizado Interior o Exterior
  if (state.interior && !state.editor) {
    const loc = state.interior;
    let mx = 0, my = 0;
    if (izq) { mx -= 2.6; state.dir = -1; }
    if (der) { mx += 2.6; state.dir = 1; }
    if (arr) my -= 2.6;
    if (abj) my += 2.6;
    if (mx && my) { mx *= 0.707; my *= 0.707; }
    if (mx || my) { state.pose = 0; state.walk += 0.25; }
    const nx = state.ix + mx, ny = state.iy + my;
    if (nx > 130 && nx < 510 && ny > 125 && ny < 305) { state.ix = nx; state.iy = ny; }
    if (jump && state.pz === 0) state.vz = 5.0;
    if (state.pz > 0 || state.vz > 0) { state.pz += state.vz; state.vz -= 0.38; if (state.pz <= 0) { state.pz = 0; state.vz = 0; } }

    ctx.fillStyle = "#1c1917"; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = loc.paredIn; ctx.fillRect(110, 65, 420, 65);
    ctx.fillStyle = loc.pisoIn; ctx.fillRect(110, 125, 420, 190);
    ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2; ctx.strokeRect(110, 65, 420, 250);

    ctx.fillStyle = "#0f172a"; ctx.fillRect(210, 76, 220, 24);
    ctx.fillStyle = "#fef08a"; ctx.font = "bold 11px monospace"; ctx.fillText(loc.tit, 235, 92);

    ctx.fillStyle = "#dc2626"; ctx.fillRect(290, 285, 60, 28);
    ctx.fillStyle = "#fef08a"; ctx.font = "bold 8px monospace"; ctx.fillText("SALIDA ↓", 300, 302);

    Array.of(170, 350).forEach(dx => {
      ctx.fillStyle = "#78350f"; ctx.fillRect(dx, 155, 110, 24);
      ctx.fillStyle = "#fef3c7"; ctx.fillRect(dx + 6, 150, 98, 8);
    });

    const avJefe = { piel: 1, peloCol: 2, peloEst: 1, ojos: 1, ropa: 2, pant: 1, acc: 2 };
    drawHumanoDetallado(320, 175, 175, 0, 1, 0, avJefe, loc.jefe, loc.msgJefe, 0, 1, loc.id === "cafe" ? 1 : 0, true, 1);
    drawHumanoDetallado(Math.round(state.ix), Math.round(state.iy - state.pz), Math.round(state.iy), state.pz, state.dir, state.walk, state.av, myName, state.msgT > 0 ? state.msg : "", state.pose, state.cara, state.item, false, 1);
  } else if (!state.editor) {
    let mx = 0, my = 0;
    if (izq) { mx -= 2.6; state.dir = -1; }
    if (der) { mx += 2.6; state.dir = 1; }
    if (arr) my -= 2.6;
    if (abj) my += 2.6;
    if (mx && my) { mx *= 0.707; my *= 0.707; }

    if (mx || my) { state.pose = 0; if (state.cara === 4) state.cara = 0; }
    if (mx && state.px + mx > 380 && state.px + mx < 2320) state.px += mx;
    if (my && state.py + my > 798 && state.py + my < 945) state.py += my;
    if (mx || my) state.walk += 0.25;

    if (jump && state.pz === 0) { state.vz = 5.2; state.pose = 0; }
    if (state.pz > 0 || state.vz > 0) { state.pz += state.vz; state.vz -= 0.38; if (state.pz <= 0) { state.pz = 0; state.vz = 0; } }

    const ahora = Date.now();
    remotos.forEach((val, id) => { if (ahora - val.ts > 3500) remotos.delete(id); });
    if (net && Math.round(state.t * 20) % 3 === 0) {
      net.postMessage({ id: myId, nom: myName, x: state.px, y: state.py, z: state.pz, dir: state.dir, walk: state.walk, av: state.av, pose: state.pose, cara: state.cara, item: state.item, msg: state.msgT > 0 ? state.msg : "" });
    }

    const realesOnline = 1 + remotos.size;
    const modoSolo = realesOnline === 1;
    netBadge.textContent = modoSolo ? "Modo Solo (16 Vecinos AI)" : `Online: ${realesOnline} Jugadores`;

    if (modoSolo) {
      npcs.forEach(n => {
        if (n.chatT > 0) n.chatT--;
        else if (Math.random() < 0.0035 && Math.hypot(state.px - n.x, state.py - n.y) < 260) {
          n.chat = nFrases.at(Math.floor(Math.random() * nFrases.length));
          n.chatT = 115;
        }
        if (n.pose > 0) return;
        n.x += n.vx;
        if (n.x < 450 || n.x > 2240) n.vx *= -1;
        n.dir = n.vx >= 0 ? 1 : -1;
      });
    }

    gatos.forEach(g => {
      g.x += g.vx;
      if (g.x < 460 || g.x > 2200) g.vx *= -1;
      g.dir = g.vx >= 0 ? 1 : -1;
    });

    const cx = Math.max(0, Math.min(state.MW - W, state.px - W / 2));
    const cy = Math.max(0, Math.min(state.MH - H, state.py - H / 2));

    // Cielo atardecer cálido y nubes pixel art
    ctx.fillStyle = "#d6c5a9"; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#f3e5ab";
    for (let cl = 0; cl < 8; cl++) {
      const clx = Math.round(((cl * 340 + state.t * 6) % 2400) - cx);
      const cly = Math.round(580 + (cl % 2) * 26 - cy);
      if (clx > -100 && clx < W + 100) { ctx.fillRect(clx, cly, 54, 10); ctx.fillRect(clx + 10, cly - 6, 32, 8); }
    }

    // Árboles tras los muros
    for (let tx = 360; tx <= 2300; tx += 340) {
      const sx = Math.round(tx - cx), sy = Math.round(690 - cy);
      if (sx > -80 && sx < W + 80) {
        ctx.fillStyle = "#166534"; ctx.fillRect(sx - 45, sy - 35, 90, 45);
        ctx.fillStyle = "#22c55e"; ctx.fillRect(sx - 35, sy - 42, 70, 32);
      }
    }

    // Acera de tablones de madera + Calle asfaltada oscura
    const yAcera = Math.round(790 - cy);
    ctx.fillStyle = "#c4a484"; ctx.fillRect(0, yAcera, W, 56);
    ctx.fillStyle = "#8c6d46"; ctx.fillRect(0, yAcera + 54, W, 6);
    ctx.fillStyle = "#a8875b";
    for (let bx = 340; bx <= 2360; bx += 24) {
      const sx = Math.round(bx - cx);
      if (sx > -20 && sx < W + 20) ctx.fillRect(sx, yAcera, 2, 54);
    }
    ctx.fillStyle = "#4b464c"; ctx.fillRect(0, yAcera + 60, W, 88);
    ctx.fillStyle = "#373338"; ctx.fillRect(0, yAcera + 60, W, 8);
    ctx.fillStyle = "#c4a484"; ctx.fillRect(0, yAcera + 148, W, 45);

    const ent = Array.of();

    edif.forEach(e => {
      if (Math.abs(e.x - state.px) > 520) return;
      ent.push({ y: e.y, fn: () => {
        const sx = Math.round(e.x - cx), sy = Math.round(e.y - cy), hw = e.w / 2;
        ctx.fillStyle = "#291d12"; ctx.fillRect(sx - hw, sy - e.h, e.w, e.h);
        ctx.fillStyle = "#9c523b"; ctx.fillRect(sx - hw + 2, sy - e.h + 46, e.w - 4, e.h - 48);
        ctx.fillStyle = "#7c3f2c";
        for (let ly = sy - e.h + 52; ly < sy - 4; ly += 8) ctx.fillRect(sx - hw + 2, ly, e.w - 4, 2);

        ctx.fillStyle = "#8c6d46"; ctx.fillRect(sx - hw + 2, sy - e.h + 2, e.w - 4, 44);
        ctx.fillStyle = "#a8875b"; ctx.fillRect(sx - hw + 4, sy - e.h + 4, e.w - 8, 22);
        ctx.fillStyle = "#5c3a18"; ctx.fillRect(sx - hw, sy - e.h + 44, e.w, 4);

        const drawVent = (vx, vy) => {
          ctx.fillStyle = "#1c1917"; ctx.fillRect(vx - 11, vy - 11, 22, 22);
          ctx.fillStyle = "#f8fafc"; ctx.fillRect(vx - 9, vy - 9, 18, 18);
          ctx.fillStyle = "#475569"; ctx.fillRect(vx - 6, vy - 6, 12, 12);
        };
        Array.of(-42, 0, 42).forEach(ox => drawVent(sx + ox, sy - e.h + 32));
        Array.of(-42, 0, 42).forEach(ox => drawVent(sx + ox, sy - e.h + 66));
        Array.of(-42, 0, 42).forEach(ox => drawVent(sx + ox, sy - e.h + 94));
        drawVent(sx - 46, sy - 26); drawVent(sx + 46, sy - 26);

        ctx.fillStyle = "#1c1917"; ctx.fillRect(sx - 18, sy - 44, 36, 44);
        ctx.fillStyle = "#78350f"; ctx.fillRect(sx - 16, sy - 42, 32, 42);
        ctx.fillStyle = "#f8fafc"; ctx.fillRect(sx - 12, sy - 38, 24, 36);
        ctx.fillStyle = "#78350f"; ctx.fillRect(sx - 1, sy - 38, 2, 36); ctx.fillRect(sx - 12, sy - 24, 24, 2);
        ctx.fillStyle = "#7f1d1d"; ctx.fillRect(sx - 16, sy + 2, 32, 12);
        ctx.fillStyle = "#dc2626"; ctx.fillRect(sx - 14, sy + 3, 28, 9);

        ctx.fillStyle = "#1c1917"; ctx.fillRect(sx - 52, sy - 56, 104, 11);
        ctx.fillStyle = "#fef08a"; ctx.font = "bold 7px monospace"; ctx.fillText(e.tit, sx - 46, sy - 48);

        if (e.mural) {
          const mx = sx + hw;
          ctx.fillStyle = "#291d12"; ctx.fillRect(mx, sy - 112, 128, 112);
          ctx.fillStyle = "#5c474c"; ctx.fillRect(mx + 2, sy - 110, 124, 62);
          ctx.fillStyle = "#c4a484"; ctx.fillRect(mx + 2, sy - 48, 124, 46);
          ctx.fillStyle = "#bbf7d0"; ctx.fillRect(mx + 14, sy - 92, 24, 18);
          ctx.fillStyle = "#fef08a"; ctx.fillRect(mx + 56, sy - 98, 34, 38);
          ctx.fillStyle = "#f97316"; ctx.fillRect(mx + 62, sy - 90, 22, 14);
          ctx.fillStyle = "#ffffff"; ctx.fillRect(mx + 42, sy - 70, 12, 14);
          ctx.fillStyle = "#291d12"; ctx.fillRect(mx + 6, sy - 46, 26, 46);
          ctx.fillStyle = "#78350f"; ctx.fillRect(mx + 8, sy - 44, 22, 42);
          ctx.fillStyle = "#ffffff"; ctx.fillRect(mx + 26, sy - 24, 5, 16);
          ctx.fillStyle = "#1c1917"; ctx.fillRect(mx + 46, sy - 18, 22, 16);
          ctx.fillStyle = "#dc2626"; ctx.fillRect(mx + 48, sy - 16, 18, 12);
        }
      }});
    });

    macetas.forEach(m => {
      if (Math.abs(m.x - state.px) > 450) return;
      ent.push({ y: m.y, fn: () => {
        const sx = Math.round(m.x - cx), sy = Math.round(m.y - cy);
        ctx.fillStyle = "#1c1917"; ctx.fillRect(sx - 7, sy - 8, 14, 8);
        ctx.fillStyle = "#b45309"; ctx.fillRect(sx - 6, sy - 7, 12, 6);
        ctx.fillStyle = "#15803d"; ctx.fillRect(sx - 9, sy - 16, 18, 10);
        ctx.fillStyle = "#4ade80"; ctx.fillRect(sx - 6, sy - 18, 12, 6);
      }});
    });

    postes.forEach(p => {
      if (Math.abs(p.x - state.px) > 460) return;
      ent.push({ y: p.y, fn: () => {
        const sx = Math.round(p.x - cx), sy = Math.round(p.y - cy);
        ctx.fillStyle = "#1c1917"; ctx.fillRect(sx - 4, sy - 54, 8, 54); ctx.fillRect(sx - 18, sy - 46, 36, 6);
        ctx.fillStyle = "#8c583a"; ctx.fillRect(sx - 3, sy - 53, 6, 52); ctx.fillRect(sx - 17, sy - 45, 34, 4);
        ctx.fillStyle = "#1c1917"; ctx.fillRect(sx + 8, sy - 38, 14, 16);
        ctx.fillStyle = "#ef4444"; ctx.fillRect(sx + 9, sy - 37, 12, 14);
        ctx.fillStyle = "#fca5a5"; ctx.fillRect(sx + 12, sy - 34, 4, 8);
      }});
    });

    gatos.forEach(g => {
      if (Math.abs(g.x - state.px) > 420) return;
      ent.push({ y: g.y, fn: () => {
        const sx = Math.round(g.x - cx), sy = Math.round(g.y - cy);
        ctx.fillStyle = "#1c1917"; ctx.fillRect(sx - 8, sy - 10, 16, 10);
        ctx.fillStyle = "#f59e0b"; ctx.fillRect(sx - 7, sy - 9, 14, 8);
        ctx.fillStyle = "#fef3c7"; ctx.fillRect(sx + (g.dir > 0 ? 3 : -6), sy - 8, 4, 4);
      }});
    });

    if (modoSolo) {
      npcs.forEach(n => {
        if (Math.abs(n.x - state.px) <= 420) {
          ent.push({ y: n.y, fn: () => drawHumanoDetallado(Math.round(n.x - cx), Math.round(n.y - cy), Math.round(n.y - cy), 0, n.dir, state.t * 4, n.av, n.nom, n.chatT > 0 ? n.chat : "", n.pose, n.cara, n.item, true, 1) });
        }
      });
    }

    remotos.forEach(r => {
      ent.push({ y: r.y, fn: () => drawHumanoDetallado(Math.round(r.x - cx), Math.round(r.y - cy - r.z), Math.round(r.y - cy), r.z, r.dir, r.walk, r.av || state.av, r.nom, r.msg, r.pose || 0, r.cara || 0, r.item || 0, false, 1) });
    });

    ent.push({ y: state.py, fn: () => drawHumanoDetallado(Math.round(state.px - cx), Math.round(state.py - cy - state.pz), Math.round(state.py - cy), state.pz, state.dir, state.walk, state.av, myName, state.msgT > 0 ? state.msg : "", state.pose, state.cara, state.item, false, 1) });
    ent.sort((a, b) => a.y - b.y).forEach(o => o.fn());

    if (puertaCerca) {
      ctx.fillStyle = "rgba(28, 25, 23, 0.88)"; ctx.fillRect(180, 12, 280, 22);
      ctx.strokeStyle = "#facc15"; ctx.strokeRect(180, 12, 280, 22);
      ctx.fillStyle = "#fef08a"; ctx.font = "bold 10px monospace";
      ctx.fillText(`🚪 Pulsa [R] o [↑] para entrar a ${puertaCerca.tit}`, 190, 26);
    }
  }

  // Creador de Avatar Humano con vista previa ampliada 3x
  if (state.editor) {
    ctx.fillStyle = "rgba(28, 25, 23, 0.95)"; ctx.fillRect(90, 56, 460, 255);
    ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2; ctx.strokeRect(90, 56, 460, 255);
    ctx.fillStyle = "#fef08a"; ctx.font = "bold 12px monospace";
    ctx.fillText("🎨 NPC TOWN — CREADOR DE AVATAR (Flechas/Clic · [P] Cerrar)", 106, 74);

    ctx.fillStyle = "#c4a484"; ctx.fillRect(115, 95, 150, 175);
    ctx.strokeStyle = "#d97706"; ctx.strokeRect(115, 95, 150, 175);
    drawHumanoDetallado(190, 242, 242, 0, 1, state.t * 3, state.av, "", "", 0, 1, state.item, false, 3);

    const etiquetas = "Tono de Piel,Estilo Peinado,Color Cabello,Color Ojos,Color Polera,Color Pantalón,Accesorio".split(",");
    const textosVal = Array.of(
      `Tono #${state.av.piel + 1}`, pal.peloEst.at(state.av.peloEst), `Color #${state.av.peloCol + 1}`,
      `Ojos #${state.av.ojos + 1}`, `Polera #${state.av.ropa + 1}`, `Pantalón #${state.av.pant + 1}`, pal.acc.at(state.av.acc)
    );

    etiquetas.forEach((et, idx) => {
      const ry = 82 + idx * 28, sel = state.edRow === idx;
      ctx.fillStyle = sel ? "#78350f" : "#292524"; ctx.fillRect(285, ry, 245, 22);
      if (sel) { ctx.strokeStyle = "#facc15"; ctx.strokeRect(285, ry, 245, 22); }
      ctx.fillStyle = "#fde68a"; ctx.font = "bold 10px monospace"; ctx.fillText(et, 294, ry + 14);
      ctx.fillStyle = "#ffffff"; ctx.fillText(`< ${textosVal.at(idx)} >`, 425, ry + 14);
    });
  }

  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
