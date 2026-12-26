function drawMuebleCasa(ctx, m) {
  const info = catalogoMuebles.find(c => c.id === m.id) || catalogoMuebles.at(0);
  const w = m.rot % 2 === 1 ? info.h : info.w;
  const h = m.rot % 2 === 1 ? info.w : info.h;
  const x = Math.round(m.x - w / 2), y = Math.round(m.y - h / 2);

  ctx.fillStyle = "rgba(15,23,42,0.28)";
  ctx.fillRect(x - 2, y + 2, w + 4, h);

  if (m.id === "alfombra") {
    ctx.fillStyle = "#be185d"; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "#f472b6"; ctx.fillRect(x + 3, y + 3, w - 6, h - 6);
    ctx.fillStyle = "#fbcfe8"; ctx.fillRect(x + 8, y + 8, w - 16, h - 16);
  } else if (m.id === "cama") {
    ctx.fillStyle = "#291d12"; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "#ef4444"; ctx.fillRect(x + 2, y + 2, w - 4, h - 4);
    ctx.fillStyle = "#ffffff"; ctx.fillRect(x + 4, y + 4, 14, h - 8);
    ctx.fillStyle = "#fca5a5"; ctx.fillRect(x + 20, y + 3, w - 24, h - 6);
  } else if (m.id === "sofa") {
    ctx.fillStyle = "#1e293b"; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "#2563eb"; ctx.fillRect(x + 2, y + 2, w - 4, h - 4);
    ctx.fillStyle = "#60a5fa"; ctx.fillRect(x + 4, y + 4, w - 8, h - 10);
  } else if (m.id === "mesa") {
    ctx.fillStyle = "#451a03"; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "#d97706"; ctx.fillRect(x + 2, y + 2, w - 4, h - 4);
    ctx.fillStyle = "#fef3c7"; ctx.fillRect(x + 5, y + 5, w - 10, h - 10);
  } else if (m.id === "tv") {
    ctx.fillStyle = "#0f172a"; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "#38bdf8"; ctx.fillRect(x + 3, y + 3, w - 6, h - 8);
    ctx.fillStyle = "#bae6fd"; ctx.fillRect(x + 6, y + 5, 12, 4);
  } else if (m.id === "planta") {
    ctx.fillStyle = "#78350f"; ctx.fillRect(x + 4, y + h - 12, w - 8, 12);
    ctx.fillStyle = "#15803d"; ctx.fillRect(x + 2, y + 2, w - 4, h - 12);
    ctx.fillStyle = "#4ade80"; ctx.fillRect(x + 5, y, w - 10, h - 16);
  } else if (m.id === "librero") {
    ctx.fillStyle = "#451a03"; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "#92400e"; ctx.fillRect(x + 2, y + 2, w - 4, h - 4);
    Array.of("#ef4444", "#3b82f6", "#facc15", "#22c55e").forEach((c, idx) => {
      ctx.fillStyle = c; ctx.fillRect(x + 5 + idx * 8, y + 5, 6, h - 10);
    });
  } else if (m.id === "piano") {
    ctx.fillStyle = "#1c1917"; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "#78350f"; ctx.fillRect(x + 2, y + 2, w - 4, h - 4);
    ctx.fillStyle = "#ffffff"; ctx.fillRect(x + 4, y + h - 9, w - 8, 6);
  }
}

function drawHumano64(ctx, sx, sy, sySuelo, z, dir, wph, avObj, nom, chatTxt, pose, cara, item, esBot, escala) {
  ctx.save();
  ctx.translate(sx, sy);
  ctx.scale(2 * escala, 2 * escala);

  if (escala === 1) {
    ctx.fillStyle = "rgba(15, 23, 42, 0.32)";
    ctx.beginPath();
    ctx.ellipse(0, Math.round((sySuelo - sy) / 2), 7, 2.5, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  const piel = pal.piel.at(avObj.piel);
  const pelo = pal.peloCol.at(avObj.peloCol);
  const estPelo = avObj.peloEst;
  const cOjos = pal.ojos.at(avObj.ojos);
  const ropa = pal.ropa.at(avObj.ropa);
  const cPant = pal.pant.at(avObj.pant);
  const accId = avObj.acc;
  const px = (x, y, w, h, col) => { ctx.fillStyle = col; ctx.fillRect(x, y, w, h); };

  if (pose === 2) {
    px(-14, -8, 28, 8, "#1c1917"); px(-13, -7, 9, 6, cPant); px(-4, -7, 10, 6, ropa.base);
    px(-4, -3, 10, 2, ropa.sombra); px(5, -10, 9, 9, "#1c1917"); px(6, -9, 7, 7, piel.base);
    px(6, -10, 7, 3, pelo.base); px(9, -6, 3, 1, "#1c1917");
  } else {
    const bob = (z > 0 || pose === 1) ? 0 : Math.round(Math.abs(Math.sin(wph)) * 1);
    const paso = (z > 0 || pose === 1) ? 0 : Math.round(Math.sin(wph) * 2);
    const so = pose === 1 ? 3 : 0;
    const by = -bob + so;

    if (pose === 0) {
      px(-4, -7 + paso, 3, 7, "#1c1917"); px(-3, -7 + paso, 2, 4, cPant); px(-4, -3 + paso, 3, 2, "#334155"); px(-4, -1 + paso, 3, 1, "#f8fafc");
      px(1, -7 - paso, 3, 7, "#1c1917"); px(1, -7 - paso, 2, 4, cPant); px(1, -3 - paso, 3, 2, "#334155"); px(1, -1 + paso, 3, 1, "#f8fafc");
    } else {
      const lx = dir > 0 ? 2 : -8;
      px(lx, -4, 6, 4, "#1c1917"); px(lx + 1, -3, 3, 2, cPant); px(dir > 0 ? 6 : -8, -3, 2, 2, "#f8fafc");
    }

    px(-6, -15 + by, 12, 9, "#1c1917"); px(-5, -14 + by, 10, 7, ropa.base); px(-5, -14 + by, 10, 1, ropa.luz);
    px(-5, -9 + by, 10, 2, ropa.sombra); px(-1, -14 + by, 2, 2, "#ffffff"); px(-2, -16 + by, 4, 2, piel.sombra);

    const sw = pose === 0 ? -paso : 0;
    px(-7, -14 + by + sw, 2, 6, "#1c1917"); px(-7, -13 + by + sw, 1, 3, ropa.sombra); px(-7, -10 + by + sw, 1, 2, piel.base);
    px(5, -14 + by - sw, 2, 6, "#1c1917"); px(6, -13 + by - sw, 1, 3, ropa.sombra); px(6, -10 + by - sw, 1, 2, piel.base);

    px(-6, -27 + by, 12, 11, "#1c1917"); px(-7, -25 + by, 14, 7, "#1c1917");
    px(-5, -26 + by, 10, 9, piel.base); px(-6, -24 + by, 12, 5, piel.base);
    px(-4, -26 + by, 8, 1, piel.luz); px(-5, -18 + by, 10, 1, piel.sombra);

    const ex = dir > 0 ? 1 : -4, ex2 = dir > 0 ? -3 : 2;
    if (cara === 4) { px(ex, -21 + by, 3, 1, "#1c1917"); px(ex2, -21 + by, 2, 1, "#1c1917"); }
    else if (cara === 1) { px(ex, -22 + by, 3, 1, cOjos); px(ex2, -22 + by, 2, 1, cOjos); px(ex - 1, -20 + by, 2, 1, "#fb7185"); }
    else {
      px(ex, -23 + by, 3, 3, "#0f172a"); px(ex, -22 + by, 3, 2, cOjos); px(ex + (dir > 0 ? 1 : 0), -23 + by, 1, 1, "#ffffff");
      px(ex2, -23 + by, 2, 3, "#0f172a"); px(ex2, -22 + by, 2, 2, cOjos); px(ex2, -23 + by, 1, 1, "#ffffff");
      px(ex - 1, -19 + by, 2, 1, "#fda4af");
    }

    px(-6, -28 + by, 12, 4, pelo.base); px(-7, -26 + by, 14, 3, pelo.base);
    px(-4, -27 + by, 8, 1, pelo.luz); px(-7, -24 + by, 2, 5, pelo.sombra); px(5, -24 + by, 2, 5, pelo.sombra);

    if (estPelo === 1) { px(-8, -22 + by, 2, 9, pelo.base); px(6, -22 + by, 2, 9, pelo.base); }
    else if (estPelo === 2) { px(-3, -24 + by, 2, 2, pelo.base); px(1, -24 + by, 2, 2, pelo.base); }
    else if (estPelo === 3) { const cxP = dir > 0 ? -9 : 6; px(cxP, -25 + by, 3, 7, pelo.base); px(cxP + 1, -24 + by, 1, 4, pelo.luz); }
    else if (estPelo === 4) { px(-5, -30 + by, 2, 2, pelo.base); px(0, -31 + by, 2, 3, pelo.base); px(4, -30 + by, 2, 2, pelo.base); }

    if (accId === 1) { px(-6, -29 + by, 12, 3, "#1e293b"); px(dir > 0 ? 2 : -8, -27 + by, 6, 2, "#0f172a"); }
    else if (accId === 2) { px(-5, -22 + by, 10, 2, "#0f172a"); px(dir > 0 ? 0 : -4, -22 + by, 4, 2, "#38bdf8"); }
    else if (accId === 3) { px(-8, -24 + by, 2, 4, "#38bdf8"); px(6, -24 + by, 2, 4, "#38bdf8"); px(-6, -29 + by, 12, 1, "#0284c7"); }
    else if (accId === 4) { px(-4, -31 + by, 8, 3, "#facc15"); px(-4, -32 + by, 1, 1, "#fef08a"); px(0, -32 + by, 1, 1, "#fef08a"); px(3, -32 + by, 1, 1, "#fef08a"); }

    const ix = dir > 0 ? 6 : -10;
    if (item === 1) { px(ix, -13 + by, 4, 4, "#ffffff"); px(ix + 1, -15 + by, 1, 2, "rgba(255,255,255,0.75)"); }
    else if (item === 2) { px(ix, -15 + by, 4, 3, "#f472b6"); px(ix + 1, -12 + by, 2, 3, "#d97706"); }
    else if (item === 3) { px(ix + 1, -13 + by, 1, 4, "#22c55e"); px(ix, -16 + by, 3, 3, "#facc15"); }
  }
  ctx.restore();

  if (escala === 1) {
    const offY = pose === 2 ? 26 : (pose === 1 ? 58 : 64);
    px(sx - 38, sy - offY, 76, 11, esBot ? "rgba(15,23,42,0.85)" : "rgba(28,25,23,0.92)");
    ctx.fillStyle = esBot ? "#38bdf8" : "#fef08a";
    ctx.font = "bold 8px monospace";
    ctx.fillText(nom, sx - 34, sy - offY + 8);

    if (chatTxt) {
      const bw = Math.min(350, chatTxt.length * 5.2 + 16);
      px(sx - bw / 2, sy - offY - 20, bw, 17, "#fffbeb");
      ctx.strokeStyle = "#451a03";
      ctx.strokeRect(sx - bw / 2, sy - offY - 20, bw, 17);
      ctx.fillStyle = "#451a03";
      ctx.font = "9px monospace";
      ctx.fillText(chatTxt, sx - bw / 2 + 7, sy - offY - 8);
    }
  }
}
