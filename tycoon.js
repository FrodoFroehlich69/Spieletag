// Simplified pictures for every Runeterra-Tycoon field, plus the board drawn as one large texture.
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
    police(x) { C(x, "#0072bb", 50, 54, 36); R(x, "#1b1320", 26, 18, 48, 16); R(x, "#e0b23a", 44, 22, 12, 8); C(x, "#ffd9b8", 50, 60, 18); },
    // League of Legends themed pictures
    bandle(x) { R(x, "#6fae4a", 0, 78, 100, 22); R(x, "#efe2c0", 40, 52, 20, 28); C(x, "#c0392b", 50, 50, 30); R(x, "#efe2c0", 20, 50, 60, 4); C(x, "#fff", 38, 40, 5); C(x, "#fff", 60, 34, 6); C(x, "#fff", 52, 46, 3); R(x, "#5b4636", 46, 66, 8, 14); },
    ixtal(x) { R(x, "#2e7d4f", 0, 0, 100, 100); for (let k = 0; k < 4; k++) R(x, k % 2 ? "#c9b27a" : "#b39a5e", 18 + k * 8, 78 - k * 16, 64 - k * 16, 16); R(x, "#1fa39a", 44, 14, 12, 10); C(x, "#7df0d8", 50, 12, 5); },
    zaun(x) { R(x, "#3b3a40", 0, 0, 100, 100); P(x, "#7cb342", [[34, 10], [66, 10], [66, 40], [88, 86], [12, 86], [34, 40]]); P(x, "#3b3a40", [[38, 14], [62, 14], [62, 30], [38, 30]]); C(x, "#c6f36b", 40, 66, 6); C(x, "#c6f36b", 58, 72, 4); C(x, "#c6f36b", 52, 56, 3); L(x, "#9b8b6e", 4, [[30, 10], [70, 10]]); },
    piltover(x) { C(x, "#e7b84a", 50, 50, 40); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; R(x, "#e7b84a", 0, 0, 0, 0); x.save(); x.translate(50, 50); x.rotate(a); R(x, "#c4922b", -7, -48, 14, 14); x.restore(); } C(x, "#1b3a5c", 50, 50, 22); C(x, "#4fd2ff", 50, 50, 12); C(x, "#dff7ff", 46, 46, 4); },
    ionia(x) { R(x, "#f6dfe8", 0, 0, 100, 100); L(x, "#6b3d2a", 6, [[10, 92], [44, 56], [70, 30]]); L(x, "#6b3d2a", 4, [[44, 56], [74, 62]]); [[64, 22], [80, 32], [72, 50], [84, 60], [56, 40], [36, 46]].forEach(([a, b]) => { C(x, "#e46aa5", a, b, 9); C(x, "#ffd1e6", a, b, 3); }); },
    freljord(x) { R(x, "#d9eef8", 0, 0, 100, 100); x.strokeStyle = "#3b8fd6"; x.lineWidth = 6; x.lineCap = "round"; for (let k = 0; k < 3; k++) { x.save(); x.translate(50, 50); x.rotate(k * Math.PI / 3); x.beginPath(); x.moveTo(0, -40); x.lineTo(0, 40); x.moveTo(-10, -30); x.lineTo(0, -20); x.lineTo(10, -30); x.moveTo(-10, 30); x.lineTo(0, 20); x.lineTo(10, 30); x.stroke(); x.restore(); } },
    noxus(x) { R(x, "#2a1416", 0, 0, 100, 100); P(x, "#c62828", [[50, 8], [86, 30], [86, 70], [50, 92], [14, 70], [14, 30]]); P(x, "#2a1416", [[50, 22], [72, 36], [50, 50], [28, 36]]); P(x, "#2a1416", [[30, 50], [50, 62], [70, 50], [70, 66], [50, 80], [30, 66]]); },
    demacia(x) { R(x, "#e9eef6", 0, 0, 100, 100); P(x, "#2f6fc0", [[50, 10], [84, 22], [80, 60], [50, 92], [20, 60], [16, 22]]); P(x, "#e7b84a", [[50, 20], [56, 30], [56, 70], [50, 80], [44, 70], [44, 30]]); R(x, "#e7b84a", 32, 38, 36, 6); P(x, "#fff", [[16, 22], [2, 14], [10, 34]]); P(x, "#fff", [[84, 22], [98, 14], [90, 34]]); },
    nexus(x) { R(x, "#0a1428", 0, 0, 100, 100); P(x, "#6a7380", [[14, 92], [86, 92], [74, 74], [26, 74]]); P(x, "#3fb8ff", [[50, 6], [72, 40], [50, 76], [28, 40]]); P(x, "#bfeaff", [[50, 6], [60, 40], [50, 76]]); C(x, "#c8aa6e", 50, 84, 5); },
    fountain(x) { R(x, "#0a1428", 0, 0, 100, 100); C(x, "#c8aa6e", 50, 70, 34); C(x, "#3fb8ff", 50, 70, 26); C(x, "#bfeaff", 50, 70, 10); for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + (k - 2) * 0.45; L(x, "#7fd6ff", 4, [[50, 64], [50 + Math.cos(a) * 34, 60 + Math.sin(a) * 46]]); } },
    prison(x) { R(x, "#3a4048", 0, 0, 100, 100); R(x, "#5d6670", 10, 20, 80, 70); P(x, "#5d6670", [[10, 22], [50, 4], [90, 22]]); for (let k = 0; k < 5; k++) R(x, "#1b1320", 20 + k * 14, 34, 5, 56); R(x, "#c8aa6e", 10, 30, 80, 4); },
    warden(x) { C(x, "#3a4048", 50, 50, 44); P(x, "#c8aa6e", [[50, 14], [80, 30], [70, 70], [50, 86], [30, 70], [20, 30]]); L(x, "#1b1320", 7, [[34, 40], [66, 72]]); L(x, "#1b1320", 7, [[66, 40], [34, 72]]); },
    lane(x) { R(x, "#2e6b3f", 0, 0, 100, 100); P(x, "#b9a782", [[0, 66], [100, 34], [100, 56], [0, 88]]); R(x, "#6f7680", 30, 22, 20, 44); P(x, "#3b8fd6", [[26, 22], [54, 22], [40, 6]]); C(x, "#7fd6ff", 40, 34, 5); R(x, "#4d535b", 26, 60, 28, 8); },
    jungle(x) { R(x, "#1e4d2b", 0, 0, 100, 100); P(x, "#2f7a43", [[0, 100], [20, 30], [40, 100]]); P(x, "#3c9152", [[30, 100], [55, 18], [80, 100]]); P(x, "#2f7a43", [[64, 100], [86, 38], [100, 100]]); C(x, "#ffd23f", 30, 62, 4); C(x, "#ffd23f", 70, 56, 4); },
    baron(x) { R(x, "#241238", 0, 0, 100, 100); x.fillStyle = "#7b3fb8"; x.beginPath(); x.moveTo(20, 96); x.quadraticCurveTo(10, 40, 50, 22); x.quadraticCurveTo(90, 40, 80, 96); x.fill(); P(x, "#b57be6", [[30, 30], [22, 6], [40, 24]]); P(x, "#b57be6", [[70, 30], [78, 6], [60, 24]]); C(x, "#e9ff6b", 38, 46, 6); C(x, "#e9ff6b", 62, 46, 6); P(x, "#fff", [[36, 70], [42, 82], [48, 70], [54, 82], [60, 70], [64, 70], [50, 90], [36, 70]]); },
    drake(x) { R(x, "#3a1c10", 0, 0, 100, 100); P(x, "#e86b22", [[12, 60], [50, 20], [92, 50], [70, 58], [86, 80], [48, 70]]); P(x, "#ffb04a", [[50, 20], [40, 4], [60, 18]]); P(x, "#ffb04a", [[66, 30], [70, 10], [76, 34]]); C(x, "#ffe66b", 66, 42, 5); P(x, "#ffd23f", [[14, 62], [0, 70], [10, 52]]); },
    shop(x) { R(x, "#0a1428", 0, 0, 100, 100); C(x, "#e7b84a", 36, 62, 22); C(x, "#f2d16b", 36, 58, 22); C(x, "#e7b84a", 64, 46, 22); C(x, "#f2d16b", 64, 42, 22); x.fillStyle = "#8a6200"; x.font = "bold 26px sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("G", 64, 43); },
    turret(x) { R(x, "#0a1428", 0, 0, 100, 100); R(x, "#6f7680", 34, 30, 32, 58); P(x, "#c62828", [[28, 30], [72, 30], [50, 6]]); C(x, "#ff7a6b", 50, 44, 7); L(x, "#ff7a6b", 4, [[50, 44], [92, 92]]); R(x, "#4d535b", 28, 84, 44, 8); },
    rift(x) { R(x, "#0a1428", 10, 6, 80, 88); x.strokeStyle = "#c8aa6e"; x.lineWidth = 4; x.strokeRect(14, 10, 72, 80); x.fillStyle = "#c8aa6e"; x.font = "bold 60px sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("?", 50, 54); },
    team(x) { C(x, "#1e5aa8", 50, 50, 42); x.strokeStyle = "#c8aa6e"; x.lineWidth = 4; x.beginPath(); x.arc(50, 50, 40, 0, 7); x.stroke(); C(x, "#e9eef6", 36, 42, 9); C(x, "#e9eef6", 64, 42, 9); x.fillStyle = "#e9eef6"; x.beginPath(); x.arc(36, 70, 14, Math.PI, 0); x.fill(); x.beginPath(); x.arc(64, 70, 14, Math.PI, 0); x.fill(); }  };
  const BY_NAME = {"Drache": "drake", "Baron Nashor": "baron", "Dschungel": "jungle", "Item-Shop": "shop", "Turm-Beschuss": "turret", "Heulender Abgrund": "arctic", "Hextech-Akademie": "piltover"};
  const BY_GRP = ["bandle", "ixtal", "zaun", "piltover", "ionia", "freljord", "noxus", "demacia"];
  const BY_TYPE = {rail: "lane", ch: "rift", cc: "team", tax: "shop", go: "nexus", jail: "prison", free: "fountain", gojail: "warden"};
  const iconFor = f => BY_NAME[f.n] || (f.t === "prop" ? BY_GRP[f.g] : BY_TYPE[f.t]) || "rift";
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
    const kr = n => `${n.toLocaleString("de-DE")} Gold`;
    const font = (w, sz) => `${w} ${Math.round(sz)}px Nunito, "Helvetica Neue", Arial, sans-serif`;
    // Summoner's-Rift style map inside the ring: jungle, river, mid lane and the two bases
    x.fillStyle = "#0a1428"; x.fillRect(0, 0, S, S);
    const a0 = Cw * u, a1 = S - Cw * u, W = a1 - a0;
    x.save(); x.beginPath(); x.rect(a0, a0, W, W); x.clip();
    const jg = x.createRadialGradient(S / 2, S / 2, W * 0.1, S / 2, S / 2, W * 0.75); jg.addColorStop(0, "#2f6b3a"); jg.addColorStop(1, "#173d22"); x.fillStyle = jg; x.fillRect(a0, a0, W, W);
    // tree clumps
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let k = 0; k < 140; k++) { const tx = a0 + rnd() * W, ty = a0 + rnd() * W, r = W * (0.012 + rnd() * 0.02); x.fillStyle = k % 3 ? "#1d4f2b" : "#24603a"; x.beginPath(); x.arc(tx, ty, r, 0, 7); x.fill(); }
    // river from top-left to bottom-right
    x.strokeStyle = "#2a6f9e"; x.lineWidth = W * 0.13; x.lineCap = "round"; x.beginPath(); x.moveTo(a0, a0); x.bezierCurveTo(a0 + W * 0.35, a0 + W * 0.2, a0 + W * 0.65, a0 + W * 0.8, a1, a1); x.stroke();
    x.strokeStyle = "#4fa3cf"; x.lineWidth = W * 0.07; x.stroke();
    // mid lane from bottom-left to top-right, plus the inner side lanes
    const lane = (pts, w) => { x.strokeStyle = "#8c7b5a"; x.lineWidth = w; x.lineJoin = "round"; x.beginPath(); pts.forEach(([px_, py], i) => i ? x.lineTo(px_, py) : x.moveTo(px_, py)); x.stroke(); x.strokeStyle = "#b9a782"; x.lineWidth = w * 0.7; x.stroke(); };
    lane([[a0 + W * 0.12, a1 - W * 0.12], [a1 - W * 0.12, a0 + W * 0.12]], W * 0.09);
    lane([[a0 + W * 0.1, a1 - W * 0.14], [a0 + W * 0.06, a0 + W * 0.06], [a1 - W * 0.14, a0 + W * 0.1]], W * 0.05);
    lane([[a0 + W * 0.14, a1 - W * 0.1], [a1 - W * 0.06, a1 - W * 0.06], [a1 - W * 0.1, a0 + W * 0.14]], W * 0.05);
    // Baron and dragon pits on the river
    const pit = (px_, py, col, key) => { x.fillStyle = "#0a1428aa"; x.beginPath(); x.arc(px_, py, W * 0.075, 0, 7); x.fill(); x.strokeStyle = col; x.lineWidth = 6; x.stroke(); icon(x, key, px_, py, W * 0.1); };
    pit(a0 + W * 0.3, a0 + W * 0.26, "#b57be6", "baron"); pit(a0 + W * 0.7, a0 + W * 0.74, "#ffb04a", "drake");
    // bases with nexus crystals: blue bottom-left, red top-right
    const base = (px_, py, col, glow) => { x.fillStyle = col + "55"; x.beginPath(); x.arc(px_, py, W * 0.16, 0, 7); x.fill(); x.fillStyle = "#3a4048"; x.beginPath(); x.arc(px_, py, W * 0.06, 0, 7); x.fill();
      x.fillStyle = glow; x.beginPath(); x.moveTo(px_, py - W * 0.06); x.lineTo(px_ + W * 0.035, py); x.lineTo(px_, py + W * 0.045); x.lineTo(px_ - W * 0.035, py); x.closePath(); x.fill(); x.strokeStyle = "#c8aa6e"; x.lineWidth = 5; x.beginPath(); x.arc(px_, py, W * 0.06, 0, 7); x.stroke(); };
    base(a0 + W * 0.04, a1 - W * 0.04, "#2f6fc0", "#5fd0ff"); base(a1 - W * 0.04, a0 + W * 0.04, "#c62828", "#ff6b6b");
    // turrets along the mid lane
    [0.3, 0.7].forEach(f => { const tx = a0 + W * f, ty = a1 - W * f; x.fillStyle = f < 0.5 ? "#5fd0ff" : "#ff6b6b"; x.beginPath(); x.arc(tx, ty, W * 0.016, 0, 7); x.fill(); x.strokeStyle = "#c8aa6e"; x.lineWidth = 4; x.stroke(); });
    x.restore();
    x.strokeStyle = "#c8aa6e"; x.lineWidth = 8; x.strokeRect(a0, a0, W, W);    for (let i = 0; i < 40; i++) {
      const f = MF[i], corner = i % 10 === 0, side = Math.floor(i / 10), k = i % 10;
      // centre of tile in board units from top-left
      let cxu, cyu;
      if (side === 0) { cxu = corner ? Lw - Cw / 2 : Lw - Cw - (k - 0.5); cyu = Lw - Cw / 2; }
      else if (side === 1) { cxu = Cw / 2; cyu = corner ? Lw - Cw / 2 : Lw - Cw - (k - 0.5); }
      else if (side === 2) { cxu = corner ? Cw / 2 : Cw + (k - 0.5); cyu = Cw / 2; }
      else { cxu = Lw - Cw / 2; cyu = corner ? Cw / 2 : Cw + (k - 0.5); }
      const w = (corner ? Cw : 1) * u, h = Cw * u, ang = [0, Math.PI / 2, Math.PI, -Math.PI / 2][side];
      x.save(); x.translate(cxu * u, cyu * u); x.rotate(ang);
      x.fillStyle = corner ? "#13233d" : "#f3ead3"; x.fillRect(-w / 2, -h / 2, w, h);
      x.strokeStyle = "#785a28"; x.lineWidth = 4; x.strokeRect(-w / 2, -h / 2, w, h);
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
      x.fillStyle = corner ? "#f0e6d2" : "#1b1320";
      for (const ln of wrap(x, f.n, w - 12)) { x.fillText(ln, 0, y); y += fs * 1.1; }
      const isz = corner ? w * 0.46 : Math.min(w * 0.62, h * 0.32);
      const bottom = h / 2 - (f.p || f.a ? u * 0.2 : 8);
      icon(x, iconFor(f), 0, Math.min(y + isz / 2 + 4, bottom - isz / 2 - 4), isz);
      if (f.s && corner) { x.font = font(700, Math.min(u * 0.12, (w - 16) / Math.max(1, f.s.length) * 1.9)); x.fillStyle = "#c8aa6e"; x.textBaseline = "bottom"; x.fillText(f.s, 0, h / 2 - 10); }
      if (f.p || f.a) { x.font = font(800, u * 0.14); x.fillStyle = "#1b1320"; x.textBaseline = "bottom"; x.fillText(kr(f.p || f.a), 0, h / 2 - 8); }
      x.restore();
    }
    // Centre: title along the mid lane and the two card piles in the jungle
    x.save(); x.translate(S / 2, S / 2); x.rotate(-Math.PI / 4);
    x.font = `400 ${Math.round(u * 0.78)}px "Lilita One", Impact, sans-serif`; x.textAlign = "center"; x.textBaseline = "middle";
    x.fillStyle = "#0a1428"; x.fillText("RUNETERRA-TYCOON", 7, 7); x.fillStyle = "#c8aa6e"; x.fillText("RUNETERRA-TYCOON", 0, 0);
    x.font = `800 ${Math.round(u * 0.2)}px Nunito, Arial, sans-serif`; x.fillStyle = "#f0e6d2"; x.fillText("SUMMONER'S RIFT EDITION", 0, u * 0.62);
    x.restore();
    const pile = (cx, cy, col, label, key) => { x.save(); x.translate(cx, cy); x.rotate(Math.PI / 4);
      for (let k = 2; k >= 0; k--) { x.fillStyle = k ? "#00000044" : col; x.fillRect(-u * 0.95 + k * 6, -u * 0.6 + k * 6, u * 1.9, u * 1.2); }
      x.strokeStyle = "#c8aa6e"; x.lineWidth = 5; x.strokeRect(-u * 0.95, -u * 0.6, u * 1.9, u * 1.2);
      icon(x, key, -u * 0.45, 0, u * 0.8); x.fillStyle = "#f0e6d2"; x.font = font(800, u * 0.2); x.textAlign = "center"; x.textBaseline = "middle"; wrap(x, label, u * 0.9).forEach((ln, k, all) => x.fillText(ln, u * 0.42, (k - (all.length - 1) / 2) * u * 0.24)); x.restore(); };
    pile(S * 0.3, S * 0.55, "#13233d", "Rift-Ereignis", "rift"); pile(S * 0.7, S * 0.45, "#1e5aa8", "Teamkasse", "team");    return {canvas: c, L: Lw, C: Cw};
  }
  window.TycoonArt = {icon, iconFor, board};
})();
