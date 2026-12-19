// Live-Verbindung für die GitHub-Pages-Version des Spieletags.
// Bildet die beiden Claude-Artefakt-Funktionen claude.use("room") (Live-Kanal)
// und claude.use("db") (gemeinsamer Spielstand) über einen öffentlichen
// MQTT-Server (WebSocket) nach. Läuft die Seite als Claude-Artefakt, bleibt
// alles beim Alten: dann ist window.claude schon da und diese Datei tut nichts.
(function () {
  if (typeof window.claude !== "undefined") return;

  // Zufällige Raum-Kennung: alle Geräte, die diese Seite öffnen, landen im selben Raum.
  const ROOM = "spieletag-david-0ethspa4lzfn32qv";
  const SERVERS = [
    "wss://broker.hivemq.com:8884/mqtt",
    "wss://broker.emqx.io:8084/mqtt",
    "wss://test.mosquitto.org:8081/mqtt"
  ];
  const ME = Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
  const T = s => ROOM + "/" + s;

  let clientP = null;
  const handlers = {};   // topic -> [fn(payloadString, topic)]
  const subscribed = {}; // topic filter -> Promise

  function tryServer(url) {
    return new Promise((resolve, reject) => {
      const c = mqtt.connect(url, {
        clientId: "st_" + ME, clean: true, keepalive: 30, reconnectPeriod: 2000, connectTimeout: 7000,
        will: {topic: T("peers/" + ME), payload: "", qos: 0, retain: true}
      });
      const fail = () => { try { c.end(true); } catch (e) {} reject(new Error("keine Verbindung zu " + url)); };
      const timer = setTimeout(fail, 8000);
      c.once("connect", () => { clearTimeout(timer); resolve(c); });
      c.on("message", (topic, buf) => {
        const s = buf.toString();
        for (const f in handlers) if (match(f, topic)) handlers[f].forEach(fn => { try { fn(s, topic); } catch (e) { console.error(e); } });
      });
      // Nach einem Verbindungsabbruch alle Abos neu anlegen
      c.on("connect", () => { for (const f in subscribed) c.subscribe(f, {qos: 0}); });
    });
  }
  function client() {
    if (!clientP) clientP = (async () => {
      if (typeof mqtt === "undefined") throw new Error("MQTT-Bibliothek nicht geladen");
      for (const url of SERVERS) { try { return await tryServer(url); } catch (e) { console.warn(e.message); } }
      throw new Error("Live-Server nicht erreichbar");
    })();
    return clientP;
  }
  function match(filter, topic) {
    if (filter === topic) return true;
    const f = filter.split("/"), t = topic.split("/");
    for (let i = 0; i < f.length; i++) {
      if (f[i] === "#") return true;
      if (f[i] !== "+" && f[i] !== t[i]) return false;
    }
    return f.length === t.length;
  }
  function sub(c, filter, fn) {
    (handlers[filter] = handlers[filter] || []).push(fn);
    if (!subscribed[filter]) subscribed[filter] = new Promise(res => c.subscribe(filter, {qos: 0}, () => res()));
    return subscribed[filter];
  }
  function pub(c, topic, str, retain) {
    return new Promise((res, rej) => c.publish(topic, str, {qos: 0, retain: !!retain}, e => e ? rej(e) : res()));
  }
  const parse = s => { try { return s ? JSON.parse(s) : null; } catch (e) { return null; } };
  const snap = (id, v) => ({id, exists: v != null, data: () => v});

  // ---------- Live-Kanal ----------
  async function makeRoom() {
    const c = await client();
    let presTimer = null;
    return {
      on(ev, cb) {
        sub(c, T("room/" + ev), s => { const m = parse(s); if (m && m.f !== ME) cb(m.d); });
      },
      emit(ev, data) { return pub(c, T("room/" + ev), JSON.stringify({f: ME, d: data})); },
      presence(state) {
        const send = () => pub(c, T("peers/" + ME), JSON.stringify({state, t: Date.now()}), true).catch(() => {});
        send(); clearInterval(presTimer); presTimer = setInterval(send, 10000);
        window.addEventListener("pagehide", () => { try { c.publish(T("peers/" + ME), "", {retain: true}); } catch (e) {} });
      },
      onPeers(cb) {
        const peers = {};
        const emitList = () => {
          const now = Date.now();
          cb(Object.keys(peers).filter(id => now - peers[id].t < 30000).map(id => ({id, state: peers[id].state})));
        };
        sub(c, T("peers/+"), (s, topic) => {
          const id = topic.split("/").pop(), v = parse(s);
          if (v && v.state) peers[id] = v; else delete peers[id];
          emitList();
        });
        setInterval(emitList, 10000);
      }
    };
  }

  // ---------- Gemeinsamer Spielstand ----------
  async function makeDb() {
    const c = await client();
    const docT = path => T("db/" + path);
    return {
      doc(path) {
        return {
          set(obj) { return pub(c, docT(path), JSON.stringify(obj), true); },
          onSnapshot(cb, onErr) {
            // Gespeicherte Werte kommen beim Abonnieren sofort; kommt nichts, gilt das Dokument als leer.
            let got = false;
            sub(c, docT(path), s => { got = true; cb(snap(path, parse(s))); })
              .then(() => setTimeout(() => { if (!got) cb(snap(path, null)); }, 1500))
              .catch(e => onErr && onErr(e));
            return () => {};
          }
        };
      },
      collection(name) {
        return {
          onSnapshot(cb) {
            // Erste Lieferung gebündelt (alle gespeicherten Dokumente auf einmal), danach jede Änderung.
            const docs = {}; let ready = false;
            const fire = () => cb({docs: Object.keys(docs).map(id => snap(id, docs[id]))});
            sub(c, docT(name + "/+"), (s, topic) => {
              const id = topic.split("/").pop(), v = parse(s);
              if (v == null) delete docs[id]; else docs[id] = v;
              if (ready) fire();
            }).then(() => setTimeout(() => { ready = true; fire(); }, 1500));
            return () => {};
          }
        };
      }
    };
  }

  // Hinweis im roten Kopfbereich nur außerhalb von Claude zeigen
  const disc = document.getElementById("disc"); if (disc) disc.hidden = false;

  let roomP = null, dbP = null;
  window.claude = {
    use(name) {
      if (name === "room") return roomP || (roomP = makeRoom());
      if (name === "db") return dbP || (dbP = makeDb());
      return Promise.reject(new Error("nicht verfügbar: " + name));
    }
  };
})();
