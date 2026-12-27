const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const W = 768, H = 432;
ctx.imageSmoothingEnabled = false;
const myId = "N-" + Math.floor(1000 + Math.random() * 9000);
let myName = "Vecino_" + myId.slice(2);
let srvActual = 1;
let enMenu = true;
const remotos = new Map();
const presenciaSrv = new Map();
const chatInput = document.getElementById("chatInput");
const netBadge = document.getElementById("netBadge");
const coinBadge = document.getElementById("coinBadge");
const startOverlay = document.getElementById("startOverlay");
const startName = document.getElementById("startName");
const previewCanvas = document.getElementById("previewCanvas");
const pctx = previewCanvas.getContext("2d");
pctx.imageSmoothingEnabled = false;
startName.value = myName;
let net = null;
try {
  net = new BroadcastChannel("nexomorado_npctown_realbrands");
  net.onmessage = ev => {
    const d = ev.data;
    if (!d || d.id === myId) return;
    if (d.bye) { remotos.delete(d.id); presenciaSrv.delete(d.id); return; }
    presenciaSrv.set(d.id, { srv: d.srv || 1, ts: Date.now() });
    if ((d.srv || 1) === srvActual && !d.enMenu) remotos.set(d.id, { ...d, ts: Date.now() });
    else remotos.delete(d.id);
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
  dir: 1, walk: 0, t: 0, cd: 0, pose: 0, cara: 0, item: 0, comiendoT: 0,
  msg: "", msgT: 0, interior: null, ix: 384, iy: 320,
  editor: false, edRow: 0,
  av: savedData?.av || { piel: 0, peloCol: 0, peloEst: 2, ojos: 1, ropa: 0, pant: 0, acc: 0 },
  dinero: savedData?.dinero ?? 500,
  inventario: savedData?.inventario || Array.of("alfombra", "planta"),
  mueblesCasa: savedData?.mueblesCasa || Array.of({ id: "alfombra", x: 384, y: 260, rot: 0 }, { id: "planta", x: 185, y: 185, rot: 0 }),
  temaIdx: savedData?.temaIdx || 0,
  petTipo: savedData?.petTipo ?? 1,
  petX: 1295, petY: 995, petDir: 1, petWalk: 0, ipetX: 360, ipetY: 325,
  modoTienda: false, modoConstruir: false, selIdx: 0, rotActual: 0, noti: "", notiT: 0
};
const guardarProgreso = () => {
  coinBadge.textContent = `💰 $${state.dinero}`;
  try { localStorage.setItem("npctown_save_v1", JSON.stringify({ av: state.av, dinero: state.dinero, inventario: state.inventario, mueblesCasa: state.mueblesCasa, temaIdx: state.temaIdx, petTipo: state.petTipo })); } catch (_) {}
};
guardarProgreso();
const avControls = document.getElementById("avatarControls");
const camposMenu = "piel,peloEst,peloCol,ojos,ropa,pant,acc".split(",");
const nombresMenu = "Piel,Peinado,Pelo,Ojos,Polera,Pantalón,Accesorio".split(",");
const listasMenu = Array.of(pal.piel, pal.peloEst, pal.peloCol, pal.ojos, pal.ropa, pal.pant, pal.acc);
nombresMenu.forEach((nom, i) => {
  const b = document.createElement("button");
  b.textContent = `🎨 ${nom}`;
  b.onclick = () => {
    const k = camposMenu[i], l = listasMenu[i].length;
    Reflect.set(state.av, k, (Reflect.get(state.av, k) + 1) % l);
    guardarProgreso();
  };
  avControls.appendChild(b);
});
const serverList = document.getElementById("serverList");
const btnPlayNow = document.getElementById("btnPlayNow");
const renderListaServidores = () => {
  const ahora = Date.now();
  presenciaSrv.forEach((v, id) => { if (ahora - v.ts > 4500) presenciaSrv.delete(id); });
  serverList.innerHTML = "";
  for (let s = 1; s <= 15; s++) {
    let jug = s === srvActual ? 1 : 0;
    presenciaSrv.forEach(v => { if (v.srv === s) jug++; });
    const row = document.createElement("div");
    row.className = "srv-item" + (s === srvActual ? " active" : "");
    row.innerHTML = `<span>🌐 Servidor #${s}</span><span>${jug === 1 ? "1 jugador (Tú)" : jug + " jugadores"}</span>`;
    row.onclick = () => { srvActual = s; remotos.clear(); btnPlayNow.textContent = `▶ Entrar al Servidor #${srvActual}`; renderListaServidores(); };
    serverList.appendChild(row);
  }
};
renderListaServidores();
setInterval(() => { if (enMenu) renderListaServidores(); }, 1500);
startName.addEventListener("input", () => { myName = startName.value.trim() || "Vecino"; });
btnPlayNow.onclick = () => { myName = startName.value.trim() || "Vecino"; enMenu = false; startOverlay.classList.add("hidden"); };
document.getElementById("btnServers").onclick = () => { enMenu = true; renderListaServidores(); startOverlay.classList.remove("hidden"); };
const avisar = txt => { state.noti = txt; state.notiT = 130; };

const phoneModal = document.getElementById("phoneModal");
const phoneContactSel = document.getElementById("phoneContactSel");
const phoneMsgs = document.getElementById("phoneMsgs");
const phoneInput = document.getElementById("phoneInput");
const phoneCanvas = document.getElementById("phoneCanvas");
const phCtx = phoneCanvas.getContext("2d");
const miniScoreEl = document.getElementById("miniScore");
const historialCel = new Map();
npcs.forEach((n, idx) => {
  const opt = document.createElement("option");
  opt.value = idx;
  opt.textContent = `${n.nom} (IQ ${n.iq})`;
  phoneContactSel.appendChild(opt);
  historialCel.set(idx, Array.of({ de: "npc", txt: n.pregunta }));
});
const renderPhoneChat = () => {
  const idx = Number(phoneContactSel.value);
  const lista = historialCel.get(idx) || Array.of();
  phoneMsgs.innerHTML = "";
  lista.forEach(m => {
    const div = document.createElement("div");
    div.className = m.de === "yo" ? "pmsg-yo" : "pmsg-npc";
    div.textContent = m.txt;
    phoneMsgs.appendChild(div);
  });
  phoneMsgs.scrollTop = phoneMsgs.scrollHeight;
};
phoneContactSel.onchange = renderPhoneChat;
renderPhoneChat();
const enviarMsgCelular = () => {
  const txt = phoneInput.value.trim();
  if (!txt) return;
  const idx = Number(phoneContactSel.value);
  const npc = npcs.at(idx);
  const lista = historialCel.get(idx);
  lista.push({ de: "yo", txt });
  phoneInput.value = "";
  const low = txt.toLowerCase();
  const esPedido = /delivery|traeme|tráeme|manda|envia|envía|quiero|pido|pan|croissant|cafe|café|pepsi|coca|helado/.test(low);
  if (esPedido) {
    const prod = low.includes("pepsi") ? 6 : low.includes("coca") ? 5 : (low.includes("cafe") || low.includes("café")) ? 1 : low.includes("helado") ? 2 : 4;
    const tiendaId = prod === 6 ? "pepsi" : prod === 5 ? "cocacola" : prod === 1 ? "starbucks" : "panaderia";
    const trabaja = /pepsi|coca|sofía|sofia|tomás|tomas/.test(npc.nom.toLowerCase());
    const casaPropia = edif.find(e => e.id.startsWith("casa") && e.jefe.toLowerCase().startsWith(npc.nom.split("(")[0].trim().toLowerCase()));
    npc.deliveryProd = prod;
    npc.deliveryTienda = edif.find(e => e.id === tiendaId) || edif.at(4);
    npc.deliveryDest = null;
    npc.deliveryInsideId = null;
    if (casaPropia && (npc.enCasa || state.interior?.id === casaPropia.id)) {
      npc.enCasa = true;
      npc.deliveryFase = "saliendoPropia";
      npc.inX = casaPropia.jx || 384;
      npc.inY = casaPropia.jy || 240;
      npc.deliveryInsideId = casaPropia.id;
    } else {
      npc.enCasa = false;
      npc.deliveryFase = "tienda";
    }
    npc.chat = trabaja ? "🛵 ¡Voy a la tienda por tu pedido!" : "😒 Gastando $3 por tu culpa...";
    npc.chatT = 220;
    const msgResp = trabaja
      ? `🛵 ¡Voy corriendo a ${npc.deliveryTienda.tit} por tu pedido! 💨`
      : `😒 Ya te la compro en ${npc.deliveryTienda.tit}... por tu culpa gastaré 3 dólares 💸`;
    lista.push({ de: "npc", txt: msgResp });
    renderPhoneChat();
    avisar(`🛵 ${npc.nom} va corriendo a ${npc.deliveryTienda.tit}...`);
    return;
  }
  lista.push({ de: "npc", txt: "💭 Escribiendo..." });
  renderPhoneChat();
  preguntarIANPC(npc, txt).then(resp => {
    lista.pop();
    lista.push({ de: "npc", txt: resp });
    renderPhoneChat();
  });
};
document.getElementById("phoneSend").onclick = enviarMsgCelular;
phoneInput.addEventListener("keydown", e => { if (e.key === "Enter") enviarMsgCelular(); });
const abrirTabCel = tab => {
  "viewContacts,viewGame,viewPet".split(",").forEach(v => document.getElementById(v).classList.add("hidden"));
  "tabContacts,tabGame,tabPet".split(",").forEach(t => document.getElementById(t).classList.remove("active"));
  if (tab === "chat") { document.getElementById("viewContacts").classList.remove("hidden"); document.getElementById("tabContacts").classList.add("active"); }
  else if (tab === "game") { document.getElementById("viewGame").classList.remove("hidden"); document.getElementById("tabGame").classList.add("active"); }
  else { document.getElementById("viewPet").classList.remove("hidden"); document.getElementById("tabPet").classList.add("active"); }
};
document.getElementById("tabContacts").onclick = () => abrirTabCel("chat");
document.getElementById("tabGame").onclick = () => abrirTabCel("game");
document.getElementById("tabPet").onclick = () => abrirTabCel("pet");
document.getElementById("btnPhone").onclick = () => phoneModal.classList.toggle("hidden");
document.getElementById("btnClosePhone").onclick = () => phoneModal.classList.add("hidden");
document.querySelectorAll("#viewPet button").forEach(b => {
  b.onclick = () => {
    state.petTipo = Number(b.dataset.pet);
    state.petX = state.px - 24; state.petY = state.py + 4;
    state.ipetX = state.ix - 24; state.ipetY = state.iy + 4;
    guardarProgreso();
    avisar(state.petTipo ? "🐾 ¡Tu nueva mascota ya te sigue!" : "🐾 Mascota guardada");
    phoneModal.classList.add("hidden");
  };
});
let miniActivo = false, miniPts = 0, miniCestaX = 95, miniMoneda = { x: 110, y: 0, vy: 2.2 };
document.getElementById("btnStartMini").onclick = () => { miniActivo = true; miniPts = 0; miniScoreEl.textContent = "0"; miniMoneda = { x: 20 + Math.random() * 170, y: 0, vy: 2.3 }; };
phoneCanvas.addEventListener("mousemove", e => { const r = phoneCanvas.getBoundingClientRect(); miniCestaX = Math.max(5, Math.min(175, (e.clientX - r.left) * (220 / r.width) - 20)); });
phoneCanvas.addEventListener("touchmove", e => { e.preventDefault(); const r = phoneCanvas.getBoundingClientRect(); miniCestaX = Math.max(5, Math.min(175, (e.touches[0].clientX - r.left) * (220 / r.width) - 20)); }, { passive: false });
const fuentes = Array.of({ x: 1320, y: 610, r: 34 }, { x: 1020, y: 1260, r: 28 });
const arboles = Array.of({ x: 1140, y: 530, c: true }, { x: 1500, y: 530, c: true }, { x: 800, y: 560, c: false }, { x: 1880, y: 560, c: false }, { x: 760, y: 1230, c: true }, { x: 1880, y: 1230, c: true }, { x: 1150, y: 1220, c: true }, { x: 1490, y: 1220, c: true });
const bancas = Array.of({ x: 1220, y: 565 }, { x: 1420, y: 565 }, { x: 1220, y: 660 }, { x: 1420, y: 660 });
const postes = Array.of({ x: 420, y: 905 }, { x: 610, y: 905 }, { x: 800, y: 905 }, { x: 990, y: 905 }, { x: 1180, y: 905 }, { x: 1370, y: 905 }, { x: 1560, y: 905 }, { x: 1750, y: 905 }, { x: 1940, y: 905 }, { x: 2130, y: 905 });
const gatos = Array.of({ x: 1360, y: 920, vx: 0.35, dir: 1 }, { x: 1020, y: 920, vx: -0.35, dir: -1 }, { x: 1300, y: 640, vx: 0.3, dir: 1 });
const keys = {};
const comerAlgo = () => {
  const loc = state.interior;
  if (loc?.id === "panaderia") { state.item = 4; state.msg = "🥐 ¡Mmm croissant recién horneado! +$10"; }
  else if (loc?.id === "starbucks") { state.item = 1; state.msg = "☕ ¡Delicioso café Starbucks! +$10"; }
  else if (loc?.id === "cocacola") { state.item = 5; state.msg = "🥤 ¡Qué refrescante Coca-Cola! +$10"; }
  else if (loc?.id === "pepsi") { state.item = 6; state.msg = "💙 ¡Qué refrescante Pepsi! +$10"; }
  else {
    if (state.item === 0) state.item = 4;
    state.msg = state.item === 1 ? "☕ ¡Rico café!" : state.item === 2 ? "🍨 ¡Rico helado!" : state.item === 5 ? "🥤 ¡Coca-Cola fría!" : state.item === 6 ? "💙 ¡Pepsi fría!" : "🥐 ¡Rico croissant!";
  }
  state.comiendoT = 55; state.msgT = 120; state.dinero += 10; nota(659.25, 0.2); guardarProgreso();
};
window.addEventListener("keydown", e => {
  if (enMenu || document.activeElement === chatInput || document.activeElement === startName || document.activeElement === phoneInput) {
    if (e.key === "Enter" && document.activeElement === chatInput) enviarChat();
    return;
  }
  if (e.key === "m" || e.key === "M") { e.preventDefault(); phoneModal.classList.toggle("hidden"); return; }
  if (!phoneModal.classList.contains("hidden")) {
    if (e.key === "Escape") phoneModal.classList.add("hidden");
    if (e.key === "ArrowLeft") miniCestaX = Math.max(5, miniCestaX - 18);
    if (e.key === "ArrowRight") miniCestaX = Math.min(175, miniCestaX + 18);
    return;
  }
  if (e.key === "Enter") { e.preventDefault(); if (state.cd === 0) { comerAlgo(); state.cd = 20; } return; }
  if ("ArrowUp,ArrowDown,ArrowLeft,ArrowRight, ,p,P,e,E,f,F,g,G,c,C,r,R,h,H,b,B,q,Q,x,X,v,V,1,2,3,4,5,6,7,8".split(",").includes(e.key)) { e.preventDefault(); Reflect.set(keys, e.key, true); }
});
window.addEventListener("keyup", e => Reflect.set(keys, e.key, false));
const enviarChat = () => {
  const txt = chatInput.value.trim();
  if (txt) {
    state.msg = txt; state.msgT = 180; state.cara = 1; chatInput.value = "";
    const low = txt.toLowerCase();
    if (state.interior && !state.interior.esCasa) {
      const loc = state.interior;
      loc.msgJefe = "💭 Pensando...";
      const jefeObj = { nom: loc.jefe, iq: loc.iqJefe || 110, personalidad: `Encargado amable de ${loc.tit} en NPC Town`, bando: `Equipo ${loc.tit}`, opinion: `En ${loc.tit} tenemos lo mejor del pueblo` };
      preguntarIANPC(jefeObj, txt).then(resp => {
        loc.msgJefe = resp;
        if (!loc.pago) { loc.pago = true; state.dinero += 50; guardarProgreso(); avisar(`💰 +$50 por charlar con ${loc.jefe}`); }
      });
    } else {
      const realesOnline = 1 + remotos.size;
      const activos = npcs.slice(0, Math.max(0, 11 - realesOnline)).filter(n => !n.enCasa);
      const esTodos = low.includes("todos");
      const nombrados = activos.filter(n => {
        const base = n.nom.split("(")[0].trim().toLowerCase();
        return low.includes(base) || low.includes(n.nom.toLowerCase());
      });
      let destinatarios = Array.of();
      if (esTodos) { destinatarios = activos; avisar("📢 ¡Todos los vecinos vienen a saludarte!"); }
      else if (nombrados.length > 0) destinatarios = nombrados;
      else { const cerca = activos.find(n => Math.hypot(state.px - n.x, state.py - n.y) < 145); if (cerca) destinatarios = Array.of(cerca); }
      destinatarios.forEach((npc, idx) => {
        if (esTodos) {
          const ang = (idx / Math.max(1, destinatarios.length)) * Math.PI * 2;
          npc.metaX = state.px + Math.cos(ang) * 68;
          npc.metaY = state.py + Math.sin(ang) * 46;
          npc.reunirT = 280;
        }
        npc.chat = "💭 Pensando...";
        npc.chatT = 150;
        npc.dir = state.px >= npc.x ? 1 : -1;
        setTimeout(() => {
          preguntarIANPC(npc, txt).then(respuesta => {
            npc.chat = respuesta;
            npc.chatT = 240;
            if (!npc.pago) { npc.pago = true; state.dinero += 50; guardarProgreso(); avisar(`💰 +$50 por charlar con ${npc.nom}`); }
          });
        }, idx * 160);
      });
    }
  }
  chatInput.blur();
};
document.getElementById("btnSend").onclick = enviarChat;
document.getElementById("btnAvatar").onclick = () => { state.editor = !state.editor; state.modoTienda = false; state.modoConstruir = false; };
document.getElementById("btnHouse").onclick = () => { state.interior = casaJugadorEdif; state.ix = 384; state.iy = 320; state.ipetX = 360; state.ipetY = 325; state.editor = false; state.modoTienda = false; avisar("🏠 Pulsa [B] para decorar o [V] para cambiar estilo"); };
document.getElementById("btnBuild").onclick = () => { if (state.interior?.tiendaMuebles) { state.modoTienda = !state.modoTienda; state.selIdx = 0; } else if (state.interior?.esCasa) { state.modoConstruir = !state.modoConstruir; state.selIdx = 0; } else avisar("ℹ️ Entra a IKEA/LEGO Store o a Mi Casa [H]"); };
document.getElementById("btnDoor").onclick = () => { Reflect.set(keys, "r", true); setTimeout(() => Reflect.set(keys, "r", false), 120); };
document.querySelectorAll(".tbtn").forEach(btn => {
  const k = btn.dataset.k, on = e => { e.preventDefault(); Reflect.set(keys, k, true); }, off = e => { e.preventDefault(); Reflect.set(keys, k, false); };
  btn.addEventListener("touchstart", on, { passive: false }); btn.addEventListener("touchend", off); btn.addEventListener("mousedown", on); btn.addEventListener("mouseup", off);
});
let edDelta = 0;
canvas.addEventListener("click", e => {
  const r = canvas.getBoundingClientRect(), mx = (e.clientX - r.left) * (W / r.width), my = (e.clientY - r.top) * (H / r.height);
  if (state.interior?.esCasa && state.modoConstruir && mx > 160 && mx < 608 && my > 155 && my < 345) {
    if (state.inventario.length > 0) {
      state.mueblesCasa.push({ id: state.inventario.at(state.selIdx % state.inventario.length), x: Math.round(mx), y: Math.round(my), rot: state.rotActual });
      nota(587.33, 0.2); guardarProgreso(); avisar(`✅ Mueble colocado (${state.mueblesCasa.length} en casa)`);
    } else avisar("❌ Compra muebles primero en IKEA o LEGO Store");
    return;
  }
  if (state.interior?.tiendaMuebles && state.modoTienda && mx >= 165 && mx <= 605 && my >= 95 && my <= 355) {
    const idx = Math.floor((my - 98) / 31);
    if (idx >= 0 && idx < catalogoMuebles.length) { state.selIdx = idx; comprarMueble(idx); }
    return;
  }
  if (state.editor && mx >= 340 && mx <= 610) { const fila = Math.floor((my - 95) / 32); if (fila >= 0 && fila < 7) { state.edRow = fila; edDelta = mx < 475 ? -1 : 1; } }
});
function comprarMueble(idx) {
  const item = catalogoMuebles.at(idx);
  if (item && state.dinero >= item.precio) { state.dinero -= item.precio; state.inventario.push(item.id); nota(783.99, 0.25); guardarProgreso(); avisar(`🛍️ ¡Compraste ${item.nom}! Ve a Mi Casa [H] y pulsa [B]`); }
  else if (item) avisar(`💸 Te faltan $${item.precio - state.dinero}`);
}
function actualizarMinijuegoCelular() {
  if (phoneModal.classList.contains("hidden")) return;
  phCtx.fillStyle = "#0f172a"; phCtx.fillRect(0, 0, 220, 210);
  if (!miniActivo) {
    phCtx.fillStyle = "#38bdf8"; phCtx.font = "bold 12px monospace"; phCtx.fillText("ATRAPA MONEDAS", 54, 95);
    phCtx.fillStyle = "#94a3b8"; phCtx.font = "10px monospace"; phCtx.fillText("Pulsa 'Jugar' y mueve la cesta", 24, 118);
    return;
  }
  miniMoneda.y += miniMoneda.vy;
  if (miniMoneda.y > 180 && miniMoneda.x > miniCestaX - 6 && miniMoneda.x < miniCestaX + 46) {
    miniPts++; miniScoreEl.textContent = String(miniPts); state.dinero += 5; guardarProgreso(); nota(880, 0.12);
    miniMoneda = { x: 18 + Math.random() * 180, y: 0, vy: Math.min(4.8, 2.3 + miniPts * 0.12) };
  } else if (miniMoneda.y > 210) {
    miniActivo = false; avisar(`🎮 Juego terminado: +$${miniPts * 5} ganados`);
  }
  phCtx.fillStyle = "#facc15"; phCtx.beginPath(); phCtx.arc(miniMoneda.x, miniMoneda.y, 7, 0, Math.PI * 2); phCtx.fill();
  phCtx.fillStyle = "#f97316"; phCtx.fillRect(miniCestaX, 186, 40, 12);
}
function loop() {
  state.t += 0.05;
  actualizarMinijuegoCelular();
  if (net && Math.round(state.t * 20) % 4 === 0) net.postMessage({ id: myId, srv: srvActual, enMenu, nom: myName, x: state.px, y: state.py, z: state.pz, dir: state.dir, walk: state.walk, av: state.av, pose: state.pose, cara: state.cara, item: state.item, msg: state.msgT > 0 ? state.msg : "" });
  if (enMenu) {
    pctx.clearRect(0, 0, 120, 110);
    drawHumano64(pctx, 60, 96, 96, 0, 1, state.t * 3, state.av, "", "", 0, 0, state.item, false, 1.3, false);
    requestAnimationFrame(loop);
    return;
  }
  const getK = k => Boolean(Reflect.get(keys, k));
  const izq = getK("ArrowLeft") || getK("a") || getK("A"), der = getK("ArrowRight") || getK("d") || getK("D"), arr = getK("ArrowUp") || getK("w") || getK("W"), abj = getK("ArrowDown") || getK("s") || getK("S");
  if (state.cd > 0) state.cd--; if (state.msgT > 0) state.msgT--; if (state.notiT > 0) state.notiT--;
  if (state.comiendoT > 0) { state.comiendoT--; if (state.comiendoT === 0) state.item = 0; }
  if ((getK("p") || getK("P")) && state.cd === 0) { state.editor = !state.editor; state.modoTienda = false; state.modoConstruir = false; state.cd = 14; }
  if ((getK("h") || getK("H")) && state.cd === 0) { state.interior = casaJugadorEdif; state.ix = 384; state.iy = 320; state.ipetX = 360; state.ipetY = 325; state.editor = false; state.modoTienda = false; state.cd = 16; avisar("🏠 Pulsa [B] para decorar o [V] para estilo"); }
  const puertaCerca = edif.find(e => Math.hypot(state.px - e.x, state.py - (e.y + 12)) < 42);
  if ((getK("b") || getK("B")) && state.cd === 0 && !state.editor) {
    if (state.interior?.tiendaMuebles) { state.modoTienda = !state.modoTienda; state.selIdx = 0; state.cd = 14; }
    else if (state.interior?.esCasa) { state.modoConstruir = !state.modoConstruir; state.selIdx = 0; state.cd = 14; }
    else { avisar("ℹ️ Entra a IKEA / LEGO Store o a Mi Casa [H]"); state.cd = 14; }
  }
  if (state.modoTienda && state.interior?.tiendaMuebles) {
    if (arr && state.cd === 0) { state.selIdx = (state.selIdx + catalogoMuebles.length - 1) % catalogoMuebles.length; state.cd = 10; }
    if (abj && state.cd === 0) { state.selIdx = (state.selIdx + 1) % catalogoMuebles.length; state.cd = 10; }
    if ((getK(" ") || getK("f") || getK("F")) && state.cd === 0) { comprarMueble(state.selIdx); state.cd = 14; }
  } else if (!state.editor) {
    if (state.interior?.esCasa && state.modoConstruir) {
      if ((getK("q") || getK("Q")) && state.cd === 0) { state.rotActual = (state.rotActual + 1) % 2; state.cd = 12; }
      if ((getK("v") || getK("V")) && state.cd === 0) { state.temaIdx = (state.temaIdx + 1) % temasCasa.length; guardarProgreso(); avisar(`🎨 Estilo: ${temasCasa.at(state.temaIdx).nom}`); state.cd = 14; }
      if ((getK("x") || getK("X")) && state.cd === 0 && state.mueblesCasa.length > 0) { state.mueblesCasa.pop(); guardarProgreso(); avisar("🗑️ Mueble guardado en inventario"); state.cd = 14; }
      "1,2,3,4,5,6,7,8".split(",").forEach((n, idx) => { if (getK(n) && state.cd === 0 && idx < state.inventario.length) { state.selIdx = idx; state.cd = 10; } });
    } else {
      if ((getK("e") || getK("E")) && state.cd === 0) { state.pose = (state.pose + 1) % 3; state.cara = state.pose === 2 ? 4 : 0; state.cd = 14; }
      if ((getK("g") || getK("G")) && state.cd === 0) { state.item = (state.item + 1) % 7; state.cd = 14; }
      if ((getK("c") || getK("C")) && state.cd === 0) { comerAlgo(); state.cd = 20; }
      if ((getK("f") || getK("F")) && state.cd === 0) { state.msg = state.interior && !state.interior.esCasa ? state.interior.msgJefe : frasesRespuesta.at(Math.floor(Math.random() * frasesRespuesta.length)); state.msgT = 160; state.cara = 1; state.cd = 16; }
      "1,2,3,4,5".split(",").forEach((n, idx) => { if (getK(n) && state.cd === 0) { state.msg = frasesRespuesta.at(idx); state.msgT = 150; state.cara = 1; state.cd = 14; } });
    }
    const doorK = getK("r") || getK("R");
    if (!state.interior && puertaCerca && (doorK || arr) && state.cd === 0) {
      state.interior = puertaCerca; state.ix = 384; state.iy = 330; state.ipetX = 360; state.ipetY = 335; state.pose = 0; state.cd = 18;
      if (puertaCerca.tiendaMuebles) avisar("🛍️ Pulsa [B] para abrir el Catálogo de Muebles");
      if (puertaCerca.esCasa) avisar("🏠 Pulsa [B] para decorar tu Casa");
    } else if (state.interior && ((Math.hypot(state.ix - 384, state.iy - 355) < 38 && abj && state.cd === 0) || (doorK && state.cd === 0))) {
      state.px = state.interior.x; state.py = state.interior.y + 22; state.petX = state.px - 22; state.petY = state.py + 4; state.interior = null; state.modoTienda = false; state.modoConstruir = false; state.cd = 18;
    }
  } else {
    const campos = "piel,peloEst,peloCol,ojos,ropa,pant,acc".split(","), listas = Array.of(pal.piel, pal.peloEst, pal.peloCol, pal.ojos, pal.ropa, pal.pant, pal.acc);
    if (arr && state.cd === 0) { state.edRow = (state.edRow + 6) % 7; state.cd = 10; }
    if (abj && state.cd === 0) { state.edRow = (state.edRow + 1) % 7; state.cd = 10; }
    const delta = edDelta || (izq ? -1 : (der ? 1 : 0));
    if (delta !== 0 && state.cd === 0) { const k = campos.at(state.edRow), l = listas.at(state.edRow).length; Reflect.set(state.av, k, (Reflect.get(state.av, k) + delta + l) % l); guardarProgreso(); state.cd = 10; edDelta = 0; }
  }

  npcs.forEach(n => {
    if (n.chatT > 0) n.chatT--;
    const casaPropia = edif.find(e => e.id.startsWith("casa") && e.jefe.toLowerCase().startsWith(n.nom.split("(")[0].trim().toLowerCase()));
    if (casaPropia && !n.deliveryProd) {
      if (n.cicloCasa === undefined) { n.cicloCasa = 0; n.enCasa = false; n.yendoACasa = false; }
      n.cicloCasa++;
      if (!n.enCasa && n.cicloCasa > 900) n.yendoACasa = true;
      if (n.yendoACasa && !n.enCasa) {
        const tx = casaPropia.x, ty = casaPropia.y + 18;
        const dx = tx - n.x, dy = ty - n.y, dist = Math.hypot(dx, dy);
        if (dist > 10) { n.x += (dx / dist) * 1.4; n.y += (dy / dist) * 1.4; n.dir = dx >= 0 ? 1 : -1; }
        else { n.enCasa = true; n.yendoACasa = false; n.cicloCasa = 0; casaPropia.jx = 384; casaPropia.jy = 330; }
      } else if (n.enCasa && n.cicloCasa > 750) {
        if (state.interior?.id === casaPropia.id) {
          const dx = 384 - casaPropia.jx, dy = 345 - casaPropia.jy, d = Math.hypot(dx, dy);
          if (d > 8) { casaPropia.jx += (dx / d) * 1.3; casaPropia.jy += (dy / d) * 1.3; }
          else { n.enCasa = false; n.cicloCasa = 0; n.x = casaPropia.x; n.y = casaPropia.y + 22; n.chat = "¡Salí a dar un paseo! ☀️"; n.chatT = 140; }
        } else { n.enCasa = false; n.cicloCasa = 0; n.x = casaPropia.x; n.y = casaPropia.y + 22; }
      }
    }
    if (n.deliveryProd) {
      if (n.deliveryFase === "saliendoPropia") {
        const dx = 384 - n.inX, dy = 352 - n.inY, d = Math.hypot(dx, dy);
        if (state.interior?.id === n.deliveryInsideId && d > 8) {
          n.inX += (dx / d) * 2.4; n.inY += (dy / d) * 2.4;
        } else {
          n.enCasa = false; n.deliveryInsideId = null; n.x = casaPropia.x; n.y = casaPropia.y + 22; n.deliveryFase = "tienda";
        }
      } else if (n.deliveryFase === "tienda") {
        const t = n.deliveryTienda;
        const dx = t.x - n.x, dy = (t.y + 16) - n.y, d = Math.hypot(dx, dy);
        if (d > 10) { n.x += (dx / d) * 3.1; n.y += (dy / d) * 3.1; n.dir = dx >= 0 ? 1 : -1; }
        else { n.enCasa = true; n.deliveryFase = "comprando"; n.buyT = 95; n.x = t.x; n.y = t.y + 20; }
      } else if (n.deliveryFase === "comprando") {
        n.buyT--;
        if (n.buyT <= 0) {
          n.enCasa = false; n.item = n.deliveryProd; n.deliveryFase = "entregar";
          n.chat = "📦 ¡Ya lo compré, voy volando! 💨"; n.chatT = 160;
        }
      } else if (n.deliveryFase === "entregar") {
        const dest = n.deliveryDest;
        const edifJugador = !dest ? state.interior : null;
        const tx = dest ? dest.x : (edifJugador ? edifJugador.x : state.px + 22);
        const ty = dest ? dest.y : (edifJugador ? edifJugador.y + 16 : state.py);
        const dx = tx - n.x, dy = ty - n.y, d = Math.hypot(dx, dy);
        if (d > 10) { n.x += (dx / d) * 3.2; n.y += (dy / d) * 3.2; n.dir = dx >= 0 ? 1 : -1; }
        else if (edifJugador) {
          n.enCasa = true; n.deliveryFase = "enInteriorJugador"; n.deliveryInsideId = edifJugador.id; n.inX = 384; n.inY = 345;
          n.chat = "🚪 ¡Aquí traigo tu pedido!"; n.chatT = 180;
        } else {
          if (!dest) {
            state.item = n.deliveryProd; state.comiendoT = 65; state.dinero = Math.max(0, state.dinero - 15); guardarProgreso();
            avisar(`📦 ¡${n.nom} te entregó tu pedido! (-$15)`);
          } else {
            dest.item = n.deliveryProd; dest.chat = "😋 ¡Gracias por el delivery!"; dest.chatT = 160;
          }
          n.chat = "📦 ¡Entregado! Buen provecho 😋"; n.chatT = 170; n.item = 0; n.deliveryProd = 0; n.deliveryFase = null;
        }
      } else if (n.deliveryFase === "enInteriorJugador") {
        if (!state.interior || state.interior.id !== n.deliveryInsideId) {
          const edOrigen = edif.find(e => e.id === n.deliveryInsideId) || casaJugadorEdif;
          n.enCasa = false; n.deliveryInsideId = null; n.x = edOrigen.x; n.y = edOrigen.y + 22; n.deliveryFase = "entregar";
        } else {
          const dx = (state.ix + 24) - n.inX, dy = state.iy - n.inY, d = Math.hypot(dx, dy);
          if (d > 8) { n.inX += (dx / d) * 2.5; n.inY += (dy / d) * 2.5; n.dir = dx >= 0 ? 1 : -1; }
          else {
            state.item = n.deliveryProd; state.comiendoT = 65; state.dinero = Math.max(0, state.dinero - 15); guardarProgreso();
            n.chat = "📦 ¡Aquí tienes tu delivery! 😋"; n.chatT = 160; n.item = 0; n.deliveryProd = 0; n.deliveryFase = "saliendoInterior";
            nota(783.99, 0.25); avisar(`📦 ¡${n.nom} entró a entregarte tu pedido!`);
          }
        }
      } else if (n.deliveryFase === "saliendoInterior") {
        const dx = 384 - n.inX, dy = 352 - n.inY, d = Math.hypot(dx, dy);
        if (state.interior?.id === n.deliveryInsideId && d > 8) { n.inX += (dx / d) * 2.3; n.inY += (dy / d) * 2.3; }
        else {
          const edOrigen = edif.find(e => e.id === n.deliveryInsideId) || casaJugadorEdif;
          n.enCasa = false; n.deliveryInsideId = null; n.deliveryFase = null; n.x = edOrigen.x; n.y = edOrigen.y + 22;
        }
      }
    }
  });
  if (Math.round(state.t * 20) % 1100 === 550) {
    const libres = npcs.filter(n => !n.enCasa && !n.deliveryProd && !n.yendoACasa);
    if (libres.length >= 2) {
      const rep = libres.at(0), cli = libres.at(1);
      const prods = Array.of({ p: 5, t: "cocacola" }, { p: 6, t: "pepsi" }, { p: 1, t: "starbucks" }, { p: 4, t: "panaderia" });
      const el = prods.at(Math.floor(Math.random() * prods.length));
      rep.deliveryProd = el.p; rep.deliveryFase = "tienda"; rep.deliveryTienda = edif.find(e => e.id === el.t); rep.deliveryDest = cli;
      rep.chat = `🛵 ¡Llevando pedido a ${cli.nom.split("(")[0].trim()}!`; rep.chatT = 180;
    }
  }

  if (state.interior && !state.editor) {
    const loc = state.interior;
    if (!state.modoTienda) {
      let mx = (izq ? -2.8 : 0) + (der ? 2.8 : 0), my = (arr ? -2.8 : 0) + (abj ? 2.8 : 0);
      if (izq) state.dir = -1; if (der) state.dir = 1;
      if (mx && my) { mx *= 0.707; my *= 0.707; }
      if (mx || my) { state.pose = 0; state.walk += 0.25; }
      if (state.ix + mx > 160 && state.ix + mx < 608) state.ix += mx;
      if (state.iy + my > 140 && state.iy + my < 365) state.iy += my;
      if (getK(" ") && state.pz === 0) state.vz = 5.4;
      if (state.pz > 0 || state.vz > 0) { state.pz += state.vz; state.vz -= 0.38; if (state.pz <= 0) { state.pz = 0; state.vz = 0; } }
    }
    const pdx = (state.ix - state.dir * 22) - state.ipetX, pdy = (state.iy + 4) - state.ipetY, pdist = Math.hypot(pdx, pdy);
    if (pdist > 6) { state.ipetX += (pdx / pdist) * 2.2; state.ipetY += (pdy / pdist) * 2.2; state.petDir = pdx >= 0 ? 1 : -1; state.petWalk += 0.25; }
    ctx.fillStyle = "#1c1917"; ctx.fillRect(0, 0, W, H);
    if (loc.esCasa) {
      const tema = temasCasa.at(state.temaIdx);
      ctx.fillStyle = tema.pared; ctx.fillRect(140, 70, 488, 75); ctx.fillStyle = tema.piso; ctx.fillRect(140, 145, 488, 230);
      ctx.fillStyle = "rgba(0,0,0,0.08)"; for (let py = 160; py < 370; py += 16) ctx.fillRect(140, py, 488, 2);
      ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2; ctx.strokeRect(140, 70, 488, 305);
      Array.of(210, 510).forEach(vx => { ctx.fillStyle = "#291d12"; ctx.fillRect(vx, 86, 48, 36); ctx.fillStyle = "#bae6fd"; ctx.fillRect(vx + 3, 89, 42, 30); });
      ctx.fillStyle = "#15803d"; ctx.fillRect(284, 80, 200, 26); ctx.fillStyle = "#fef08a"; ctx.font = "bold 12px monospace"; ctx.fillText(`CASA DE ${myName.toUpperCase()}`, 305, 97);
      ctx.fillStyle = "#dc2626"; ctx.fillRect(350, 342, 68, 30); ctx.fillStyle = "#fef08a"; ctx.font = "bold 9px monospace"; ctx.fillText("SALIDA ↓", 360, 360);
      state.mueblesCasa.filter(m => m.id === "alfombra").forEach(m => drawMuebleCasa(ctx, m));
      state.mueblesCasa.filter(m => m.id !== "alfombra").forEach(m => drawMuebleCasa(ctx, m));
      npcs.filter(n => n.deliveryInsideId === loc.id).forEach(rep => {
        drawHumano64(ctx, Math.round(rep.inX), Math.round(rep.inY), Math.round(rep.inY), 0, rep.dir, state.t * 4, rep.av, rep.nom, rep.chatT > 0 ? rep.chat : "", 0, 1, rep.item, true, 1, false);
      });
      drawMascota(ctx, state.petTipo, Math.round(state.ipetX), Math.round(state.ipetY), state.petDir, state.petWalk);
      drawHumano64(ctx, Math.round(state.ix), Math.round(state.iy - state.pz), Math.round(state.iy), state.pz, state.dir, state.walk, state.av, myName, state.msgT > 0 ? state.msg : "", state.pose, state.cara, state.item, false, 1, state.comiendoT > 0);
      if (state.modoConstruir) {
        ctx.fillStyle = "rgba(15, 23, 42, 0.92)"; ctx.fillRect(140, 12, 488, 52); ctx.strokeStyle = "#38bdf8"; ctx.strokeRect(140, 12, 488, 52);
        ctx.fillStyle = "#38bdf8"; ctx.font = "bold 10px monospace"; ctx.fillText("🔨 Clic en piso para colocar · [Q] Rotar · [X] Quitar · [V] Estilo", 150, 27);
        state.inventario.slice(0, 8).forEach((mId, idx) => { const info = catalogoMuebles.find(c => c.id === mId), bx = 150 + idx * 58; ctx.fillStyle = (state.selIdx % state.inventario.length) === idx ? "#0284c7" : "#334155"; ctx.fillRect(bx, 34, 54, 22); ctx.fillStyle = "#fff"; ctx.font = "bold 8px monospace"; ctx.fillText(`${idx + 1}.${info.nom.slice(0, 5)}`, bx + 3, 48); });
      }
    } else {
      drawInteriorTiendaHD(ctx, loc);
      const dueno = npcs.find(n => loc.jefe.toLowerCase().startsWith(n.nom.split("(")[0].trim().toLowerCase()));
      const avJefe = dueno ? dueno.av : { piel: 1, peloCol: 1, peloEst: 0, ojos: 1, ropa: loc.ropaJefe, pant: 1, acc: 2 };
      const esCasaVecino = loc.id.startsWith("casa");
      if (esCasaVecino && dueno && dueno.enCasa && !dueno.deliveryProd && dueno.cicloCasa <= 750) {
        if (!loc.jx) { loc.jx = 384; loc.jy = 240; loc.jvx = 0.85; loc.jdir = 1; }
        loc.jx += loc.jvx;
        if (loc.jx < 250 || loc.jx > 465) { loc.jvx *= -1; loc.jdir = loc.jvx >= 0 ? 1 : -1; }
      }
      const jx = esCasaVecino ? Math.round(loc.jx || 384) : 384;
      const jy = esCasaVecino ? (loc.jy || 240) : 210;
      const jdir = esCasaVecino ? (loc.jdir || 1) : 1;
      const jwalk = esCasaVecino ? state.t * 4 : 0;
  if (!esCasaVecino || !dueno || (dueno.enCasa && !dueno.deliveryProd && dueno.deliveryInsideId !== loc.id)) {
        drawHumano64(ctx, jx, jy, jy, 0, jdir, jwalk, avJefe, loc.jefe, loc.msgJefe, 0, 1, 0, true, 1, false);
      }
      npcs.filter(n => n.deliveryInsideId === loc.id).forEach(rep => {
        drawHumano64(ctx, Math.round(rep.inX), Math.round(rep.inY), Math.round(rep.inY), 0, rep.dir, state.t * 4, rep.av, rep.nom, rep.chatT > 0 ? rep.chat : "", 0, 1, rep.item, true, 1, false);
      });
      drawMascota(ctx, state.petTipo, Math.round(state.ipetX), Math.round(state.ipetY), state.petDir, state.petWalk);
      drawHumano64(ctx, Math.round(state.ix), Math.round(state.iy - state.pz), Math.round(state.iy), state.pz, state.dir, state.walk, state.av, myName, state.msgT > 0 ? state.msg : "", state.pose, state.cara, state.item, false, 1, state.comiendoT > 0);
      if (loc.tiendaMuebles && state.modoTienda) {
        ctx.fillStyle = "rgba(15, 23, 42, 0.95)"; ctx.fillRect(155, 68, 458, 296); ctx.strokeStyle = "#facc15"; ctx.strokeRect(155, 68, 458, 296);
        ctx.fillStyle = "#fef08a"; ctx.font = "bold 12px monospace"; ctx.fillText(`🛋️ CATÁLOGO (${loc.tit}) · Clic o [Espacio] Comprar · [B] Cerrar`, 170, 88);
        catalogoMuebles.forEach((item, idx) => { const ry = 98 + idx * 31; ctx.fillStyle = state.selIdx === idx ? "#1d4ed8" : "#1e293b"; ctx.fillRect(170, ry, 428, 25); ctx.fillStyle = item.col; ctx.fillRect(180, ry + 5, 15, 15); ctx.fillStyle = "#fff"; ctx.font = "bold 11px monospace"; ctx.fillText(item.nom, 205, ry + 16); ctx.fillStyle = "#fde047"; ctx.fillText(`$${item.precio}`, 490, ry + 16); ctx.fillStyle = "#86efac"; ctx.fillText("COMPRAR", 540, ry + 16); });
      }
    }
  } else if (!state.editor) {
    let mx = (izq ? -2.9 : 0) + (der ? 2.9 : 0), my = (arr ? -2.9 : 0) + (abj ? 2.9 : 0);
    if (izq) state.dir = -1; if (der) state.dir = 1;
    if (mx && my) { mx *= 0.707; my *= 0.707; }
    const bloq = (nx, ny) => nx < 300 || nx > 2420 || ny < 410 || ny > 1620 || edif.some(e => Math.abs(nx - e.x) < e.w / 2 + 4 && ny > e.y - e.h + 30 && ny < e.y + 4) || fuentes.some(f => Math.hypot(nx - f.x, ny - f.y) < f.r + 4) || arboles.some(a => Math.hypot(nx - a.x, ny - a.y) < 20);
    if (mx || my) { state.pose = 0; if (state.cara === 4) state.cara = 0; state.walk += 0.25; }
    if (mx && !bloq(state.px + mx, state.py)) state.px += mx;
    if (my && !bloq(state.px, state.py + my)) state.py += my;
    if (getK(" ") && state.pz === 0) { state.vz = 5.5; state.pose = 0; }
    if (state.pz > 0 || state.vz > 0) { state.pz += state.vz; state.vz -= 0.38; if (state.pz <= 0) { state.pz = 0; state.vz = 0; } }

    const pdx = (state.px - state.dir * 24) - state.petX, pdy = (state.py + 4) - state.petY, pdist = Math.hypot(pdx, pdy);
    if (pdist > 8) { state.petX += (pdx / pdist) * 2.4; state.petY += (pdy / pdist) * 2.4; state.petDir = pdx >= 0 ? 1 : -1; state.petWalk += 0.25; }

    const ahora = Date.now(); remotos.forEach((v, id) => { if (ahora - v.ts > 4000) remotos.delete(id); });
    const realesOnline = 1 + remotos.size, npcsActivos = npcs.slice(0, Math.max(0, 11 - realesOnline)).filter(n => !n.enCasa);
    netBadge.textContent = realesOnline === 1 ? `Srv #${srvActual} · 1 Jugador (${npcsActivos.length} NPCs)` : `Srv #${srvActual} · ${realesOnline} Jugadores`;
    npcsActivos.forEach(n => {
      if (n.reunirT > 0) {
        n.reunirT--;
        const dx = n.metaX - n.x, dy = n.metaY - n.y, dist = Math.hypot(dx, dy);
        if (dist > 6) { n.x += (dx / dist) * 2.1; n.y += (dy / dist) * 2.1; n.dir = dx >= 0 ? 1 : -1; }
        else { n.dir = state.px >= n.x ? 1 : -1; }
      } else if (!n.yendoACasa && !n.deliveryProd) {
        n.x += n.vx; if (n.x < 380 || n.x > 2300 || bloq(n.x, n.y)) n.vx *= -1; n.dir = n.vx >= 0 ? 1 : -1;
        if (Math.hypot(state.px - n.x, state.py - n.y) < 44 && n.chatT === 0) { n.chat = n.pregunta; n.chatT = 180; n.dir = state.px >= n.x ? 1 : -1; if (!n.pago) { n.pago = true; state.dinero += 50; guardarProgreso(); avisar(`💰 +$50 por hablar con ${n.nom}`); } }
      }
    });
    gatos.forEach(g => { g.x += g.vx; if (g.x < 500 || g.x > 2100) g.vx *= -1; g.dir = g.vx >= 0 ? 1 : -1; });
    const cx = Math.max(0, Math.min(state.MW - W, state.px - W / 2)), cy = Math.max(0, Math.min(state.MH - H, state.py - H / 2));
    drawFondoMundoHD(ctx, W, H, cx, cy, fuentes);
    const ent = Array.of();
    edif.forEach(e => { if (Math.abs(e.x - state.px) <= 560 && Math.abs(e.y - state.py) <= 400) ent.push({ y: e.y, fn: () => drawEdificioHD(ctx, e, Math.round(e.x - cx), Math.round(e.y - cy)) }); });
    arboles.forEach(a => { if (Math.abs(a.x - state.px) <= 520 && Math.abs(a.y - state.py) <= 360) ent.push({ y: a.y, fn: () => drawDecoracionMundo(ctx, "arbol", Math.round(a.x - cx), Math.round(a.y - cy), a.c) }); });
    bancas.forEach(b => { if (Math.abs(b.x - state.px) <= 480 && Math.abs(b.y - state.py) <= 320) ent.push({ y: b.y, fn: () => drawDecoracionMundo(ctx, "banca", Math.round(b.x - cx), Math.round(b.y - cy)) }); });
    postes.forEach(p => { if (Math.abs(p.x - state.px) <= 500 && Math.abs(p.y - state.py) <= 340) ent.push({ y: p.y, fn: () => drawDecoracionMundo(ctx, "poste", Math.round(p.x - cx), Math.round(p.y - cy)) }); });
    gatos.forEach(g => { if (Math.abs(g.x - state.px) <= 480 && Math.abs(g.y - state.py) <= 320) ent.push({ y: g.y, fn: () => drawDecoracionMundo(ctx, "gato", Math.round(g.x - cx), Math.round(g.y - cy), g.dir) }); });
    npcsActivos.forEach(n => { if (Math.abs(n.x - state.px) <= 560 && Math.abs(n.y - state.py) <= 420) ent.push({ y: n.y, fn: () => drawHumano64(ctx, Math.round(n.x - cx), Math.round(n.y - cy), Math.round(n.y - cy), 0, n.dir, state.t * 4, n.av, n.nom, n.chatT > 0 ? n.chat : "", n.pose, n.cara, n.item, true, 1, false) }); });
    remotos.forEach(r => ent.push({ y: r.y, fn: () => drawHumano64(ctx, Math.round(r.x - cx), Math.round(r.y - cy - r.z), Math.round(r.y - cy), r.z, r.dir, r.walk, r.av || state.av, r.nom, r.msg, r.pose || 0, r.cara || 0, r.item || 0, false, 1, false) }));
    if (state.petTipo) ent.push({ y: state.petY, fn: () => drawMascota(ctx, state.petTipo, Math.round(state.petX - cx), Math.round(state.petY - cy), state.petDir, state.petWalk) });
    ent.push({ y: state.py, fn: () => drawHumano64(ctx, Math.round(state.px - cx), Math.round(state.py - cy - state.pz), Math.round(state.py - cy), state.pz, state.dir, state.walk, state.av, myName, state.msgT > 0 ? state.msg : "", state.pose, state.cara, state.item, false, 1, state.comiendoT > 0) });
    ent.sort((a, b) => a.y - b.y).forEach(o => o.fn());
    if (puertaCerca) { ctx.fillStyle = "rgba(28, 25, 23, 0.92)"; ctx.fillRect(214, 14, 340, 24); ctx.strokeStyle = "#facc15"; ctx.strokeRect(214, 14, 340, 24); ctx.fillStyle = "#fef08a"; ctx.font = "bold 11px monospace"; ctx.fillText(`🚪 Pulsa [R] o [↑] para entrar a ${puertaCerca.tit}`, 226, 30); }
  }
  if (state.notiT > 0) { ctx.fillStyle = "rgba(15, 23, 42, 0.92)"; ctx.fillRect(154, H - 36, 460, 24); ctx.strokeStyle = "#38bdf8"; ctx.strokeRect(154, H - 36, 460, 24); ctx.fillStyle = "#bae6fd"; ctx.font = "bold 10px monospace"; ctx.fillText(state.noti, 166, H - 20); }
  if (state.editor) {
    ctx.fillStyle = "rgba(28, 25, 23, 0.95)"; ctx.fillRect(130, 68, 508, 296); ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2; ctx.strokeRect(130, 68, 508, 296);
    ctx.fillStyle = "#fef08a"; ctx.font = "bold 13px monospace"; ctx.fillText("🎨 NPC TOWN — CREADOR DE AVATAR 64x64 (Flechas/Clic · [P] Cerrar)", 150, 88);
    ctx.fillStyle = "#c4a484"; ctx.fillRect(155, 112, 165, 210);
    drawHumano64(ctx, 238, 285, 285, 0, 1, state.t * 3, state.av, "", "", 0, 1, state.item, false, 2.2, false);
    const etiquetas = "Tono de Piel,Estilo Peinado,Color Cabello,Color Ojos,Color Polera,Color Pantalón,Accesorio".split(",");
    const textosVal = Array.of(`Tono #${state.av.piel + 1}`, pal.peloEst.at(state.av.peloEst), `Color #${state.av.peloCol + 1}`, `Ojos #${state.av.ojos + 1}`, `Polera #${state.av.ropa + 1}`, `Pantalón #${state.av.pant + 1}`, pal.acc.at(state.av.acc));
    etiquetas.forEach((et, idx) => { const ry = 98 + idx * 32, sel = state.edRow === idx; ctx.fillStyle = sel ? "#78350f" : "#292524"; ctx.fillRect(340, ry, 270, 26); if (sel) { ctx.strokeStyle = "#facc15"; ctx.strokeRect(340, ry, 270, 26); } ctx.fillStyle = "#fde68a"; ctx.font = "bold 11px monospace"; ctx.fillText(et, 350, ry + 17); ctx.fillStyle = "#fff"; ctx.fillText(`< ${textosVal.at(idx)} >`, 495, ry + 17); });
  }
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
