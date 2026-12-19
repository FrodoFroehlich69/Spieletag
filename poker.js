// Texas Hold'em rules engine (no limit): blinds, betting rounds, all-ins, side pots and hand ranking.
(function () {
  const RANKS = "23456789TJQKA", SUITS = "shdc";
  const SUIT_SYM = {s: "♠", h: "♥", d: "♦", c: "♣"}, RANK_TXT = {T: "10", J: "B", Q: "D", K: "K", A: "A"};
  const cardText = c => (RANK_TXT[c[0]] || c[0]) + SUIT_SYM[c[1]];
  const rv = c => RANKS.indexOf(c[0]) + 2;
  const NAMES = ["Höchste Karte", "Ein Paar", "Zwei Paare", "Drilling", "Straße", "Flush", "Full House", "Vierling", "Straight Flush"];

  // Score of exactly five cards: [category, ...tie-breakers], compared element by element
  function eval5(cs) {
    const v = cs.map(rv).sort((a, b) => b - a), suits = cs.map(c => c[1]);
    const flush = suits.every(s => s === suits[0]);
    const uniq = [...new Set(v)];
    let straight = 0;
    if (uniq.length === 5) { if (v[0] - v[4] === 4) straight = v[0]; else if (v.join() === "14,5,4,3,2") straight = 5; }
    const cnt = {}; v.forEach(x => { cnt[x] = (cnt[x] || 0) + 1; });
    const groups = Object.entries(cnt).map(([x, n]) => [n, +x]).sort((a, b) => b[0] - a[0] || b[1] - a[1]);
    const byGroups = groups.map(g => g[1]);
    if (straight && flush) return [8, straight];
    if (groups[0][0] === 4) return [7, ...byGroups];
    if (groups[0][0] === 3 && groups[1][0] === 2) return [6, ...byGroups];
    if (flush) return [5, ...v];
    if (straight) return [4, straight];
    if (groups[0][0] === 3) return [3, ...byGroups];
    if (groups[0][0] === 2 && groups[1][0] === 2) return [2, ...byGroups];
    if (groups[0][0] === 2) return [1, ...byGroups];
    return [0, ...v];
  }
  const cmp = (a, b) => { for (let i = 0; i < Math.max(a.length, b.length); i++) { const d = (a[i] || 0) - (b[i] || 0); if (d) return d; } return 0; };
  function best7(cards) {
    if (cards.length <= 5) return eval5(cards);
    let top = null; const n = cards.length;
    for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) {
      const sc = eval5(cards.filter((_, i) => i !== a && i !== b));
      if (!top || cmp(sc, top) > 0) top = sc;
    }
    return top;
  }
  const handName = sc => sc[0] === 8 && sc[1] === 14 ? "Royal Flush" : NAMES[sc[0]];

  function newDeck() {
    const d = []; for (const s of SUITS) for (const r of RANKS) d.push(r + s);
    for (let i = d.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [d[i], d[j]] = [d[j], d[i]]; }
    return d;
  }

  // Game state lives in a plain object so the page can save it and send it to phones
  function create(players, opts) {
    return {pl: players.map(p => ({pid: p.pid, name: p.name, stack: opts.stack, bet: 0, total: 0, folded: false, allin: false, out: false, hole: [], acted: false})),
      sb: opts.sb, bb: opts.bb, dealer: -1, deck: [], board: [], street: 0, turn: -1, curBet: 0, minRaise: opts.bb, phase: "idle", log: [], hand: 0, show: null};
  }
  const live = g => g.pl.filter(p => !p.out);
  const canAct = p => !p.out && !p.folded && !p.allin;
  function nextIdx(g, i, pred) { for (let k = 1; k <= g.pl.length; k++) { const j = (i + k) % g.pl.length; if (pred(g.pl[j])) return j; } return -1; }
  function log(g, t) { g.log.unshift(t); g.log = g.log.slice(0, 10); }
  function post(g, p, amt) { const a = Math.max(0, Math.min(amt, p.stack)); p.stack -= a; p.bet += a; p.total += a; if (p.stack === 0) p.allin = true; return a; }
  const pot = g => g.pl.reduce((s, p) => s + p.total, 0);

  function newHand(g) {
    g.pl.forEach(p => { if (p.stack <= 0) p.out = true; });
    if (live(g).length < 2) { g.phase = "over"; return g; }
    g.hand++; g.show = null; g.board = []; g.street = 0; g.deck = newDeck();
    g.pl.forEach(p => Object.assign(p, {bet: 0, total: 0, folded: p.out, allin: false, hole: [], acted: false}));
    g.dealer = nextIdx(g, g.dealer < 0 ? g.pl.length - 1 : g.dealer, p => !p.out);
    const heads = live(g).length === 2;
    const sbI = heads ? g.dealer : nextIdx(g, g.dealer, p => !p.out), bbI = nextIdx(g, sbI, p => !p.out);
    for (let r = 0; r < 2; r++) { let i = g.dealer; do { i = nextIdx(g, i, p => !p.out); g.pl[i].hole.push(g.deck.pop()); } while (i !== g.dealer); }
    post(g, g.pl[sbI], g.sb); post(g, g.pl[bbI], g.bb);
    g.curBet = Math.max(g.pl[sbI].bet, g.pl[bbI].bet); g.minRaise = g.bb;
    log(g, `Hand ${g.hand}: ${g.pl[sbI].name} setzt ${g.sb} (Small Blind), ${g.pl[bbI].name} setzt ${g.bb} (Big Blind).`);
    g.phase = "bet";
    g.turn = nextIdx(g, bbI, canAct);
    if (g.turn < 0 || roundDone(g)) advanceStreet(g);
    return g;
  }
  function roundDone(g) {
    const actors = g.pl.filter(canAct);
    if (!actors.length) return true;
    if (actors.length === 1 && actors[0].bet >= g.curBet) return true;
    return actors.every(p => p.acted && p.bet === g.curBet);
  }
  // Returns an error text, or "" when the action was applied
  function act(g, pid, a, amt) {
    if (g.phase !== "bet") return "Gerade nicht am Zug";
    const p = g.pl[g.turn]; if (!p || p.pid !== pid) return "Nicht am Zug";
    const toCall = g.curBet - p.bet;
    if (a === "fold") { p.folded = true; log(g, `${p.name} steigt aus.`); }
    else if (a === "check") { if (toCall > 0) return "Check nicht möglich"; log(g, `${p.name} checkt.`); }
    else if (a === "call") { if (toCall <= 0) { log(g, `${p.name} checkt.`); } else { const c = post(g, p, toCall); log(g, `${p.name} geht mit (${c})${p.allin ? " – all-in" : ""}.`); } }
    else if (a === "raise" || a === "allin") {
      const max = p.bet + p.stack;
      let to = a === "allin" ? max : Math.round(+amt || 0);
      if (to > max) to = max;
      if (to <= g.curBet) { if (a === "allin") { post(g, p, to - p.bet); log(g, `${p.name} geht all-in (${to}).`); } else return "Betrag zu niedrig"; }
      else {
        const size = to - g.curBet;
        if (size < g.minRaise && to < max) return `Mindestens auf ${g.curBet + g.minRaise} erhöhen`;
        if (size >= g.minRaise) g.minRaise = size;
        post(g, p, to - p.bet); g.curBet = to;
        g.pl.forEach(q => { if (q !== p) q.acted = false; });
        log(g, `${p.name} ${p.allin ? "geht all-in" : "erhöht"} auf ${to}.`);
      }
    } else return "Unbekannte Aktion";
    p.acted = true;
    const inHand = g.pl.filter(q => !q.out && !q.folded);
    if (inHand.length === 1) { winUncontested(g, inHand[0]); return ""; }
    if (roundDone(g)) advanceStreet(g); else g.turn = nextIdx(g, g.turn, q => canAct(q) && !(q.acted && q.bet === g.curBet));
    return "";
  }
  function advanceStreet(g) {
    g.pl.forEach(p => { p.bet = 0; p.acted = false; }); g.curBet = 0; g.minRaise = g.bb;
    g.street++;
    if (g.street === 1) g.board.push(g.deck.pop(), g.deck.pop(), g.deck.pop());
    else if (g.street <= 3) g.board.push(g.deck.pop());
    if (g.street >= 4) return showdown(g);
    log(g, `${["", "Flop", "Turn", "River"][g.street]}: ${g.board.map(cardText).join(" ")}`);
    if (g.pl.filter(canAct).length <= 1) { g.phase = "runout"; g.turn = -1; return; }
    g.phase = "bet"; g.turn = nextIdx(g, g.dealer, canAct);
  }
  // Called by the page with a delay while everyone left is all-in
  function runout(g) { if (g.phase === "runout") advanceStreet(g); }
  function winUncontested(g, w) {
    const amt = pot(g); w.stack += amt;
    g.show = {winners: [{pid: w.pid, amt, hand: ""}], reveal: [], text: `${w.name} gewinnt ${amt} – alle anderen sind ausgestiegen.`};
    log(g, g.show.text); g.phase = "show"; g.turn = -1;
  }
  function showdown(g) {
    const contenders = g.pl.filter(p => !p.out && !p.folded);
    const score = {}; contenders.forEach(p => { score[p.pid] = best7([...p.hole, ...g.board]); });
    const levels = [...new Set(g.pl.map(p => p.total).filter(x => x > 0))].sort((a, b) => a - b);
    const won = {}; let prev = 0, carry = 0;
    for (const L of levels) {
      let amt = carry + g.pl.reduce((s, p) => s + Math.min(p.total, L) - Math.min(p.total, prev), 0); carry = 0;
      const elig = contenders.filter(p => p.total >= L);
      if (!elig.length) { carry = amt; prev = L; continue; }
      let top = null; elig.forEach(p => { if (!top || cmp(score[p.pid], top) > 0) top = score[p.pid]; });
      const ws = elig.filter(p => cmp(score[p.pid], top) === 0);
      const share = Math.floor(amt / ws.length); let rest = amt - share * ws.length;
      // Odd chips go to the first winner left of the dealer
      const order = [...ws].sort((a, b) => ((g.pl.indexOf(a) - g.dealer + g.pl.length) % g.pl.length) - ((g.pl.indexOf(b) - g.dealer + g.pl.length) % g.pl.length));
      order.forEach(p => { won[p.pid] = (won[p.pid] || 0) + share + (rest > 0 ? 1 : 0); if (rest > 0) rest--; });
      prev = L;
    }
    if (carry && contenders.length) won[contenders[0].pid] = (won[contenders[0].pid] || 0) + carry;
    Object.entries(won).forEach(([pid, a]) => { g.pl.find(p => p.pid === pid).stack += a; });
    const winners = Object.entries(won).map(([pid, amt]) => ({pid, amt, hand: handName(score[pid])}));
    const nm = pid => g.pl.find(p => p.pid === pid).name;
    g.show = {winners, reveal: contenders.map(p => ({pid: p.pid, hole: p.hole, hand: handName(score[p.pid])})),
      text: winners.map(w => `${nm(w.pid)} gewinnt ${w.amt} mit ${w.hand}`).join(" · ")};
    log(g, g.show.text); g.phase = "show"; g.turn = -1;
  }
  window.Poker = {create, newHand, act, runout, pot, cardText, best7, handName, eval5, cmp, canAct, SUIT_SYM};
})();
