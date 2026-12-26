const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const W = 768, H = 432;
ctx.imageSmoothingEnabled = false;

const myId = "N-" + Math.floor(1000 + Math.random() * 9000);
let myName = "Vecino_" + myId.slice(2);
const remotos = new Map();

const nameInput = document.getElementById("nameInput");
const chatInput = document.getElementById("chatInput");
const netBadge = document.getElementById("netBadge");
const coinBadge = document.getElementById("coinBadge");
nameInput.value = myName;
nameInput.addEventListener("input", () => { myName = nameInput.value.trim() || "Vecino"; });

let net = null;
try {
  net = new BroadcastChannel("nexomorado_npctown_realbrands");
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

let savedData = null;
try { savedData = JSON.parse(localStorage.getItem("npctown_save_v1")); } catch (_) {}

const state = {
  MW: 3000, MH: 2000, px: 1320, py: 990, pz: 0, vz: 0,
  dir: 1, walk: 0, t: 0, cd: 0, pose: 0, cara: 0, item: 0,
  msg: "", msgT: 0, interior: null, ix: 384, iy: 320,
  editor: false, edRow: 0,
  av: savedData?.av || { piel: 0, peloCol: 0, peloEst: 2, ojos: 1, ropa: 0, pant: 0, acc: 0 },
  dinero: savedData?.dinero ?? 500,
  inventario: savedData?.inventario || Array.of("alfombra", "planta"),
  mueblesCasa: savedData?.mueblesCasa || Array.of({ id: "alfombra", x: 384, y: 260, rot: 0 }, { id: "planta", x: 185, y: 185, rot: 0 }),
  temaIdx: savedData?.temaIdx || 0,
  modoTienda: false, modoConstruir: false, selIdx: 0, rotActual: 0, noti: "", notiT: 0
};

const guardarProgreso = () => {
  coinBadge.textContent = `💰 $${state.dinero}`;
  try {
    localStorage.setItem("npctown_save_v1", JSON.stringify({
      av: state.av, dinero: state.dinero, inventario: state.inventario,
      mueblesCasa: state.mueblesCasa, temaIdx: state.temaIdx
    }));
  } catch (_) {}
};
guardarProgreso();

const avisar = txt => { state.noti = txt; state.notiT = 130; };
const fuentes = Array.of({ x: 1320, y: 610, r: 34 }, { x: 1020, y: 1260, r: 28 });
const arboles = Array.of(
  { x: 1140, y: 530, c: true }, { x: 1500, y: 530, c: true },
  { x: 800, y: 560, c: false }, { x: 1880, y: 560, c: false },
  { x: 760, y: 1230, c: true }, { x: 1880, y: 1230, c: true },
  { x: 1150, y: 1220, c: true }, { x: 1490, y: 1220, c: true }
);
const bancas = Array.of({ x: 1220, y: 565 }, { x: 1420, y: 565 }, { x: 1220, y: 660 }, { x: 1420, y: 660 });
const postes = Array.of();
for (let px = 420; px <= 2320; px += 190) {
  postes.push({ x: px, y: 905 });
  if (px % 380 === 40) postes.push({ x: px + 45, y: 1045 });
}
const gatos = Array.of({ x: 1360, y: 920, vx: 0.35, dir: 1 }, { x: 1020, y: 920, vx: -0.35, dir: -1 }, { x: 1300, y: 640, vx: 0.3, dir: 1 });

const keys = {};
window.addEventListener("keydown", e => {
  if (document.activeElement === chatInput || document.activeElement === nameInput) {
    if (e.key === "Enter" && document.activeElement === chatInput) enviarChat();
    return;
  }
  if ("ArrowUp,ArrowDown,ArrowLeft,ArrowRight, ,p,P,e,E,f,F,g,G,r,R,h,H,b,B,q,Q,x,X,v,V,1,2,3,4,5,6,7,8".split(",").includes(e.key)) {
    e.preventDefault();
    Reflect.set(keys, e.key, true);
  }
});
window.addEventListener("keyup", e => Reflect.set(keys, e.key, false));

const enviarChat = () => {
  const txt = chatInput.value.trim();
  if (txt) { state.msg = txt; state.msgT = 170; state.cara = 1; chatInput.value = ""; }
  chatInput.blur();
};
document.getElementById("btnSend").onclick = enviarChat;
document.getElementById("btnAvatar").onclick = () => { state.editor = !state.editor; state.modoTienda = false; state.modoConstruir = false; };
document.getElementById("btnHouse").onclick = () => {
  state.interior = casaJugadorEdif; state.ix = 384; state.iy = 320;
  state.editor = false; state.modoTienda = false;
  avisar("🏠 Estás en tu Casa · Pulsa [B] para decorar o [V] para cambiar estilo");
};
document.getElementById("btnBuild").onclick = () => {
  if (state.interior?.tiendaMuebles) { state.modoTienda = !state.modoTienda; state.selIdx = 0; }
  else if (state.interior?.esCasa) { state.modoConstruir = !state.modoConstruir; state.selIdx = 0; }
  else avisar("ℹ️ Entra a IKEA/LEGO Store para comprar o a Mi Casa [H] para decorar");
};
document.getElementById("btnDoor").onclick = () => { Reflect.set(keys, "r", true); setTimeout(() => Reflect.set(keys, "r", false), 120); };

document.querySelectorAll(".tbtn").forEach(btn => {
  const k = btn.dataset.k;
  const on = e => { e.preventDefault(); Reflect.set(keys, k, true); };
  const off = e => { e.preventDefault(); Reflect.set(keys, k, false); };
  btn.addEventListener("touchstart", on, { passive: false });
  btn.addEventListener("touchend", off);
  btn.addEventListener("mousedown", on);
  btn.addEventListener("mouseup", off);
});

let edDelta = 0;
canvas.addEventListener("click", e => {
  const r = canvas.getBoundingClientRect();
  const mx = (e.clientX - r.left) * (W / r.width), my = (e.clientY - r.top) * (H / r.height);
  if (state.interior?.esCasa && state.modoConstruir && mx > 160 && mx < 608 && my > 155 && my < 345) {
    if (state.inventario.length > 0) {
      const mId = state.inventario.at(state.selIdx % state.inventario.length);
      state.mueblesCasa.push({ id: mId, x: Math.round(mx), y: Math.round(my), rot: state.rotActual });
      nota(587.33, 0.2); guardarProgreso(); avisar(`✅ Mueble colocado (${state.mueblesCasa.length} en casa)`);
    } else avisar("❌ No tienes muebles: ve a IKEA o LEGO Store a comprar");
    return;
  }
  if (state.interior?.tiendaMuebles && state.modoTienda && mx >= 165 && mx <= 605 && my >= 95 && my <= 355) {
    const idx = Math.floor((my - 98) / 31);
    if (idx >= 0 && idx < catalogoMuebles.length) { state.selIdx = idx; comprarMueble(idx); }
    return;
  }
  if (!state.editor) return;
  if (mx >= 340 && mx <= 610) {
    const fila = Math.floor((my - 95) / 32);
    if (fila >= 0 && fila < 7) { state.edRow = fila; edDelta = mx < 475 ? -1 : 1; }
  }
});

function comprarMueble(idx) {
  const item = catalogoMuebles.at(idx);
  if (!item) return;
  if (state.dinero >= item.precio) {
    state.dinero -= item.precio; state.inventario.push(item.id);
    nota(783.99, 0.25); guardarProgreso();
    avisar(`🛍️ ¡Compraste ${item.nom}! Ve a Mi Casa [H] y pulsa [B] para colocarlo`);
  } else avisar(`💸 Te faltan $${item.precio - state.dinero} (charla con vecinos para ganar +$50)`);
}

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
  const houseK = getK("h") || getK("H");
  const buildK = getK("b") || getK("B");
  const rotK = getK("q") || getK("Q");
  const delK = getK("x") || getK("X");
  const themeK = getK("v") || getK("V");

  if (state.cd > 0) state.cd--;
  if (state.msgT > 0) state.msgT--;
  if (state.notiT > 0) state.notiT--;
  state.t += 0.05;

  if (editK && state.cd === 0) { state.editor = !state.editor; state.modoTienda = false; state.modoConstruir = false; state.cd = 14; }
  if (houseK && state.cd === 0) {
    state.interior = casaJugadorEdif; state.ix = 384; state.iy = 320;
    state.editor = false; state.modoTienda = false; state.cd = 16;
    avisar("🏠 Bienvenido a Mi Casa · Pulsa [B] para decorar o [V] para cambiar estilo");
  }

  const camposEd = "piel,peloEst,peloCol,ojos,ropa,pant,acc".split(",");
  const listasEd = Array.of(pal.piel, pal.peloEst, pal.peloCol, pal.ojos, pal.ropa, pal.pant, pal.acc);
  const puertaCerca = edif.find(e => Math.hypot(state.px - e.x, state.py - (e.y + 12)) < 42);

  if (buildK && state.cd === 0 && !state.editor) {
    if (state.interior?.tiendaMuebles) { state.modoTienda = !state.modoTienda; state.selIdx = 0; state.cd = 14; }
    else if (state.interior?.esCasa) { state.modoConstruir = !state.modoConstruir; state.selIdx = 0; state.cd = 14; }
    else { avisar("ℹ️ Entra a IKEA / LEGO Store para comprar muebles o a Mi Casa [H]"); state.cd = 14; }
  }

  if (state.modoTienda && state.interior?.tiendaMuebles) {
    if (arr && state.cd === 0) { state.selIdx = (state.selIdx + catalogoMuebles.length - 1) % catalogoMuebles.length; state.cd = 10; }
    if (abj && state.cd === 0) { state.selIdx = (state.selIdx + 1) % catalogoMuebles.length; state.cd = 10; }
    if ((jump || chatK) && state.cd === 0) { comprarMueble(state.selIdx); state.cd = 14; }
  } else if (!state.editor) {
    if (state.interior?.esCasa && state.modoConstruir) {
      if (rotK && state.cd === 0) { state.rotActual = (state.rotActual + 1) % 2; state.cd = 12; }
      if (themeK && state.cd === 0) { state.temaIdx = (state.temaIdx + 1) % temasCasa.length; guardarProgreso(); avisar(`🎨 Estilo: ${temasCasa.at(state.temaIdx).nom}`); state.cd = 14; }
      if (delK && state.cd === 0 && state.mueblesCasa.length > 0) { state.mueblesCasa.pop(); guardarProgreso(); avisar("🗑️ Mueble guardado en inventario"); state.cd = 14; }
      "1,2,3,4,5,6,7,8".split(",").forEach((num, idx) => { if (getK(num) && state.cd === 0 && idx < state.inventario.length) { state.selIdx = idx; state.cd = 10; } });
    } else {
      if (poseK && state.cd === 0) { state.pose = (state.pose + 1) % 3; state.cara = state.pose === 2 ? 4 : 0; state.cd = 14; }
      if (itemK && state.cd === 0) { state.item = (state.item + 1) % 4; state.cd = 14; }
      if (chatK && state.cd === 0) {
        state.msg = state.interior && !state.interior.esCasa ? state.interior.msgJefe : frasesRespuesta.at(Math.floor(Math.random() * frasesRespuesta.length));
        state.msgT = 160; state.cara = 1; state.cd = 16;
      }
      "1,2,3,4,5".split(",").forEach((num, idx) => { if (getK(num) && state.cd === 0) { state.msg = frasesRespuesta.at(idx); state.msgT = 150; state.cara = 1; state.cd = 14; } });
    }

    if (!state.interior) {
      if (puertaCerca && (doorK || arr) && state.cd === 0) {
        state.interior = puertaCerca; state.ix = 384; state.iy = 330; state.pose = 0; state.cd = 18;
        if (puertaCerca.tiendaMuebles) avisar("🛍️ Pulsa [B] para abrir el Catálogo de Muebles");
        if (puertaCerca.esCasa) avisar("🏠 Pulsa [B] para decorar tu Casa");
      }
    } else {
      const enSalida = Math.hypot(state.ix - 384, state.iy - 355) < 38;
      if ((enSalida && abj && state.cd === 0) || (doorK && state.cd === 0)) {
        state.px = state.interior.x; state.py = state.interior.y + 22;
        state.interior = null; state.modoTienda = false; state.modoConstruir = false; state.cd = 18;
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
      guardarProgreso(); state.cd = 10; edDelta = 0;
    }
  }

  if (net && Math.round(state.t * 20) % 4 === 0) {
    net.postMessage({ id: myId, nom: myName, x: state.px, y: state.py, z: state.pz, dir: state.dir, walk: state.walk, av: state.av, pose: state.pose, cara: state.cara, item: state.item, msg: state.msgT > 0 ? state.msg : "" });
  }

  if (state.interior && !state.editor) {
    const loc = state.interior;
    if (!state.modoTienda) {
      let mx = 0, my = 0;
      if (izq) { mx -= 2.8; state.dir = -1; }
      if (der) { mx += 2.8; state.dir = 1; }
      if (arr) my -= 2.8;
      if (abj) my += 2.8;
      if (mx && my) { mx *= 0.707; my *= 0.707; }
      if (mx || my) { state.pose = 0; state.walk += 0.25; }
      const nx = state.ix + mx, ny = state.iy + my;
      if (nx > 160 && nx < 608 && ny > 140 && ny < 365) { state.ix = nx; state.iy = ny; }
      if (jump && state.pz === 0) state.vz = 5.4;
      if (state.pz > 0 || state.vz > 0) { state.pz += state.vz; state.vz -= 0.38; if (state.pz <= 0) { state.pz = 0; state.vz = 0; } }
    }

    ctx.fillStyle = "#1c1917"; ctx.fillRect(0, 0, W, H);
    if (loc.esCasa) {
      const tema = temasCasa.at(state.temaIdx);
      ctx.fillStyle = tema.pared; ctx.fillRect(140, 70, 488, 75);
      ctx.fillStyle = tema.piso; ctx.fillRect(140, 145, 488, 230);
      ctx.fillStyle = "rgba(0,0,0,0.08)";
      for (let py = 160; py < 370; py += 16) ctx.fillRect(140, py, 488, 2);
      ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2; ctx.strokeRect(140, 70, 488, 305);

      Array.of(210, 510).forEach(vx => {
        ctx.fillStyle = "#291d12"; ctx.fillRect(vx, 86, 48, 36);
        ctx.fillStyle = "#bae6fd"; ctx.fillRect(vx + 3, 89, 42, 30);
        ctx.fillStyle = "#ffffff"; ctx.fillRect(vx + 23, 89, 2, 30); ctx.fillRect(vx + 3, 103, 42, 2);
      });
      ctx.fillStyle = "#15803d"; ctx.fillRect(284, 80, 200, 26);
      ctx.fillStyle = "#fef08a"; ctx.font = "bold 12px monospace"; ctx.fillText(`CASA DE ${myName.toUpperCase()}`, 305, 97);
      ctx.fillStyle = "#dc2626"; ctx.fillRect(350, 342, 68, 30);
      ctx.fillStyle = "#fef08a"; ctx.font = "bold 9px monospace"; ctx.fillText("SALIDA ↓", 360, 360);

      state.mueblesCasa.filter(m => m.id === "alfombra").forEach(m => drawMuebleCasa(ctx, m));
      state.mueblesCasa.filter(m => m.id !== "alfombra").forEach(m => drawMuebleCasa(ctx, m));
      drawHumano64(ctx, Math.round(state.ix), Math.round(state.iy - state.pz), Math.round(state.iy), state.pz, state.dir, state.walk, state.av, myName, state.msgT > 0 ? state.msg : "", state.pose, state.cara, state.item, false, 1);

      if (state.modoConstruir) {
        ctx.fillStyle = "rgba(15, 23, 42, 0.92)"; ctx.fillRect(140, 12, 488, 52);
        ctx.strokeStyle = "#38bdf8"; ctx.strokeRect(140, 12, 488, 52);
        ctx.fillStyle = "#38bdf8"; ctx.font = "bold 10px monospace";
        ctx.fillText("🔨 CONSTRUCCIÓN: Clic en piso para colocar · [Q] Rotar · [X] Quitar · [V] Estilo", 150, 27);
        state.inventario.slice(0, 8).forEach((mId, idx) => {
          const info = catalogoMuebles.find(c => c.id === mId);
          const bx = 150 + idx * 58;
          ctx.fillStyle = (state.selIdx % state.inventario.length) === idx ? "#0284c7" : "#334155";
          ctx.fillRect(bx, 34, 54, 22);
          ctx.fillStyle = "#ffffff"; ctx.font = "bold 8px monospace";
          ctx.fillText(`${idx + 1}.${info.nom.slice(0, 5)}`, bx + 3, 48);
        });
      }
    } else {
      ctx.fillStyle = loc.paredIn; ctx.fillRect(140, 70, 488, 75);
      ctx.fillStyle = loc.pisoIn; ctx.fillRect(140, 145, 488, 230);
      ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2; ctx.strokeRect(140, 70, 488, 305);
      ctx.fillStyle = loc.cartelBg; ctx.fillRect(254, 80, 260, 28);
      ctx.strokeStyle = "#ffffff"; ctx.strokeRect(254, 80, 260, 28);
      ctx.fillStyle = loc.cartelTxt; ctx.font = "bold 14px monospace";
      ctx.fillText(loc.tit, 384 - loc.tit.length * 4.2, 99);
      ctx.fillStyle = "#dc2626"; ctx.fillRect(350, 342, 68, 30);
      ctx.fillStyle = "#fef08a"; ctx.font = "bold 9px monospace"; ctx.fillText("SALIDA ↓", 360, 360);

      Array.of(200, 430).forEach(dx => {
        ctx.fillStyle = "#78350f"; ctx.fillRect(dx, 175, 130, 26);
        ctx.fillStyle = "#fef3c7"; ctx.fillRect(dx + 6, 170, 118, 8);
      });

      const avJefe = { piel: 1, peloCol: 1, peloEst: 0, ojos: 1, ropa: loc.ropaJefe, pant: 1, acc: 2 };
      drawHumano64(ctx, 384, 200, 200, 0, 1, 0, avJefe, loc.jefe, loc.msgJefe, 0, 1, 0, true, 1);
      drawHumano64(ctx, Math.round(state.ix), Math.round(state.iy - state.pz), Math.round(state.iy), state.pz, state.dir, state.walk, state.av, myName, state.msgT > 0 ? state.msg : "", state.pose, state.cara, state.item, false, 1);

      if (loc.tiendaMuebles && state.modoTienda) {
        ctx.fillStyle = "rgba(15, 23, 42, 0.95)"; ctx.fillRect(155, 68, 458, 296);
        ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2; ctx.strokeRect(155, 68, 458, 296);
        ctx.fillStyle = "#fef08a"; ctx.font = "bold 12px monospace";
        ctx.fillText(`🛋️ CATÁLOGO (${loc.tit}) · Clic o [Espacio] Comprar · [B] Cerrar`, 170, 88);
        catalogoMuebles.forEach((item, idx) => {
          const ry = 98 + idx * 31, sel = state.selIdx === idx;
          ctx.fillStyle = sel ? "#1d4ed8" : "#1e293b"; ctx.fillRect(170, ry, 428, 25);
          if (sel) { ctx.strokeStyle = "#facc15"; ctx.strokeRect(170, ry, 428, 25); }
          ctx.fillStyle = item.col; ctx.fillRect(180, ry + 5, 15, 15);
          ctx.fillStyle = "#ffffff"; ctx.font = "bold 11px monospace"; ctx.fillText(item.nom, 205, ry + 16);
          ctx.fillStyle = "#fde047"; ctx.fillText(`$${item.precio}`, 490, ry + 16);
          ctx.fillStyle = "#86efac"; ctx.fillText("COMPRAR", 540, ry + 16);
        });
      }
    }
  } else if (!state.editor) {
    let mx = 0, my = 0;
    if (izq) { mx -= 2.9; state.dir = -1; }
    if (der) { mx += 2.9; state.dir = 1; }
    if (arr) my -= 2.9;
    if (abj) my += 2.9;
    if (mx && my) { mx *= 0.707; my *= 0.707; }

    const bloq = (nx, ny) => {
      if (nx < 300 || nx > 2420 || ny < 410 || ny > 1620) return true;
      if (edif.some(e => Math.abs(nx - e.x) < e.w / 2 + 4 && ny > e.y - e.h + 30 && ny < e.y + 4)) return true;
      if (fuentes.some(f => Math.hypot(nx - f.x, ny - f.y) < f.r + 4)) return true;
      if (arboles.some(a => Math.hypot(nx - a.x, ny - a.y) < 20)) return true;
      return false;
    };

    if (mx || my) { state.pose = 0; if (state.cara === 4) state.cara = 0; }
    if (mx && !bloq(state.px + mx, state.py)) state.px += mx;
    if (my && !bloq(state.px, state.py + my)) state.py += my;
    if (mx || my) state.walk += 0.25;
    if (jump && state.pz === 0) { state.vz = 5.5; state.pose = 0; }
    if (state.pz > 0 || state.vz > 0) { state.pz += state.vz; state.vz -= 0.38; if (state.pz <= 0) { state.pz = 0; state.vz = 0; } }

    const ahora = Date.now();
    remotos.forEach((val, id) => { if (ahora - val.ts > 4000) remotos.delete(id); });

    const realesOnline = 1 + remotos.size;
    const npcsNecesarios = Math.max(0, 11 - realesOnline);
    const npcsActivos = npcs.slice(0, npcsNecesarios);

    netBadge.textContent = realesOnline === 1
      ? `Modo Solo (${npcsActivos.length} NPCs)`
      : `Online: ${realesOnline} Jugadores + ${npcsActivos.length} NPCs`;

    npcsActivos.forEach(n => {
      if (n.chatT > 0) n.chatT--;
      n.x += n.vx;
      if (n.x < 380 || n.x > 2300 || bloq(n.x, n.y)) n.vx *= -1;
      n.dir = n.vx >= 0 ? 1 : -1;
      if (Math.hypot(state.px - n.x, state.py - n.y) < 44 && n.chatT === 0) {
        n.chat = n.pregunta; n.chatT = 180; n.dir = state.px >= n.x ? 1 : -1;
        if (!n.pago) { n.pago = true; state.dinero += 50; guardarProgreso(); avisar(`💰 +$50 por conversar con ${n.nom}`); }
      }
    });

    gatos.forEach(g => { g.x += g.vx; if (g.x < 500 || g.x > 2100) g.vx *= -1; g.dir = g.vx >= 0 ? 1 : -1; });

    const cx = Math.max(0, Math.min(state.MW - W, state.px - W / 2));
    const cy = Math.max(0, Math.min(state.MH - H, state.py - H / 2));

    ctx.fillStyle = "#689f38"; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#7cb342"; ctx.fillRect(Math.round(280 - cx), Math.round(390 - cy), 2160, 1250);
    ctx.fillStyle = "#efebe9";
    ctx.beginPath(); ctx.ellipse(Math.round(1320 - cx), Math.round(610 - cy), 220, 110, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(Math.round(1020 - cx), Math.round(1265 - cy), 160, 90, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#e7dcc8"; ctx.fillRect(Math.round(1285 - cx), Math.round(450 - cy), 70, 1060);

    const yAcera = Math.round(890 - cy);
    ctx.fillStyle = "#c4a484"; ctx.fillRect(Math.round(300 - cx), yAcera, 2120, 58);
    ctx.fillStyle = "#8c6d46"; ctx.fillRect(Math.round(300 - cx), yAcera + 56, 2120, 6);
    ctx.fillStyle = "#4b464c"; ctx.fillRect(Math.round(300 - cx), yAcera + 62, 2120, 88);
    ctx.fillStyle = "#c4a484"; ctx.fillRect(Math.round(300 - cx), yAcera + 150, 2120, 32);

    fuentes.forEach(f => {
      const sx = Math.round(f.x - cx), sy = Math.round(f.y - cy);
      if (sx < -60 || sx > W + 60 || sy < -60 || sy > H + 60) return;
      ctx.fillStyle = "#37474f"; ctx.beginPath(); ctx.arc(sx, sy, f.r + 4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#00acc1"; ctx.beginPath(); ctx.arc(sx, sy, f.r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#80deea"; ctx.beginPath(); ctx.arc(sx - 5, sy - 5, f.r * 0.55, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#eceff1"; ctx.fillRect(sx - 6, sy - 14, 12, 14);
    });

    const ent = Array.of();
    edif.forEach(e => {
      if (Math.abs(e.x - state.px) > 560 || Math.abs(e.y - state.py) > 400) return;
      ent.push({ y: e.y, fn: () => drawEdificioHD(ctx, e, Math.round(e.x - cx), Math.round(e.y - cy)) });
    });

    arboles.forEach(a => {
      if (Math.abs(a.x - state.px) > 520 || Math.abs(a.y - state.py) > 360) return;
      ent.push({ y: a.y, fn: () => drawDecoracionMundo(ctx, "arbol", Math.round(a.x - cx), Math.round(a.y - cy), a.c) });
    });

    bancas.forEach(b => {
      if (Math.abs(b.x - state.px) > 480 || Math.abs(b.y - state.py) > 320) return;
      ent.push({ y: b.y, fn: () => drawDecoracionMundo(ctx, "banca", Math.round(b.x - cx), Math.round(b.y - cy)) });
    });

    postes.forEach(p => {
      if (Math.abs(p.x - state.px) > 500 || Math.abs(p.y - state.py) > 340) return;
      ent.push({ y: p.y, fn: () => drawDecoracionMundo(ctx, "poste", Math.round(p.x - cx), Math.round(p.y - cy)) });
    });

    gatos.forEach(g => {
      if (Math.abs(g.x - state.px) > 480 || Math.abs(g.y - state.py) > 320) return;
      ent.push({ y: g.y, fn: () => drawDecoracionMundo(ctx, "gato", Math.round(g.x - cx), Math.round(g.y - cy), g.dir) });
    });

    npcsActivos.forEach(n => {
      if (Math.abs(n.x - state.px) <= 460 && Math.abs(n.y - state.py) <= 320) {
        ent.push({ y: n.y, fn: () => drawHumano64(ctx, Math.round(n.x - cx), Math.round(n.y - cy), Math.round(n.y - cy), 0, n.dir, state.t * 4, n.av, n.nom, n.chatT > 0 ? n.chat : "", n.pose, n.cara, n.item, true, 1) });
      }
    });

    remotos.forEach(r => {
      ent.push({ y: r.y, fn: () => drawHumano64(ctx, Math.round(r.x - cx), Math.round(r.y - cy - r.z), Math.round(r.y - cy), r.z, r.dir, r.walk, r.av || state.av, r.nom, r.msg, r.pose || 0, r.cara || 0, r.item || 0, false, 1) });
    });

    ent.push({ y: state.py, fn: () => drawHumano64(ctx, Math.round(state.px - cx), Math.round(state.py - cy - state.pz), Math.round(state.py - cy), state.pz, state.dir, state.walk, state.av, myName, state.msgT > 0 ? state.msg : "", state.pose, state.cara, state.item, false, 1) });
    ent.sort((a, b) => a.y - b.y).forEach(o => o.fn());

    if (puertaCerca) {
      ctx.fillStyle = "rgba(28, 25, 23, 0.92)"; ctx.fillRect(214, 14, 340, 24);
      ctx.strokeStyle = "#facc15"; ctx.strokeRect(214, 14, 340, 24);
      ctx.fillStyle = "#fef08a"; ctx.font = "bold 11px monospace";
      ctx.fillText(`🚪 Pulsa [R] o [↑] para entrar a ${puertaCerca.tit}`, 226, 30);
    }
  }

  if (state.notiT > 0) {
    ctx.fillStyle = "rgba(15, 23, 42, 0.92)"; ctx.fillRect(154, H - 36, 460, 24);
    ctx.strokeStyle = "#38bdf8"; ctx.strokeRect(154, H - 36, 460, 24);
    ctx.fillStyle = "#bae6fd"; ctx.font = "bold 10px monospace";
    ctx.fillText(state.noti, 166, H - 20);
  }

  if (state.editor) {
    ctx.fillStyle = "rgba(28, 25, 23, 0.95)"; ctx.fillRect(130, 68, 508, 296);
    ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2; ctx.strokeRect(130, 68, 508, 296);
    ctx.fillStyle = "#fef08a"; ctx.font = "bold 13px monospace";
    ctx.fillText("🎨 NPC TOWN — CREADOR DE AVATAR 64x64 (Flechas/Clic · [P] Cerrar)", 150, 88);
    ctx.fillStyle = "#c4a484"; ctx.fillRect(155, 112, 165, 210);
    drawHumano64(ctx, 238, 285, 285, 0, 1, state.t * 3, state.av, "", "", 0, 1, state.item, false, 2.2);

    const etiquetas = "Tono de Piel,Estilo Peinado,Color Cabello,Color Ojos,Color Polera,Color Pantalón,Accesorio".split(",");
    const textosVal = Array.of(`Tono #${state.av.piel + 1}`, pal.peloEst.at(state.av.peloEst), `Color #${state.av.peloCol + 1}`, `Ojos #${state.av.ojos + 1}`, `Polera #${state.av.ropa + 1}`, `Pantalón #${state.av.pant + 1}`, pal.acc.at(state.av.acc));
    etiquetas.forEach((et, idx) => {
      const ry = 98 + idx * 32, sel = state.edRow === idx;
      ctx.fillStyle = sel ? "#78350f" : "#292524"; ctx.fillRect(340, ry, 270, 26);
      if (sel) { ctx.strokeStyle = "#facc15"; ctx.strokeRect(340, ry, 270, 26); }
      ctx.fillStyle = "#fde68a"; ctx.font = "bold 11px monospace"; ctx.fillText(et, 350, ry + 17);
      ctx.fillStyle = "#ffffff"; ctx.fillText(`< ${textosVal.at(idx)} >`, 495, ry + 17);
    });
  }

  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
