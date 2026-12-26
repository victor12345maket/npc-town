

function loop() {
  state.t += 0.05;
  if (net && Math.round(state.t * 20) % 4 === 0) net.postMessage({ id: myId, srv: srvActual, enMenu, nom: myName, x: state.px, y: state.py, z: state.pz, dir: state.dir, walk: state.walk, av: state.av, pose: state.pose, cara: state.cara, item: state.item, msg: state.msgT > 0 ? state.msg : "" });

  if (enMenu) {
    pctx.clearRect(0, 0, 120, 110);
    drawHumano64(pctx, 60, 96, 96, 0, 1, state.t * 3, state.av, "", "", 0, 0, state.item, false, 1.3);
    requestAnimationFrame(loop);
    return;
  }

  const getK = k => Boolean(Reflect.get(keys, k));
  const izq = getK("ArrowLeft") || getK("a") || getK("A"), der = getK("ArrowRight") || getK("d") || getK("D"), arr = getK("ArrowUp") || getK("w") || getK("W"), abj = getK("ArrowDown") || getK("s") || getK("S");
  if (state.cd > 0) state.cd--; if (state.msgT > 0) state.msgT--; if (state.notiT > 0) state.notiT--;

  if ((getK("p") || getK("P")) && state.cd === 0) { state.editor = !state.editor; state.modoTienda = false; state.modoConstruir = false; state.cd = 14; }
  if ((getK("h") || getK("H")) && state.cd === 0) { state.interior = casaJugadorEdif; state.ix = 384; state.iy = 320; state.editor = false; state.modoTienda = false; state.cd = 16; avisar("🏠 Pulsa [B] para decorar o [V] para estilo"); }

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
      if ((getK("g") || getK("G")) && state.cd === 0) { state.item = (state.item + 1) % 4; state.cd = 14; }
      if ((getK("f") || getK("F")) && state.cd === 0) { state.msg = state.interior && !state.interior.esCasa ? state.interior.msgJefe : frasesRespuesta.at(Math.floor(Math.random() * frasesRespuesta.length)); state.msgT = 160; state.cara = 1; state.cd = 16; }
      "1,2,3,4,5".split(",").forEach((n, idx) => { if (getK(n) && state.cd === 0) { state.msg = frasesRespuesta.at(idx); state.msgT = 150; state.cara = 1; state.cd = 14; } });
    }
    const doorK = getK("r") || getK("R");
    if (!state.interior && puertaCerca && (doorK || arr) && state.cd === 0) {
      state.interior = puertaCerca; state.ix = 384; state.iy = 330; state.pose = 0; state.cd = 18;
      if (puertaCerca.tiendaMuebles) avisar("🛍️ Pulsa [B] para abrir el Catálogo de Muebles");
      if (puertaCerca.esCasa) avisar("🏠 Pulsa [B] para decorar tu Casa");
    } else if (state.interior && ((Math.hypot(state.ix - 384, state.iy - 355) < 38 && abj && state.cd === 0) || (doorK && state.cd === 0))) {
      state.px = state.interior.x; state.py = state.interior.y + 22; state.interior = null; state.modoTienda = false; state.modoConstruir = false; state.cd = 18;
    }
  } else {
    const campos = "piel,peloEst,peloCol,ojos,ropa,pant,acc".split(","), listas = Array.of(pal.piel, pal.peloEst, pal.peloCol, pal.ojos, pal.ropa, pal.pant, pal.acc);
    if (arr && state.cd === 0) { state.edRow = (state.edRow + 6) % 7; state.cd = 10; }
    if (abj && state.cd === 0) { state.edRow = (state.edRow + 1) % 7; state.cd = 10; }
    const delta = edDelta || (izq ? -1 : (der ? 1 : 0));
    if (delta !== 0 && state.cd === 0) { const k = campos.at(state.edRow), l = listas.at(state.edRow).length; Reflect.set(state.av, k, (Reflect.get(state.av, k) + delta + l) % l); guardarProgreso(); state.cd = 10; edDelta = 0; }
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
      drawHumano64(ctx, Math.round(state.ix), Math.round(state.iy - state.pz), Math.round(state.iy), state.pz, state.dir, state.walk, state.av, myName, state.msgT > 0 ? state.msg : "", state.pose, state.cara, state.item, false, 1);
      if (state.modoConstruir) {
        ctx.fillStyle = "rgba(15, 23, 42, 0.92)"; ctx.fillRect(140, 12, 488, 52); ctx.strokeStyle = "#38bdf8"; ctx.strokeRect(140, 12, 488, 52);
        ctx.fillStyle = "#38bdf8"; ctx.font = "bold 10px monospace"; ctx.fillText("🔨 Clic en piso para colocar · [Q] Rotar · [X] Quitar · [V] Estilo", 150, 27);
        state.inventario.slice(0, 8).forEach((mId, idx) => { const info = catalogoMuebles.find(c => c.id === mId), bx = 150 + idx * 58; ctx.fillStyle = (state.selIdx % state.inventario.length) === idx ? "#0284c7" : "#334155"; ctx.fillRect(bx, 34, 54, 22); ctx.fillStyle = "#fff"; ctx.font = "bold 8px monospace"; ctx.fillText(`${idx + 1}.${info.nom.slice(0, 5)}`, bx + 3, 48); });
      }
    } else {
      ctx.fillStyle = loc.paredIn; ctx.fillRect(140, 70, 488, 75); ctx.fillStyle = loc.pisoIn; ctx.fillRect(140, 145, 488, 230);
      ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2; ctx.strokeRect(140, 70, 488, 305);
      ctx.fillStyle = loc.cartelBg; ctx.fillRect(254, 80, 260, 28); ctx.fillStyle = loc.cartelTxt; ctx.font = "bold 14px monospace"; ctx.fillText(loc.tit, 384 - loc.tit.length * 4.2, 99);
      ctx.fillStyle = "#dc2626"; ctx.fillRect(350, 342, 68, 30); ctx.fillStyle = "#fef08a"; ctx.font = "bold 9px monospace"; ctx.fillText("SALIDA ↓", 360, 360);
      drawHumano64(ctx, 384, 200, 200, 0, 1, 0, { piel: 1, peloCol: 1, peloEst: 0, ojos: 1, ropa: loc.ropaJefe, pant: 1, acc: 2 }, loc.jefe, loc.msgJefe, 0, 1, 0, true, 1);
      drawHumano64(ctx, Math.round(state.ix), Math.round(state.iy - state.pz), Math.round(state.iy), state.pz, state.dir, state.walk, state.av, myName, state.msgT > 0 ? state.msg : "", state.pose, state.cara, state.item, false, 1);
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

    const ahora = Date.now(); remotos.forEach((v, id) => { if (ahora - v.ts > 4000) remotos.delete(id); });
    const realesOnline = 1 + remotos.size, npcsActivos = npcs.slice(0, Math.max(0, 11 - realesOnline));
    netBadge.textContent = realesOnline === 1 ? `Srv #${srvActual} · 1 Jugador (${npcsActivos.length} NPCs)` : `Srv #${srvActual} · ${realesOnline} Jugadores`;

    npcsActivos.forEach(n => {
      if (n.chatT > 0) n.chatT--;
      if (n.reunirT > 0) {
        n.reunirT--;
        const dx = n.metaX - n.x, dy = n.metaY - n.y, dist = Math.hypot(dx, dy);
        if (dist > 6) {
          n.x += (dx / dist) * 2.1;
          n.y += (dy / dist) * 2.1;
          n.dir = dx >= 0 ? 1 : -1;
        } else {
          n.dir = state.px >= n.x ? 1 : -1;
        }
      } else {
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
    npcsActivos.forEach(n => { if (Math.abs(n.x - state.px) <= 560 && Math.abs(n.y - state.py) <= 420) ent.push({ y: n.y, fn: () => drawHumano64(ctx, Math.round(n.x - cx), Math.round(n.y - cy), Math.round(n.y - cy), 0, n.dir, state.t * 4, n.av, n.nom, n.chatT > 0 ? n.chat : "", n.pose, n.cara, n.item, true, 1) }); });
    remotos.forEach(r => ent.push({ y: r.y, fn: () => drawHumano64(ctx, Math.round(r.x - cx), Math.round(r.y - cy - r.z), Math.round(r.y - cy), r.z, r.dir, r.walk, r.av || state.av, r.nom, r.msg, r.pose || 0, r.cara || 0, r.item || 0, false, 1) }));
    ent.push({ y: state.py, fn: () => drawHumano64(ctx, Math.round(state.px - cx), Math.round(state.py - cy - state.pz), Math.round(state.py - cy), state.pz, state.dir, state.walk, state.av, myName, state.msgT > 0 ? state.msg : "", state.pose, state.cara, state.item, false, 1) });
    ent.sort((a, b) => a.y - b.y).forEach(o => o.fn());

    if (puertaCerca) { ctx.fillStyle = "rgba(28, 25, 23, 0.92)"; ctx.fillRect(214, 14, 340, 24); ctx.strokeStyle = "#facc15"; ctx.strokeRect(214, 14, 340, 24); ctx.fillStyle = "#fef08a"; ctx.font = "bold 11px monospace"; ctx.fillText(`🚪 Pulsa [R] o [↑] para entrar a ${puertaCerca.tit}`, 226, 30); }
  }

  if (state.notiT > 0) { ctx.fillStyle = "rgba(15, 23, 42, 0.92)"; ctx.fillRect(154, H - 36, 460, 24); ctx.strokeStyle = "#38bdf8"; ctx.strokeRect(154, H - 36, 460, 24); ctx.fillStyle = "#bae6fd"; ctx.font = "bold 10px monospace"; ctx.fillText(state.noti, 166, H - 20); }

  if (state.editor) {
    ctx.fillStyle = "rgba(28, 25, 23, 0.95)"; ctx.fillRect(130, 68, 508, 296); ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2; ctx.strokeRect(130, 68, 508, 296);
    ctx.fillStyle = "#fef08a"; ctx.font = "bold 13px monospace"; ctx.fillText("🎨 NPC TOWN — CREADOR DE AVATAR 64x64 (Flechas/Clic · [P] Cerrar)", 150, 88);
    ctx.fillStyle = "#c4a484"; ctx.fillRect(155, 112, 165, 210);
    drawHumano64(ctx, 238, 285, 285, 0, 1, state.t * 3, state.av, "", "", 0, 1, state.item, false, 2.2);
    const etiquetas = "Tono de Piel,Estilo Peinado,Color Cabello,Color Ojos,Color Polera,Color Pantalón,Accesorio".split(",");
    const textosVal = Array.of(`Tono #${state.av.piel + 1}`, pal.peloEst.at(state.av.peloEst), `Color #${state.av.peloCol + 1}`, `Ojos #${state.av.ojos + 1}`, `Polera #${state.av.ropa + 1}`, `Pantalón #${state.av.pant + 1}`, pal.acc.at(state.av.acc));
    etiquetas.forEach((et, idx) => { const ry = 98 + idx * 32, sel = state.edRow === idx; ctx.fillStyle = sel ? "#78350f" : "#292524"; ctx.fillRect(340, ry, 270, 26); if (sel) { ctx.strokeStyle = "#facc15"; ctx.strokeRect(340, ry, 270, 26); } ctx.fillStyle = "#fde68a"; ctx.font = "bold 11px monospace"; ctx.fillText(et, 350, ry + 17); ctx.fillStyle = "#fff"; ctx.fillText(`< ${textosVal.at(idx)} >`, 495, ry + 17); });
  }
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
