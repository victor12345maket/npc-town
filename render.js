function drawMuebleCasa(ctx, m) {
  const info = catalogoMuebles.find(c => c.id === m.id) || catalogoMuebles.at(0);
  const w = m.rot % 2 === 1 ? info.h : info.w;
  const h = m.rot % 2 === 1 ? info.w : info.h;
  const x = Math.round(m.x - w / 2), y = Math.round(m.y - h / 2);
  const px = (rx, ry, rw, rh, col) => { ctx.fillStyle = col; ctx.fillRect(x + rx, y + ry, rw, rh); };
  ctx.fillStyle = "rgba(30, 27, 75, 0.25)";
  ctx.fillRect(x - 1, y + 3, w + 2, h);
  if (m.id === "alfombra") {
    px(1, 0, w - 2, h, "#701a75"); px(0, 1, w, h - 2, "#701a75");
    px(2, 2, w - 4, h - 4, "#be185d"); px(5, 5, w - 10, h - 10, "#f472b6");
    px(8, 8, w - 16, h - 16, "#fbcfe8");
    for (let fy = 4; fy < h - 4; fy += 4) { px(-2, fy, 2, 2, "#fde68a"); px(w, fy, 2, 2, "#fde68a"); }
  } else if (m.id === "cama") {
    px(1, 0, w - 2, h, "#451a03"); px(0, 1, w, h - 2, "#451a03");
    px(2, 2, w - 4, h - 4, "#92400e"); px(4, 4, w - 8, h - 8, "#e11d48");
    px(4, 4, w - 8, 4, "#fda4af"); px(4, h - 9, w - 8, 5, "#9f1239");
    px(15, 4, 4, h - 8, "#f1f5f9"); px(5, 6, 9, h - 12, "#cbd5e1"); px(6, 7, 7, h - 14, "#ffffff");
  } else if (m.id === "sofa") {
    px(1, 0, w - 2, h, "#1e1b4b"); px(0, 1, w, h - 2, "#1e1b4b");
    px(2, 2, w - 4, h - 4, "#1d4ed8"); px(4, 3, w - 8, 4, "#93c5fd");
    px(6, 8, w - 12, h - 11, "#3b82f6"); px(Math.floor(w / 2) - 1, 8, 2, h - 11, "#1e3a8a");
    px(2, 5, 5, h - 7, "#60a5fa"); px(w - 7, 5, 5, h - 7, "#60a5fa");
  } else if (m.id === "mesa") {
    px(1, 0, w - 2, h - 4, "#451a03"); px(2, 2, w - 4, h - 7, "#b45309");
    px(4, 4, w - 8, h - 11, "#f59e0b"); px(6, 5, w - 12, 3, "#fef08a");
    px(4, h - 5, 4, 5, "#78350f"); px(w - 8, h - 5, 4, 5, "#78350f");
    px(9, 7, 7, 5, "#38bdf8"); px(w - 15, 8, 4, 4, "#ffffff");
  } else if (m.id === "tv") {
    px(1, 0, w - 2, h - 4, "#1e293b"); px(2, 2, w - 4, h - 8, "#334155");
    px(4, 4, w - 8, h - 12, "#0ea5e9"); px(6, 6, 12, 3, "#bae6fd");
    px(Math.floor(w / 2) - 5, h - 4, 10, 4, "#475569");
  } else if (m.id === "planta") {
    px(5, h - 12, w - 10, 12, "#7c2d12"); px(6, h - 11, w - 12, 10, "#c2410c");
    px(4, h - 13, w - 8, 3, "#ea580c"); px(3, 4, w - 6, h - 16, "#14532d");
    px(5, 2, w - 10, h - 16, "#16a34a"); px(7, 0, w - 14, h - 19, "#86efac");
  } else if (m.id === "librero") {
    px(1, 0, w - 2, h, "#451a03"); px(2, 2, w - 4, h - 4, "#92400e");
    px(4, 4, w - 8, Math.floor(h / 2) - 5, "#451a03");
    px(4, Math.floor(h / 2) + 1, w - 8, Math.floor(h / 2) - 5, "#451a03");
    const cols = Array.of("#fb7185", "#38bdf8", "#fde047", "#4ade80", "#c084fc");
    cols.forEach((c, i) => {
      if (6 + i * 6 < w - 8) {
        px(6 + i * 6, 5, 4, Math.floor(h / 2) - 6, c);
        px(6 + i * 6, Math.floor(h / 2) + 2, 4, Math.floor(h / 2) - 6, cols.at((i + 2) % 5));
      }
    });
  } else if (m.id === "piano") {
    px(1, 0, w - 2, h, "#291d12"); px(2, 2, w - 4, h - 4, "#78350f");
    px(4, 4, w - 8, 8, "#b45309"); px(3, h - 11, w - 6, 8, "#f8fafc");
    for (let tx = 6; tx < w - 8; tx += 5) px(tx, h - 11, 2, 4, "#334155");
  }
}

function drawComidaDetallada(ctx, tipo, x, y) {
  const px = (rx, ry, rw, rh, col) => { ctx.fillStyle = col; ctx.fillRect(x + rx, y + ry, rw, rh); };
  if (tipo === 1) {
    px(1, 0, 6, 2, "#f8fafc"); px(0, 1, 8, 1, "#cbd5e1");
    px(1, 2, 6, 7, "#ffffff"); px(1, 4, 6, 3, "#15803d"); px(3, 5, 2, 1, "#bbf7d0");
  } else if (tipo === 2) {
    px(2, 3, 4, 3, "#d97706"); px(3, 6, 2, 3, "#92400e");
    px(1, -1, 6, 4, "#f472b6"); px(2, -2, 4, 1, "#fbcfe8");
    px(3, -3, 2, 1, "#dc2626"); px(2, 0, 1, 1, "#fde047"); px(5, 1, 1, 1, "#38bdf8");
  } else if (tipo === 3) {
    px(3, 2, 2, 7, "#15803d"); px(1, 4, 2, 2, "#22c55e"); px(5, 5, 2, 2, "#22c55e");
    px(1, -2, 6, 4, "#f43f5e"); px(2, -3, 4, 6, "#fb7185"); px(3, -1, 2, 2, "#fde047");
  } else if (tipo === 4) {
    px(1, 1, 8, 5, "#92400e"); px(2, 0, 6, 5, "#d97706");
    px(3, 1, 4, 3, "#fbbf24"); px(4, 1, 2, 2, "#fef08a");
    px(3, 0, 1, 5, "#78350f"); px(6, 0, 1, 5, "#78350f");
  } else if (tipo === 5) {
    px(1, -2, 6, 9, "#991b1b"); px(1, -1, 6, 7, "#dc2626");
    px(2, -2, 4, 1, "#e2e8f0"); px(2, 6, 4, 1, "#cbd5e1");
    px(1, 2, 6, 1, "#ffffff"); px(2, 1, 2, 1, "#ffffff");
  } else if (tipo === 6) {
    px(1, -2, 6, 9, "#1e3a8a"); px(1, -1, 6, 7, "#0284c7");
    px(2, -2, 4, 1, "#e2e8f0"); px(2, 6, 4, 1, "#cbd5e1");
    px(3, 1, 2, 1, "#ef4444"); px(3, 2, 2, 1, "#ffffff"); px(3, 3, 2, 1, "#1d4ed8");
  }
}

function drawInteriorTiendaHD(ctx, loc) {
  const px = (x, y, w, h, col) => { ctx.fillStyle = col; ctx.fillRect(x, y, w, h); };
  px(140, 70, 488, 75, loc.paredIn); px(140, 130, 488, 15, "#78350f");
  Array.of(175, 545).forEach(vx => {
    px(vx, 84, 52, 40, "#451a03"); px(vx + 3, 87, 46, 34, "#bae6fd");
    px(vx + 6, 90, 16, 12, "#e0f2fe"); px(vx + 25, 87, 2, 34, "#451a03"); px(vx + 3, 103, 46, 2, "#451a03");
  });
  px(140, 145, 488, 230, loc.pisoIn);
  for (let fy = 145; fy < 375; fy += 24) {
    for (let fx = 140; fx < 628; fx += 32) {
      if (((fx + fy) / 8) % 2 === 0) px(fx, fy, 32, 24, "rgba(255,255,255,0.06)");
      px(fx, fy, 32, 1, "rgba(0,0,0,0.14)");
    }
  }
  px(320, 294, 128, 46, "rgba(255,255,255,0.18)"); px(324, 298, 120, 38, loc.cartelBg);
  Array.of(162, 502).forEach(sx => {
    px(sx, 114, 104, 54, "#1e293b"); px(sx + 4, 118, 96, 20, "#0f172a"); px(sx + 4, 142, 96, 20, "#0f172a");
    const tipoItem = loc.id === "pepsi" ? 6 : loc.id === "cocacola" ? 5 : loc.id === "starbucks" ? 1 : loc.id === "floreria" ? 3 : 4;
    for (let i = 0; i < 6; i++) { drawComidaDetallada(ctx, tipoItem, sx + 10 + i * 15, 124); drawComidaDetallada(ctx, tipoItem, sx + 10 + i * 15, 148); }
  });
  px(155, 195, 58, 125, "#451a03"); px(158, 198, 52, 119, "#92400e"); px(162, 204, 44, 48, "#e0f2fe"); px(162, 260, 44, 48, "#e0f2fe");
  const tipoVit = loc.id === "pepsi" ? 6 : loc.id === "cocacola" ? 5 : loc.id === "starbucks" ? 1 : 4;
  Array.of(215, 238, 270, 292).forEach(vy => { drawComidaDetallada(ctx, tipoVit, 168, vy); drawComidaDetallada(ctx, tipoVit, 188, vy); });
  Array.of(212, 286).forEach(my => {
    px(524, my + 8, 16, 18, "#451a03"); px(526, my + 10, 12, 14, "#dc2626");
    px(594, my + 8, 16, 18, "#451a03"); px(596, my + 10, 12, 14, "#dc2626");
    px(542, my, 50, 34, "#451a03"); px(544, my + 2, 46, 28, "#f59e0b"); px(548, my + 5, 38, 20, "#fffbeb");
    drawComidaDetallada(ctx, tipoVit, 554, my + 10); drawComidaDetallada(ctx, 4, 572, my + 11);
  });
  px(286, 212, 196, 30, "#451a03"); px(289, 214, 190, 10, "#f59e0b"); px(289, 224, 190, 16, "#92400e");
  px(304, 196, 28, 18, "#1e293b"); px(308, 199, 20, 8, "#4ade80");
  px(420, 196, 48, 18, "#bae6fd"); drawComidaDetallada(ctx, tipoVit, 426, 202); drawComidaDetallada(ctx, tipoVit, 448, 202);
  Array.of(156, 594).forEach(pxX => { px(pxX, 340, 18, 16, "#b45309"); px(pxX - 2, 324, 22, 18, "#16a34a"); px(pxX + 2, 318, 14, 10, "#4ade80"); });
  ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2; ctx.strokeRect(140, 70, 488, 305);
  px(254, 80, 260, 28, loc.cartelBg); ctx.fillStyle = loc.cartelTxt; ctx.font = "bold 14px monospace"; ctx.fillText(loc.tit, 384 - loc.tit.length * 4.2, 99);
  px(350, 342, 68, 30, "#dc2626"); ctx.fillStyle = "#fef08a"; ctx.font = "bold 9px monospace"; ctx.fillText("SALIDA ↓", 360, 360);
}
