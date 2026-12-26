function drawMuebleCasa(ctx, m) {
  const info = catalogoMuebles.find(c => c.id === m.id) || catalogoMuebles.at(0);
  const w = m.rot % 2 === 1 ? info.h : info.w;
  const h = m.rot % 2 === 1 ? info.w : info.h;
  const x = Math.round(m.x - w / 2), y = Math.round(m.y - h / 2);
  const px = (rx, ry, rw, rh, col) => { ctx.fillStyle = col; ctx.fillRect(x + rx, y + ry, rw, rh); };

  // Sombra suave bajo el mueble
  ctx.fillStyle = "rgba(15, 23, 42, 0.35)";
  ctx.fillRect(x - 2, y + 3, w + 4, h);

  if (m.id === "alfombra") {
    px(0, 0, w, h, "#4c0519");
    px(2, 2, w - 4, h - 4, "#be185d");
    px(5, 5, w - 10, h - 10, "#f472b6");
    px(8, 8, w - 16, h - 16, "#fbcfe8");
    // Flecos laterales pixel art
    for (let fy = 4; fy < h - 4; fy += 4) {
      px(-2, fy, 2, 2, "#fef08a");
      px(w, fy, 2, 2, "#fef08a");
    }
  } else if (m.id === "cama") {
    px(0, 0, w, h, "#1c1917");
    px(2, 2, w - 4, h - 4, "#78350f"); // Marco madera
    px(4, 4, w - 8, h - 8, "#dc2626"); // Cobija roja
    px(4, 4, w - 8, 4, "#f87171");     // Luz cobija
    px(4, h - 9, w - 8, 5, "#991b1b"); // Sombra cobija
    // Doblez blanco y almohada esponjosa
    px(16, 4, 4, h - 8, "#f8fafc");
    px(5, 6, 10, h - 12, "#e2e8f0");
    px(6, 7, 8, h - 14, "#ffffff");
  } else if (m.id === "sofa") {
    px(0, 0, w, h, "#1c1917");
    px(2, 2, w - 4, h - 4, "#1d4ed8"); // Respaldo
    px(4, 3, w - 8, 5, "#60a5fa");     // Brillo respaldo
    px(6, 9, w - 12, h - 12, "#2563eb"); // Cojines
    px(Math.floor(w / 2) - 1, 9, 2, h - 12, "#1e3a8a"); // División cojines
    px(2, 6, 5, h - 8, "#3b82f6");     // Reposabrazos izq
    px(w - 7, 6, 5, h - 8, "#3b82f6"); // Reposabrazos der
  } else if (m.id === "mesa") {
    px(0, 0, w, h, "#1c1917");
    px(2, 2, w - 4, h - 6, "#92400e");
    px(4, 4, w - 8, h - 10, "#d97706");
    px(6, 6, w - 12, 4, "#fbbf24");    // Brillo superficie
    px(4, h - 5, 5, 5, "#451a03");     // Pata izq
    px(w - 9, h - 5, 5, 5, "#451a03"); // Pata der
    // Detalle encima: librito y taza
    px(10, 8, 8, 6, "#38bdf8");
    px(w - 16, 9, 5, 5, "#ffffff");
  } else if (m.id === "tv") {
    px(0, 0, w, h - 4, "#090d16");
    px(2, 2, w - 4, h - 8, "#1e293b");
    px(4, 4, w - 8, h - 12, "#0284c7"); // Pantalla encendida
    px(6, 6, 14, 4, "#7dd3fc");         // Reflejo cristal
    px(Math.floor(w / 2) - 6, h - 4, 12, 4, "#334155"); // Base soporte
  } else if (m.id === "planta") {
    // Maceta terracota con borde
    px(4, h - 13, w - 8, 13, "#1c1917");
    px(5, h - 12, w - 10, 11, "#b45309");
    px(4, h - 13, w - 8, 3, "#d97706");
    // Hojas frondosas en 3 tonos
    px(2, 3, w - 4, h - 15, "#14532d");
    px(4, 2, w - 8, h - 16, "#16a34a");
    px(6, 0, w - 12, h - 19, "#4ade80");
  } else if (m.id === "librero") {
    px(0, 0, w, h, "#1c1917");
    px(2, 2, w - 4, h - 4, "#78350f");
    px(4, 4, w - 8, Math.floor(h / 2) - 5, "#451a03");
    px(4, Math.floor(h / 2) + 1, w - 8, Math.floor(h / 2) - 5, "#451a03");
    const cols = Array.of("#ef4444", "#38bdf8", "#facc15", "#4ade80", "#c084fc");
    cols.forEach((c, i) => {
      if (6 + i * 6 < w - 8) {
        px(6 + i * 6, 5, 4, Math.floor(h / 2) - 6, c);
        px(6 + i * 6, Math.floor(h / 2) + 2, 4, Math.floor(h / 2) - 6, cols.at((i + 2) % 5));
      }
    });
  } else if (m.id === "piano") {
    px(0, 0, w, h, "#090d16");
    px(2, 2, w - 4, h - 4, "#78350f");
    px(4, 4, w - 8, 8, "#92400e");
    px(3, h - 11, w - 6, 8, "#f8fafc"); // Teclas blancas
    for (let tx = 6; tx < w - 8; tx += 5) px(tx, h - 11, 2, 4, "#0f172a"); // Teclas negras
  }
}

// Dibujo HD Pixel Art de Edificios con ladrillos, toldos, ventanas con reflejo y faroles
function drawEdificioHD(ctx, e, sx, sy) {
  const hw = e.w / 2;
  const px = (rx, ry, rw, rh, col) => { ctx.fillStyle = col; ctx.fillRect(sx + rx, sy + ry, rw, rh); };

  // Contorno y fachada de ladrillo terracota con textura
  px(-hw, -e.h, e.w, e.h, "#1c1917");
  px(-hw + 2, -e.h + 46, e.w - 4, e.h - 48, e.esCasa ? "#b45309" : "#9c523b");
  for (let ly = -e.h + 52; ly < -6; ly += 8) {
    px(-hw + 3, ly, e.w - 6, 2, e.esCasa ? "#92400e" : "#7c3f2c");
  }

  // Tejado de madera con tejas y cornisa
  px(-hw + 2, -e.h + 2, e.w - 4, 44, e.esCasa ? "#15803d" : "#8c6d46");
  px(-hw + 4, -e.h + 4, e.w - 8, 20, e.esCasa ? "#22c55e" : "#a8875b");
  px(-hw, -e.h + 44, e.w, 4, "#451a03");

  // Ventanas detalladas con marco blanco y reflejo celeste
  const drawVent = (vx, vy) => {
    px(vx - 12, vy - 12, 24, 24, "#1c1917");
    px(vx - 10, vy - 10, 20, 20, "#f8fafc");
    px(vx - 8, vy - 8, 16, 16, "#334155");
    px(vx - 6, vy - 6, 6, 6, "#7dd3fc");
    px(vx - 1, vy - 8, 2, 16, "#f8fafc");
    px(vx - 8, vy - 1, 16, 2, "#f8fafc");
  };
  Array.of(-50, 0, 50).forEach(ox => drawVent(ox, -e.h + 26));
  Array.of(-50, 0, 50).forEach(ox => drawVent(ox, -e.h + 76));
  drawVent(-54, -26);
  drawVent(54, -26);

  // Toldo rayado sobre la entrada
  for (let tx = -42; tx < 42; tx += 12) {
    px(tx, -48, 6, 7, e.cartelBg);
    px(tx + 6, -48, 6, 7, "#ffffff");
  }

  // Puerta de madera con cristal y felpudo rojo
  px(-18, -42, 36, 42, "#1c1917");
  px(-16, -40, 32, 40, "#78350f");
  px(-12, -36, 24, 34, "#bae6fd");
  px(-1, -36, 2, 34, "#78350f");
  px(-12, -22, 24, 2, "#78350f");
  px(-16, 2, 32, 10, "#dc2626");
  px(-14, 3, 28, 8, "#ef4444");

  // Cartel luminoso grande y legible de la empresa
  px(-70, -72, 140, 22, "#090d16");
  px(-68, -70, 136, 18, e.cartelBg);
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 1;
  ctx.strokeRect(sx - 68, sy - 70, 136, 18);
  ctx.fillStyle = e.cartelTxt;
  ctx.font = "bold 10px monospace";
  ctx.fillText(e.tit, sx - e.tit.length * 3, sy - 57);
}

// Dibujo HD Pixel Art de Árboles frondosos, Fuentes, Bancas y Postes con Farol
function drawDecoracionMundo(ctx, tipo, sx, sy, extra) {
  const px = (rx, ry, rw, rh, col) => { ctx.fillStyle = col; ctx.fillRect(sx + rx, sy + ry, rw, rh); };

  if (tipo === "arbol") {
    px(-22, -4, 44, 8, "rgba(15, 23, 42, 0.3)");
    px(-8, -28, 16, 28, "#1c1917");
    px(-6, -27, 12, 26, "#78350f");
    px(-2, -27, 4, 26, "#92400e");
    const cD = extra ? "#be185d" : "#14532d";
    const cM = extra ? "#f472b6" : "#16a34a";
    const cL = extra ? "#fbcfe8" : "#4ade80";
    px(-30, -60, 60, 34, "#1c1917");
    px(-22, -72, 44, 14, "#1c1917");
    px(-28, -58, 56, 30, cD);
    px(-24, -64, 48, 26, cM);
    px(-18, -70, 36, 14, cL);
  } else if (tipo === "banca") {
    px(-24, -12, 48, 13, "#1c1917");
    px(-22, -11, 44, 5, "#d97706");
    px(-22, -5, 44, 4, "#b45309");
    px(-20, -1, 4, 3, "#334155");
    px(16, -1, 4, 3, "#334155");
  } else if (tipo === "poste") {
    px(-4, -58, 8, 58, "#1c1917");
    px(-20, -50, 40, 6, "#1c1917");
    px(-3, -57, 6, 56, "#78350f");
    px(-19, -49, 38, 4, "#92400e");
    px(8, -42, 16, 18, "#1c1917");
    px(9, -41, 14, 16, "#dc2626");
    px(12, -38, 8, 10, "#fca5a5");
  } else if (tipo === "gato") {
    px(-10, -12, 20, 12, "#1c1917");
    px(-9, -11, 18, 10, "#f59e0b");
    px(-7, -9, 14, 5, "#fbbf24");
    px(extra > 0 ? 4 : -8, -10, 5, 5, "#fef3c7");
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
