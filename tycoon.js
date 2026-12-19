// Simplified pictures for every Norwegen-Tycoon field, plus the board drawn as one large texture.
(function () {
  const P = (x, c, pts) => { x.fillStyle = c; x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.closePath(); x.fill(); };
  const R = (x, c, a, b, w, h) => { x.fillStyle = c; x.fillRect(a, b, w, h); };
  const C = (x, c, cx, cy, r) => { x.fillStyle = c; x.beginPath(); x.arc(cx, cy, r, 0, Math.PI * 2); x.fill(); };
  const L = (x, c, w, pts) => { x.strokeStyle = c; x.lineWidth = w; x.lineCap = "round"; x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.stroke(); };

  // Each icon draws inside a 100x100 box; icon() scales it.
  const IC = {
    whirl(x) { C(x, "#3b8fd6", 50, 55, 40); for (let r = 34; r > 4; r -= 8) { x.strokeStyle = "#cdeeff"; x.lineWidth = 4; x.beginPath(); x.arc(50 + (34 - r) * 0.15, 55, r, 0.3, Math.PI * 1.7); x.stroke(); } },
    church(x) { R(x, "#e9e4da", 30, 45, 40, 40); P(x, "#7a3b2e", [[26, 47], [74, 47], [50, 30]]); R(x, "#e9e4da", 44, 18, 12, 30); P(x, "#5b6470", [[42, 20], [58, 20], [50, 4]]); R(x, "#5b4636", 45, 65, 10, 20); R(x, "#7b8ea3", 34, 55, 6, 8); R(x, "#7b8ea3", 60, 55, 6, 8); },
    arctic(x) { for (let k = 0; k < 6; k++) P(x, k % 2 ? "#dfe8f0" : "#ffffff", [[20 + k * 5, 85], [80 - k * 5, 85], [50, 12 + k * 6]]); L(x, "#9fb4c8", 2, [[50, 12], [50, 85]]); R(x, "#7b8ea3", 44, 70, 12, 15); },
    cablecar(x) { P(x, "#6f8f5a", [[0, 100], [0, 60], [40, 30], [100, 10], [100, 100]]); L(x, "#333", 3, [[0, 80], [100, 8]]); R(x, "#d7263d", 42, 46, 20, 16); L(x, "#333", 3, [[52, 46], [52, 38]]); R(x, "#bde3ff", 45, 49, 14, 6); },
    fish(x) { C(x, "#bfe6f5", 50, 50, 44); P(x, "#f7941d", [[22, 50], [50, 32], [72, 50], [50, 68]]); P(x, "#f7941d", [[70, 50], [86, 36], [86, 64]]); C(x, "#1b1320", 34, 47, 3); },
    view(x) { P(x, "#6f8f5a", [[0, 90], [30, 40], [55, 62], [75, 30], [100, 70], [100, 90]]); R(x, "#3b8fd6", 0, 88, 100, 12); L(x, "#333", 3, [[75, 30], [75, 10]]); P(x, "#d7263d", [[75, 10], [92, 15], [75, 20]]); },
    nouveau(x) { R(x, "#e8c7a0", 20, 35, 60, 55); P(x, "#9a5b3a", [[16, 37], [84, 37], [50, 14]]); C(x, "#e8c7a0", 70, 30, 12); R(x, "#e8c7a0", 58, 28, 24, 20); C(x, "#4a6a8c", 40, 55, 8); R(x, "#4a6a8c", 54, 50, 10, 14); R(x, "#5b4636", 44, 70, 12, 20); },
    paw(x) { C(x, "#8a5a33", 50, 62, 18); [[28, 40], [42, 28], [58, 28], [72, 40]].forEach(([a, b]) => C(x, "#8a5a33", a, b, 8)); },
    boat(x) { R(x, "#3b8fd6", 0, 70, 100, 30); P(x, "#d7263d", [[15, 68], [85, 68], [75, 84], [25, 84]]); L(x, "#333", 3, [[50, 68], [50, 20]]); P(x, "#fff", [[52, 22], [78, 60], [52, 60]]); },
    theater(x) { R(x, "#e9e4da", 10, 50, 80, 40); x.fillStyle = "#c98b4a"; x.beginPath(); x.moveTo(10, 55); x.quadraticCurveTo(50, 5, 90, 25); x.lineTo(90, 55); x.closePath(); x.fill(); R(x, "#4a6a8c", 20, 62, 60, 14); },
    oldtown(x) { [[8, "#fff"], [38, "#f2efe8"], [68, "#fff"]].forEach(([a, c]) => { R(x, c, a, 50, 26, 40); P(x, "#7a3b2e", [[a - 3, 52], [a + 29, 52], [a + 13, 32]]); R(x, "#4a6a8c", a + 9, 62, 8, 10); }); },
    rig(x) { R(x, "#3b8fd6", 0, 72, 100, 28); L(x, "#555", 4, [[30, 72], [36, 46]]); L(x, "#555", 4, [[70, 72], [64, 46]]); R(x, "#f7941d", 26, 40, 48, 8); P(x, "#555", [[56, 40], [66, 40], [61, 12]]); R(x, "#d7263d", 32, 30, 14, 10); },
    cliff(x) { R(x, "#3b8fd6", 0, 80, 100, 20); P(x, "#8d8a84", [[10, 100], [10, 34], [70, 30], [70, 100]]); P(x, "#6c6a65", [[60, 30], [70, 30], [70, 100], [60, 100]]); P(x, "#5d8a4a", [[70, 100], [80, 60], [100, 50], [100, 100]]); C(x, "#d7263d", 30, 26, 4); },
    bridge(x) { [[0, "#e8c547"], [22, "#d7263d"], [44, "#3b8fd6"], [66, "#5fa858"]].forEach(([a, c]) => { R(x, c, a + 4, 30, 18, 30); P(x, "#5b4636", [[a + 2, 32], [a + 24, 32], [a + 13, 20]]); }); x.strokeStyle = "#b5302a"; x.lineWidth = 6; x.beginPath(); x.moveTo(0, 82); x.quadraticCurveTo(50, 58, 100, 82); x.stroke(); R(x, "#3b8fd6", 0, 86, 100, 14); },
    palace(x) { R(x, "#f2d16b", 6, 45, 88, 40); P(x, "#7a3b2e", [[2, 47], [98, 47], [86, 32], [14, 32]]); for (let k = 0; k < 6; k++) R(x, "#fff", 12 + k * 14, 54, 7, 10); R(x, "#5b4636", 45, 68, 10, 17); },
    cathedral(x) { R(x, "#8d8f8a", 15, 40, 70, 50); P(x, "#5b6470", [[12, 42], [88, 42], [50, 24]]); R(x, "#8d8f8a", 42, 10, 16, 32); P(x, "#5b6470", [[40, 12], [60, 12], [50, 0]]); C(x, "#c9302c", 50, 58, 10); C(x, "#3b6fb6", 50, 58, 5); R(x, "#5b4636", 44, 72, 12, 18); },
    market(x) { for (let k = 0; k < 5; k++) P(x, k % 2 ? "#fff" : "#d7263d", [[10 + k * 16, 30], [26 + k * 16, 30], [26 + k * 16, 44], [10 + k * 16, 44]]); R(x, "#8a5a33", 10, 44, 80, 6); R(x, "#e9e4da", 14, 50, 72, 30); P(x, "#7fb3d5", [[22, 64], [40, 56], [52, 64], [40, 72]]); P(x, "#f7941d", [[52, 64], [70, 56], [82, 64], [70, 72]]); },
    mountain(x) { P(x, "#5d8a4a", [[0, 100], [0, 70], [45, 20], [100, 60], [100, 100]]); R(x, "#e9e4da", 0, 88, 100, 12); L(x, "#333", 3, [[10, 92], [52, 30]]); R(x, "#d7263d", 30, 54, 14, 9); },
    wharf(x) { [["#d7263d", 0], ["#f2d16b", 25], ["#e98b3a", 50], ["#a33", 75]].forEach(([c, a]) => { R(x, c, a + 1, 40, 23, 46); P(x, c, [[a + 1, 42], [a + 24, 42], [a + 12.5, 20]]); R(x, "#fff", a + 8, 56, 8, 10); }); R(x, "#3b8fd6", 0, 88, 100, 12); },
    opera(x) { R(x, "#3b8fd6", 0, 80, 100, 20); P(x, "#f4f4f0", [[0, 80], [70, 40], [100, 52], [100, 80]]); P(x, "#dcdcd4", [[30, 62], [70, 40], [74, 52], [36, 70]]); R(x, "#7b8ea3", 74, 30, 16, 22); },
    ski(x) { R(x, "#e9f2f8", 0, 70, 100, 30); P(x, "#c9d3de", [[10, 70], [76, 6], [86, 10], [24, 76]]); L(x, "#7b8ea3", 3, [[80, 8], [80, 70]]); C(x, "#d7263d", 36, 42, 4); L(x, "#333", 2, [[30, 48], [42, 38]]); },
    train(x) { R(x, "#d7263d", 12, 30, 70, 44); R(x, "#bde3ff", 20, 38, 18, 14); R(x, "#bde3ff", 44, 38, 18, 14); P(x, "#d7263d", [[82, 30], [94, 50], [94, 74], [82, 74]]); C(x, "#1b1320", 28, 80, 8); C(x, "#1b1320", 66, 80, 8); R(x, "#555", 0, 88, 100, 4); },
    drop(x) { x.fillStyle = "#3b8fd6"; x.beginPath(); x.moveTo(50, 8); x.bezierCurveTo(78, 44, 86, 58, 86, 66); x.arc(50, 66, 36, 0, Math.PI); x.bezierCurveTo(14, 58, 22, 44, 50, 8); x.fill(); P(x, "#ffd23f", [[54, 36], [40, 64], [52, 64], [46, 88], [64, 56], [52, 56]]); },
    derrick(x) { R(x, "#3b8fd6", 0, 80, 100, 20); L(x, "#555", 4, [[30, 80], [50, 10], [70, 80]]); L(x, "#555", 3, [[38, 50], [62, 50]]); L(x, "#555", 3, [[34, 66], [66, 66]]); C(x, "#1b1320", 80, 72, 8); },
    chance(x) { R(x, "#f7941d", 14, 10, 72, 80); x.fillStyle = "#fff"; x.font = "bold 64px sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("?", 50, 54); },
    dugnad(x) { C(x, "#0072bb", 50, 50, 42); x.fillStyle = "#fff"; x.beginPath(); x.moveTo(50, 76); x.bezierCurveTo(14, 52, 26, 22, 50, 38); x.bezierCurveTo(74, 22, 86, 52, 50, 76); x.fill(); },
    tax(x) { C(x, "#e0b23a", 38, 60, 22); C(x, "#f2d16b", 38, 56, 22); C(x, "#e0b23a", 62, 46, 22); C(x, "#f2d16b", 62, 42, 22); x.fillStyle = "#8a6200"; x.font = "bold 22px sans-serif"; x.textAlign = "center"; x.fillText("kr", 62, 50); },
    toll(x) { R(x, "#555", 10, 60, 10, 30); R(x, "#fff", 18, 60, 76, 10); for (let k = 0; k < 4; k++) R(x, "#d7263d", 24 + k * 18, 60, 9, 10); R(x, "#3b6fb6", 4, 34, 22, 26); },
    go(x) { P(x, "#d7263d", [[90, 50], [50, 14], [50, 34], [10, 34], [10, 66], [50, 66], [50, 86]]); },
    jail(x) { R(x, "#f7941d", 10, 10, 80, 80); for (let k = 0; k < 5; k++) R(x, "#1b1320", 18 + k * 15, 10, 5, 80); },
    hut(x) { P(x, "#5d8a4a", [[0, 100], [0, 80], [100, 80], [100, 100]]); R(x, "#a33", 20, 46, 60, 36); P(x, "#3f6e3f", [[12, 48], [88, 48], [50, 16]]); R(x, "#fff", 30, 56, 12, 12); R(x, "#5b4636", 56, 58, 12, 24); },
    police(x) { C(x, "#0072bb", 50, 54, 36); R(x, "#1b1320", 26, 18, 48, 16); R(x, "#e0b23a", 44, 22, 12, 8); C(x, "#ffd9b8", 50, 60, 18); }
  };
  const BY_NAME = {"Saltstraumen": "whirl", "Bodø Domkirke": "church", "Ishavskatedralen": "arctic", "Fjellheisen": "cablecar", "Polaria": "fish", "Fjellstua Aksla": "view",
    "Jugendstilsenteret": "nouveau", "Atlanterhavsparken": "fish", "Dyreparken": "paw", "Fiskebrygga": "boat", "Kilden": "theater", "Gamle Stavanger": "oldtown",
    "Norsk Oljemuseum": "rig", "Preikestolen": "cliff", "Bakklandet": "bridge", "Stiftsgården": "palace", "Nidarosdomen": "cathedral", "Fisketorget": "market",
    "Fløyen": "mountain", "Bryggen": "wharf", "Operahuset": "opera", "Holmenkollen": "ski", "Vemork Wasserkraft": "drop", "Ekofisk Ölfeld": "derrick", "Bompenger": "toll"};
  const BY_TYPE = {rail: "train", ch: "chance", cc: "dugnad", tax: "tax", go: "go", jail: "jail", free: "hut", gojail: "police"};
  const iconFor = f => BY_NAME[f.n] || BY_TYPE[f.t] || "chance";
  function icon(x, key, cx, cy, size) {
    const fn = IC[key]; if (!fn) return;
    x.save(); x.translate(cx - size / 2, cy - size / 2); x.scale(size / 100, size / 100);
    x.beginPath(); x.rect(0, 0, 100, 100); x.clip(); fn(x); x.restore();
  }
  function wrap(x, text, maxW) {
    const words = text.split(/\s+/), lines = []; let cur = "";
    for (const w of words) { const t = cur ? cur + " " + w : w; if (x.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t; }
    if (cur) lines.push(cur);
    return lines.slice(0, 3);
  }
  // Board texture. L = 2*C + 9 cell widths; returns the canvas and its geometry.
  function board(MF, MGRP, px) {
    const Cw = 1.55, Lw = 2 * Cw + 9, S = px || 2048, u = S / Lw, c = document.createElement("canvas"); c.width = c.height = S;
    const x = c.getContext("2d");
    x.fillStyle = "#d6ecd9"; x.fillRect(0, 0, S, S);
    const kr = n => `${n.toLocaleString("de-DE")} kr`;
    const font = (w, sz) => `${w} ${Math.round(sz)}px Nunito, "Helvetica Neue", Arial, sans-serif`;
    for (let i = 0; i < 40; i++) {
      const f = MF[i], corner = i % 10 === 0, side = Math.floor(i / 10), k = i % 10;
      // centre of tile in board units from top-left
      let cxu, cyu;
      if (side === 0) { cxu = corner ? Lw - Cw / 2 : Lw - Cw - (k - 0.5); cyu = Lw - Cw / 2; }
      else if (side === 1) { cxu = Cw / 2; cyu = corner ? Lw - Cw / 2 : Lw - Cw - (k - 0.5); }
      else if (side === 2) { cxu = corner ? Cw / 2 : Cw + (k - 0.5); cyu = Cw / 2; }
      else { cxu = Lw - Cw / 2; cyu = corner ? Cw / 2 : Cw + (k - 0.5); }
      const w = (corner ? Cw : 1) * u, h = Cw * u, ang = [0, Math.PI / 2, Math.PI, -Math.PI / 2][side];
      x.save(); x.translate(cxu * u, cyu * u); x.rotate(ang);
      x.fillStyle = "#f6f3ea"; x.fillRect(-w / 2, -h / 2, w, h);
      x.strokeStyle = "#1b1320"; x.lineWidth = 3; x.strokeRect(-w / 2, -h / 2, w, h);
      x.fillStyle = "#1b1320"; x.textAlign = "center"; x.textBaseline = "top";
      let y = -h / 2 + 8;
      if (f.t === "prop") {
        x.fillStyle = MGRP[f.g][1]; x.fillRect(-w / 2, -h / 2, w, h * 0.22); x.strokeRect(-w / 2, -h / 2, w, h * 0.22);
        y = -h / 2 + h * 0.22 + 6;
        x.fillStyle = "#5b5363"; x.font = font(700, u * 0.13); x.fillText(MGRP[f.g][0], 0, y); y += u * 0.16;
      }
      // Shrink the name until its longest word fits the tile
      let fs = corner ? u * 0.2 : u * 0.15;
      x.font = font(800, fs);
      const longest = Math.max(...f.n.split(/\s+/).map(wd => x.measureText(wd).width));
      if (longest > w - 12) { fs *= (w - 12) / longest; x.font = font(800, fs); }
      x.fillStyle = "#1b1320";
      for (const ln of wrap(x, f.n, w - 12)) { x.fillText(ln, 0, y); y += fs * 1.1; }
      const isz = corner ? w * 0.46 : Math.min(w * 0.62, h * 0.32);
      const bottom = h / 2 - (f.p || f.a ? u * 0.2 : 8);
      icon(x, iconFor(f), 0, Math.min(y + isz / 2 + 4, bottom - isz / 2 - 4), isz);
      if (f.s && corner) { x.font = font(700, Math.min(u * 0.12, (w - 16) / Math.max(1, f.s.length) * 1.9)); x.fillStyle = "#5b5363"; x.textBaseline = "bottom"; x.fillText(f.s, 0, h / 2 - 10); }
      if (f.p || f.a) { x.font = font(800, u * 0.14); x.fillStyle = "#1b1320"; x.textBaseline = "bottom"; x.fillText(kr(f.p || f.a), 0, h / 2 - 8); }
      x.restore();
    }
    // Centre: title, card piles and a small flag
    x.save(); x.translate(S / 2, S / 2); x.rotate(-Math.PI / 4);
    x.font = `400 ${Math.round(u * 0.9)}px "Lilita One", Impact, sans-serif`; x.textAlign = "center"; x.textBaseline = "middle";
    x.fillStyle = "#00205b"; x.fillText("NORWEGEN-TYCOON", 8, 8); x.fillStyle = "#d7263d"; x.fillText("NORWEGEN-TYCOON", 0, 0);
    x.restore();
    const pile = (cx, cy, col, label, key) => { x.save(); x.translate(cx, cy); x.rotate(Math.PI / 4);
      for (let k = 2; k >= 0; k--) { x.fillStyle = k ? "#00000022" : col; x.fillRect(-u * 0.95 + k * 6, -u * 0.6 + k * 6, u * 1.9, u * 1.2); }
      x.strokeStyle = "#1b1320"; x.lineWidth = 3; x.strokeRect(-u * 0.95, -u * 0.6, u * 1.9, u * 1.2);
      icon(x, key, -u * 0.45, 0, u * 0.8); x.fillStyle = "#fff"; x.font = font(800, u * 0.22); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(label, u * 0.4, 0); x.restore(); };
    pile(S * 0.33, S * 0.33, "#f7941d", "Ereignis", "chance"); pile(S * 0.67, S * 0.67, "#0072bb", "Dugnad", "dugnad");
    const fx = S * 0.4, fy = S * 0.17, fw = u * 1.4, fh = fw * 16 / 22;
    x.fillStyle = "#ba0c2f"; x.fillRect(fx, fy, fw, fh); x.fillStyle = "#fff"; x.fillRect(fx + fw * 6 / 22, fy, fw * 4 / 22, fh); x.fillRect(fx, fy + fh * 6 / 16, fw, fh * 4 / 16);
    x.fillStyle = "#00205b"; x.fillRect(fx + fw * 7 / 22, fy, fw * 2 / 22, fh); x.fillRect(fx, fy + fh * 7 / 16, fw, fh * 2 / 16);
    return {canvas: c, L: Lw, C: Cw};
  }
  window.TycoonArt = {icon, iconFor, board};
})();
