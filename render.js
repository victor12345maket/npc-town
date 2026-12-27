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
  if (loc.id.startsWith("casa")) {
    px(140, 70, 488, 75, loc.paredIn); px(140, 132, 488, 13, "#78350f");
    px(140, 145, 488, 230, loc.pisoIn);
    for (let py = 160; py < 370; py += 16) px(140, py, 488, 2, "rgba(0,0,0,0.12)");
    Array.of(195, 525).forEach(vx => { px(vx, 84, 50, 38, "#451a03"); px(vx + 3, 87, 44, 32, "#bae6fd"); px(vx + 24, 87, 2, 32, "#451a03"); });
    drawMuebleCasa(ctx, { id: "alfombra", x: 384, y: 275, rot: 0 });
    drawMuebleCasa(ctx, { id: "cama", x: 195, y: 205, rot: 0 });
    drawMuebleCasa(ctx, { id: "librero", x: 270, y: 165, rot: 0 });
    drawMuebleCasa(ctx, { id: "librero", x: 498, y: 165, rot: 0 });
    drawMuebleCasa(ctx, { id: "sofa", x: 565, y: 230, rot: 1 });
    drawMuebleCasa(ctx, { id: "mesa", x: 515, y: 245, rot: 0 });
    drawMuebleCasa(ctx, { id: "planta", x: 168, y: 335, rot: 0 });
    drawMuebleCasa(ctx, { id: "planta", x: 600, y: 335, rot: 0 });
    ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2; ctx.strokeRect(140, 70, 488, 305);
    px(254, 80, 260, 28, loc.cartelBg); ctx.fillStyle = loc.cartelTxt; ctx.font = "bold 14px monospace"; ctx.fillText(loc.tit, 384 - loc.tit.length * 4.2, 99);
    px(350, 342, 68, 30, "#dc2626"); ctx.fillStyle = "#fef08a"; ctx.font = "bold 9px monospace"; ctx.fillText("SALIDA ↓", 360, 360);
    return;
  }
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
function drawEdificioHD(ctx, e, sx, sy) {
  const hw = e.w / 2;
  const px = (rx, ry, rw, rh, col) => { ctx.fillStyle = col; ctx.fillRect(sx + rx, sy + ry, rw, rh); };
  px(-hw - 2, -6, e.w + 4, 10, "rgba(30, 27, 75, 0.22)");
  px(-hw, -e.h, e.w, e.h, "#451a03");
  px(-hw + 2, -e.h + 46, e.w - 4, e.h - 48, e.esCasa || e.id.startsWith("casa") ? "#d97706" : "#b85d43");
  for (let ly = -e.h + 52; ly < -6; ly += 8) {
    px(-hw + 3, ly, e.w - 6, 2, e.esCasa || e.id.startsWith("casa") ? "#b45309" : "#964631");
    for (let lx = -hw + 8 + ((ly / 8) % 2) * 12; lx < hw - 10; lx += 24) {
      px(lx, ly + 2, 2, 6, "#964631"); px(lx + 4, ly + 3, 6, 3, "#cf7257");
    }
  }
  px(-hw + 2, -e.h + 2, e.w - 4, 44, e.cartelBg);
  px(-hw + 4, -e.h + 4, e.w - 8, 16, "rgba(255,255,255,0.22)");
  px(-hw, -e.h + 44, e.w, 4, "#451a03");
  const drawVent = (vx, vy, flores) => {
    px(vx - 11, vy - 11, 22, 22, "#451a03"); px(vx - 10, vy - 10, 20, 20, "#fffbeb");
    px(vx - 8, vy - 8, 16, 16, "#2c4c6e"); px(vx - 7, vy - 7, 8, 6, "#7dd3fc");
    px(vx - 1, vy - 8, 2, 16, "#fffbeb"); px(vx - 8, vy - 1, 16, 2, "#fffbeb");
    if (flores) {
      px(vx - 11, vy + 10, 22, 5, "#92400e"); px(vx - 9, vy + 8, 18, 3, "#16a34a");
      px(vx - 7, vy + 7, 3, 3, "#fb7185"); px(vx + 3, vy + 7, 3, 3, "#fde047");
    }
  };
  Array.of(-50, 0, 50).forEach(ox => drawVent(ox, -e.h + 26, false));
  Array.of(-50, 0, 50).forEach(ox => drawVent(ox, -e.h + 82, true));
  drawVent(-54, -26, true); drawVent(54, -26, true);
  for (let tx = -42; tx < 42; tx += 12) { px(tx, -48, 6, 8, e.cartelBg); px(tx + 6, -48, 6, 8, "#fffbeb"); }
  px(-18, -42, 36, 42, "#451a03"); px(-16, -40, 32, 40, "#92400e");
  px(-12, -36, 24, 34, "#bae6fd"); px(-1, -36, 2, 34, "#92400e");
  px(-16, 2, 32, 10, "#be123c"); px(-14, 3, 28, 8, "#f43f5e");
  px(hw - 16, -18, 4, 18, "#451a03"); px(hw - 20, -26, 12, 9, "#1d4ed8"); px(hw - 11, -28, 2, 4, "#ef4444");
  px(-70, -72, 140, 22, "#1e1b4b"); px(-68, -70, 136, 18, e.cartelBg);
  ctx.strokeStyle = "#fef3c7"; ctx.lineWidth = 1; ctx.strokeRect(sx - 68, sy - 70, 136, 18);
  ctx.fillStyle = e.cartelTxt; ctx.font = "bold 10px monospace"; ctx.fillText(e.tit, sx - e.tit.length * 3, sy - 57);
}

function drawDecoracionMundo(ctx, tipo, sx, sy, extra) {
  const px = (rx, ry, rw, rh, col) => { ctx.fillStyle = col; ctx.fillRect(sx + rx, sy + ry, rw, rh); };
  if (tipo === "arbol") {
    px(-22, -4, 44, 8, "rgba(20, 83, 45, 0.28)"); px(-7, -28, 14, 28, "#451a03");
    px(-5, -27, 10, 26, "#92400e"); px(-2, -27, 4, 26, "#b45309");
    const cB = extra ? "#831843" : "#14532d", cD = extra ? "#be185d" : "#15803d";
    const cM = extra ? "#f472b6" : "#22c55e", cL = extra ? "#fbcfe8" : "#bbf7d0";
    px(-28, -58, 56, 32, cB); px(-20, -70, 40, 14, cB);
    px(-26, -57, 52, 28, cD); px(-22, -64, 44, 24, cM); px(-16, -69, 32, 12, cL);
  } else if (tipo === "banca") {
    px(-24, -12, 48, 13, "#451a03"); px(-22, -11, 44, 5, "#f59e0b");
    px(-22, -5, 44, 4, "#d97706"); px(-20, -1, 4, 3, "#475569"); px(16, -1, 4, 3, "#475569");
  } else if (tipo === "poste") {
    px(-4, -58, 8, 58, "#451a03"); px(-20, -50, 40, 6, "#451a03");
    px(-3, -57, 6, 56, "#92400e"); px(-19, -49, 38, 4, "#b45309");
    px(8, -42, 16, 18, "#7f1d1d"); px(9, -41, 14, 16, "#ef4444"); px(12, -38, 8, 10, "#fecaca");
  } else if (tipo === "gato") {
    const d = extra >= 0 ? 1 : -1;
    px(-1, -4, 2, 4, "#334155"); px(2, -4, 2, 4, "#334155");
    px(-5, -11, 11, 8, "#334155"); px(-4, -10, 9, 6, "#475569");
    px(-2, -8, 2, 2, "#cbd5e1"); px(1, -7, 2, 2, "#cbd5e1");
    px(-3, -11, 7, 3, "#dc2626"); px(d > 0 ? 1 : -5, -15, 7, 6, "#3b82f6");
    px(d > 0 ? 7 : -9, -13, 4, 2, "#f87171"); px(d > 0 ? -11 : 5, -14, 6, 3, "#1e293b");
  }
}

function drawFondoMundoHD(ctx, W, H, cx, cy, fuentes) {
  ctx.fillStyle = "#5a8f3d"; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#76ab48"; ctx.fillRect(Math.round(280 - cx), Math.round(390 - cy), 2160, 1250);
  for (let gx = Math.floor(cx / 32) * 32; gx < cx + W; gx += 32) {
    for (let gy = Math.floor(cy / 32) * 32; gy < cy + H; gy += 32) {
      const h = (gx * 7 + gy * 13) % 11;
      if (h === 0) {
        ctx.fillStyle = "#5a8f3d"; ctx.fillRect(Math.round(gx - cx + 6), Math.round(gy - cy + 8), 6, 2);
        ctx.fillStyle = "#a3d96c"; ctx.fillRect(Math.round(gx - cx + 8), Math.round(gy - cy + 6), 2, 2);
      } else if (h === 3) {
        ctx.fillStyle = "#fef08a"; ctx.fillRect(Math.round(gx - cx + 18), Math.round(gy - cy + 20), 3, 3);
        ctx.fillStyle = "#fda4af"; ctx.fillRect(Math.round(gx - cx + 22), Math.round(gy - cy + 16), 3, 3);
      }
    }
  }
  ctx.fillStyle = "#cbbba8";
  ctx.beginPath(); ctx.ellipse(Math.round(1320 - cx), Math.round(610 - cy), 224, 114, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(Math.round(1020 - cx), Math.round(1265 - cy), 164, 94, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#f5efe6";
  ctx.beginPath(); ctx.ellipse(Math.round(1320 - cx), Math.round(610 - cy), 218, 108, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(Math.round(1020 - cx), Math.round(1265 - cy), 158, 88, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#cbbba8"; ctx.fillRect(Math.round(1282 - cx), Math.round(450 - cy), 76, 1120);
  ctx.fillStyle = "#efe6d8"; ctx.fillRect(Math.round(1285 - cx), Math.round(450 - cy), 70, 1120);
  const yAcera = Math.round(890 - cy);
  ctx.fillStyle = "#d4b48c"; ctx.fillRect(Math.round(300 - cx), yAcera, 2120, 58);
  ctx.fillStyle = "#9c7a54"; ctx.fillRect(Math.round(300 - cx), yAcera + 56, 2120, 6);
  ctx.fillStyle = "#474350"; ctx.fillRect(Math.round(300 - cx), yAcera + 62, 2120, 88);
  ctx.fillStyle = "#fde047";
  for (let rx = Math.floor(cx / 64) * 64; rx < cx + W; rx += 64) ctx.fillRect(Math.round(rx - cx), yAcera + 104, 30, 3);
  ctx.fillStyle = "#d4b48c"; ctx.fillRect(Math.round(300 - cx), yAcera + 150, 2120, 32);

  const animAgua = Math.floor(Date.now() / 180) % 2;
  fuentes.forEach(f => {
    const sx = Math.round(f.x - cx), sy = Math.round(f.y - cy);
    if (sx < -80 || sx > W + 80 || sy < -80 || sy > H + 80) return;
    ctx.fillStyle = "rgba(30, 27, 75, 0.25)";
    ctx.beginPath(); ctx.ellipse(sx, sy + 4, f.r + 9, (f.r + 9) * 0.72, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#475569";
    ctx.beginPath(); ctx.ellipse(sx, sy, f.r + 7, (f.r + 7) * 0.72, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#94a3b8";
    ctx.beginPath(); ctx.ellipse(sx, sy - 1, f.r + 5, (f.r + 5) * 0.7, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#0284c7";
    ctx.beginPath(); ctx.ellipse(sx, sy, f.r, f.r * 0.68, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#38bdf8";
    ctx.beginPath(); ctx.ellipse(sx, sy + 1, f.r * 0.76, f.r * 0.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#e0f2fe"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.ellipse(sx, sy + 2, f.r * (animAgua ? 0.55 : 0.42), f.r * (animAgua ? 0.34 : 0.25), 0, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = "#64748b"; ctx.fillRect(sx - 8, sy - 8, 16, 10);
    ctx.fillStyle = "#cbd5e1"; ctx.fillRect(sx - 12, sy - 10, 24, 4);
    ctx.fillStyle = "#94a3b8"; ctx.fillRect(sx - 5, sy - 22, 10, 12);
    ctx.fillStyle = "#f1f5f9"; ctx.fillRect(sx - 8, sy - 24, 16, 4);
    ctx.fillStyle = "#bae6fd";
    ctx.fillRect(sx - 2, sy - 31 - animAgua * 2, 4, 7);
    ctx.fillRect(sx - 10, sy - 21 + animAgua * 2, 2, 11);
    ctx.fillRect(sx + 8, sy - 21 + (1 - animAgua) * 2, 2, 11);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(sx - 11, sy - 10, 4, 2);
    ctx.fillRect(sx + 7, sy - 10, 4, 2);
  });
}

function dividirLineasChat(texto, maxChars) {
  const palabras = texto.split(" ");
  const lineas = Array.of();
  let actual = "";
  palabras.forEach(p => {
    if ((actual + " " + p).trim().length <= maxChars) actual = (actual + " " + p).trim();
    else { if (actual) lineas.push(actual); actual = p; }
  });
  if (actual) lineas.push(actual);
  return lineas.slice(0, 3);
}

function drawHumano64(ctx, sx, sy, sySuelo, z, dir, wph, avObj, nom, chatTxt, pose, cara, item, esBot, escala, comiendo) {
  ctx.save();
  ctx.translate(sx, sy);
  if (escala !== 1) ctx.scale(escala, escala);
  if (escala === 1) {
    ctx.fillStyle = "rgba(30, 27, 75, 0.24)";
    ctx.beginPath(); ctx.ellipse(0, Math.round(sySuelo - sy), 13, 4.5, 0, 0, Math.PI * 2); ctx.fill();
  }
  const piel = pal.piel.at(avObj.piel), pelo = pal.peloCol.at(avObj.peloCol), estPelo = avObj.peloEst;
  const cOjos = pal.ojos.at(avObj.ojos), ropa = pal.ropa.at(avObj.ropa), cPant = pal.pant.at(avObj.pant), accId = avObj.acc;
  const px = (x, y, w, h, col) => { ctx.fillStyle = col; ctx.fillRect(x, y, w, h); };
  if (pose === 2) {
    px(-24, -13, 48, 13, "#451a03"); px(-22, -11, 15, 9, cPant); px(-7, -11, 16, 9, ropa.base);
    px(9, -17, 15, 15, "#451a03"); px(11, -15, 11, 11, piel.base); px(11, -17, 11, 5, pelo.base);
  } else {
    const bob = (z > 0 || pose === 1) ? 0 : Math.round(Math.abs(Math.sin(wph)) * 2);
    const paso = (z > 0 || pose === 1) ? 0 : Math.round(Math.sin(wph) * 4);
    const so = pose === 1 ? 6 : 0, by = -bob + so;
    if (pose === 0) {
      px(-8, -15 + paso, 6, 15, "#334155"); px(-7, -15 + paso, 4, 10, cPant); px(-8, -5 + paso, 6, 3, "#475569"); px(-8, -2 + paso, 6, 2, "#f8fafc");
      px(2, -15 - paso, 6, 15, "#334155"); px(3, -15 - paso, 4, 10, cPant); px(2, -5 - paso, 6, 3, "#475569"); px(2, -2 - paso, 6, 2, "#f8fafc");
    } else {
      const lx = dir > 0 ? 4 : -15;
      px(lx, -7, 11, 7, "#334155"); px(lx + 1, -6, 6, 4, cPant); px(dir > 0 ? 11 : -15, -6, 4, 4, "#f8fafc");
    }
    px(-9, -31 + by, 18, 17, ropa.sombra); px(-10, -29 + by, 20, 13, ropa.sombra);
    px(-8, -30 + by, 16, 14, ropa.base); px(-7, -30 + by, 14, 2, ropa.luz);
    px(-8, -17 + by, 16, 2, "#451a03"); px(-3, -32 + by, 6, 3, piel.sombra); px(-2, -31 + by, 4, 3, "#ffffff");
    const sw = pose === 0 ? -paso : 0;
    px(-13, -29 + by + sw, 4, 13, ropa.sombra); px(-12, -28 + by + sw, 2, 6, ropa.base); px(-12, -22 + by + sw, 2, 5, piel.base);
    px(9, -29 + by - sw, 4, 13, ropa.sombra); px(10, -28 + by - sw, 2, 6, ropa.base); px(10, -22 + by - sw, 2, 5, piel.base);
    px(-9, -55 + by, 18, 22, piel.sombra); px(-11, -53 + by, 22, 18, piel.sombra); px(-12, -50 + by, 24, 12, piel.sombra);
    px(-8, -54 + by, 16, 20, piel.base); px(-10, -52 + by, 20, 16, piel.base); px(-11, -49 + by, 22, 10, piel.base); px(-6, -54 + by, 12, 2, piel.luz);
    const ex = dir > 0 ? 2 : -7, ex2 = dir > 0 ? -6 : 3;
    if (cara === 4) { px(ex, -42 + by, 5, 2, "#451a03"); px(ex2, -42 + by, 4, 2, "#451a03"); }
    else {
      px(ex, -46 + by, 5, 6, "#1e1b4b"); px(ex, -45 + by, 5, 4, cOjos); px(ex + (dir > 0 ? 2 : 1), -46 + by, 2, 2, "#ffffff");
      px(ex2, -46 + by, 4, 6, "#1e1b4b"); px(ex2, -45 + by, 4, 4, cOjos); px(ex2 + 1, -46 + by, 2, 2, "#ffffff");
      const mx = dir > 0 ? -2 : -4;
      if (comiendo || (chatTxt && Math.floor(wph * 3) % 2 === 0)) {
        px(mx, -38 + by, 6, 4, "#9f1239"); px(mx + 1, -36 + by, 4, 2, "#fda4af");
      } else {
        px(mx, -38 + by, 6, 2, "#be123c"); px(mx, -39 + by, 1, 1, "#be123c"); px(mx + 5, -39 + by, 1, 1, "#be123c");
      }
    }
    px(-10, -58 + by, 20, 7, pelo.sombra); px(-12, -55 + by, 24, 6, pelo.sombra);
    px(-9, -57 + by, 18, 6, pelo.base); px(-11, -54 + by, 22, 5, pelo.base); px(-7, -56 + by, 14, 2, pelo.luz);
    px(-12, -50 + by, 3, 10, pelo.sombra); px(9, -50 + by, 3, 10, pelo.sombra);
    if (estPelo === 1) { px(-14, -46 + by, 3, 18, pelo.base); px(11, -46 + by, 3, 18, pelo.base); }
    else if (estPelo === 2) { px(-6, -49 + by, 4, 4, pelo.base); px(1, -49 + by, 4, 4, pelo.base); }
    else if (estPelo === 3) { const cxP = dir > 0 ? -16 : 10; px(cxP, -51 + by, 6, 15, pelo.base); px(cxP + 2, -49 + by, 2, 9, pelo.luz); }
    else if (estPelo === 4) { px(-8, -62 + by, 3, 4, pelo.base); px(-1, -64 + by, 4, 6, pelo.base); px(6, -62 + by, 3, 4, pelo.base); }
    if (accId === 1) { px(-11, -59 + by, 22, 5, "#1e293b"); px(dir > 0 ? 3 : -14, -55 + by, 11, 3, "#334155"); }
    else if (accId === 2) {
      const lx1 = dir > 0 ? 2 : -8, lx2 = dir > 0 ? -7 : 3;
      px(lx1, -46 + by, 6, 5, "#09090b"); px(lx1 + 1, -45 + by, 4, 3, "#18181b"); px(lx1 + 1, -45 + by, 1, 1, "#71717a");
      px(lx2, -46 + by, 5, 5, "#09090b"); px(lx2 + 1, -45 + by, 3, 3, "#18181b"); px(lx2 + 1, -45 + by, 1, 1, "#71717a");
      px(-2, -45 + by, 4, 1, "#09090b");
    } else if (accId === 3) { px(-14, -49 + by, 3, 8, "#38bdf8"); px(11, -49 + by, 3, 8, "#38bdf8"); px(-10, -59 + by, 20, 2, "#0284c7"); }
    else if (accId === 4) { px(-8, -63 + by, 16, 5, "#facc15"); px(-8, -65 + by, 2, 2, "#fef08a"); px(-1, -65 + by, 2, 2, "#fef08a"); px(6, -65 + by, 2, 2, "#fef08a"); }
    if (item > 0) {
      const ix = comiendo ? (dir > 0 ? 1 : -9) : (dir > 0 ? 10 : -17);
      const iyItem = comiendo ? -38 + by : -28 + by;
      drawComidaDetallada(ctx, item, ix, iyItem);
    }
  }
  ctx.restore();
  if (escala === 1) {
    const offY = pose === 2 ? 26 : (pose === 1 ? 60 : 66);
    ctx.font = "bold 9px monospace";
    const nw = Math.max(66, Math.round(ctx.measureText(nom).width + 14));
    ctx.fillStyle = esBot ? "rgba(30,27,75,0.85)" : "rgba(41,29,18,0.88)";
    ctx.fillRect(sx - Math.floor(nw / 2), sy - offY, nw, 12);
    ctx.fillStyle = esBot ? "#7dd3fc" : "#fef08a";
    ctx.fillText(nom, sx - Math.floor(nw / 2) + 7, sy - offY + 9);
    if (chatTxt) {
      ctx.font = "9px monospace";
      const lineas = dividirLineasChat(chatTxt, 32);
      let maxAncho = 0;
      lineas.forEach(l => { maxAncho = Math.max(maxAncho, ctx.measureText(l).width); });
      const bw = Math.round(maxAncho + 20), bh = lineas.length * 12 + 8;
      const bx = sx - Math.floor(bw / 2), byBox = sy - offY - bh - 5;
      ctx.fillStyle = "#fffbeb"; ctx.fillRect(bx, byBox, bw, bh);
      ctx.strokeStyle = "#78350f"; ctx.strokeRect(bx, byBox, bw, bh);
      ctx.fillStyle = "#451a03";
      lineas.forEach((l, i) => ctx.fillText(l, bx + 10, byBox + 13 + i * 12));
    }
  }
}
function drawMascota(ctx, tipo, sx, sy, dir, walk) {
  if (!tipo) return;
  const px = (rx, ry, rw, rh, col) => { ctx.fillStyle = col; ctx.fillRect(sx + rx, sy + ry, rw, rh); };
  const paso = Math.round(Math.sin(walk * 1.4) * 2);
  ctx.fillStyle = "rgba(30, 27, 75, 0.24)";
  ctx.beginPath(); ctx.ellipse(sx, sy, 8, 3, 0, 0, Math.PI * 2); ctx.fill();

  if (tipo === 1) {
    // Perrito Toby dorado con orejitas caídas y collar rojo
    px(-5, -4 + paso, 3, 4, "#92400e"); px(3, -4 - paso, 3, 4, "#92400e");
    px(-6, -11, 13, 8, "#d97706"); px(-5, -10, 11, 6, "#f59e0b");
    px(dir > 0 ? 3 : -7, -11, 4, 3, "#dc2626"); // Collar
    const hx = dir > 0 ? 2 : -9;
    px(hx, -17, 8, 7, "#f59e0b"); px(hx + 1, -16, 6, 5, "#fbbf24");
    px(dir > 0 ? hx : hx + 5, -15, 3, 5, "#92400e"); // Oreja caída
    px(dir > 0 ? hx + 6 : hx + 1, -15, 2, 2, "#1e1b4b"); // Ojo
    px(dir > 0 ? hx + 7 : hx, -13, 2, 2, "#1e1b4b"); // Nariz
    px(dir > 0 ? -9 : 7, -13 - paso, 3, 2, "#fbbf24"); // Colita moviéndose
  } else if (tipo === 2) {
    // Gatito Michi blanco/gris con orejas puntiagudas y naricita rosa
    px(-5, -4 + paso, 2, 4, "#64748b"); px(3, -4 - paso, 2, 4, "#64748b");
    px(-5, -10, 11, 7, "#cbd5e1"); px(-4, -9, 9, 5, "#f8fafc");
    const hx = dir > 0 ? 2 : -8;
    px(hx, -16, 7, 6, "#f8fafc");
    px(hx, -18, 2, 2, "#94a3b8"); px(hx + 5, -18, 2, 2, "#94a3b8"); // Orejitas
    px(dir > 0 ? hx + 5 : hx + 1, -14, 1, 2, "#0284c7"); // Ojo azul
    px(dir > 0 ? hx + 6 : hx, -13, 1, 1, "#f472b6"); // Nariz rosa
    px(dir > 0 ? -9 : 6, -14 + paso, 4, 2, "#94a3b8"); // Cola curva
  } else if (tipo === 3) {
    // Dragón Bebé esmeralda con alitas, crestas doradas y llamita
    px(-5, -4 + paso, 3, 4, "#065f46"); px(3, -4 - paso, 3, 4, "#065f46");
    px(-6, -12, 13, 9, "#059669"); px(-5, -11, 11, 7, "#10b981");
    px(-2, -15 - paso, 5, 4, "#6ee7b7"); // Alita
    const hx = dir > 0 ? 3 : -10;
    px(hx, -18, 8, 7, "#10b981"); px(hx + 2, -20, 3, 2, "#facc15"); // Cresta dorada
    px(dir > 0 ? hx + 6 : hx + 1, -16, 2, 2, "#fef08a"); // Ojo brillante
    px(dir > 0 ? -10 : 7, -11, 4, 3, "#059669"); // Cola dragón
    if (paso !== 0) px(dir > 0 ? hx + 8 : hx - 3, -14, 3, 2, "#f97316"); // Chispita de fuego
  }
}
