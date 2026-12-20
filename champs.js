// Champion Pixel: every League of Legends champion with its default (no skin) loading-screen art,
// loaded at runtime from Riot's Data Dragon CDN. Nothing from Riot is stored in this repository.
// Fan project under Riot Games' "Legal Jibber Jabber" policy; not endorsed or sponsored by Riot Games.
(function () {
  const DD = "https://ddragon.leagueoflegends.com";
  const CA = {list: [], ver: "", ready: false, failed: false, onload: null, onimage: null};
  const imgs = {};
  function load() {
    fetch(DD + "/api/versions.json").then(r => r.json()).then(v => { CA.ver = v[0];
      return fetch(`${DD}/cdn/${CA.ver}/data/de_DE/champion.json`).then(r => r.json()); })
      .then(j => {
        CA.list = Object.values(j.data).map(c => ({id: c.id, name: c.name, place: c.title ? c.title.charAt(0).toUpperCase() + c.title.slice(1) : ""}))
          .sort((a, b) => a.name.localeCompare(b.name, "de"));
        CA.ready = true; if (CA.onload) CA.onload();
      })
      .catch(() => { CA.failed = true; if (CA.onload) CA.onload(); });
  }
  // Square crop of the upper part of the loading-screen art (308 x 560)
  function image(i) {
    const c = CA.list[i]; if (!c) return null;
    if (imgs[c.id]) return imgs[c.id].done ? imgs[c.id] : null;
    const im = new Image(), rec = {im, done: false}; imgs[c.id] = rec; im.crossOrigin = "anonymous";
    im.onload = () => { rec.done = true; if (CA.onimage) CA.onimage(i); };
    im.onerror = () => { delete imgs[c.id]; };
    im.src = `${DD}/cdn/img/champion/loading/${encodeURIComponent(c.id)}_0.jpg`;
    return null;
  }
  CA.preload = i => { image(i); };
  // Draw champion i into the target canvas at the given block count (pixel grid size)
  CA.draw = function (target, i, blocks) {
    const t = target.getContext("2d"), r = image(i);
    if (!r) { t.fillStyle = "#1b1320"; t.fillRect(0, 0, target.width, target.height); t.fillStyle = "#c8aa6e"; t.font = `bold ${Math.round(target.width / 12)}px sans-serif`; t.textAlign = "center"; t.textBaseline = "middle"; t.fillText("Lädt …", target.width / 2, target.height / 2); return; }
    const im = r.im, side = Math.min(im.naturalWidth, im.naturalHeight), sx = (im.naturalWidth - side) / 2, sy = Math.min(im.naturalHeight - side, Math.round(im.naturalHeight * 0.04));
    const n = Math.max(2, Math.min(side, Math.round(blocks)));
    const tmp = CA.draw.tmp || (CA.draw.tmp = document.createElement("canvas"));
    tmp.width = tmp.height = n;
    const tc = tmp.getContext("2d"); tc.imageSmoothingEnabled = true; tc.imageSmoothingQuality = "high";
    tc.clearRect(0, 0, n, n); tc.drawImage(im, sx, sy, side, side, 0, 0, n, n);
    t.imageSmoothingEnabled = n >= side; t.clearRect(0, 0, target.width, target.height);
    t.drawImage(tmp, 0, 0, n, n, 0, 0, target.width, target.height);
  };
  // Name check for typed answers: case, accents, spaces and punctuation do not matter,
  // one typo is fine (two for long names), and a single word of the name counts if it has 4+ letters.
  const norm = s => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");
  function lev(a, b) { if (Math.abs(a.length - b.length) > 2) return 9; const d = [...Array(b.length + 1).keys()];
    for (let i = 1; i <= a.length; i++) { let prev = d[0]; d[0] = i; for (let j = 1; j <= b.length; j++) { const tmp = d[j]; d[j] = Math.min(d[j] + 1, d[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = tmp; } }
    return d[b.length]; }
  CA.match = function (i, text) {
    const c = CA.list[i], g = norm(text); if (!c || !g) return false;
    const full = [norm(c.name), norm(c.id)], words = c.name.split(/[\s&.'-]+/).map(norm).filter(w => w.length >= 4);
    const tol = w => w.length >= 9 ? 2 : w.length >= 4 ? 1 : 0;
    return [...full, ...words].some(w => w === g || (tol(w) && lev(g, w) <= tol(w)));
  };
  CA.notice = "Champion Pixel wurde gemäß Riot Games „Rechtliches Jibber Jabber“-Richtlinie erstellt und nutzt Gedankengut in Besitz von Riot Games. Dieses Projekt wird weder von Riot Games unterstützt noch gesponsert.";
  window.ChampArt = CA;
  load();
})();
