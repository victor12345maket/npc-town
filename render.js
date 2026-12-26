// render.js — Estilo Artisan Pixel Art (Contornos coloreados, Hue-Shifting y Dithering)

function drawMuebleCasa(ctx, m) {
  const info = catalogoMuebles.find(c => c.id === m.id) || catalogoMuebles.at(0);
  const w = m.rot % 2 === 1 ? info.h : info.w;
  const h = m.rot % 2 === 1 ? info.w : info.h;
  const x = Math.round(m.x - w / 2), y = Math.round(m.y - h / 2);
  const px = (rx, ry, rw, rh, col) => { ctx.fillStyle = col; ctx.fillRect(x + rx, y + ry, rw, rh); };

  // Sombra ambiental púrpura-azulada suave (sin negro puro)
  ctx.fillStyle = "rgba(30, 27, 75, 0.26)";
  ctx.fillRect(x - 1, y + 3, w + 2, h);

  if (m.id === "alfombra") {
    px(1, 0, w - 2, h, "#701a75");
    px(0, 1, w, h - 2, "#701a75");
    px(2, 2, w - 4, h - 4, "#be185d");
    px(5, 5, w - 10, h - 10, "#f472b6");
    px(8, 8, w - 16, h - 16, "#fbcfe8");
    for (let fy = 4; fy < h - 4; fy += 4) {
      px(-2, fy, 2, 2, "#fde68a");
      px(w, fy, 2, 2, "#fde68a");
    }
  } else if (m.id === "cama") {
    px(1, 0, w - 2, h, "#451a03");
    px(0, 1, w, h - 2, "#451a03");
    px(2, 2, w - 4, h - 4, "#92400e");
    px(4, 4, w - 8, h - 8, "#e11d48");
    px(4, 4, w - 8, 4, "#fda4af");
    px(4, h - 9, w - 8, 5, "#9f1239");
    px(15, 4, 4, h - 8, "#f1f5f9");
    px(5, 6, 9, h - 12, "#cbd5e1");
    px(6, 7, 7, h - 14, "#ffffff");
  } else if (m.id === "sofa") {
    px(1, 0, w - 2, h, "#1e1b4b");
    px(0, 1, w, h - 2, "#1e1b4b");
    px(2, 2, w - 4, h - 4, "#1d4ed8");
    px(4, 3, w - 8, 4, "#93c5fd");
    px(6, 8, w - 12, h - 11, "#3b82f6");
    px(Math.floor(w / 2) - 1, 8, 2, h - 11, "#1e3a8a");
    px(2, 5, 5, h - 7, "#60a5fa");
    px(w - 7, 5, 5, h - 7, "#60a5fa");
  } else if (m.id === "mesa") {
    px(1, 0, w - 2, h - 4, "#451a03");
    px(2, 2, w - 4, h - 7, "#b45309");
    px(4, 4, w - 8, h - 11, "#f59e0b");
    px(6, 5, w - 12, 3, "#fef08a");
    px(4, h - 5, 4, 5, "#78350f");
    px(w - 8, h - 5, 4, 5, "#78350f");
    px(9, 7, 7, 5, "#38bdf8");
    px(w - 15, 8, 4, 4, "#ffffff");
  } else if (m.id === "tv") {
    px(1, 0, w - 2, h - 4, "#1e293b");
    px(2, 2, w - 4, h - 8, "#334155");
    px(4, 4, w - 8, h - 12, "#0ea5e9");
    px(6, 6, 12, 3, "#bae6fd");
    px(Math.floor(w / 2) - 5, h - 4, 10, 4, "#475569");
  } else if (m.id === "planta") {
    px(5, h - 12, w - 10, 12, "#7c2d12");
    px(6, h - 11, w - 12, 10, "#c2410c");
    px(4, h - 13, w - 8, 3, "#ea580c");
    px(3, 4, w - 6, h - 16, "#14532d");
    px(5, 2, w - 10, h - 16, "#16a34a");
    px(7, 0, w - 14, h - 19, "#86efac");
  } else if (m.id === "librero") {
    px(1, 0, w - 2, h, "#451a03");
    px(2, 2, w - 4, h - 4, "#92400e");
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
    px(1, 0, w - 2, h, "#291d12");
    px(2, 2, w - 4, h - 4, "#78350f");
    px(4, 4, w - 8, 8, "#b45309");
    px(3, h - 11, w - 6, 8, "#f8fafc");
    for (let tx = 6; tx < w - 8; tx += 5) px(tx, h - 11, 2, 4, "#334155");
  }
}

function drawEdificioHD(ctx, e, sx, sy) {
  const hw = e.w / 2;
  const px = (rx, ry, rw, rh, col) => { ctx.fillStyle = col; ctx.fillRect(sx + rx, sy + ry, rw, rh); };

  // Contorno cálido oscuro (marrón cacao, sin negro puro) + sombra proyectada suave
  px(-hw - 2, -6, e.w + 4, 10, "rgba(30, 27, 75, 0.22)");
  px(-hw, -e.h, e.w, e.h, "#451a03");

  // Fachada de ladrillo cálido con textura moteada tipo acuarela pixel
  px(-hw + 2, -e.h + 46, e.w - 4, e.h - 48, e.esCasa ? "#d97706" : "#b85d43");
  for (let ly = -e.h + 52; ly < -6; ly += 8) {
    px(-hw + 3, ly, e.w - 6, 2, e.esCasa ? "#b45309" : "#964631");
    for (let lx = -hw + 8 + ((ly / 8) % 2) * 12; lx < hw - 10; lx += 24) {
      px(lx, ly + 2, 2, 6, e.esCasa ? "#b45309" : "#964631");
      px(lx + 4, ly + 3, 6, 3, e.esCasa ? "#f59e0b" : "#cf7257");
    }
  }

  // Tejado con tejas escalonadas y brillo superior
  px(-hw + 2, -e.h + 2, e.w - 4, 44, e.esCasa ? "#15803d" : "#7c2d12");
  px(-hw + 4, -e.h + 4, e.w - 8, 16, e.esCasa ? "#4ade80" : "#c2410c");
  for (let tx = -hw + 6; tx < hw - 8; tx += 12) {
    px(tx, -e.h + 22, 9, 18, e.esCasa ? "#166534" : "#9a3412");
    px(tx + 2, -e.h + 24, 5, 6, e.esCasa ? "#22c55e" : "#ea580c");
  }
  px(-hw, -e.h + 44, e.w, 4, "#451a03");

  // Ventanas con reflejo celeste degradado y macetas floridas
  const drawVent = (vx, vy, flores) => {
    px(vx - 11, vy - 11, 22, 22, "#451a03");
    px(vx - 10, vy - 10, 20, 20, "#fffbeb");
    px(vx - 8, vy - 8, 16, 16, "#2c4c6e");
    px(vx - 7, vy - 7, 8, 6, "#7dd3fc");
    px(vx - 6, vy - 6, 4, 3, "#e0f2fe");
    px(vx - 1, vy - 8, 2, 16, "#fffbeb");
    px(vx - 8, vy - 1, 16, 2, "#fffbeb");
    if (flores) {
      px(vx - 11, vy + 10, 22, 5, "#92400e");
      px(vx - 9, vy + 8, 18, 3, "#16a34a");
      px(vx - 7, vy + 7, 3, 3, "#fb7185");
      px(vx + 3, vy + 7, 3, 3, "#fde047");
    }
  };
  Array.of(-50, 0, 50).forEach(ox => drawVent(ox, -e.h + 26, false));
  Array.of(-50, 0, 50).forEach(ox => drawVent(ox, -e.h + 82, true));
  drawVent(-54, -26, true);
  drawVent(54, -26, true);

  // Toldo rayado con sombra inferior
  for (let tx = -42; tx < 42; tx += 12) {
    px(tx, -48, 6, 8, e.cartelBg);
    px(tx + 6, -48, 6, 8, "#fffbeb");
  }
  px(-42, -40, 84, 2, "rgba(30, 27, 75, 0.25)");

  // Puerta de madera cálida y felpudo
  px(-18, -42, 36, 42, "#451a03");
  px(-16, -40, 32, 40, "#92400e");
  px(-12, -36, 24, 34, "#bae6fd");
  px(-10, -34, 8, 12, "#e0f2fe");
  px(-1, -36, 2, 34, "#92400e");
  px(-12, -22, 24, 2, "#92400e");
  px(-16, 2, 32, 10, "#be123c");
  px(-14, 3, 28, 8, "#f43f5e");

  // Cartel con borde dorado suave
  px(-70, -72, 140, 22, "#1e1b4b");
  px(-68, -70, 136, 18, e.cartelBg);
  ctx.strokeStyle = "#fef3c7";
  ctx.lineWidth = 1;
  ctx.strokeRect(sx - 68, sy - 70, 136, 18);
  ctx.fillStyle = e.cartelTxt;
  ctx.font = "bold 10px monospace";
  ctx.fillText(e.tit, sx - e.tit.length * 3, sy - 57);
}

function drawDecoracionMundo(ctx, tipo, sx, sy, extra) {
  const px = (rx, ry, rw, rh, col) => { ctx.fillStyle = col; ctx.fillRect(sx + rx, sy + ry, rw, rh); };

  if (tipo === "arbol") {
    px(-22, -4, 44, 8, "rgba(20, 83, 45, 0.28)");
    px(-7, -28, 14, 28, "#451a03");
    px(-5, -27, 10, 26, "#92400e");
    px(-2, -27, 4, 26, "#b45309");
    // Follaje orgánico en 4 tonos (Hue-shifted)
    const cB = extra ? "#831843" : "#14532d";
    const cD = extra ? "#be185d" : "#15803d";
    const cM = extra ? "#f472b6" : "#22c55e";
    const cL = extra ? "#fbcfe8" : "#bbf7d0";
    px(-28, -58, 56, 32, cB);
    px(-20, -70, 40, 14, cB);
    px(-26, -57, 52, 28, cD);
    px(-22, -64, 44, 24, cM);
    px(-16, -69, 32, 12, cL);
    // Píxeles de hojas sueltas en los bordes para textura artesanal
    px(-30, -48, 3, 4, cD); px(27, -46, 3, 4, cD);
    px(-14, -72, 4, 3, cL); px(10, -71, 4, 3, cL);
  } else if (tipo === "banca") {
    px(-24, -12, 48, 13, "#451a03");
    px(-22, -11, 44, 5, "#f59e0b");
    px(-22, -5, 44, 4, "#d97706");
    px(-20, -1, 4, 3, "#475569");
    px(16, -1, 4, 3, "#475569");
  } else if (tipo === "poste") {
    px(-4, -58, 8, 58, "#451a03");
    px(-20, -50, 40, 6, "#451a03");
    px(-3, -57, 6, 56, "#92400e");
    px(-19, -49, 38, 4, "#b45309");
    px(8, -42, 16, 18, "#7f1d1d");
    px(9, -41, 14, 16, "#ef4444");
    px(12, -38, 8, 10, "#fecaca");
  } else if (tipo === "gato") {
    // Pajarito azul-rojizo inspirado en tu imagen de referencia
    const d = extra >= 0 ? 1 : -1;
    px(-1, -4, 2, 4, "#334155"); px(2, -4, 2, 4, "#334155");
    px(-5, -11, 11, 8, "#334155");     // Cuerpo pizarra
    px(-4, -10, 9, 6, "#475569");      // Plumaje pecho
    px(-2, -8, 2, 2, "#cbd5e1"); px(1, -7, 2, 2, "#cbd5e1"); // Motas claras
    px(-3, -11, 7, 3, "#dc2626");      // Franja rojiza en hombro
    px(d > 0 ? 1 : -5, -15, 7, 6, "#3b82f6"); // Cabeza azul brillante
    px(d > 0 ? 7 : -9, -13, 4, 2, "#f87171"); // Pico coral
    px(d > 0 ? -11 : 5, -14, 6, 3, "#1e293b"); // Colita levantada
  }
}

function drawFondoMundoHD(ctx, W, H, cx, cy, fuentes) {
  // Pradera con dithering orgánico en tonos verde salvia y lima cálido
  ctx.fillStyle = "#5a8f3d"; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#76ab48"; ctx.fillRect(Math.round(280 - cx), Math.round(390 - cy), 2160, 1250);

  for (let gx = Math.floor(cx / 32) * 32; gx < cx + W; gx += 32) {
    for (let gy = Math.floor(cy / 32) * 32; gy < cy + H; gy += 32) {
      const h = (gx * 7 + gy * 13) % 11;
      if (h === 0) {
        ctx.fillStyle = "#5a8f3d"; ctx.fillRect(Math.round(gx - cx + 6), Math.round(gy - cy + 8), 6, 2);
        ctx.fillStyle = "#a3d96c"; ctx.fillRect(Math.round(gx - cx + 8), Math.round(gy - cy + 6), 2, 2);
      } else if (h === 3) {
        ctx.fillStyle = "#fef08a"; ctx.fillRect(Math.round(gx - cx + 18), Math.round(gy - cy + 20), 2, 2);
        ctx.fillStyle = "#fda4af"; ctx.fillRect(Math.round(gx - cx + 22), Math.round(gy - cy + 16), 2, 2);
      }
    }
  }

  // Plazas de piedra cálida con borde sombreado
  ctx.fillStyle = "#cbbba8";
  ctx.beginPath(); ctx.ellipse(Math.round(1320 - cx), Math.round(610 - cy), 224, 114, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(Math.round(1020 - cx), Math.round(1265 - cy), 164, 94, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#f5efe6";
  ctx.beginPath(); ctx.ellipse(Math.round(1320 - cx), Math.round(610 - cy), 218, 108, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(Math.round(1020 - cx), Math.round(1265 - cy), 158, 88, 0, 0, Math.PI * 2); ctx.fill();

  ctx.fillStyle = "#cbbba8"; ctx.fillRect(Math.round(1282 - cx), Math.round(450 - cy), 76, 1060);
  ctx.fillStyle = "#efe6d8"; ctx.fillRect(Math.round(1285 - cx), Math.round(450 - cy), 70, 1060);

  // Acera de madera cálida + avenida con adoquines y línea central
  const yAcera = Math.round(890 - cy);
  ctx.fillStyle = "#d4b48c"; ctx.fillRect(Math.round(300 - cx), yAcera, 2120, 58);
  ctx.fillStyle = "#9c7a54"; ctx.fillRect(Math.round(300 - cx), yAcera + 56, 2120, 6);
  ctx.fillStyle = "#474350"; ctx.fillRect(Math.round(300 - cx), yAcera + 62, 2120, 88);
  ctx.fillStyle = "#fde047";
  for (let rx = Math.floor(cx / 64) * 64; rx < cx + W; rx += 64) ctx.fillRect(Math.round(rx - cx), yAcera + 104, 30, 3);
  ctx.fillStyle = "#d4b48c"; ctx.fillRect(Math.round(300 - cx), yAcera + 150, 2120, 32);

  // Fuentes con agua turquesa cristalina y reflejos
  fuentes.forEach(f => {
    const sx = Math.round(f.x - cx), sy = Math.round(f.y - cy);
    if (sx < -60 || sx > W + 60 || sy < -60 || sy > H + 60) return;
    ctx.fillStyle = "#64748b"; ctx.beginPath(); ctx.arc(sx, sy, f.r + 4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#0ea5e9"; ctx.beginPath(); ctx.arc(sx, sy, f.r, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#7dd3fc"; ctx.beginPath(); ctx.arc(sx - 5, sy - 5, f.r * 0.55, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#e0f2fe"; ctx.beginPath(); ctx.arc(sx - 8, sy - 8, f.r * 0.25, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#f8fafc"; ctx.fillRect(sx - 6, sy - 14, 12, 14);
  });
}

function drawHumano64(ctx, sx, sy, sySuelo, z, dir, wph, avObj, nom, chatTxt, pose, cara, item, esBot, escala) {
  ctx.save();
  ctx.translate(sx, sy);
  ctx.scale(2 * escala, 2 * escala);

  if (escala === 1) {
    ctx.fillStyle = "rgba(30, 27, 75, 0.26)";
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
    px(-14, -8, 28, 8, "#291d12"); px(-13, -7, 9, 6, cPant); px(-4, -7, 10, 6, ropa.base);
    px(-4, -3, 10, 2, ropa.sombra); px(5, -10, 9, 9, "#291d12"); px(6, -9, 7, 7, piel.base);
    px(6, -10, 7, 3, pelo.base); px(9, -6, 3, 1, "#291d12");
  } else {
    const bob = (z > 0 || pose === 1) ? 0 : Math.round(Math.abs(Math.sin(wph)) * 1);
    const paso = (z > 0 || pose === 1) ? 0 : Math.round(Math.sin(wph) * 2);
    const so = pose === 1 ? 3 : 0;
    const by = -bob + so;

    if (pose === 0) {
      px(-4, -7 + paso, 3, 7, "#291d12"); px(-3, -7 + paso, 2, 4, cPant); px(-4, -3 + paso, 3, 2, "#334155"); px(-4, -1 + paso, 3, 1, "#f8fafc");
      px(1, -7 - paso, 3, 7, "#291d12"); px(1, -7 - paso, 2, 4, cPant); px(1, -3 - paso, 3, 2, "#334155"); px(1, -1 + paso, 3, 1, "#f8fafc");
    } else {
      const lx = dir > 0 ? 2 : -8;
      px(lx, -4, 6, 4, "#291d12"); px(lx + 1, -3, 3, 2, cPant); px(dir > 0 ? 6 : -8, -3, 2, 2, "#f8fafc");
    }

    px(-6, -15 + by, 12, 9, "#291d12"); px(-5, -14 + by, 10, 7, ropa.base); px(-5, -14 + by, 10, 1, ropa.luz);
    px(-5, -9 + by, 10, 2, ropa.sombra); px(-1, -14 + by, 2, 2, "#ffffff"); px(-2, -16 + by, 4, 2, piel.sombra);

    const sw = pose === 0 ? -paso : 0;
    px(-7, -14 + by + sw, 2, 6, "#291d12"); px(-7, -13 + by + sw, 1, 3, ropa.sombra); px(-7, -10 + by + sw, 1, 2, piel.base);
    px(5, -14 + by - sw, 2, 6, "#291d12"); px(6, -13 + by - sw, 1, 3, ropa.sombra); px(6, -10 + by - sw, 1, 2, piel.base);

    px(-6, -27 + by, 12, 11, "#291d12"); px(-7, -25 + by, 14, 7, "#291d12");
    px(-5, -26 + by, 10, 9, piel.base); px(-6, -24 + by, 12, 5, piel.base);
    px(-4, -26 + by, 8, 1, piel.luz); px(-5, -18 + by, 10, 1, piel.sombra);

    const ex = dir > 0 ? 1 : -4, ex2 = dir > 0 ? -3 : 2;
    if (cara === 4) { px(ex, -21 + by, 3, 1, "#291d12"); px(ex2, -21 + by, 2, 1, "#291d12"); }
    else if (cara === 1) { px(ex, -22 + by, 3, 1, cOjos); px(ex2, -22 + by, 2, 1, cOjos); px(ex - 1, -20 + by, 2, 1, "#fb7185"); }
    else {
      px(ex, -23 + by, 3, 3, "#1e1b4b"); px(ex, -22 + by, 3, 2, cOjos); px(ex + (dir > 0 ? 1 : 0), -23 + by, 1, 1, "#ffffff");
      px(ex2, -23 + by, 2, 3, "#1e1b4b"); px(ex2, -22 + by, 2, 2, cOjos); px(ex2, -23 + by, 1, 1, "#ffffff");
      px(ex - 1, -19 + by, 2, 1, "#fda4af");
    }

    px(-6, -28 + by, 12, 4, pelo.base); px(-7, -26 + by, 14, 3, pelo.base);
    px(-4, -27 + by, 8, 1, pelo.luz); px(-7, -24 + by, 2, 5, pelo.sombra); px(5, -24 + by, 2, 5, pelo.sombra);

    if (estPelo === 1) { px(-8, -22 + by, 2, 9, pelo.base); px(6, -22 + by, 2, 9, pelo.base); }
    else if (estPelo === 2) { px(-3, -24 + by, 2, 2, pelo.base); px(1, -24 + by, 2, 2, pelo.base); }
    else if (estPelo === 3) { const cxP = dir > 0 ? -9 : 6; px(cxP, -25 + by, 3, 7, pelo.base); px(cxP + 1, -24 + by, 1, 4, pelo.luz); }
    else if (estPelo === 4) { px(-5, -30 + by, 2, 2, pelo.base); px(0, -31 + by, 2, 3, pelo.base); px(4, -30 + by, 2, 2, pelo.base); }

    if (accId === 1) { px(-6, -29 + by, 12, 3, "#1e293b"); px(dir > 0 ? 2 : -8, -27 + by, 6, 2, "#0f172a"); }
    else if (accId === 2) { px(-5, -22 + by, 10, 2, "#1e1b4b"); px(dir > 0 ? 0 : -4, -22 + by, 4, 2, "#38bdf8"); }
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
    px(sx - 38, sy - offY, 76, 11, esBot ? "rgba(30,27,75,0.85)" : "rgba(41,29,18,0.9)");
    ctx.fillStyle = esBot ? "#7dd3fc" : "#fef08a";
    ctx.font = "bold 8px monospace";
    ctx.fillText(nom, sx - 34, sy - offY + 8);

    if (chatTxt) {
      const bw = Math.min(350, chatTxt.length * 5.2 + 16);
      px(sx - bw / 2, sy - offY - 20, bw, 17, "#fffbeb");
      ctx.strokeStyle = "#78350f";
      ctx.strokeRect(sx - bw / 2, sy - offY - 20, bw, 17);
      ctx.fillStyle = "#451a03";
      ctx.font = "9px monospace";
      ctx.fillText(chatTxt, sx - bw / 2 + 7, sy - offY - 8);
    }
  }
}
