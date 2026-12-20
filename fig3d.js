// Low-poly 3D player figures: podium scene, editor preview and item thumbnails.
(function () {
  if (!window.THREE) return;
  const T = THREE;
  const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  const list = arr => arr.map(([id, name, lock]) => ({id, name, lock: lock || ""}));
  const HATS = list([["none", "Keine"], ["pirate", "Pirat"], ["cowboy", "Cowboy"], ["beanie", "Beanie"], ["party", "Partyhut"],
    ["santa", "Weihnachtsmütze"], ["tophat", "Zylinder"], ["cone", "Pylone"], ["viking", "Wikinger"],
    ["chef", "Kochmütze"], ["cap", "Basecap"], ["wizard", "Zauberer"],
    ["crown", "Goldkrone", "gold"], ["firehelm", "Flammenhelm", "fire"], ["rainbowtop", "Regenbogen-Zylinder", "rainbow"]]);
  const CAPES = list([["none", "Keins"], ["classic", "Klassisch"], ["forest", "Wald"], ["water", "Wasser"], ["cosmic", "Kosmos"],
    ["candy", "Zuckerstange"], ["chess", "Schach"], ["wire", "Gitter"],
    ["gold", "Gold", "gold"], ["fire", "Feuer", "fire"], ["rainbow", "Regenbogen", "rainbow"]]);
  const ARMORS = list([["none", "Keine"], ["leather", "Leder"], ["iron", "Eisen"], ["knight", "Ritter"], ["samurai", "Samurai"], ["space", "Weltraum"],
    ["goldarmor", "Goldrüstung", "gold"], ["firearmor", "Feuerrüstung", "fire"], ["rainbowarmor", "Regenbogenrüstung", "rainbow"]]);
  const WEAPONS = list([["none", "Keine"], ["sword", "Schwert"], ["axe", "Axt"], ["hammer", "Hammer"], ["spear", "Speer"], ["wand", "Zauberstab"], ["ladle", "Kochlöffel"],
    ["goldsword", "Goldschwert", "gold"], ["firesword", "Feuerschwert", "fire"], ["rainbowsword", "Regenbogenschwert", "rainbow"]]);
  const ITEMS = {hat: HATS, cape: CAPES, armor: ARMORS, weapon: WEAPONS};
  const BASE = {crown: "crown", firehelm: "viking", rainbowtop: "tophat", goldarmor: "knight", firearmor: "samurai", rainbowarmor: "iron",
    goldsword: "sword", firesword: "sword", rainbowsword: "sword"};
  const lockOf = (k, id) => (ITEMS[k].find(x => x.id === id) || {}).lock || "";

  const mat = (c, o) => new T.MeshStandardMaterial(Object.assign({color: c, flatShading: true, roughness: 0.75, metalness: 0}, o || {}));
  function mesh(geo, m, x, y, z) {
    const o = new T.Mesh(geo, m);
    o.position.set(x || 0, y || 0, z || 0);
    o.castShadow = true;
    return o;
  }
  const group = (...kids) => { const g = new T.Group(); kids.forEach(k => g.add(k)); return g; };

  // ---------- Hats (head-local coordinates, head radius 0.56) ----------
  const HB = {
    pirate() {
      const d = mat(0x2a2530), gold = mat(0xe0a83a, {metalness: 0.4, roughness: 0.5});
      return group(mesh(new T.CylinderGeometry(0.98, 0.98, 0.05, 3), gold, 0, 0.36),
        mesh(new T.CylinderGeometry(0.92, 0.92, 0.1, 3), d, 0, 0.42),
        mesh(new T.CylinderGeometry(0.62, 0.88, 0.3, 3), d, 0, 0.6),
        mesh(new T.CylinderGeometry(0.42, 0.55, 0.34, 8), d, 0, 0.72));
    },
    cowboy() {
      const b = mat(0x9a6a3f), k = mat(0x4a3020);
      const brim = mesh(new T.CylinderGeometry(1.0, 0.95, 0.06, 14), b, 0, 0.4);
      return group(brim, mesh(new T.CylinderGeometry(0.4, 0.5, 0.55, 8), b, 0, 0.7), mesh(new T.CylinderGeometry(0.505, 0.505, 0.12, 8), k, 0, 0.49));
    },
    beanie() {
      return group(mesh(new T.SphereGeometry(0.53, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), mat(0x2f3440), 0, 0.3),
        mesh(new T.CylinderGeometry(0.55, 0.55, 0.16, 12), mat(0xd8e33a), 0, 0.36));
    },
    party() {
      return group(mesh(new T.ConeGeometry(0.38, 0.95, 8), mat(0xff4fa3), 0, 0.8),
        mesh(new T.CylinderGeometry(0.3, 0.33, 0.1, 8), mat(0x3ad1ff), 0, 0.62),
        mesh(new T.IcosahedronGeometry(0.13, 0), mat(0xffd23f), 0, 1.3));
    },
    santa() {
      const red = mat(0xd62839), white = mat(0xffffff);
      const tip = group(mesh(new T.ConeGeometry(0.44, 1.0, 8), red, 0, 0.5), mesh(new T.IcosahedronGeometry(0.14, 0), white, 0, 1.02));
      tip.position.y = 0.36; tip.rotation.z = -0.4;
      const rim = mesh(new T.TorusGeometry(0.47, 0.11, 6, 14), white, 0, 0.38); rim.rotation.x = Math.PI / 2;
      return group(tip, rim);
    },
    crown() {
      const gold = mat(0xffc93c, {metalness: 0.5, roughness: 0.35, side: T.DoubleSide}), gem = mat(0xd7263d, {roughness: 0.2});
      const g = group(mesh(new T.CylinderGeometry(0.44, 0.44, 0.26, 10, 1, true), gold, 0, 0.5));
      for (let i = 0; i < 6; i++) {
        const a = i / 6 * Math.PI * 2;
        g.add(mesh(new T.ConeGeometry(0.08, 0.22, 4), gold, Math.sin(a) * 0.44, 0.74, Math.cos(a) * 0.44));
        g.add(mesh(new T.IcosahedronGeometry(0.05, 0), gem, Math.sin(a + 0.5) * 0.45, 0.5, Math.cos(a + 0.5) * 0.45));
      }
      return g;
    },
    tophat() {
      const k = mat(0x1d1a22);
      return group(mesh(new T.CylinderGeometry(0.72, 0.72, 0.05, 16), k, 0, 0.38), mesh(new T.CylinderGeometry(0.42, 0.4, 0.75, 12), k, 0, 0.77),
        mesh(new T.CylinderGeometry(0.425, 0.425, 0.12, 12), mat(0xd7263d), 0, 0.48));
    },
    cone() {
      const o = mat(0xff7a1a);
      return group(mesh(new T.BoxGeometry(0.95, 0.07, 0.95), o, 0, 0.36), mesh(new T.ConeGeometry(0.42, 1.1, 12), o, 0, 0.94),
        mesh(new T.CylinderGeometry(0.175, 0.205, 0.14, 12), mat(0xffffff), 0, 1.0));
    },
    viking() {
      const ivory = mat(0xf1e6c8);
      const hL = mesh(new T.ConeGeometry(0.11, 0.6, 6), ivory, -0.55, 0.6); hL.rotation.z = 0.75;
      const hR = mesh(new T.ConeGeometry(0.11, 0.6, 6), ivory, 0.55, 0.6); hR.rotation.z = -0.75;
      return group(mesh(new T.SphereGeometry(0.53, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), mat(0x9aa1ab, {metalness: 0.5, roughness: 0.4}), 0, 0.3),
        mesh(new T.CylinderGeometry(0.55, 0.55, 0.1, 12), mat(0x6b4a2b), 0, 0.33), hL, hR);
    },
    chef() {
      const w = mat(0xffffff);
      const g = group(mesh(new T.CylinderGeometry(0.44, 0.4, 0.45, 12), w, 0, 0.55), mesh(new T.IcosahedronGeometry(0.3, 1), w, 0, 0.95));
      for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; g.add(mesh(new T.IcosahedronGeometry(0.24, 1), w, Math.sin(a) * 0.25, 0.86, Math.cos(a) * 0.25)); }
      return g;
    },
    cap() {
      const r = mat(0x2463d6);
      const visor = mesh(new T.CylinderGeometry(0.5, 0.5, 0.04, 16, 1, false, -Math.PI / 2, Math.PI), r, 0, 0.33, 0.22);
      return group(mesh(new T.SphereGeometry(0.54, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2), r, 0, 0.3), visor,
        mesh(new T.SphereGeometry(0.06, 6, 4), mat(0xffffff), 0, 0.84));
    },
    wizard() {
      const p = mat(0x4b2a9a), y = mat(0xffd23f, {metalness: 0.3});
      const cone = mesh(new T.ConeGeometry(0.48, 1.35, 8), p, 0, 1.05); cone.rotation.z = 0.08;
      return group(mesh(new T.CylinderGeometry(0.88, 0.88, 0.05, 14), p, 0, 0.36), cone,
        mesh(new T.CylinderGeometry(0.47, 0.49, 0.1, 8), y, 0, 0.44),
        mesh(new T.OctahedronGeometry(0.1, 0), y, 0.12, 1.0, 0.3), mesh(new T.OctahedronGeometry(0.07, 0), y, -0.15, 1.3, 0.2));
    }
  };

  // ---------- Cape textures ----------
  const texCache = {}, KEEP = new Set();
  function canvasTex(draw) {
    const c = document.createElement("canvas"); c.width = 128; c.height = 256;
    draw(c.getContext("2d"), 128, 256);
    const t = new T.CanvasTexture(c); KEEP.add(t); return t;
  }
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const CT = {
    classic: (x, w, h) => { x.fillStyle = "#8b1e2d"; x.fillRect(0, 0, w, h); x.fillStyle = "#ffc93c"; x.fillRect(0, h - 14, w, 6); },
    gold: (x, w, h) => {
      const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#fff1a8"); g.addColorStop(0.5, "#e0b23a"); g.addColorStop(1, "#a87a12");
      x.fillStyle = g; x.fillRect(0, 0, w, h);
      for (let i = 0; i < 260; i++) { x.fillStyle = `rgba(255,255,220,${rnd() * 0.5})`; x.fillRect(rnd() * w, rnd() * h, 2, 2); }
    },
    rainbow: (x, w, h) => { for (let i = 0; i < h; i += 2) { x.fillStyle = `hsl(${(i / h) * 360} 88% 58%)`; x.fillRect(0, i, w, 2); }
      for (let i = 0; i < 40; i++) { x.fillStyle = "rgba(255,255,255,.35)"; x.beginPath(); x.arc(rnd() * w, rnd() * h, rnd() * 3 + 1, 0, 7); x.fill(); } },
    fire: (x, w, h) => {
      const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#3a0a05"); g.addColorStop(0.45, "#c2290c"); g.addColorStop(0.8, "#ff8a1a"); g.addColorStop(1, "#ffe066");
      x.fillStyle = g; x.fillRect(0, 0, w, h);
      for (let i = 0; i < 26; i++) { const cx = rnd() * w, by = h * (0.5 + rnd() * 0.55), ht = 40 + rnd() * 90;
        x.fillStyle = rnd() > 0.5 ? "rgba(255,200,40,.55)" : "rgba(255,110,20,.5)";
        x.beginPath(); x.moveTo(cx - 10, by); x.quadraticCurveTo(cx - 12, by - ht * 0.5, cx, by - ht); x.quadraticCurveTo(cx + 12, by - ht * 0.5, cx + 10, by); x.fill(); }
    },
    forest: (x, w, h) => { x.fillStyle = "#1f3d1f"; x.fillRect(0, 0, w, h);
      const cs = ["#2f5d2a", "#477a2e", "#6b9a35", "#1a2f19", "#8fb34a"];
      for (let i = 0; i < 420; i++) { x.fillStyle = cs[i % cs.length]; x.beginPath(); x.ellipse(rnd() * w, rnd() * h, 3 + rnd() * 5, 2 + rnd() * 3, rnd() * 3, 0, 7); x.fill(); } },
    water: (x, w, h) => {
      const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#5fd3ff"); g.addColorStop(1, "#0b4fa8"); x.fillStyle = g; x.fillRect(0, 0, w, h);
      x.strokeStyle = "rgba(255,255,255,.55)"; x.lineWidth = 2;
      for (let y = 8; y < h; y += 14) { x.beginPath(); for (let xx = 0; xx <= w; xx += 4) x.lineTo(xx, y + Math.sin(xx / 9 + y) * 3); x.stroke(); }
    },
    cosmic: (x, w, h) => {
      const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#1a0b3a"); g.addColorStop(1, "#3d1170"); x.fillStyle = g; x.fillRect(0, 0, w, h);
      for (let i = 0; i < 6; i++) { const r = x.createRadialGradient(rnd() * w, rnd() * h, 0, rnd() * w, rnd() * h, 60); r.addColorStop(0, "rgba(255,90,200,.35)"); r.addColorStop(1, "rgba(255,90,200,0)"); x.fillStyle = r; x.fillRect(0, 0, w, h); }
      for (let i = 0; i < 160; i++) { x.fillStyle = `rgba(255,255,255,${0.4 + rnd() * 0.6})`; x.fillRect(rnd() * w, rnd() * h, rnd() > 0.9 ? 3 : 1.5, rnd() > 0.9 ? 3 : 1.5); }
    },
    candy: (x, w, h) => { x.fillStyle = "#ffffff"; x.fillRect(0, 0, w, h); x.fillStyle = "#d62839";
      for (let i = -h; i < h * 2; i += 36) { x.beginPath(); x.moveTo(0, i); x.lineTo(w, i - 60); x.lineTo(w, i - 42); x.lineTo(0, i + 18); x.fill(); } },
    chess: (x, w, h) => { for (let r = 0; r < 16; r++) for (let c = 0; c < 8; c++) { x.fillStyle = (r + c) % 2 ? "#1b1b1f" : "#f4f4f4"; x.fillRect(c * 16, r * 16, 16, 16); } }
  };
  function getTex(id) {
    if (!texCache[id]) {
      seed = 7 + id.length * 31; texCache[id] = canvasTex(CT[id] || CT.classic);
      if (id === "rainbow") { texCache[id].wrapS = texCache[id].wrapT = T.RepeatWrapping; }
    }
    return texCache[id];
  }
  const KEEPM = new Set();
  let SKIN = null;
  function skins() {
    if (SKIN) return SKIN;
    SKIN = {
      gold: mat(0xffc93c, {metalness: 0.35, roughness: 0.3, emissive: 0x3a2a00}),
      fire: new T.MeshStandardMaterial({map: getTex("fire"), emissive: 0xff5a00, emissiveIntensity: 0.45, flatShading: true, roughness: 0.6}),
      rainbow: new T.MeshStandardMaterial({map: getTex("rainbow"), emissive: 0x202020, flatShading: true, roughness: 0.45})
    };
    Object.values(SKIN).forEach(m => KEEPM.add(m));
    return SKIN;
  }
  function applySkin(g, kind) { if (!kind) return g; const m = skins()[kind]; g.traverse(o => { if (o.isMesh) o.material = m; }); return g; }
  // Rainbow runs top to bottom, fire flickers
  function tickFx(t) {
    if (reduce) return;
    if (texCache.rainbow) texCache.rainbow.offset.y = (t * 0.25) % 1;
    if (SKIN) SKIN.fire.emissiveIntensity = 0.45 + Math.sin(t * 14) * 0.12 + Math.sin(t * 5.3) * 0.08;
  }

  // ---------- Armor (body coordinates) ----------
  const AB = {
    leather() {
      const m = mat(0x8a5a33), d = mat(0x4a2f1c);
      return group(mesh(new T.CylinderGeometry(0.47, 0.52, 0.55, 8), m, 0, 1.4), mesh(new T.CylinderGeometry(0.53, 0.53, 0.12, 8), d, 0, 0.86),
        mesh(new T.BoxGeometry(0.14, 0.12, 0.05), mat(0xe0a83a, {metalness: 0.4}), 0, 0.86, 0.53), mesh(new T.BoxGeometry(0.06, 0.62, 0.04), d, 0.18, 1.38, 0.5));
    },
    iron() {
      const m = mat(0xa9b1bb, {metalness: 0.45, roughness: 0.45});
      return group(mesh(new T.CylinderGeometry(0.47, 0.53, 0.62, 8), m, 0, 1.42), pauldrons(m), mesh(new T.CylinderGeometry(0.53, 0.53, 0.12, 8), mat(0x4a4f58), 0, 0.86));
    },
    knight() {
      const m = mat(0xdfe4ea, {metalness: 0.5, roughness: 0.35}), blue = mat(0x2457b8), gold = mat(0xffc93c, {metalness: 0.3});
      return group(mesh(new T.CylinderGeometry(0.47, 0.53, 0.62, 8), m, 0, 1.42), pauldrons(m), mesh(new T.BoxGeometry(0.42, 0.66, 0.04), blue, 0, 1.24, 0.5),
        mesh(new T.BoxGeometry(0.08, 0.36, 0.05), gold, 0, 1.3, 0.53), mesh(new T.BoxGeometry(0.26, 0.07, 0.05), gold, 0, 1.36, 0.53),
        mesh(new T.CylinderGeometry(0.53, 0.53, 0.1, 8), mat(0x4a4f58), 0, 0.86));
    },
    samurai() {
      const m = mat(0xb3202a, {roughness: 0.4}), k = mat(0x1d1a22), g = new T.Group();
      g.add(mesh(new T.CylinderGeometry(0.47, 0.53, 0.62, 8), m, 0, 1.42));
      [0.98, 0.86].forEach((y, i) => g.add(mesh(new T.CylinderGeometry(0.54 + i * 0.03, 0.58 + i * 0.03, 0.12, 8), i ? k : m, 0, y)));
      [-1, 1].forEach(sd => { const pb = mesh(new T.BoxGeometry(0.34, 0.08, 0.42), m, sd * 0.62, 1.66); pb.rotation.z = -sd * 0.45; g.add(pb);
        const pb2 = mesh(new T.BoxGeometry(0.34, 0.06, 0.42), k, sd * 0.66, 1.58); pb2.rotation.z = -sd * 0.45; g.add(pb2); });
      return g;
    },
    space() {
      const w = mat(0xf1f4f8, {roughness: 0.4}), glow = new T.MeshStandardMaterial({color: 0x3ad1ff, emissive: 0x1a8fff, emissiveIntensity: 0.8, flatShading: true});
      return group(mesh(new T.CylinderGeometry(0.47, 0.53, 0.62, 8), w, 0, 1.42), pauldrons(w), mesh(new T.BoxGeometry(0.3, 0.18, 0.06), glow, 0, 1.5, 0.5),
        mesh(new T.CylinderGeometry(0.53, 0.53, 0.12, 8), glow, 0, 0.86));
    }
  };
  function pauldrons(m) {
    return group(mesh(new T.SphereGeometry(0.25, 8, 4, 0, Math.PI * 2, 0, Math.PI / 2), m, -0.56, 1.64), mesh(new T.SphereGeometry(0.25, 8, 4, 0, Math.PI * 2, 0, Math.PI / 2), m, 0.56, 1.64));
  }
  // ---------- Weapons (grip at origin, pointing +y) ----------
  const wood = () => mat(0x7a5232), steel = () => mat(0xd6dde5, {metalness: 0.55, roughness: 0.3});
  const WB = {
    sword: () => group(mesh(new T.CylinderGeometry(0.04, 0.04, 0.26, 6), mat(0x4a2f1c), 0, 0), mesh(new T.BoxGeometry(0.32, 0.06, 0.08), mat(0xe0a83a, {metalness: 0.4}), 0, 0.15),
      mesh(new T.BoxGeometry(0.11, 0.82, 0.035), steel(), 0, 0.59), mesh(new T.ConeGeometry(0.078, 0.16, 4), steel(), 0, 1.08)),
    axe: () => group(mesh(new T.CylinderGeometry(0.035, 0.04, 1.0, 6), wood(), 0, 0.3), mesh(new T.BoxGeometry(0.3, 0.26, 0.05), steel(), 0.15, 0.68),
      mesh(new T.BoxGeometry(0.08, 0.42, 0.05), steel(), 0.32, 0.68)),
    hammer: () => group(mesh(new T.CylinderGeometry(0.035, 0.04, 0.95, 6), wood(), 0, 0.3), mesh(new T.BoxGeometry(0.46, 0.24, 0.24), mat(0x6b7280, {metalness: 0.4}), 0, 0.82)),
    spear: () => group(mesh(new T.CylinderGeometry(0.03, 0.03, 1.6, 6), wood(), 0, 0.5), mesh(new T.ConeGeometry(0.08, 0.32, 4), steel(), 0, 1.46),
      mesh(new T.CylinderGeometry(0.05, 0.05, 0.08, 6), mat(0xd7263d), 0, 1.26)),
    wand: () => group(mesh(new T.CylinderGeometry(0.025, 0.04, 0.62, 6), mat(0x3b2416), 0, 0.15),
      mesh(new T.OctahedronGeometry(0.13, 0), new T.MeshStandardMaterial({color: 0xffd23f, emissive: 0xffa000, emissiveIntensity: 0.7, flatShading: true}), 0, 0.55)),
    ladle: () => group(mesh(new T.CylinderGeometry(0.03, 0.03, 0.72, 6), mat(0xc89a62), 0, 0.2),
      mesh(new T.SphereGeometry(0.15, 8, 5, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), mat(0xc89a62, {side: T.DoubleSide}), 0, 0.68))
  };
  const buildHat = id => HB[BASE[id] || id] ? applySkin(HB[BASE[id] || id](), lockOf("hat", id)) : null;
  const buildArmor = id => AB[BASE[id] || id] ? applySkin(AB[BASE[id] || id](), lockOf("armor", id)) : null;
  const buildWeapon = id => WB[BASE[id] || id] ? applySkin(WB[BASE[id] || id](), lockOf("weapon", id)) : null;

  function capeMaterial(id) {
    if (id === "wire") return new T.MeshBasicMaterial({color: 0xa6ff3a, wireframe: true, side: T.DoubleSide});
    const o = {map: getTex(id), side: T.DoubleSide, flatShading: false, roughness: 0.7};
    if (id === "gold") Object.assign(o, {metalness: 0.15, roughness: 0.35, emissive: 0x3a2a00});
    if (id === "fire") Object.assign(o, {emissive: 0x3a1000});
    if (id === "cosmic") Object.assign(o, {emissive: 0x150530});
    return new T.MeshStandardMaterial(o);
  }
  function capeMesh(id) {
    const geo = new T.PlaneGeometry(1, 1.5, 6, 10), pos = geo.attributes.position, base = [];
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i), v = (0.75 - y) / 1.5, X = x * (0.9 + 0.5 * v);
      const Z = -0.52 - 0.14 * v + 0.3 * X * X;
      base.push([X, 1.82 - v * 1.5, Z, v]);
      pos.setXYZ(i, X, 1.82 - v * 1.5, Z);
    }
    geo.computeVertexNormals();
    const m = new T.Mesh(geo, capeMaterial(id)); m.castShadow = true; m.userData.base = base;
    return m;
  }
  function waveCape(m, t) {
    const pos = m.geometry.attributes.position, b = m.userData.base;
    for (let i = 0; i < b.length; i++) { const [x, y, z, v] = b[i]; pos.setZ(i, z - Math.abs(Math.sin(t * 1.8 + v * 3 + x * 1.5)) * 0.08 * v); }
    pos.needsUpdate = true;
  }

  // ---------- Face texture ----------
  function faceTex(p) {
    const c = document.createElement("canvas"); c.width = c.height = 256;
    const x = c.getContext("2d"), t = new T.CanvasTexture(c);
    x.fillStyle = p.color; x.fillRect(0, 0, 256, 256);
    x.fillStyle = "#fff"; x.font = "150px 'Lilita One', Impact, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle";
    x.fillText((p.name.trim()[0] || "?").toUpperCase(), 128, 140);
    if (p.img) { const im = new Image(); im.onload = () => { x.drawImage(im, 0, 0, 256, 256); t.needsUpdate = true; }; im.src = p.img; }
    return t;
  }

  // ---------- Figure ----------
  const GREY = new T.Color(0x77707f);
  function build(p) {
    const base = new T.Color(p.color), bodyMat = mat(base.clone()), dark = mat(base.clone().multiplyScalar(0.55)), skin = mat(0xffd2ad), shoe = mat(0x221b28);
    const root = new T.Group(), body = new T.Group(); root.add(body);
    body.add(mesh(new T.CylinderGeometry(0.17, 0.15, 0.72, 6), dark, -0.2, 0.42), mesh(new T.CylinderGeometry(0.17, 0.15, 0.72, 6), dark, 0.2, 0.42),
      mesh(new T.BoxGeometry(0.3, 0.14, 0.42), shoe, -0.2, 0.07, 0.06), mesh(new T.BoxGeometry(0.3, 0.14, 0.42), shoe, 0.2, 0.07, 0.06),
      mesh(new T.CylinderGeometry(0.42, 0.5, 0.95, 8), bodyMat, 0, 1.24), mesh(new T.CylinderGeometry(0.15, 0.15, 0.2, 6), skin, 0, 1.78));
    const arm = side => { const g = new T.Group(); g.position.set(side * 0.56, 1.62, 0);
      g.add(mesh(new T.CylinderGeometry(0.12, 0.11, 0.7, 6), bodyMat, 0, -0.35), mesh(new T.IcosahedronGeometry(0.14, 0), skin, 0, -0.74)); body.add(g); return g; };
    const armL = arm(-1), armR = arm(1);
    const head = new T.Group(); head.position.y = 2.28; body.add(head);
    head.add(mesh(new T.IcosahedronGeometry(0.56, 1), bodyMat));
    const ftex = faceTex(p);
    head.add(mesh(new T.CircleGeometry(0.34, 28), new T.MeshStandardMaterial({map: ftex, roughness: 0.9}), 0, -0.05, 0.535),
      mesh(new T.TorusGeometry(0.34, 0.035, 6, 28), mat(0xffffff), 0, -0.05, 0.535));
    const hat = buildHat(p.hat); if (hat) head.add(hat);
    const arm2 = buildArmor(p.armor); if (arm2) body.add(arm2);
    const wp = buildWeapon(p.weapon); if (wp) { wp.position.y = -0.74; wp.rotation.x = Math.PI / 2; armR.add(wp); }
    let cape = null;
    if (p.cape && p.cape !== "none") { cape = capeMesh(p.cape); body.add(cape); }
    // Moods: rain cloud and sparkles
    const rain = new T.Group(), cm = mat(0x9aa3b5);
    rain.add(mesh(new T.IcosahedronGeometry(0.3, 0), cm, -0.25, 0), mesh(new T.IcosahedronGeometry(0.36, 0), cm, 0.1, 0.08), mesh(new T.IcosahedronGeometry(0.26, 0), cm, 0.42, -0.02));
    const drops = [];
    for (let i = 0; i < 6; i++) { const d = mesh(new T.BoxGeometry(0.04, 0.16, 0.04), new T.MeshBasicMaterial({color: 0x7fb3ff}), -0.35 + i * 0.15, -0.3); drops.push(d); rain.add(d); }
    rain.position.y = 3.65; rain.visible = false; root.add(rain);
    const spark = new T.Group(), sm = new T.MeshBasicMaterial({color: 0xffd23f});
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; spark.add(mesh(new T.OctahedronGeometry(0.1, 0), sm, Math.sin(a) * 1.0, (i % 2) * 0.35, Math.cos(a) * 1.0)); }
    spark.position.y = 2.5; spark.visible = false; root.add(spark);
    return {root, body, armL, armR, head, cape, bodyMat, base, rain, drops, spark, mood: null, ftex};
  }
  function dispose(obj) {
    obj.traverse(o => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) [].concat(o.material).forEach(m => { if (KEEPM.has(m)) return; if (m.map && !KEEP.has(m.map)) m.map.dispose(); m.dispose(); });
    });
  }
  function animate(f, t, i) {
    let up = 0, down = 0;
    if (f.mood) {
      const a = (Date.now() - f.mood.t) / 1000, dur = f.mood.m === "up" ? 3.5 : 4;
      if (a >= 0 && a < dur) { const w = Math.max(0, Math.min(1, a / 0.3, (dur - a) / 0.5)); if (f.mood.m === "up") up = w; else down = w; }
    }
    const idle = reduce ? 0 : 1;
    f.root.rotation.y = (f.turn || 0) + Math.sin(t * 0.7 + i * 1.7) * 0.22 * idle;
    f.body.position.y = (reduce ? 0.2 : Math.abs(Math.sin(t * Math.PI * 2.4)) * 0.45) * up + Math.sin(t * 2 + i) * 0.015 * idle - 0.07 * down;
    f.body.scale.y = 1 - 0.05 * down;
    f.armL.rotation.z = -0.12 - 2.5 * up + Math.sin(t * 12) * 0.15 * up * idle + 0.12 * down;
    f.armR.rotation.z = 0.12 + 2.5 * up - Math.sin(t * 12) * 0.15 * up * idle - 0.12 * down;
    f.head.rotation.x = 0.5 * down;
    f.head.rotation.z = Math.sin(t * 1.3 + i) * 0.05 * idle;
    f.bodyMat.color.copy(f.base).lerp(GREY, 0.6 * down);
    f.rain.visible = down > 0.05; f.spark.visible = up > 0.05;
    if (f.rain.visible) f.drops.forEach((d, k) => { d.position.y = -0.3 - ((t * 1.6 + k * 0.37) % 1) * 1.0; });
    if (f.spark.visible) { f.spark.rotation.y = t * 2.5; f.spark.scale.setScalar(up); }
    if (f.cape && !reduce) waveCape(f.cape, t + i);
  }

  function lights(scene) {
    scene.add(new T.HemisphereLight(0xffffff, 0x553366, 0.8));
    const dl = new T.DirectionalLight(0xffffff, 0.8); dl.position.set(3, 8, 6); dl.castShadow = true;
    dl.shadow.mapSize.set(1024, 1024); Object.assign(dl.shadow.camera, {left: -5, right: 5, top: 6, bottom: -2, near: 1, far: 20});
    scene.add(dl);
    const rim = new T.DirectionalLight(0xffc6e0, 0.35); rim.position.set(-4, 3, -5); scene.add(rim);
  }
  function renderer() {
    const r = new T.WebGLRenderer({antialias: true, alpha: true});
    r.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap;
    r.domElement.style.display = "block";
    return r;
  }
  const sig = p => p ? [p.id, p.color, p.hat, p.cape, p.armor, p.weapon, p.name.trim()[0] || "", (p.img || "").length, (p.img || "").slice(-24)].join("|") : "-";

  // ---------- Podium ----------
  let POD = null;
  function numTex(n, bg, h) {
    const H = Math.round(256 * h / 1.75), c = document.createElement("canvas"); c.width = 256; c.height = H;
    const x = c.getContext("2d"); x.fillStyle = bg; x.fillRect(0, 0, 256, H);
    x.fillStyle = "#2b1d3a"; x.font = `${Math.round(Math.min(110, H * 0.75))}px 'Lilita One', Impact, sans-serif`; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(n, 128, H * 0.55);
    return new T.CanvasTexture(c);
  }
  function makePodium() {
    const r = renderer(), scene = new T.Scene(), cam = new T.PerspectiveCamera(30, 1, 0.1, 100);
    lights(scene);
    const floor = new T.Mesh(new T.CircleGeometry(6, 32), new T.ShadowMaterial({opacity: 0.35}));
    floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
    const spots = [];
    [[2, -1.95, 0.9, "#d9dee5"], [1, 0, 1.25, "#ffc93c"], [3, 1.95, 0.65, "#e0975a"]].forEach(([n, x, h, col]) => {
      const side = mat(col, {flatShading: false, roughness: 0.6});
      const front = new T.MeshStandardMaterial({map: numTex(n, col, h), roughness: 0.6});
      const b = new T.Mesh(new T.BoxGeometry(1.75, h, 1.5), [side, side, side, side, front, side]);
      b.position.set(x, h / 2, 0); b.receiveShadow = true; b.castShadow = true; scene.add(b);
      spots[n] = {x, y: h, f: null, sig: ""};
    });
    const P = {r, scene, cam, spots, canvas: r.domElement, running: false};
    P.resize = () => {
      const el = P.canvas.parentNode; if (!el) return;
      const w = el.clientWidth || 600, h = Math.round(Math.max(280, Math.min(440, w * 0.62)));
      r.setSize(w, h); cam.aspect = w / h;
      const vt = Math.tan(T.MathUtils.degToRad(cam.fov / 2)), ht = vt * cam.aspect;
      const d = Math.max(3.45 / ht, 2.35 / vt);
      cam.position.set(0, 2.1 + d * 0.16, d); cam.lookAt(0, 1.75, 0); cam.updateProjectionMatrix();
    };
    window.addEventListener("resize", () => P.resize());
    const loop = now => {
      if (!P.canvas.isConnected) { r.setAnimationLoop(null); P.running = false; return; }
      if (document.hidden) return;
      const t = now / 1000;
      [1, 2, 3].forEach((n, i) => { const s = spots[n]; if (s.f) animate(s.f, t, i); });
      tickFx(now / 1000); r.render(scene, cam);
    };
    P.start = () => { if (!P.running) { P.running = true; r.setAnimationLoop(loop); } };
    return P;
  }
  function podium(container, entries) {
    if (!POD) POD = makePodium();
    if (POD.canvas.parentNode !== container) container.appendChild(POD.canvas);
    [1, 2, 3].forEach(n => {
      const e = entries[n - 1], s = POD.spots[n], sg = sig(e && e.p);
      if (sg !== s.sig) {
        if (s.f) { POD.scene.remove(s.f.root); dispose(s.f.root); s.f = null; }
        if (e) { s.f = build(e.p); s.f.root.position.set(s.x, s.y, 0.05); s.f.root.scale.setScalar(n === 1 ? 1.05 : 0.95); POD.scene.add(s.f.root); }
        s.sig = sg;
      }
      if (s.f) s.f.mood = e && e.mood || null;
    });
    POD.resize(); POD.start();
  }

  // ---------- Editor preview (drag to rotate) ----------
  let PV = null;
  function makePreview() {
    const r = renderer(), scene = new T.Scene(), cam = new T.PerspectiveCamera(30, 1, 0.1, 100);
    lights(scene);
    const base = new T.Mesh(new T.CylinderGeometry(1.1, 1.2, 0.2, 20), mat(0xffc93c, {flatShading: false}));
    base.position.y = -0.1; base.receiveShadow = true; scene.add(base);
    const P = {r, scene, cam, canvas: r.domElement, f: null, sig: "", turn: 0.35, drag: null, running: false, last: 0};
    const c = P.canvas; c.style.touchAction = "pan-y"; c.style.cursor = "grab";
    c.addEventListener("pointerdown", e => { P.drag = e.clientX; P.last = performance.now(); try { c.setPointerCapture(e.pointerId); } catch (x) {} });
    c.addEventListener("pointermove", e => { if (P.drag == null) return; P.turn += (e.clientX - P.drag) * 0.012; P.drag = e.clientX; P.last = performance.now(); });
    const end = () => { P.drag = null; }; c.addEventListener("pointerup", end); c.addEventListener("pointercancel", end);
    P.resize = () => {
      const el = c.parentNode; if (!el) return;
      const w = el.clientWidth || 300, h = el.clientHeight || 360;
      r.setSize(w, h); cam.aspect = w / h;
      const vt = Math.tan(T.MathUtils.degToRad(15)), d = Math.max(2.5 / vt, 1.6 / (vt * cam.aspect));
      cam.position.set(0, 2.3, d); cam.lookAt(0, 1.8, 0); cam.updateProjectionMatrix();
    };
    window.addEventListener("resize", () => P.resize());
    const loop = now => {
      if (!c.isConnected) { r.setAnimationLoop(null); P.running = false; return; }
      if (!P.f) return;
      if (P.drag == null && !reduce && now - P.last > 1500) P.turn += 0.006;
      P.f.turn = P.turn; animate(P.f, now / 1000, 0);
      tickFx(now / 1000); r.render(scene, cam);
    };
    P.start = () => { if (!P.running) { P.running = true; r.setAnimationLoop(loop); } };
    return P;
  }
  function preview(container, p) {
    if (!PV) PV = makePreview();
    if (PV.canvas.parentNode !== container) container.appendChild(PV.canvas);
    const sg = sig(p);
    if (sg !== PV.sig) {
      if (PV.f) { PV.scene.remove(PV.f.root); dispose(PV.f.root); }
      PV.f = build(p); PV.scene.add(PV.f.root); PV.sig = sg;
    }
    PV.resize(); PV.start();
  }
  function celebrate() { if (PV && PV.f) PV.f.mood = {m: "up", t: Date.now()}; }

  // ---------- Thumbnails for the editor grids ----------
  let TH = null;
  const thumbCache = {};
  function thumbs(kind, color) {
    const key = kind + color;
    if (thumbCache[key]) return thumbCache[key];
    if (!TH) {
      const r = new T.WebGLRenderer({antialias: true, alpha: true, preserveDrawingBuffer: true});
      r.setSize(160, 160); r.setPixelRatio(1);
      const scene = new T.Scene(); lights(scene);
      TH = {r, scene, cam: new T.PerspectiveCamera(30, 1, 0.1, 50)};
    }
    const out = {};
    for (const it of ITEMS[kind]) {
      if (it.id === "none") { out[it.id] = ""; continue; }
      let obj;
      if (kind === "hat") {
        obj = group(mesh(new T.IcosahedronGeometry(0.56, 1), mat(color)), buildHat(it.id));
        obj.rotation.y = -0.5;
      } else if (kind === "armor") {
        obj = group(mesh(new T.CylinderGeometry(0.42, 0.5, 0.95, 8), mat(color), 0, 1.24), buildArmor(it.id));
        obj.rotation.y = -0.45;
      } else if (kind === "weapon") {
        obj = buildWeapon(it.id); obj.rotation.z = -0.7; obj.rotation.y = 0.3;
      } else {
        obj = capeMesh(it.id); obj.rotation.y = Math.PI;
      }
      TH.scene.add(obj);
      const box = new T.Box3().setFromObject(obj), c = box.getCenter(new T.Vector3()), s = box.getSize(new T.Vector3());
      const d = Math.max(s.x, s.y) * 0.62 / Math.tan(T.MathUtils.degToRad(15));
      TH.cam.position.set(c.x + d * 0.25, c.y + d * 0.2, c.z + d); TH.cam.lookAt(c); TH.cam.updateProjectionMatrix();
      TH.r.render(TH.scene, TH.cam);
      out[it.id] = TH.r.domElement.toDataURL("image/png");
      TH.scene.remove(obj); dispose(obj);
    }
    return (thumbCache[key] = out);
  }

  // ---------- Win-Challenge map: platforms spiralling up a mountain ----------
  let MAP = null;
  function labelTex(num, name, state) {
    const c = document.createElement("canvas"); c.width = 512; c.height = 128;
    const x = c.getContext("2d");
    x.font = "bold 46px Nunito, system-ui, sans-serif";
    const tw = Math.min(330, x.measureText(name).width), w = tw + 150, x0 = (512 - w) / 2;
    x.fillStyle = state === "cur" ? "#ffc93c" : "rgba(255,255,255,.94)";
    x.beginPath(); x.roundRect ? x.roundRect(x0, 22, w, 84, 42) : x.rect(x0, 22, w, 84); x.fill();
    x.fillStyle = state === "done" ? "#1f9d55" : state === "goal" ? "#d7263d" : "#2b1d3a";
    x.beginPath(); x.arc(x0 + 46, 64, 32, 0, 7); x.fill();
    x.fillStyle = "#fff"; x.textAlign = "center"; x.textBaseline = "middle";
    x.font = "bold 36px Nunito, system-ui, sans-serif"; x.fillText(state === "done" ? "✓" : num, x0 + 46, 66);
    x.fillStyle = "#2b1d3a"; x.textAlign = "left"; x.font = "bold 46px Nunito, system-ui, sans-serif";
    let t = name; while (x.measureText(t).width > 330 && t.length > 3) t = t.slice(0, -2);
    if (t !== name) t += "…";
    x.fillText(t, x0 + 92, 66);
    const tex = new T.CanvasTexture(c);
    const sp = new T.Sprite(new T.SpriteMaterial({map: tex, transparent: true}));
    sp.scale.set(3.0, 0.75, 1);
    return sp;
  }
  function tree(m) {
    return group(mesh(new T.CylinderGeometry(0.07, 0.1, 0.5, 5), m.trunk, 0, 0.25), mesh(new T.IcosahedronGeometry(0.38, 0), m.leaf, 0, 0.65),
      mesh(new T.IcosahedronGeometry(0.26, 0), m.leaf2, 0.18, 0.88, 0.05));
  }
  function trophy() {
    const g = mat(0xffc93c, {metalness: 0.35, roughness: 0.3});
    return group(mesh(new T.BoxGeometry(0.6, 0.18, 0.6), mat(0x6b4a2b), 0, 0.09), mesh(new T.CylinderGeometry(0.08, 0.12, 0.45, 8), g, 0, 0.4),
      mesh(new T.CylinderGeometry(0.42, 0.16, 0.55, 10, 1, true), Object.assign(g.clone(), {side: T.DoubleSide}), 0, 0.9),
      mesh(new T.TorusGeometry(0.16, 0.05, 6, 12, Math.PI), g, -0.42, 0.95), mesh(new T.TorusGeometry(0.16, 0.05, 6, 12, Math.PI), g, 0.42, 0.95));
  }
  function makeMap() {
    const r = renderer(), scene = new T.Scene(), cam = new T.PerspectiveCamera(35, 1, 0.1, 200);
    scene.fog = new T.Fog(0xf4ead8, 20, 46);
    scene.add(new T.HemisphereLight(0xfff6e0, 0x7f9aa8, 0.85));
    const sun = new T.DirectionalLight(0xffffff, 0.75); sun.position.set(8, 16, 10); sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, {left: -10, right: 10, top: 14, bottom: -6, near: 1, far: 50});
    scene.add(sun); scene.add(sun.target);
    // Cloud sea
    const cloud = mat(0xffffff, {roughness: 1}), clouds = new T.Group();
    for (let i = 0; i < 26; i++) {
      const a = i / 26 * Math.PI * 2 + (i % 3) * 0.3, d = 6 + (i % 4) * 2.2;
      const c = group(mesh(new T.IcosahedronGeometry(1.1, 1), cloud, 0, 0), mesh(new T.IcosahedronGeometry(0.8, 1), cloud, 0.9, -0.1, 0.2), mesh(new T.IcosahedronGeometry(0.7, 1), cloud, -0.9, -0.15, -0.1));
      c.position.set(Math.sin(a) * d, -1.6 - (i % 2) * 0.4, Math.cos(a) * d); c.scale.y = 0.55; c.userData.a = a; c.userData.d = d;
      clouds.add(c);
    }
    scene.add(clouds);
    const M = {r, scene, cam, canvas: r.domElement, world: null, P: [], figs: [], sig: "", psig: "", target: 0, view: 0, viewY: 2, drag: null, dragOff: 0, last: 0, running: false, clouds};
    const c = M.canvas; c.style.touchAction = "pan-y"; c.style.cursor = "grab";
    c.addEventListener("pointerdown", e => { M.drag = e.clientX; try { c.setPointerCapture(e.pointerId); } catch (x) {} });
    c.addEventListener("pointermove", e => { if (M.drag == null) return; M.dragOff += (e.clientX - M.drag) * 0.01; M.drag = e.clientX; M.last = performance.now(); });
    const end = () => { M.drag = null; M.last = performance.now(); }; c.addEventListener("pointerup", end); c.addEventListener("pointercancel", end);
    M.resize = () => {
      const el = c.parentNode; if (!el) return;
      const w = el.clientWidth || 600, h = el.clientHeight || 420;
      r.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix();
    };
    window.addEventListener("resize", () => M.resize());
    const loop = now => {
      if (!c.isConnected) { r.setAnimationLoop(null); M.running = false; return; }
      if (document.hidden) return;
      const t = now / 1000, dt = Math.min(0.05, (now - (M.prev || now)) / 1000); M.prev = now;
      if (M.drag == null && now - M.last > 3000) M.dragOff *= 0.97;
      // Camera follows the platform the group stands on
      const lead = M.figs.length ? M.figs.reduce((s, f) => s + f.s, 0) / M.figs.length : M.target;
      const pa = posAt(M, lead), ang = Math.atan2(pa.x, pa.z) + M.dragOff;
      M.view += (ang - M.view) * Math.min(1, dt * 2.5); M.viewY += (pa.y - M.viewY) * Math.min(1, dt * 2.5);
      const d = cam.aspect < 0.9 ? 17 : 14;
      cam.position.set(Math.sin(M.view) * d, M.viewY + 5.2, Math.cos(M.view) * d);
      cam.lookAt(Math.sin(M.view) * 1.2, M.viewY + 0.6, Math.cos(M.view) * 1.2);
      sun.position.set(cam.position.x * 0.6 + 6, M.viewY + 14, cam.position.z * 0.6 + 4); sun.target.position.set(0, M.viewY, 0);
      M.clouds.children.forEach((cl, i) => { const a = cl.userData.a + t * 0.02; cl.position.x = Math.sin(a) * cl.userData.d; cl.position.z = Math.cos(a) * cl.userData.d; });
      stepFigs(M, t, dt);
      tickFx(now / 1000); r.render(scene, cam);
    };
    M.start = () => { if (!M.running) { M.running = true; M.prev = 0; r.setAnimationLoop(loop); } };
    return M;
  }
  function posAt(M, s) {
    const P = M.P; if (!P.length) return new T.Vector3();
    const i = Math.max(0, Math.min(P.length - 1, Math.floor(s))), j = Math.min(P.length - 1, i + 1), f = Math.max(0, Math.min(1, s - i));
    return P[i].clone().lerp(P[j], f);
  }
  function buildWorld(M, games) {
    if (M.world) { M.scene.remove(M.world); dispose(M.world); }
    const W = new T.Group(), n = games.length, step = 1.15, top = n * step + 0.6;
    const rock = mat(0x8ea4b4), rock2 = mat(0x7a92a3), stone = mat(0xd9d2c3), done = mat(0x8fd48f), cur = mat(0xffc93c),
      red = mat(0xc9302c), plank = mat(0xb98a5a), trees = {trunk: mat(0x6b4a2b), leaf: mat(0x3f8f4a), leaf2: mat(0x5aa85a)};
    const mR = y => 3.6 - Math.max(0, Math.min(1, (y + 1) / (top + 1))) * 2.4;
    // Mountain built from stacked tapered rocks
    const layers = Math.max(3, Math.ceil((top + 1.5) / 1.6));
    for (let k = 0; k < layers; k++) {
      const y0 = -1.8 + k * (top + 1.8) / layers, y1 = -1.8 + (k + 1) * (top + 1.8) / layers;
      const m = mesh(new T.CylinderGeometry(mR(y1), mR(y0) + 0.25, y1 - y0, 9), k % 2 ? rock : rock2, 0, (y0 + y1) / 2);
      m.rotation.y = k * 0.7; m.receiveShadow = true; W.add(m);
    }
    // Platforms
    const P = [], spin = Math.min(1.0, (Math.PI * 2.4) / Math.max(n, 1));
    for (let i = 0; i < n; i++) {
      const y = i * step, a = i * spin, rad = mR(y) + 1.05;
      const p = new T.Vector3(Math.sin(a) * rad, y, Math.cos(a) * rad); P.push(p);
      const st = games[i].done ? "done" : games[i].cur ? "cur" : "todo";
      const base = mesh(new T.CylinderGeometry(1.0, 0.55, 1.3, 8), rock, p.x, y - 0.72, p.z); base.receiveShadow = true;
      const cap = mesh(new T.CylinderGeometry(1.04, 1.04, 0.16, 8), st === "done" ? done : st === "cur" ? cur : stone, p.x, y - 0.06, p.z); cap.receiveShadow = true;
      W.add(base, cap);
      const lb = labelTex(String(i + 1), games[i].name, st); lb.position.set(p.x, y + 1.75, p.z); W.add(lb);
      if (i % 3 === 1) { const tr = tree(trees); const out = p.clone().setY(0).normalize(); tr.position.set(p.x + out.x * 0.7 + out.z * 0.35, y, p.z + out.z * 0.7 - out.x * 0.35); W.add(tr); }
      if (games[i].done) { const fl = group(mesh(new T.CylinderGeometry(0.03, 0.03, 0.9, 5), mat(0xffffff), 0, 0.45), mesh(new T.BoxGeometry(0.02, 0.24, 0.36), mat(0x1f9d55), 0, 0.78, 0.18));
        const out = p.clone().setY(0).normalize(); fl.position.set(p.x - out.z * 0.75, y, p.z + out.x * 0.75); W.add(fl); }
    }
    // Summit with trophy
    const g = new T.Vector3(0, top + 0.25, 0); P.push(g);
    const sum = mesh(new T.CylinderGeometry(1.5, 1.2, 0.5, 10), stone, 0, top, 0); sum.receiveShadow = true; W.add(sum);
    const tp = trophy(); tp.position.set(0, top + 0.25, -0.7); W.add(tp);
    const glb = labelTex("★", "Ziel", "goal"); glb.position.set(0, top + 2.3, 0); W.add(glb);
    // Bridges between platforms
    for (let i = 0; i < P.length - 1; i++) {
      const a = P[i].clone(), b = P[i + 1].clone(), dir = b.clone().sub(a); const flat = dir.clone().setY(0).normalize();
      const s0 = a.clone().add(flat.clone().multiplyScalar(0.9)), s1 = b.clone().sub(flat.clone().multiplyScalar(i + 1 === P.length - 1 ? 1.3 : 0.9));
      const len = s0.distanceTo(s1); if (len < 0.05) continue;
      const br = new T.Group(); br.position.copy(s0.clone().add(s1).multiplyScalar(0.5)).add(new T.Vector3(0, -0.06, 0));
      br.add(mesh(new T.BoxGeometry(0.7, 0.08, len), plank), mesh(new T.BoxGeometry(0.06, 0.28, len), red, -0.38, 0.14), mesh(new T.BoxGeometry(0.06, 0.28, len), red, 0.38, 0.14));
      br.lookAt(s1.clone().add(new T.Vector3(0, -0.06, 0))); br.children.forEach(m => { m.receiveShadow = true; });
      W.add(br);
    }
    M.P = P; M.world = W; M.scene.add(W);
  }
  function stepFigs(M, t, dt) {
    const n = M.figs.length;
    M.figs.forEach((f, k) => {
      const moving = Math.abs(f.s - M.target) > 0.001 && t > f.wait;
      let walk = 0;
      if (moving) { const dir = Math.sign(M.target - f.s); f.s += dir * Math.min(Math.abs(M.target - f.s), dt * 0.55); walk = 1; }
      const p = posAt(M, f.s), ring = n > 1 ? Math.min(0.62, 0.28 + n * 0.05) : 0, a = k / Math.max(n, 1) * Math.PI * 2 + 0.4;
      // On platforms the group fans out, on bridges they walk single file
      const frac = f.s - Math.floor(f.s), spread = moving && frac > 0.12 && frac < 0.88 ? 0.15 : 1;
      f.fig.root.position.set(p.x + Math.sin(a) * ring * spread, p.y + (walk ? Math.abs(Math.sin(t * 9 + k)) * 0.1 : 0), p.z + Math.cos(a) * ring * spread);
      if (walk) {
        const nx = posAt(M, f.s + Math.sign(M.target - f.s) * 0.05), dx = nx.x - p.x, dz = nx.z - p.z;
        if (dx * dx + dz * dz > 1e-6) f.fig.turn = Math.atan2(dx, dz);
        f.fig.armL.rotation.x = Math.sin(t * 9 + k) * 0.6; f.fig.armR.rotation.x = -Math.sin(t * 9 + k) * 0.6;
      } else {
        f.fig.turn = Math.atan2(M.cam.position.x - p.x, M.cam.position.z - p.z);
        f.fig.armL.rotation.x = f.fig.armR.rotation.x = 0;
        if (f.arrive && Math.abs(f.s - M.target) < 0.001) { f.fig.mood = {m: "up", t: Date.now()}; f.arrive = false; }
      }
      animate(f.fig, t, k);
      if (walk) { f.fig.root.rotation.y = f.fig.turn; f.fig.body.position.y = 0; }
    });
  }
  function board(container, data) {
    if (!MAP) MAP = makeMap();
    const M = MAP;
    if (M.canvas.parentNode !== container) container.appendChild(M.canvas);
    const gsig = JSON.stringify(data.games.map(g => [g.name, g.done, g.cur]));
    const first = !M.P.length;
    if (gsig !== M.sig) { buildWorld(M, data.games); M.sig = gsig; }
    const target = Math.max(0, Math.min(M.P.length - 1, data.cur));
    const psig = data.players.map(sig).join(";");
    if (psig !== M.psig) {
      M.figs.forEach(f => { M.scene.remove(f.fig.root); dispose(f.fig.root); });
      M.figs = data.players.map(p => { const fig = build(p); fig.root.scale.setScalar(0.36); M.scene.add(fig.root); return {fig, s: target, wait: 0, arrive: false}; });
      M.psig = psig;
    } else if (target !== M.target) {
      const now = performance.now() / 1000;
      M.figs.forEach((f, k) => { f.wait = now + 0.25 + k * 0.22; f.arrive = target > M.target; });
    }
    if (first) M.figs.forEach(f => { f.s = target; });
    M.target = target;
    M.resize(); M.start();
  }

  // ---------- Runeterra-Tycoon board in 3D ----------
  let MB = null;
  const DIE_FACE = {1: [0, 0, 0], 6: [Math.PI, 0, 0], 2: [-Math.PI / 2, 0, 0], 5: [Math.PI / 2, 0, 0], 3: [0, 0, Math.PI / 2], 4: [0, 0, -Math.PI / 2]};
  function pipTex(n) {
    const c = document.createElement("canvas"); c.width = c.height = 128; const x = c.getContext("2d");
    x.fillStyle = "#fbfaf6"; x.fillRect(0, 0, 128, 128); x.strokeStyle = "#d8d2c4"; x.lineWidth = 6; x.strokeRect(3, 3, 122, 122);
    const P = {1: [[64, 64]], 2: [[34, 34], [94, 94]], 3: [[30, 30], [64, 64], [98, 98]], 4: [[34, 34], [94, 34], [34, 94], [94, 94]], 5: [[32, 32], [96, 32], [64, 64], [32, 96], [96, 96]], 6: [[34, 30], [94, 30], [34, 64], [94, 64], [34, 98], [94, 98]]}[n];
    x.fillStyle = n === 1 ? "#d7263d" : "#1b1320"; P.forEach(([a, b]) => { x.beginPath(); x.arc(a, b, n === 1 ? 16 : 11, 0, 7); x.fill(); });
    const t = new T.CanvasTexture(c); KEEP.add(t); return t;
  }
  function tileXZ(i, L, C) {
    const side = Math.floor(i / 10), k = i % 10, h = L / 2, corner = k === 0;
    if (side === 0) return [corner ? h - C / 2 : h - C - (k - 0.5), h - C / 2];
    if (side === 1) return [-h + C / 2, corner ? h - C / 2 : h - C - (k - 0.5)];
    if (side === 2) return [corner ? -h + C / 2 : -h + C + (k - 0.5), -h + C / 2];
    return [h - C / 2, corner ? -h + C / 2 : -h + C + (k - 0.5)];
  }
  function makeMonoBoard(art) {
    const r = renderer(), scene = new T.Scene(), cam = new T.PerspectiveCamera(32, 1, 0.1, 200);
    lights(scene);
    const L = art.L, C = art.C, tex = new T.CanvasTexture(art.canvas);
    tex.anisotropy = r.capabilities.getMaxAnisotropy ? r.capabilities.getMaxAnisotropy() : 1;
    const side = mat(0x1b2a3a, {flatShading: false, roughness: 0.6}), top = new T.MeshStandardMaterial({map: tex, roughness: 0.9, color: 0xa4a4a4});
    const board = new T.Mesh(new T.BoxGeometry(L, 0.35, L), [side, side, top, side, side, side]);
    board.position.y = -0.175; board.receiveShadow = true; scene.add(board);
    const table = new T.Mesh(new T.CircleGeometry(L * 1.4, 48), new T.ShadowMaterial({opacity: 0.3}));
    table.rotation.x = -Math.PI / 2; table.position.y = -0.36; table.receiveShadow = true; scene.add(table);
    const dl = scene.children.find(o => o.isDirectionalLight && o.castShadow);
    if (dl) { Object.assign(dl.shadow.camera, {left: -L, right: L, top: L, bottom: -L, near: 1, far: 60}); dl.position.set(6, 16, 9); dl.shadow.mapSize.set(2048, 2048); dl.shadow.camera.updateProjectionMatrix(); }
    const faceMats = [3, 4, 1, 6, 2, 5].map(n => new T.MeshStandardMaterial({map: pipTex(n), roughness: 0.4}));
    faceMats.forEach(m => KEEPM.add(m));
    const dice = [0, 1].map(k => { const m = new T.Mesh(new T.BoxGeometry(0.85, 0.85, 0.85), faceMats); m.castShadow = true; m.position.set(k ? 0.7 : -0.7, 0.43, 0); scene.add(m);
      return {m, from: new T.Quaternion(), to: new T.Quaternion(), t: 1, yaw: Math.random() * 6}; });
    const M = {r, scene, cam, canvas: r.domElement, L, C, figs: {}, flags: new T.Group(), flagSig: "", dice, rolling: false, rollT: 0, drag: null, yaw: 0, running: false, ring: null};
    scene.add(M.flags);
    const ring = new T.Mesh(new T.TorusGeometry(0.45, 0.06, 8, 32), new T.MeshBasicMaterial({color: 0xffc93c}));
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.03; scene.add(ring); M.ring = ring;
    const c = M.canvas; c.style.touchAction = "pan-y"; c.style.cursor = "grab";
    c.addEventListener("pointerdown", e => { M.drag = e.clientX; try { c.setPointerCapture(e.pointerId); } catch (x) {} });
    c.addEventListener("pointermove", e => { if (M.drag == null) return; M.yaw += (e.clientX - M.drag) * 0.006; M.drag = e.clientX; });
    const end = () => { M.drag = null; }; c.addEventListener("pointerup", end); c.addEventListener("pointercancel", end);
    M.resize = () => {
      const el = c.parentNode; if (!el) return;
      const w = el.clientWidth || 800, h = el.clientHeight || 700;
      r.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix();
    };
    window.addEventListener("resize", () => M.resize());
    const loop = now => {
      if (!c.isConnected) { r.setAnimationLoop(null); M.running = false; return; }
      if (document.hidden) return;
      const t = now / 1000, dt = Math.min(0.05, (now - (M.prev || now)) / 1000); M.prev = now;
      if (M.drag == null) M.yaw *= 0.985;
      const vt = Math.tan(T.MathUtils.degToRad(16)), need = L * 0.6, d = Math.max(need / vt, need / (vt * cam.aspect)) * 1.05;
      cam.position.set(Math.sin(M.yaw) * d * 0.55, d * 0.83, Math.cos(M.yaw) * d * 0.55); cam.lookAt(0, -0.5, 0.45);
      // Dice: tumble while rolling, then settle on the shown faces
      M.dice.forEach((D, k) => {
        if (M.rolling) { D.m.position.y = 0.9 + Math.abs(Math.sin(t * 9 + k)) * 0.9; D.m.rotation.x += dt * (9 + k * 3); D.m.rotation.y += dt * (7 - k * 2); D.m.rotation.z += dt * 5; D.t = 0; D.from.copy(D.m.quaternion); }
        else if (D.t < 1) { D.t = Math.min(1, D.t + dt * 2.6); const e = 1 - Math.pow(1 - D.t, 3);
          D.m.quaternion.slerpQuaternions(D.from, D.to, e); D.m.position.y = 0.43 + (1 - e) * 0.9 * Math.abs(Math.cos(e * Math.PI * 1.5)); }
      });
      // Figures hop towards their tile
      let i = 0;
      for (const f of Object.values(M.figs)) {
        const p = f.fig.root.position, dx = f.tx - p.x, dz = f.tz - p.z, dist = Math.hypot(dx, dz);
        if (dist > 0.01) { const sp = Math.min(dist, dt * 7.5); p.x += dx / dist * sp; p.z += dz / dist * sp; f.fig.turn = Math.atan2(dx, dz); f.hop = (f.hop || 0) + dt * 9; p.y = Math.abs(Math.sin(f.hop)) * 0.28; }
        else { p.y = 0; f.fig.turn = Math.atan2(cam.position.x - p.x, cam.position.z - p.z); }
        animate(f.fig, t, i++);
        if (dist > 0.01) { f.fig.root.rotation.y = f.fig.turn; f.fig.body.position.y = 0; }
        if (f.cur) { M.ring.position.x = p.x; M.ring.position.z = p.z; M.ring.scale.setScalar(1 + Math.sin(t * 4) * 0.08); }
      }
      tickFx(t); r.render(scene, cam);
    };
    M.start = () => { if (!M.running) { M.running = true; M.prev = 0; r.setAnimationLoop(loop); } };
    return M;
  }
  function mono(container, data) {
    if (!MB) MB = makeMonoBoard(data.art);
    const M = MB;
    if (M.canvas.parentNode !== container) container.appendChild(M.canvas);
    // Figures: one per player, spread inside the tile
    const live = new Set();
    const byTile = {};
    data.players.forEach(p => { (byTile[p.pos] = byTile[p.pos] || []).push(p.pid); });
    data.players.forEach(p => {
      live.add(p.pid);
      let f = M.figs[p.pid]; const sg = sig(p.fig);
      if (!f || f.sig !== sg) {
        if (f) { M.scene.remove(f.fig.root); dispose(f.fig.root); }
        const fig = build(p.fig); fig.root.scale.setScalar(0.4); M.scene.add(fig.root);
        const [x, z] = tileXZ(p.pos, M.L, M.C); fig.root.position.set(x, 0, z);
        f = M.figs[p.pid] = {fig, sig: sg};
      }
      const [x, z] = tileXZ(p.pos, M.L, M.C), list = byTile[p.pos], k = list.indexOf(p.pid), n = list.length;
      const off = n > 1 ? 0.34 : 0, a = k / n * Math.PI * 2;
      f.tx = x + Math.cos(a) * off; f.tz = z + Math.sin(a) * off; f.cur = p.pid === data.cur;
      f.fig.mood = p.mood || null;
    });
    for (const [pid, f] of Object.entries(M.figs)) if (!live.has(pid)) { M.scene.remove(f.fig.root); dispose(f.fig.root); delete M.figs[pid]; }
    M.ring.visible = !!data.cur && live.has(data.cur);
    // Ownership flags at the inner edge of each owned tile
    const fs = JSON.stringify(data.owners) + JSON.stringify(data.houses || {});
    if (fs !== M.flagSig) {
      M.flagSig = fs; M.flags.children.slice().forEach(o => { M.flags.remove(o); dispose(o); });
      for (const [i, col] of Object.entries(data.owners)) {
        const [x, z] = tileXZ(+i, M.L, M.C), side = Math.floor(i / 10), inward = [[0, -1], [1, 0], [0, 1], [-1, 0]][side];
        const g = group(mesh(new T.CylinderGeometry(0.035, 0.035, 0.8, 6), mat(0xffffff), 0, 0.4), mesh(new T.BoxGeometry(0.03, 0.3, 0.45), mat(col), 0, 0.65, 0.22));
        g.position.set(x + inward[0] * M.C * 0.36 + (inward[1] ? 0.3 : 0), 0, z + inward[1] * M.C * 0.36 + (inward[0] ? 0.3 : 0)); M.flags.add(g);
      }
      // Hostels (green houses) and hotels (red block) on the color strip of the field
      for (const [i, n] of Object.entries(data.houses || {})) {
        if (!n) continue;
        const [x, z] = tileXZ(+i, M.L, M.C), side = Math.floor(i / 10), inward = [[0, -1], [1, 0], [0, 1], [-1, 0]][side], along = [Math.abs(inward[1]), Math.abs(inward[0])];
        const bx = x + inward[0] * M.C * 0.3, bz = z + inward[1] * M.C * 0.3, rotY = inward[0] ? Math.PI / 2 : 0;
        const one = (w, col, off) => { const g = group(mesh(new T.BoxGeometry(w, 0.16, 0.16), mat(col), 0, 0.08), mesh(new T.CylinderGeometry(0, 0.13, 0.12, 4), mat(col), 0, 0.22));
          g.children[1].scale.set(w / 0.18, 1, 1); g.children[1].rotation.y = Math.PI / 4;
          g.rotation.y = rotY; g.position.set(bx + along[0] * off, 0, bz + along[1] * off); g.traverse(o => { if (o.isMesh) o.castShadow = true; }); M.flags.add(g); };
        if (n >= 5) one(0.42, 0xd7263d, -0.1);
        else for (let k = 0; k < n; k++) one(0.15, 0x2fa84f, -0.36 + k * 0.19);
      }
    }
    // Dice
    if (data.rolling && !M.rolling) M.rolling = true;
    if (!data.rolling && (M.rolling || M.diceSig !== data.dice.join())) {
      M.rolling = false; M.diceSig = data.dice.join();
      M.dice.forEach((D, k) => { const [rx, ry, rz] = DIE_FACE[data.dice[k]] || [0, 0, 0];
        const q = new T.Quaternion().setFromEuler(new T.Euler(rx, 0, rz)); const yaw = new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), D.yaw + k * 0.5);
        D.from.copy(D.m.quaternion); D.to.copy(yaw.multiply(q)); D.t = 0; });
    }
    M.resize(); M.start();
  }

  // ---------- Poker table in 3D ----------
  let PK = null;
  const cardTexCache = {};
  function cardTex(code) {
    const key = code || "back"; if (cardTexCache[key]) return cardTexCache[key];
    const c = document.createElement("canvas"); c.width = 180; c.height = 252; const x = c.getContext("2d");
    x.fillStyle = "#fff"; x.beginPath(); x.roundRect ? x.roundRect(0, 0, 180, 252, 16) : x.rect(0, 0, 180, 252); x.fill();
    if (!code) {
      x.fillStyle = "#b51f33"; x.fillRect(12, 12, 156, 228);
      x.strokeStyle = "#ffffff55"; x.lineWidth = 3; for (let k = -260; k < 260; k += 18) { x.beginPath(); x.moveTo(12 + k, 12); x.lineTo(12 + k + 228, 240); x.moveTo(168 - k, 12); x.lineTo(168 - k - 228, 240); x.stroke(); }
      x.strokeStyle = "#fff"; x.lineWidth = 4; x.strokeRect(20, 20, 140, 212);
    } else {
      const red = code[1] === "h" || code[1] === "d", sym = {s: "♠", h: "♥", d: "♦", c: "♣"}[code[1]], rk = {T: "10", J: "B", Q: "D", K: "K", A: "A"}[code[0]] || code[0];
      x.fillStyle = red ? "#d7263d" : "#1b1320"; x.textAlign = "center"; x.textBaseline = "middle";
      x.font = "bold 54px Nunito, Arial, sans-serif"; x.fillText(rk, 34, 40); x.font = "40px Arial, sans-serif"; x.fillText(sym, 34, 84);
      x.font = "120px Arial, sans-serif"; x.fillText(sym, 104, 150);
    }
    const t = new T.CanvasTexture(c); KEEP.add(t); return (cardTexCache[key] = t);
  }
  function cardMesh(code) {
    const m = new T.Mesh(new T.PlaneGeometry(0.62, 0.87), new T.MeshStandardMaterial({map: cardTex(code), roughness: 0.6, side: T.DoubleSide}));
    m.rotation.x = -Math.PI / 2; m.castShadow = true; m.receiveShadow = true; m.userData.code = code || "";
    return m;
  }
  const CHIP_COLS = [0xd7263d, 0x2463d6, 0x1f9d55, 0x1b1320, 0xffc93c];
  function chipStack(amount) {
    const g = new T.Group(); if (!amount) return g;
    const n = Math.min(14, Math.max(1, Math.round(Math.log2(amount / 5 + 1) * 2)));
    for (let k = 0; k < n; k++) { const ch = mesh(new T.CylinderGeometry(0.17, 0.17, 0.06, 18), mat(CHIP_COLS[(k + Math.round(amount)) % CHIP_COLS.length], {flatShading: false, roughness: 0.4}), (k % 3) * 0.02 - 0.02, 0.03 + k * 0.062, 0); g.add(ch); }
    return g;
  }
  const RX = 6.4, RZ = 3.6;
  function seatPos(i, n) { const span = 1.55 * Math.PI, a = -span / 2 + (n === 1 ? span / 2 : i * span / (n - 1)); return [Math.sin(a) * (RX + 1.0), Math.cos(a) * (RZ + 1.0), a]; }
  function makePoker() {
    const r = renderer(), scene = new T.Scene(), cam = new T.PerspectiveCamera(34, 1, 0.1, 200);
    lights(scene);
    const dl = scene.children.find(o => o.isDirectionalLight && o.castShadow);
    if (dl) { Object.assign(dl.shadow.camera, {left: -10, right: 10, top: 10, bottom: -10, near: 1, far: 60}); dl.position.set(4, 16, 8); dl.shadow.mapSize.set(2048, 2048); dl.shadow.camera.updateProjectionMatrix(); }
    const floor = new T.Mesh(new T.CircleGeometry(16, 48), new T.ShadowMaterial({opacity: 0.35})); floor.rotation.x = -Math.PI / 2; floor.position.y = -1.6; floor.receiveShadow = true; scene.add(floor);
    const oval = (rx, rz, h, m, y) => { const o = new T.Mesh(new T.CylinderGeometry(1, 1, h, 72), m); o.scale.set(rx, 1, rz); o.position.y = y; o.receiveShadow = true; o.castShadow = true; return o; };
    scene.add(oval(RX + 0.55, RZ + 0.55, 0.32, mat(0x5a3418, {flatShading: false, roughness: 0.5}), -0.12));
    scene.add(oval(RX + 0.42, RZ + 0.42, 0.36, mat(0x2b1d14, {flatShading: false, roughness: 0.35}), -0.08));
    scene.add(oval(RX, RZ, 0.3, mat(0x1f7a3f, {flatShading: false, roughness: 0.95}), -0.04));
    scene.add(oval(1.2, 0.8, 1.4, mat(0x2b1d14), -0.9));
    // Felt markings: a thin ring around the community area
    const ring = new T.Mesh(new T.RingGeometry(0.985, 1, 72), new T.MeshBasicMaterial({color: 0x8fd0a5, transparent: true, opacity: 0.5}));
    ring.rotation.x = -Math.PI / 2; ring.scale.set(RX * 0.62, RZ * 0.55, 1); ring.position.y = 0.115; scene.add(ring);
    // Dealer behind the far side, in casino colours
    const dealer = build({id: "dealer", name: "Dealer", img: "", color: "#1b1320", hat: "none", cape: "none", armor: "none", weapon: "none"});
    dealer.root.scale.setScalar(0.8); dealer.root.position.set(0, -0.95, -RZ - 0.85); scene.add(dealer.root);
    const bow = mesh(new T.BoxGeometry(0.3, 0.12, 0.05), mat(0xd7263d), 0, 1.72, 0.48); dealer.body.add(bow);
    const shirt = mesh(new T.BoxGeometry(0.3, 0.5, 0.05), mat(0xffffff), 0, 1.42, 0.46); dealer.body.add(shirt);
    const shoe = mesh(new T.BoxGeometry(0.7, 0.32, 0.45), mat(0x3a2a1c), 1.1, 0.27, -RZ + 0.55); scene.add(shoe);
    const btn = mesh(new T.CylinderGeometry(0.2, 0.2, 0.05, 24), mat(0xffffff, {flatShading: false}), 0, 0.14, 0); scene.add(btn);
    const P = {r, scene, cam, canvas: r.domElement, seats: {}, board: [], boardSig: "", pot: new T.Group(), potAmt: -1, dealer, btn, running: false, yaw: 0, drag: null, ring: null};
    scene.add(P.pot);
    const hl = new T.Mesh(new T.TorusGeometry(0.5, 0.06, 8, 32), new T.MeshBasicMaterial({color: 0xffc93c})); hl.rotation.x = -Math.PI / 2; scene.add(hl); P.ring = hl;
    const c = P.canvas; c.style.touchAction = "pan-y"; c.style.cursor = "grab";
    c.addEventListener("pointerdown", e => { P.drag = e.clientX; try { c.setPointerCapture(e.pointerId); } catch (x) {} });
    c.addEventListener("pointermove", e => { if (P.drag == null) return; P.yaw += (e.clientX - P.drag) * 0.005; P.drag = e.clientX; });
    const end = () => { P.drag = null; }; c.addEventListener("pointerup", end); c.addEventListener("pointercancel", end);
    P.resize = () => { const el = c.parentNode; if (!el) return; const w = el.clientWidth || 900, h = el.clientHeight || 560; r.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); };
    window.addEventListener("resize", () => P.resize());
    const loop = now => {
      if (!c.isConnected) { r.setAnimationLoop(null); P.running = false; return; }
      if (document.hidden) return;
      const t = now / 1000, dt = Math.min(0.05, (now - (P.prev || now)) / 1000); P.prev = now;
      if (P.drag == null) P.yaw *= 0.985;
      const vt = Math.tan(T.MathUtils.degToRad(17)), need = RX + 1.6, d = Math.max((RZ + 2.4) / vt, need / (vt * cam.aspect)) * 1.02;
      cam.position.set(Math.sin(P.yaw) * d * 0.72, d * 0.72, Math.cos(P.yaw) * d * 0.72); cam.lookAt(0, -0.2, 0.4);
      animate(P.dealer, t, 99); P.dealer.root.rotation.y = Math.sin(t * 0.5) * 0.2;
      let i = 0;
      for (const S of Object.values(P.seats)) {
        S.fig.turn = Math.atan2(-S.x, -S.z); animate(S.fig, t, i++);
        S.cards.forEach((m, k) => { const ty = m.userData.ty ?? 0.13; m.position.y += (ty - m.position.y) * Math.min(1, dt * 8); });
        if (S.cur) { P.ring.position.set(S.x * 0.86, 0.14, S.z * 0.86); P.ring.scale.setScalar(1 + Math.sin(t * 4) * 0.08); }
      }
      P.board.forEach((m, k) => { const tx = (k - 2) * 0.72; m.position.x += (tx - m.position.x) * Math.min(1, dt * 6); m.position.z += (-0.2 - m.position.z) * Math.min(1, dt * 6); m.position.y = 0.13; });
      tickFx(t); r.render(scene, cam);
    };
    P.start = () => { if (!P.running) { P.running = true; P.prev = 0; r.setAnimationLoop(loop); } };
    return P;
  }
  function poker(container, data) {
    if (!PK) PK = makePoker();
    const P = PK;
    if (P.canvas.parentNode !== container) container.appendChild(P.canvas);
    const n = data.players.length, live = new Set();
    data.players.forEach((p, i) => {
      live.add(p.pid);
      const [x, z, a] = seatPos(i, n);
      let S = P.seats[p.pid]; const sg = sig(p.fig) + "|" + i + "|" + n;
      if (!S || S.sig !== sg) {
        if (S) { P.scene.remove(S.g); dispose(S.g); }
        const g = new T.Group(), fig = build(p.fig); fig.root.scale.setScalar(0.78); fig.root.position.set(x, -0.95, z); g.add(fig.root);
        S = P.seats[p.pid] = {g, fig, sig: sg, x, z, a, cards: [], cardSig: "", chips: null, chipAmt: -1};
        P.scene.add(g);
      }
      // Hole cards in front of the seat
      const inx = Math.sin(a) * (RX - 1.0), inz = Math.cos(a) * (RZ - 0.75);
      const cs = (p.cards || []).map(c => c || "") .join(",") + "|" + p.folded;
      if (cs !== S.cardSig) {
        S.cardSig = cs; S.cards.forEach(m => { S.g.remove(m); m.geometry.dispose(); m.material.dispose(); }); S.cards = [];
        (p.cards || []).forEach((code, k) => { const m = cardMesh(code); m.rotation.z = -a + (k ? 0.12 : -0.12); m.position.set(inx + Math.cos(a) * (k - 0.5) * 0.5, 0.5, inz - Math.sin(a) * (k - 0.5) * 0.5);
          m.userData.ty = 0.13 + k * 0.004; if (p.folded) { m.material.transparent = true; m.material.opacity = 0.35; } S.g.add(m); S.cards.push(m); });
      }
      if (p.bet !== S.chipAmt) { S.chipAmt = p.bet; if (S.chips) { S.g.remove(S.chips); dispose(S.chips); }
        S.chips = chipStack(p.bet); S.chips.position.set(Math.sin(a) * (RX - 2.0), 0.1, Math.cos(a) * (RZ - 1.6)); S.g.add(S.chips); }
      S.cur = p.cur; S.fig.mood = p.mood || null;
      S.fig.root.visible = !p.out;
    });
    for (const [pid, S] of Object.entries(P.seats)) if (!live.has(pid)) { P.scene.remove(S.g); dispose(S.g); delete P.seats[pid]; }
    P.ring.visible = data.players.some(p => p.cur);
    // Community cards slide in from the dealer's shoe
    const bs = data.board.join(",");
    if (bs !== P.boardSig) {
      const keep = P.boardSig && bs.startsWith(P.boardSig) ? P.board.length : 0;
      P.board.slice(keep).forEach(m => { P.scene.remove(m); m.geometry.dispose(); m.material.dispose(); }); P.board = P.board.slice(0, keep);
      data.board.slice(keep).forEach(code => { const m = cardMesh(code); m.position.set(1.1, 0.4, -RZ + 0.6); P.scene.add(m); P.board.push(m); });
      P.boardSig = bs;
    }
    if (data.pot !== P.potAmt) { P.potAmt = data.pot; P.pot.children.slice().forEach(o => { P.pot.remove(o); dispose(o); });
      const parts = Math.min(4, Math.max(1, Math.ceil(data.pot / 400)));
      for (let k = 0; k < parts && data.pot; k++) { const st = chipStack(data.pot / parts); st.position.set((k - (parts - 1) / 2) * 0.42, 0.1, 0.75); P.pot.add(st); } }
    const ds = data.dealerSeat >= 0 ? seatPos(data.dealerSeat, n) : null;
    P.btn.visible = !!ds; if (ds) P.btn.position.set(Math.sin(ds[2]) * (RX - 1.7) + 0.5 * Math.cos(ds[2]), 0.14, Math.cos(ds[2]) * (RZ - 1.25));
    P.resize(); P.start();
  }

  window.Fig3D = {HATS, CAPES, ITEMS, podium, mono, poker, preview, celebrate, thumbs, board};
})();
