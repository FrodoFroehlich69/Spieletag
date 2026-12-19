// 30 hand-drawn landmark scenes on a 256x256 canvas for the "Pixel" guessing game.
(function () {
  const S = 256;
  function sky(x, top, bot) { const g = x.createLinearGradient(0, 0, 0, S); g.addColorStop(0, top); g.addColorStop(1, bot); x.fillStyle = g; x.fillRect(0, 0, S, S); }
  const rect = (x, c, a, b, w, h) => { x.fillStyle = c; x.fillRect(a, b, w, h); };
  function poly(x, c, pts) { x.fillStyle = c; x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.closePath(); x.fill(); }
  function circ(x, c, cx, cy, r) { x.fillStyle = c; x.beginPath(); x.arc(cx, cy, r, 0, Math.PI * 2); x.fill(); }
  function ell(x, c, cx, cy, rx, ry) { x.fillStyle = c; x.beginPath(); x.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); x.fill(); }
  function line(x, c, w, pts) { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.stroke(); }
  function cloud(x, cx, cy, s, c) { [[0, 0, 14], [14, -6, 16], [30, 0, 13], [16, 6, 14]].forEach(([dx, dy, r]) => circ(x, c || "rgba(255,255,255,.9)", cx + dx * s, cy + dy * s, r * s)); }
  const arch = (x, c, a, b, w, h) => { rect(x, c, a, b + w / 2, w, h - w / 2); circ(x, c, a + w / 2, b + w / 2, w / 2); };
  function water(x, y, c1, c2) { const g = x.createLinearGradient(0, y, 0, S); g.addColorStop(0, c1); g.addColorStop(1, c2); x.fillStyle = g; x.fillRect(0, y, S, S - y);
    for (let i = 0; i < 14; i++) rect(x, "rgba(255,255,255,.25)", (i * 53) % 240, y + 8 + (i * 17) % (S - y - 10), 14, 2); }
  function skyline(x, y, c) { const hs = [30, 46, 22, 58, 34, 40, 26, 52, 36, 24, 44, 30, 38]; hs.forEach((h, i) => rect(x, c, i * 20, y - h, 18, h + 2)); }
  function onion(x, cx, base, w, c1, c2) {
    rect(x, c1, cx - w * 0.32, base, w * 0.64, 26);
    x.save(); x.beginPath(); x.moveTo(cx - w / 2, base);
    x.bezierCurveTo(cx - w * 0.95, base - w * 0.55, cx - w * 0.15, base - w * 0.85, cx, base - w * 1.25);
    x.bezierCurveTo(cx + w * 0.15, base - w * 0.85, cx + w * 0.95, base - w * 0.55, cx + w / 2, base); x.closePath();
    x.fillStyle = c1; x.fill(); x.clip();
    x.strokeStyle = c2; x.lineWidth = w * 0.16;
    for (let i = -4; i < 6; i++) { x.beginPath(); x.moveTo(cx + i * w * 0.3 - w, base); x.lineTo(cx + i * w * 0.3 + w * 0.4, base - w * 1.3); x.stroke(); }
    x.restore();
    rect(x, "#e8b931", cx - 1.5, base - w * 1.25 - 12, 3, 12); rect(x, "#e8b931", cx - 5, base - w * 1.25 - 9, 10, 2.5);
  }
  function lattice(x, c, l, r, y0, y1, n) { x.strokeStyle = c; x.lineWidth = 1.2; for (let i = 0; i < n; i++) { const t0 = i / n, t1 = (i + 1) / n;
    const a = [l[0] + (l[1] - l[0]) * t0, y0 + (y1 - y0) * t0], b = [r[0] + (r[1] - r[0]) * t1, y0 + (y1 - y0) * t1];
    const c2 = [r[0] + (r[1] - r[0]) * t0, y0 + (y1 - y0) * t0], d = [l[0] + (l[1] - l[0]) * t1, y0 + (y1 - y0) * t1];
    x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); x.moveTo(c2[0], c2[1]); x.lineTo(d[0], d[1]); x.stroke(); } }

  const L = [
    ["Eiffelturm", "Paris, Frankreich", x => {
      sky(x, "#7cc4f2", "#d8eefc"); cloud(x, 30, 50, 1); cloud(x, 180, 34, 0.8);
      rect(x, "#6fae5b", 0, 222, S, 34); rect(x, "#5c9a4a", 0, 236, S, 20);
      const c = "#6b4a2b";
      poly(x, c, [[64, 226], [92, 226], [118, 166], [104, 166]]); poly(x, c, [[192, 226], [164, 226], [138, 166], [152, 166]]);
      x.fillStyle = c; x.beginPath(); x.moveTo(92, 226); x.quadraticCurveTo(128, 170, 164, 226); x.lineTo(158, 226); x.quadraticCurveTo(128, 182, 98, 226); x.fill();
      rect(x, c, 94, 158, 68, 10); poly(x, c, [[104, 158], [152, 158], [140, 98], [116, 98]]); rect(x, c, 110, 92, 36, 7);
      poly(x, c, [[118, 92], [138, 92], [130, 28], [126, 28]]); rect(x, c, 127, 10, 2, 20); rect(x, "#4d3420", 122, 24, 12, 5);
      lattice(x, "#8c6a46", [104, 116], [152, 140], 158, 100, 5); lattice(x, "#8c6a46", [119, 126], [137, 130], 92, 34, 6);
    }],
    ["Freiheitsstatue", "New York, USA", x => {
      sky(x, "#9fd3f5", "#e6f4fd"); cloud(x, 170, 50, 1.1); water(x, 205, "#4f8fc0", "#2f6696");
      rect(x, "#c9b48c", 70, 200, 116, 14); rect(x, "#b8a37a", 96, 150, 64, 52); rect(x, "#a8936a", 92, 146, 72, 8); rect(x, "#a8936a", 92, 178, 72, 4);
      const g = "#5fa58a", d = "#4a8a70";
      poly(x, g, [[108, 148], [148, 148], [142, 96], [114, 96]]); poly(x, d, [[128, 148], [148, 148], [142, 96], [132, 96]]);
      rect(x, d, 140, 102, 12, 22); circ(x, g, 128, 86, 10);
      for (let i = 0; i < 7; i++) { const a = Math.PI * (1.05 + i * 0.15); poly(x, g, [[128 + Math.cos(a) * 9, 84 + Math.sin(a) * 9], [128 + Math.cos(a + 0.12) * 9, 84 + Math.sin(a + 0.12) * 9], [128 + Math.cos(a + 0.06) * 20, 84 + Math.sin(a + 0.06) * 20]]); }
      poly(x, g, [[116, 100], [124, 98], [110, 44], [103, 46]]); rect(x, "#c9a227", 103, 36, 9, 10);
      poly(x, "#f7a521", [[102, 37], [113, 37], [111, 24], [107, 18], [104, 26]]);
    }],
    ["Big Ben", "London, England", x => {
      sky(x, "#a9c7de", "#e3edf4"); cloud(x, 20, 40, 0.9); cloud(x, 190, 70, 0.8);
      rect(x, "#8a9a7a", 0, 228, S, 28);
      const s = "#c9a86a", sd = "#a8884c";
      rect(x, s, 160, 150, 96, 80); rect(x, s, 0, 168, 104, 62);
      for (let i = 0; i < 8; i++) { poly(x, sd, [[162 + i * 12, 150], [172 + i * 12, 150], [167 + i * 12, 138]]); rect(x, sd, 166 + i * 12, 160, 4, 60); }
      for (let i = 0; i < 9; i++) { poly(x, sd, [[i * 12, 168], [10 + i * 12, 168], [5 + i * 12, 156]]); rect(x, sd, 4 + i * 12, 178, 4, 46); }
      rect(x, s, 104, 70, 48, 160); for (let i = 0; i < 5; i++) rect(x, sd, 108 + i * 10, 122, 3, 104);
      rect(x, sd, 104, 118, 48, 4); rect(x, s, 108, 56, 40, 16);
      circ(x, "#5a4a2a", 128, 92, 18); circ(x, "#f4ecd2", 128, 92, 15);
      line(x, "#222", 2, [[128, 92], [128, 81]]); line(x, "#222", 2, [[128, 92], [136, 96]]);
      poly(x, "#4f5b5a", [[104, 58], [152, 58], [138, 32], [118, 32]]); poly(x, "#4f5b5a", [[118, 32], [138, 32], [128, 6]]); rect(x, "#c9a227", 127, 2, 2, 8);
    }],
    ["Kolosseum", "Rom, Italien", x => {
      sky(x, "#8fc7ef", "#e9f5fd"); cloud(x, 40, 40, 0.9);
      rect(x, "#d9c39a", 0, 210, S, 46);
      const top = xx => xx < 140 ? 92 - xx * 0.04 : 86 + (xx - 140) * 0.42;
      poly(x, "#d9b48a", [[24, 212], [24, 92], [140, 86], [232, 125], [232, 212]]);
      poly(x, "#c49c70", [[140, 86], [232, 125], [232, 212], [140, 212]]);
      for (let r = 0; r < 4; r++) for (let c = 0; c < 11; c++) {
        const ax = 30 + c * 18.5, ay = 100 + r * 28;
        if (ay < top(ax + 6) + 4) continue;
        if (r === 3) rect(x, "#a8805a", ax, ay + 4, 12, 10); else arch(x, "#6e4f33", ax, ay, 12, 22);
      }
      for (let r = 1; r < 4; r++) rect(x, "#b89064", 24, 96 + r * 28, r === 1 ? 160 : 208, 3);
    }],
    ["Schiefer Turm von Pisa", "Pisa, Italien", x => {
      sky(x, "#86c6f0", "#e2f2fc"); cloud(x, 170, 40, 1);
      rect(x, "#78b85a", 0, 220, S, 36);
      x.save(); x.translate(128, 226); x.rotate(0.08);
      rect(x, "#f2ead6", -28, -186, 56, 186); rect(x, "#d8ccae", 12, -186, 16, 186);
      for (let i = 0; i < 7; i++) { rect(x, "#c9bb98", -30, -26 - i * 24, 60, 4); for (let k = 0; k < 5; k++) arch(x, "#b5a582", -24 + k * 10, -46 - i * 24, 6, 16); }
      rect(x, "#f2ead6", -18, -204, 36, 18); for (let k = 0; k < 4; k++) arch(x, "#b5a582", -14 + k * 8, -200, 5, 12);
      x.restore();
    }],
    ["Taj Mahal", "Agra, Indien", x => {
      sky(x, "#f6c9b0", "#cfe4f2"); rect(x, "#6aa35a", 0, 200, S, 56);
      poly(x, "#7fb7dd", [[112, 256], [144, 256], [138, 202], [118, 202]]);
      const w = "#f4f0e6", sh = "#dcd5c4";
      rect(x, sh, 34, 182, 188, 18);
      for (const mx of [40, 208]) { rect(x, w, mx, 104, 9, 80); circ(x, w, mx + 4.5, 102, 7); rect(x, sh, mx, 130, 9, 3); rect(x, sh, mx, 158, 9, 3); }
      rect(x, w, 76, 122, 104, 62); rect(x, sh, 150, 122, 30, 62);
      arch(x, "#c9bfa8", 110, 132, 36, 46); arch(x, "#8c8270", 116, 140, 24, 38);
      for (const sx of [82, 158]) { arch(x, "#c9bfa8", sx, 140, 16, 20); arch(x, "#c9bfa8", sx, 162, 16, 18); }
      rect(x, w, 100, 108, 56, 16);
      x.fillStyle = w; x.beginPath(); x.moveTo(98, 110); x.bezierCurveTo(88, 70, 120, 66, 128, 46); x.bezierCurveTo(136, 66, 168, 70, 158, 110); x.fill();
      rect(x, "#c9a227", 127, 34, 2, 14);
      for (const cx of [90, 166]) { rect(x, w, cx - 9, 110, 18, 14); circ(x, w, cx, 108, 9); }
    }],
    ["Pyramiden von Gizeh", "Gizeh, Ägypten", x => {
      sky(x, "#f7b267", "#fde8c4"); circ(x, "#fff3c4", 200, 50, 20);
      rect(x, "#e2b86b", 0, 200, S, 56);
      poly(x, "#d9a85b", [[52, 205], [128, 76], [140, 205]]); poly(x, "#b88440", [[140, 205], [128, 76], [206, 205]]);
      poly(x, "#d9a85b", [[0, 205], [50, 132], [62, 205]]); poly(x, "#b88440", [[62, 205], [50, 132], [96, 205]]);
      poly(x, "#d9a85b", [[188, 205], [224, 156], [230, 205]]); poly(x, "#b88440", [[230, 205], [224, 156], [256, 205]]);
      for (let i = 0; i < 12; i++) line(x, "rgba(120,80,30,.25)", 1, [[128 - (i + 1) * 6.3, 76 + (i + 1) * 10.6], [128 + (i + 1) * 6.4, 76 + (i + 1) * 10.6]]);
    }],
    ["Sydney Opera House", "Sydney, Australien", x => {
      sky(x, "#69b6ea", "#d4ecfb"); water(x, 182, "#2f79b8", "#1d5a8f");
      rect(x, "#d8c7a4", 20, 168, 216, 18);
      const shell = (x0, x1, px, py, c) => { x.fillStyle = c; x.beginPath(); x.moveTo(x0, 170); x.quadraticCurveTo(x0 + (px - x0) * 0.2, py + 10, px, py); x.quadraticCurveTo(x1 - 4, py + 30, x1, 170); x.closePath(); x.fill(); };
      shell(28, 92, 40, 118, "#f4f4f0"); shell(60, 130, 78, 82, "#ffffff"); shell(104, 160, 116, 98, "#f0efe9");
      shell(140, 214, 160, 92, "#ffffff"); shell(186, 236, 200, 120, "#efeee8");
      for (const [a, b] of [[40, 118], [78, 82], [116, 98], [160, 92], [200, 120]]) line(x, "#d6d3c8", 1.5, [[a, b], [a + 20, 168]]);
    }],
    ["Brandenburger Tor", "Berlin, Deutschland", x => {
      sky(x, "#9cc9ea", "#e6f2fb"); cloud(x, 180, 30, 0.8);
      rect(x, "#9a9a94", 0, 208, S, 48);
      const s = "#d8c39a", d = "#b9a57a";
      rect(x, s, 38, 72, 180, 26); rect(x, d, 38, 92, 180, 6); rect(x, s, 32, 98, 192, 12);
      for (let i = 0; i < 6; i++) { rect(x, s, 42 + i * 32, 110, 14, 94); rect(x, d, 52 + i * 32, 110, 4, 94); }
      rect(x, s, 32, 202, 192, 8); rect(x, s, 20, 120, 18, 88); rect(x, s, 218, 120, 18, 88);
      poly(x, s, [[96, 72], [160, 72], [150, 62], [106, 62]]);
      const q = "#3f5a45";
      rect(x, q, 110, 48, 36, 12); for (let i = 0; i < 4; i++) { poly(x, q, [[106 + i * 11, 50], [114 + i * 11, 50], [112 + i * 11, 34], [106 + i * 11, 36]]); rect(x, q, 107 + i * 11, 54, 2, 10); }
      rect(x, q, 126, 24, 3, 26); poly(x, q, [[122, 26], [134, 26], [128, 18]]);
    }],
    ["Burj Khalifa", "Dubai, VAE", x => {
      sky(x, "#2b4c7e", "#f2a65a"); circ(x, "#ffe0a0", 60, 180, 22);
      skyline(x, 236, "#3a3348"); rect(x, "#d9c49a", 0, 234, S, 22);
      const tiers = [[106, 196, 44, 40], [110, 160, 36, 40], [114, 124, 28, 40], [117, 90, 22, 36], [120, 60, 16, 32], [123, 34, 10, 28], [125, 16, 6, 20], [127, 2, 2, 16]];
      tiers.forEach(([a, b, w, h]) => { rect(x, "#c9d3de", a, b, w, h); rect(x, "#94a3b4", a + w * 0.55, b, w * 0.45, h); });
      for (let y = 40; y < 236; y += 6) rect(x, "rgba(255,255,255,.25)", 118, y, 6, 1.5);
    }],
    ["Golden Gate Bridge", "San Francisco, USA", x => {
      sky(x, "#c9d8e4", "#eef3f6"); poly(x, "#6d8a55", [[150, 150], [200, 110], [256, 120], [256, 160]]); poly(x, "#8aa36a", [[0, 160], [0, 135], [40, 128], [70, 150]]);
      water(x, 158, "#4f7ea6", "#2e5b85");
      const r = "#c0362c";
      for (const tx of [62, 186]) { rect(x, r, tx, 56, 10, 150); rect(x, r, tx + 14, 56, 10, 150); for (const y of [66, 96, 126]) rect(x, r, tx, y, 24, 5); }
      x.strokeStyle = r; x.lineWidth = 3; x.beginPath(); x.moveTo(0, 112); x.quadraticCurveTo(40, 100, 74, 58); x.quadraticCurveTo(130, 168, 198, 58); x.quadraticCurveTo(225, 100, 256, 112); x.stroke();
      for (let xx = 82; xx < 190; xx += 8) { const t = (xx - 74) / 124, y = 58 + 4 * t * (1 - t) * 53; line(x, r, 1, [[xx, y], [xx, 148]]); }
      rect(x, r, 0, 146, S, 7); rect(x, "#8c241c", 0, 152, S, 3);
    }],
    ["Tower Bridge", "London, England", x => {
      sky(x, "#9ec2de", "#e4eef6"); water(x, 176, "#5a7f99", "#3b5f78");
      const s = "#bfae8e", b = "#7fa9c9", rf = "#4d6273";
      for (const tx of [58, 162]) { rect(x, s, tx, 66, 36, 140); rect(x, "#a8977a", tx + 24, 66, 12, 140);
        poly(x, rf, [[tx - 2, 68], [tx + 38, 68], [tx + 18, 30]]); for (const cx of [tx, tx + 36]) { rect(x, s, cx - 4, 54, 8, 16); poly(x, rf, [[cx - 5, 56], [cx + 5, 56], [cx, 40]]); }
        arch(x, "#6c5d47", tx + 10, 120, 16, 34); arch(x, "#6c5d47", tx + 12, 80, 12, 20); }
      rect(x, b, 94, 82, 68, 8); rect(x, b, 94, 96, 68, 6); for (let i = 0; i < 6; i++) line(x, b, 1.5, [[96 + i * 12, 90], [104 + i * 12, 96]]);
      rect(x, b, 0, 160, S, 8);
      x.strokeStyle = b; x.lineWidth = 3; x.beginPath(); x.moveTo(58, 74); x.quadraticCurveTo(30, 140, 0, 150); x.moveTo(198, 74); x.quadraticCurveTo(226, 140, 256, 150); x.stroke();
    }],
    ["Christus der Erlöser", "Rio de Janeiro, Brasilien", x => {
      sky(x, "#7fbde8", "#e2f1fb"); cloud(x, 20, 120, 1.1); cloud(x, 190, 140, 1.2);
      poly(x, "#4f8a4a", [[0, 256], [70, 176], [128, 152], [186, 176], [256, 256]]); poly(x, "#3f7540", [[128, 152], [186, 176], [256, 256], [150, 256]]);
      const c = "#ebe7de", d = "#cfcabd";
      rect(x, d, 118, 130, 20, 24); poly(x, c, [[116, 132], [140, 132], [135, 72], [121, 72]]); poly(x, d, [[128, 132], [140, 132], [135, 72], [129, 72]]);
      poly(x, c, [[74, 72], [182, 72], [182, 80], [138, 84], [118, 84], [74, 80]]); circ(x, c, 128, 62, 8);
    }],
    ["Petronas Towers", "Kuala Lumpur, Malaysia", x => {
      sky(x, "#0f1a3a", "#2c4a7e"); for (let i = 0; i < 30; i++) circ(x, "rgba(255,255,255,.7)", (i * 71) % 256, (i * 37) % 120, 0.9);
      skyline(x, 240, "#1a2440"); rect(x, "#141b30", 0, 238, S, 18);
      for (const cx of [90, 166]) {
        const st = [[17, 90, 150], [13, 62, 30], [10, 42, 22], [6, 28, 16]];
        st.forEach(([hw, y, h]) => { rect(x, "#b9c4d2", cx - hw, y, hw * 2, h + (y === 90 ? 0 : 2)); rect(x, "#8693a6", cx, y, hw, h); });
        rect(x, "#d0d8e2", cx - 1, 4, 2, 26);
        for (let y = 96; y < 236; y += 6) for (let k = -12; k <= 10; k += 5) if ((y + k * 3) % 4) rect(x, "#ffe08a", cx + k, y, 2, 2);
      }
      rect(x, "#b9c4d2", 106, 128, 44, 6); poly(x, "#8693a6", [[106, 134], [116, 150], [140, 150], [150, 134]]);
    }],
    ["Empire State Building", "New York, USA", x => {
      sky(x, "#88b8e0", "#e6f0f8"); skyline(x, 236, "#7d8796"); rect(x, "#5d6672", 0, 232, S, 24);
      const c = "#c4bcae", d = "#a39b8c";
      [[86, 120, 84, 116], [98, 86, 60, 36], [106, 64, 44, 24], [114, 48, 28, 18], [119, 34, 18, 16]].forEach(([a, b, w, h]) => { rect(x, c, a, b, w, h); rect(x, d, a + w * 0.6, b, w * 0.4, h); });
      rect(x, "#d8d2c4", 124, 10, 8, 26); rect(x, "#d8d2c4", 127, 0, 2, 12);
      for (let xx = 90; xx < 170; xx += 6) rect(x, "rgba(60,60,70,.35)", xx, 124, 2, 108);
    }],
    ["Space Needle", "Seattle, USA", x => {
      sky(x, "#86c3ea", "#e8f4fb"); poly(x, "#e9eef3", [[0, 200], [40, 150], [70, 170], [100, 140], [140, 190], [0, 210]]);
      rect(x, "#3f7a46", 0, 222, S, 34); for (let i = 0; i < 16; i++) circ(x, "#356b3c", i * 17 + 6, 224, 10);
      const w = "#f2f2ee", d = "#c8c8c0";
      poly(x, w, [[96, 232], [106, 232], [126, 150], [122, 150]]); poly(x, w, [[160, 232], [150, 232], [130, 150], [134, 150]]);
      poly(x, d, [[118, 232], [138, 232], [131, 150], [133, 104], [123, 104], [125, 150]]);
      rect(x, w, 100, 182, 56, 4);
      ell(x, w, 128, 96, 48, 12); ell(x, d, 128, 100, 44, 6); ell(x, "#e8a234", 128, 88, 40, 5);
      poly(x, w, [[104, 86], [152, 86], [128, 70]]); rect(x, w, 127, 30, 2, 42);
    }],
    ["CN Tower", "Toronto, Kanada", x => {
      sky(x, "#7db4e3", "#e4f0fa"); water(x, 226, "#4d7ea8", "#305f88"); skyline(x, 228, "#6a7686");
      const c = "#cfcac0", d = "#aaa49a";
      poly(x, c, [[112, 230], [144, 230], [132, 96], [124, 96]]); poly(x, d, [[128, 230], [144, 230], [132, 96], [128, 96]]);
      ell(x, c, 128, 92, 22, 10); rect(x, "#4d5560", 106, 88, 44, 5); ell(x, d, 128, 98, 16, 4);
      rect(x, c, 125, 42, 6, 48); circ(x, c, 128, 50, 6); rect(x, d, 127, 4, 2, 40);
    }],
    ["Basilius-Kathedrale", "Moskau, Russland", x => {
      sky(x, "#8ab8e3", "#e6f1fa"); rect(x, "#9a8f86", 0, 226, S, 30);
      const r = "#b03a2e";
      for (const [a, w, b] of [[48, 28, 162], [79, 30, 150], [147, 30, 150], [180, 28, 162]]) rect(x, r, a, b, w, 66);
      rect(x, r, 34, 160, 188, 68); for (let i = 0; i < 9; i++) arch(x, "#7a2219", 42 + i * 20, 190, 10, 26); rect(x, "#e8d7c2", 34, 160, 188, 5);
      rect(x, r, 116, 96, 24, 66); poly(x, "#5aa06a", [[114, 98], [142, 98], [128, 26]]); poly(x, "#e8b931", [[121, 98], [126, 98], [128, 26]]); rect(x, "#e8b931", 127, 14, 2, 14);
      onion(x, 62, 140, 26, "#3f9a58", "#f0d23a"); onion(x, 94, 128, 28, "#d63a2f", "#ffffff");
      onion(x, 162, 128, 28, "#2f6cc0", "#ffffff"); onion(x, 194, 140, 26, "#e88a2a", "#3f9a58");
    }],
    ["Parthenon", "Athen, Griechenland", x => {
      sky(x, "#7fc0ef", "#e4f3fd"); poly(x, "#b3a07a", [[0, 256], [0, 200], [60, 186], [200, 184], [256, 200], [256, 256]]);
      const s = "#e6dcc3", d = "#cbbf9f";
      rect(x, d, 36, 178, 184, 10); rect(x, s, 40, 170, 176, 10); rect(x, s, 44, 164, 168, 8);
      for (let i = 0; i < 8; i++) { rect(x, s, 50 + i * 20.5, 108, 13, 56); rect(x, d, 58 + i * 20.5, 108, 5, 56); }
      rect(x, s, 42, 94, 172, 14); rect(x, d, 42, 104, 172, 4);
      poly(x, s, [[40, 95], [216, 95], [128, 66]]); poly(x, d, [[52, 92], [204, 92], [128, 72]]);
    }],
    ["Arc de Triomphe", "Paris, Frankreich", x => {
      sky(x, "#8cc0e8", "#e6f2fb"); rect(x, "#a49c90", 0, 226, S, 30);
      const s = "#ddd1b4", d = "#bfb292";
      rect(x, s, 56, 62, 144, 166); rect(x, d, 56, 50, 144, 14); rect(x, d, 52, 80, 152, 6); rect(x, s, 52, 44, 152, 8);
      const g = x.createLinearGradient(0, 110, 0, 228); g.addColorStop(0, "#b9d6ec"); g.addColorStop(1, "#dfe9ef");
      x.fillStyle = g; x.beginPath(); x.moveTo(104, 228); x.lineTo(104, 132); x.arc(128, 132, 24, Math.PI, 0); x.lineTo(152, 228); x.fill();
      for (const px of [66, 164]) { rect(x, d, px, 140, 26, 44); rect(x, d, px, 96, 26, 30); }
      for (let i = 0; i < 18; i++) rect(x, d, 60 + i * 8, 66, 4, 8);
    }],
    ["Atomium", "Brüssel, Belgien", x => {
      sky(x, "#79b9ea", "#e3f1fb"); rect(x, "#7aa060", 0, 228, S, 28);
      const P = {t: [128, 30], a: [76, 74], b: [180, 74], c: [128, 114], d: [76, 156], e: [180, 156], f: [128, 198], g: [128, 72], h: [128, 156]};
      const E = [["t", "a"], ["t", "b"], ["t", "g"], ["a", "d"], ["b", "e"], ["d", "f"], ["e", "f"], ["h", "f"], ["g", "c"], ["c", "h"], ["a", "c"], ["b", "c"], ["d", "c"], ["e", "c"], ["t", "c"], ["c", "f"]];
      line(x, "#9aa4ae", 7, [[100, 230], [128, 198]]); line(x, "#9aa4ae", 7, [[156, 230], [128, 198]]);
      E.forEach(([p, q]) => line(x, "#a9b3bc", 6, [P[p], P[q]]));
      for (const [k, [cx, cy]] of Object.entries(P)) { const r = k === "g" || k === "h" ? 13 : 17;
        const gr = x.createRadialGradient(cx - r / 3, cy - r / 3, 2, cx, cy, r); gr.addColorStop(0, "#ffffff"); gr.addColorStop(1, "#8d98a4"); x.fillStyle = gr; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); }
    }],
    ["Chinesische Mauer", "China", x => {
      sky(x, "#a9cfe8", "#eef6fb"); poly(x, "#8fae86", [[0, 150], [50, 100], [100, 130], [150, 80], [210, 120], [256, 90], [256, 256], [0, 256]]);
      poly(x, "#5f8f58", [[0, 210], [40, 160], [90, 180], [140, 140], [190, 170], [256, 130], [256, 256], [0, 256]]);
      poly(x, "#4a7a45", [[0, 256], [0, 230], [60, 215], [120, 230], [256, 200], [256, 256]]);
      const pts = [[0, 236], [40, 214], [80, 196], [116, 168], [140, 146], [176, 160], [214, 138], [256, 120]];
      line(x, "#9c8b6c", 16, pts); line(x, "#c4b18c", 9, pts);
      for (const [a, b] of [[80, 196], [140, 146], [214, 138]]) { rect(x, "#b5a27e", a - 11, b - 26, 22, 24); rect(x, "#8a7a5a", a - 11, b - 26, 22, 4); rect(x, "#5a4d38", a - 3, b - 16, 6, 9); }
    }],
    ["Stonehenge", "Wiltshire, England", x => {
      sky(x, "#f4a96a", "#fbe1b5"); circ(x, "#fff0c0", 128, 170, 30);
      rect(x, "#7f9a5c", 0, 196, S, 60); rect(x, "#6b8a4a", 0, 216, S, 40);
      const g = "#8d8a84", d = "#6c6a65";
      const up = (a, h) => { rect(x, g, a, 200 - h, 18, h); rect(x, d, a + 12, 200 - h, 6, h); };
      up(18, 64); up(50, 70); rect(x, g, 14, 128, 58, 12);
      up(96, 82); up(132, 84); rect(x, g, 92, 108, 62, 13); rect(x, d, 92, 118, 62, 3);
      up(184, 66); up(218, 60); rect(x, g, 180, 126, 58, 12);
      poly(x, g, [[150, 210], [200, 204], [204, 214], [152, 220]]); up(74, 34);
    }],
    ["Sagrada Família", "Barcelona, Spanien", x => {
      sky(x, "#86c2ee", "#e6f3fc"); rect(x, "#b9a98e", 0, 228, S, 28);
      const s = "#c9a874", d = "#a8874f";
      rect(x, s, 30, 150, 196, 80); for (let i = 0; i < 6; i++) arch(x, d, 40 + i * 31, 176, 16, 40);
      const spire = (cx, top, w) => { poly(x, s, [[cx - w, 160], [cx + w, 160], [cx + w * 0.3, top + 14], [cx - w * 0.3, top + 14]]);
        poly(x, d, [[cx, 160], [cx + w, 160], [cx + w * 0.3, top + 14], [cx, top + 14]]); circ(x, "#e8b931", cx, top + 10, w * 0.45);
        for (let y = top + 30; y < 156; y += 9) rect(x, "#6e5530", cx - 1.5, y, 3, 4); };
      spire(52, 70, 11); spire(78, 52, 12); spire(178, 52, 12); spire(204, 70, 11); spire(128, 14, 15); spire(104, 40, 11); spire(152, 40, 11);
      rect(x, "#e8b931", 127, 2, 2, 14); rect(x, "#e8b931", 123, 6, 10, 2);
    }],
    ["Schloss Neuschwanstein", "Bayern, Deutschland", x => {
      sky(x, "#86c0ea", "#e6f2fb"); poly(x, "#9fb3c6", [[0, 140], [50, 70], [100, 120], [160, 60], [256, 130], [256, 256], [0, 256]]);
      poly(x, "#3f6e3f", [[0, 256], [0, 190], [60, 170], [120, 196], [180, 168], [256, 186], [256, 256]]);
      poly(x, "#8a8579", [[60, 210], [80, 180], [190, 180], [206, 214]]);
      const w = "#eeeae2", d = "#d4cfc4", r = "#4a6a8c";
      rect(x, w, 76, 108, 110, 76); rect(x, d, 150, 108, 36, 76); poly(x, r, [[74, 110], [188, 110], [168, 88], [94, 88]]);
      rect(x, w, 168, 56, 22, 128); poly(x, r, [[164, 58], [194, 58], [179, 18]]);
      rect(x, w, 58, 86, 22, 98); poly(x, r, [[54, 88], [84, 88], [69, 56]]);
      rect(x, w, 112, 70, 28, 40); poly(x, r, [[108, 72], [144, 72], [126, 46]]);
      for (let i = 0; i < 5; i++) for (let k = 0; k < 3; k++) rect(x, "#5d6470", 84 + i * 18, 124 + k * 18, 6, 10);
      for (const [a, b] of [[64, 110], [173, 80], [120, 84]]) rect(x, "#5d6470", a + 3, b, 6, 10);
    }],
    ["Berliner Fernsehturm", "Berlin, Deutschland", x => {
      sky(x, "#7fb8e6", "#e2f0fb"); skyline(x, 236, "#8892a0"); rect(x, "#6a7380", 0, 234, S, 22);
      poly(x, "#d9d6cf", [[120, 236], [136, 236], [131, 104], [125, 104]]); poly(x, "#b9b5ac", [[128, 236], [136, 236], [131, 104], [128, 104]]);
      const g = x.createRadialGradient(120, 82, 3, 128, 90, 22); g.addColorStop(0, "#ffffff"); g.addColorStop(1, "#8f98a3");
      x.fillStyle = g; x.beginPath(); x.arc(128, 90, 22, 0, 7); x.fill(); rect(x, "#4d5560", 106, 88, 44, 4);
      rect(x, "#d9d6cf", 125, 40, 6, 30);
      for (let i = 0; i < 6; i++) rect(x, i % 2 ? "#ffffff" : "#d63a2f", 126.5, 6 + i * 6, 3, 6);
    }],
    ["Gateway Arch", "St. Louis, USA", x => {
      sky(x, "#7ab7e6", "#e4f1fb"); rect(x, "#6f9e5a", 0, 224, S, 32); skyline(x, 230, "#7c8796");
      const g = x.createLinearGradient(56, 0, 200, 0); g.addColorStop(0, "#9aa4ae"); g.addColorStop(0.45, "#ffffff"); g.addColorStop(1, "#7d8893");
      x.strokeStyle = g; x.lineCap = "butt";
      x.lineWidth = 14; x.beginPath(); x.moveTo(60, 230); x.bezierCurveTo(64, 120, 96, 30, 128, 30); x.bezierCurveTo(160, 30, 192, 120, 196, 230); x.stroke();
      x.lineWidth = 6; x.strokeStyle = "rgba(255,255,255,.35)"; x.beginPath(); x.moveTo(56, 230); x.bezierCurveTo(60, 120, 94, 26, 128, 26); x.stroke();
    }],
    ["Burj al Arab", "Dubai, VAE", x => {
      sky(x, "#f28e5c", "#fcd7a5"); circ(x, "#ffe7b0", 60, 150, 24); water(x, 214, "#2f8fb0", "#1b6585");
      poly(x, "#c9b48c", [[80, 216], [190, 216], [176, 226], [94, 226]]);
      x.fillStyle = "#ffffff"; x.beginPath(); x.moveTo(100, 216); x.lineTo(100, 34); x.quadraticCurveTo(196, 70, 176, 216); x.closePath(); x.fill();
      x.fillStyle = "#e3e6ea"; x.beginPath(); x.moveTo(140, 216); x.lineTo(140, 60); x.quadraticCurveTo(190, 100, 176, 216); x.fill();
      line(x, "#5d6470", 4, [[100, 216], [100, 30]]); line(x, "#5d6470", 3, [[100, 40], [150, 216]]); line(x, "#5d6470", 3, [[100, 120], [160, 140]]);
      rect(x, "#5d6470", 98, 8, 4, 26); ell(x, "#d8d0c0", 182, 96, 14, 4); line(x, "#5d6470", 2, [[170, 96], [158, 104]]);
    }],
    ["Tokyo Tower", "Tokio, Japan", x => {
      sky(x, "#88c0ea", "#e7f3fc"); skyline(x, 232, "#8c96a4"); rect(x, "#6c7480", 0, 230, S, 26);
      const o = "#e8492e", w = "#ffffff";
      poly(x, o, [[76, 232], [98, 232], [120, 150], [110, 150]]); poly(x, o, [[180, 232], [158, 232], [136, 150], [146, 150]]);
      rect(x, w, 82, 206, 92, 6);
      poly(x, o, [[108, 150], [148, 150], [138, 70], [118, 70]]); rect(x, w, 104, 136, 48, 12); rect(x, "#5d6470", 106, 140, 44, 4);
      rect(x, w, 114, 104, 28, 6);
      poly(x, o, [[118, 70], [138, 70], [131, 20], [125, 20]]); rect(x, w, 118, 64, 20, 8); rect(x, w, 124, 40, 8, 4);
      rect(x, o, 127, 4, 2, 18);
      lattice(x, "#b8341f", [110, 118], [146, 138], 150, 72, 6);
    }],
    ["Marina Bay Sands", "Singapur", x => {
      sky(x, "#1f2f5a", "#e58a6a"); water(x, 206, "#2a3e66", "#16264a");
      for (const tx of [58, 112, 166]) { poly(x, "#c9cfd8", [[tx, 206], [tx + 34, 206], [tx + 30, 92], [tx + 4, 92]]); poly(x, "#9aa3b0", [[tx + 17, 206], [tx + 34, 206], [tx + 30, 92], [tx + 17, 92]]);
        for (let y = 100; y < 204; y += 8) rect(x, "rgba(255,220,140,.6)", tx + 6, y, 22, 2); }
      poly(x, "#e9ecf0", [[40, 80], [236, 80], [222, 92], [52, 92]]); rect(x, "#4f8a5a", 60, 76, 150, 5); line(x, "#b9c0ca", 2, [[200, 92], [214, 92]]);
      x.fillStyle = "#f4f4f0"; for (let i = 0; i < 5; i++) { x.beginPath(); x.moveTo(26, 206); x.quadraticCurveTo(10 + i * 8, 180, 22 + i * 6, 172); x.quadraticCurveTo(30, 190, 26, 206); x.fill(); }
    }]
  ];

  const cache = {};
  function source(i) {
    if (cache[i]) return cache[i];
    const c = document.createElement("canvas"); c.width = c.height = S;
    L[i][2](c.getContext("2d"));
    return (cache[i] = c);
  }
  // Draw landmark i into target canvas at the given block count (pixel grid size)
  function draw(target, i, blocks) {
    const src = source(i), t = target.getContext("2d"), n = Math.max(2, Math.min(S, Math.round(blocks)));
    const tmp = draw.tmp || (draw.tmp = document.createElement("canvas"));
    tmp.width = tmp.height = n;
    const tc = tmp.getContext("2d"); tc.imageSmoothingEnabled = true; tc.imageSmoothingQuality = "high";
    tc.clearRect(0, 0, n, n); tc.drawImage(src, 0, 0, n, n);
    t.imageSmoothingEnabled = false; t.clearRect(0, 0, target.width, target.height);
    t.drawImage(tmp, 0, 0, n, n, 0, 0, target.width, target.height);
  }
  window.PixelArt = {list: L.map(([name, place]) => ({name, place})), draw};
})();
