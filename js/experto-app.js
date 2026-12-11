/* Nivel experto de Liceo en juego. Se engancha al sitio clásico sin cambiar lo que ya hace. */
window.RUMBO_X = (function () {
  "use strict";

  var C = null, D, XD, XA, A, BANK;
  var DIRS = { U: [0, -1], D: [0, 1], L: [-1, 0], R: [1, 0] };
  var AL = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
  var REGION = ["#CFE3F7", "#F9D6CF", "#D7EDCF", "#FBE7A8", "#E3D7F4", "#F8D2B0", "#C8EDE6", "#E6DFD3", "#F4CFE2"];
  var MAXMAIN = 8, MAXF = 4, MAXREP = 6;
  var paused = {}; // acertijos a medio resolver en esta visita


  function $(s, r) { return C.$(s, r); }
  function $$(s, r) { return C.$$(s, r); }
  function ui(k, v) { return C.ui(k, v); }
  function tx(v, vars) { return C.tx(v, vars); }
  function esc(s) { return C.esc(s); }
  function S() { return C.S(); }
  function blank() {
    return { v: 1, level: "c", gold: [], gpacks: 0, given: {}, best: {}, carpi: [0, 0, 0, 0, 0, 0], pz: {}, fresh: [] };
  }
  function X() {
    var s = S();
    if (!s.x || s.x.v !== 1) s.x = blank();
    if (!Array.isArray(s.x.carpi) || s.x.carpi.length !== 6) s.x.carpi = [0, 0, 0, 0, 0, 0];
    if (!s.x.pz || typeof s.x.pz !== "object") s.x.pz = {};
    return s.x;
  }
  function save() { C.save(); }
  function level() { return X().level === "x" ? "x" : "c"; }
  function fmtTime(s) { var m = Math.floor(s / 60), r = s % 60; return m + ":" + (r < 10 ? "0" : "") + r; }
  function sum(a) { return a.reduce(function (x, y) { return x + y; }, 0); }

  /* Días y números de acertijo */
  function dayIndex() {
    var L = XD.launch, t0 = new Date(L[0], L[1] - 1, L[2]);
    var n = new Date(), t1 = new Date(n.getFullYear(), n.getMonth(), n.getDate());
    return Math.max(0, Math.round((t1 - t0) / 86400000));
  }
  function today() { return dayIndex() + 1; }
  function rec(id) {
    var x = X();
    if (!x.pz[id] || typeof x.pz[id] !== "object") x.pz[id] = { done: {}, streak: 0, last: 0 };
    if (!x.pz[id].done) x.pz[id].done = {};
    return x.pz[id];
  }
  function streakNow(id) {
    var r = rec(id), t = today();
    return (r.last === t || r.last === t - 1) ? r.streak : 0;
  }
  function bestStreak() {
    return Math.max.apply(null, XD.puzzles.map(function (p) { return streakNow(p.id); }));
  }
  function dateLabel() {
    var d = new Date();
    var es = { w: ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"], m: ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "setiembre", "octubre", "noviembre", "diciembre"] };
    var en = { w: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], m: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"] };
    if (S().lang === "en") return en.w[d.getDay()] + ", " + en.m[d.getMonth()] + " " + d.getDate();
    return es.w[d.getDay()] + " " + d.getDate() + " de " + es.m[d.getMonth()];
  }

  /* Premios dorados */
  function award(src) {
    var x = X();
    if (x.given[src]) return false;
    x.given[src] = true;
    x.gpacks = (x.gpacks || 0) + 1;
    return true;
  }
  function goldPacks() { return C ? (X().gpacks || 0) : 0; }

  /* Carpi habla */
  function line() {
    var x = X();
    if (x.gpacks) return ui("x.carpi.gold");
    if (level() !== "x") return null;
    if (x.gold.length === XD.gold.length) return ui("x.carpi.goldFull");
    var st = bestStreak();
    if (st > 1) return ui("x.carpi.streak", { n: st });
    return ui("x.carpi.on");
  }

  /* Selector de nivel */
  function buildPicker() {
    var sec = $("#retos"), lead = $(".sec-lead", sec);
    var f = document.createElement("fieldset");
    f.className = "lvl-pick";
    f.id = "lvl-pick";
    f.innerHTML = '<legend class="sr-only" id="lvl-legend"></legend><div class="lvl-opts">' +
      ["c", "x"].map(function (k) {
        return '<input class="sr-only" type="radio" name="xlevel" id="xlevel-' + k + '" value="' + k + '">' +
          '<label for="xlevel-' + k + '" class="lvl-opt lvl-' + k + '"><span class="lvl-dots" aria-hidden="true"><i></i><i></i><i></i></span>' +
          '<span class="lvl-text"><span class="lvl-name"></span><span class="lvl-sub"></span></span></label>';
      }).join("") + "</div>" +
      '<p class="lvl-doodle" aria-hidden="true"><span></span><svg viewBox="0 0 60 40"><path d="M56 30 C42 32 24 28 12 12 M12 12 L13 24 M12 12 L23 15" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></p>';
    lead.insertAdjacentElement("afterend", f);
    $$('input[name="xlevel"]', f).forEach(function (inp) {
      inp.addEventListener("change", function () { setLevel(inp.value); });
    });
    var box = document.createElement("div");
    box.id = "xgames";
    box.className = "xgames";
    $("#games").insertAdjacentElement("afterend", box);
  }
  function syncPicker() {
    var f = $("#lvl-pick");
    if (!f) return;
    $("#lvl-legend").textContent = ui("x.level.legend");
    ["c", "x"].forEach(function (k) {
      var inp = $("#xlevel-" + k);
      inp.checked = level() === k;
      var lab = inp.nextElementSibling;
      $(".lvl-name", lab).textContent = ui("x.level." + k);
      $(".lvl-sub", lab).textContent = ui("x.level." + k + "Sub");
    });
    $(".lvl-doodle span", f).textContent = ui("x.level.doodle");
  }
  function setLevel(k) {
    var f = $("#lvl-pick"), before = f.getBoundingClientRect().top;
    X().level = k === "x" ? "x" : "c";
    save();
    C.renderGames();
    C.renderAlbum();
    C.updateHero();
    var after = f.getBoundingClientRect().top;
    if (Math.abs(after - before) > 1) window.scrollBy(0, after - before);
    C.toast(ui(k === "x" ? "x.level.on" : "x.level.off"));
    if (k === "x") C.hop();
  }

  /* Sección de retos en modo experto */
  function renderGames() {
    if (!C) return;
    var sec = $("#retos"), on = level() === "x";
    sec.classList.toggle("is-x", on);
    syncPicker();
    var lead = $(".sec-lead", sec);
    lead.textContent = ui(on ? "x.lead" : "sec.retos.lead");
    var box = $("#xgames");
    if (!on) { box.innerHTML = ""; return; }
    var t = today();
    var tiles = XD.puzzles.map(function (p) {
      var r = rec(p.id), secs = r.done[t], st = streakNow(p.id);
      var status = secs ? '<span class="xpz-status done">' + XA.check + esc(ui("x.pz.solved", { t: fmtTime(secs) })) + "</span>"
        : '<span class="xpz-status">' + esc(ui("x.pz.play")) + "</span>";
      var label = ui("x.pz.open", { g: tx(p.name), n: t }) + ". " + (secs ? ui("x.pz.solved", { t: fmtTime(secs) }) + ". " : "") +
        (st ? (st === 1 ? ui("x.pz.streakLabel1") : ui("x.pz.streakLabel", { n: st })) : "");
      return '<button type="button" class="xpz' + (secs ? " is-done" : "") + '" data-pz="' + p.id + '" aria-label="' + esc(label) + '">' +
        '<span class="xpz-art">' + XA.pz[p.id] + "</span>" +
        '<span class="xpz-body"><span class="xpz-name">' + esc(tx(p.name)) + ' <span class="xpz-num">' + esc(ui("x.pz.num", { n: t })) + "</span></span>" +
        '<span class="xpz-desc">' + esc(tx(p.desc)) + "</span>" + status + "</span>" +
        (st ? '<span class="xpz-streak">' + XA.streak + st + "</span>" : "") + "</button>";
    }).join("");
    var cards = XD.games.map(function (g) {
      var best = bestText(g.id), done = !!X().given[g.id];
      return '<article class="game xgame"><div class="game-art">' + XA.game[g.id] + "</div>" +
        '<div class="game-body"><h3>' + esc(tx(g.title)) + '</h3><p class="game-desc">' + esc(tx(g.desc)) + "</p>" +
        '<p class="game-meta"><span>' + esc(tx(g.meta)) + "</span>" + (best ? '<span class="best">' + esc(best) + "</span>" : "") + "</p>" +
        '<div class="game-foot"><button class="btn btn-ink" type="button" data-xplay="' + g.id + '">' + esc(ui(best ? "game.again" : "game.play")) + "</button>" +
        '<span class="pack-status gold' + (done ? " done" : "") + '">' + esc(ui(done ? "x.pack.done" : "x.pack.todo")) + "</span></div></div></article>";
    }).join("");
    box.innerHTML = '<div class="xday"><div class="xday-head"><h3>' + esc(ui("x.today")) + '</h3><p class="xday-date">' + esc(dateLabel()) + "</p></div>" +
      '<div class="xday-list">' + tiles + '</div><p class="xday-note">' + esc(ui("x.todayNote")) + "</p></div>" +
      '<h3 class="xgames-title">' + esc(ui("x.gamesTitle")) + '</h3><div class="games xgrid">' + cards + "</div>" +
      '<p class="xgold-note">' + esc(ui("x.goldNote")) + ' <a href="#xgold">' + esc(ui("x.goldLink")) + "</a></p>";
    $$("[data-pz]", box).forEach(function (b) {
      b.addEventListener("click", function () { openPuzzle(b.getAttribute("data-pz"), today()); });
    });
    $$("[data-xplay]", box).forEach(function (b) {
      b.addEventListener("click", function () { openXGame(b.getAttribute("data-xplay")); });
    });
  }
  function bestText(id) {
    var b = X().best[id];
    if (!b) return "";
    return id === "xcarpi" ? ui("x.cg.best", { s: b.stars }) : ui("x.qz.best", { s: b.score, t: b.total });
  }

  /* Colección dorada */
  function goldColor(f) { return find(XD.countries, f.country).color; }
  function find(list, id) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i]; return null; }
  function goldFront(f) {
    return '<span class="fm-top"><span>' + XA.star + C.pad(f.num) + "</span></span>" +
      '<span class="fm-art">' + XA.gold[f.id] + "</span>" +
      '<span class="fm-title">' + esc(tx(f.title)) + "</span>";
  }
  function renderAlbum() {
    if (!C) return;
    var x = X(), box = $("#xgold");
    var show = level() === "x" || x.gold.length > 0 || x.gpacks > 0;
    if (!box) {
      box = document.createElement("div");
      box.id = "xgold";
      box.className = "xalbum";
      $("#album .album").insertAdjacentElement("afterend", box);
    }
    box.hidden = !show;
    if (!show) { box.innerHTML = ""; return; }
    var total = XD.gold.length, have = x.gold.length;
    box.innerHTML = '<div class="album-top"><div class="progress"><h3 class="xalbum-title">' + XA.star + esc(ui("x.gold.title")) + "</h3>" +
      '<p class="xalbum-lead">' + esc(ui("x.gold.lead")) + "</p>" +
      '<p class="progress-text">' + esc(ui("x.gold.progress", { n: have, t: total })) + "</p>" +
      '<div class="progress-bar" aria-hidden="true"><span style="width: ' + Math.round(have / total * 100) + '%"></span></div>' +
      '<p class="album-hint">' + esc(have === total ? ui("x.gold.full") : ui("x.gold.how")) + "</p></div>" +
      '<button class="btn btn-gold" type="button" id="open-gold"' + (x.gpacks ? "" : " hidden") + ">" + esc(ui("x.gold.open")) + (x.gpacks > 1 ? " (" + x.gpacks + ")" : "") + "</button></div>" +
      XD.countries.map(function (c) {
        var figs = XD.gold.filter(function (f) { return f.country === c.id; });
        var got = figs.filter(function (f) { return x.gold.indexOf(f.id) > -1; }).length;
        var slots = figs.map(function (f) {
          if (x.gold.indexOf(f.id) > -1) {
            return '<button type="button" class="figu-mini gold' + (x.fresh.indexOf(f.id) > -1 ? " fresh" : "") + '" data-gold="' + f.id +
              '" style="--c:' + c.color + ";--r:" + C.rot(f) + 'deg" aria-label="' + esc(ui("x.gold.view", { name: tx(f.title) })) + '">' + goldFront(f) + "</button>";
          }
          return '<div class="slot gold" role="img" aria-label="' + esc(ui("x.gold.empty", { n: f.num })) + '"><span class="slot-num" aria-hidden="true">' + C.pad(f.num) + "</span></div>";
        }).join("");
        return '<section class="album-set" style="--set:' + c.color + '"><h3>' + esc(tx(c.name)) +
          ' <span class="count">' + got + "/" + figs.length + '</span></h3><div class="slots">' + slots + "</div></section>";
      }).join("");
    var ob = $("#open-gold", box);
    if (ob) ob.addEventListener("click", openGoldPack);
    $$("[data-gold]", box).forEach(function (b) {
      b.addEventListener("click", function () { openGoldViewer(b.getAttribute("data-gold")); });
    });
    if (x.fresh.length && !C.anyOpen()) { x.fresh = []; save(); }
  }

  function openGoldPack() {
    var x = X();
    if (!x.gpacks) return;
    if (C.dlgGame.open) C.dlgGame.close();
    x.gpacks--;
    var pool = C.shuffle(XD.gold.filter(function (f) { return x.gold.indexOf(f.id) === -1; }));
    var got = pool.slice(0, 2);
    got.forEach(function (f) { x.gold.push(f.id); });
    x.fresh = got.map(function (f) { return f.id; });
    save();
    var dlg = C.dlgPack;
    dlg.dataset.kind = "gold";
    $("#pack-title").textContent = ui("x.pack.title");
    var stage = $("#pack-stage");
    stage.classList.remove("open");
    stage.innerHTML = '<button type="button" class="pack gold" id="pack-btn" aria-label="' + esc(ui("pack.tap")) + '">' + XA.packGold + "</button>" +
      '<div class="pack-cards" aria-hidden="true">' + got.map(function (f, i) {
        return '<div class="pc" style="--i:' + i + ";--r:" + C.rot(f) + 'deg"><div class="figu-mini gold" style="--c:' + goldColor(f) + '">' + goldFront(f) + "</div></div>";
      }).join("") + "</div>";
    $("#pack-msg").textContent = ui("pack.tap");
    var done = $("#pack-done");
    done.hidden = true;
    if (!dlg.open) dlg.showModal();
    C.renderPill();
    var pb = $("#pack-btn");
    pb.focus();
    pb.addEventListener("click", function () {
      stage.classList.add("open");
      $("#pack-msg").textContent = !got.length ? ui("x.pack.none") : got.length === 1 ? ui("x.pack.got1") : ui("x.pack.got", { n: got.length });
      done.hidden = false;
      setTimeout(function () { done.focus({ preventScroll: true }); }, C.RM ? 0 : 1000);
    }, { once: true });
  }

  function openGoldViewer(id) {
    var ids = XD.gold.filter(function (f) { return X().gold.indexOf(f.id) > -1; }).map(function (f) { return f.id; });
    C.openViewerWith(ids, id, function (fid, i, n) {
      var f = find(XD.gold, fid), card = $("#figu-card");
      card.style.setProperty("--c", goldColor(f));
      card.classList.add("gold");
      card.classList.remove("flipped");
      $("#figu-title").textContent = ui("x.gold.figu") + " " + C.pad(f.num) + ", " + tx(find(XD.countries, f.country).name);
      $("#figu-front").innerHTML = goldFront(f);
      $("#figu-back").innerHTML = '<p class="fb-kicker">' + esc(ui("figu.did")) + '</p><p class="fb-fact">' + esc(tx(f.fact)) + "</p>" +
        '<p class="fb-rumbo"><strong>' + esc(ui("figu.rumbo")) + "</strong>" + esc(tx(f.rumbo)) + "</p>";
      $("#figu-src").innerHTML = esc(ui(f.src.length > 1 ? "x.gold.sources" : "figu.source")) + " " + f.src.map(function (s) {
        return '<a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.name) + "</a>";
      }).join(", ");
      $("#figu-pos").textContent = (i + 1) + " / " + n;
      $("#figu-prev").disabled = n < 2;
      $("#figu-next").disabled = n < 2;
    });
  }

  /* Preguntas expertas para el Modo show */
  function prepQ(q) {
    var idx = q.opts.map(function (o, i) { return i; });
    if (!q.ord) C.shuffle(idx);
    return { q: q.q, opts: idx.map(function (i) { return q.opts[i]; }), a: idx.indexOf(q.a), why: q.why, lv: q.lv, fig: q.fig, url: q.url };
  }
  function showDeck() { return C.shuffle(XD.show.map(prepQ)); }

  /* Juegos expertos: apertura */
  function openXGame(id) {
    var g = find(XD.games, id);
    C.gameShell(tx(g.title), function (body) {
      return id === "xcarpi" ? xcarpiGame(body) : xquizGame(body, id);
    });
  }

  function shareLink(a, text) { C.bindShare(a, text); }

  function resultPackBits(gotPack) {
    var x = X();
    return {
      note: gotPack ? '<p class="pack-note gold">' + esc(ui("x.res.pack")) + "</p>" : "",
      btn: x.gpacks ? '<button type="button" class="btn btn-gold" data-opengold>' + esc(ui("x.gold.open")) + "</button>" : ""
    };
  }
  function bindPackBtn(root) {
    var b = $("[data-opengold]", root);
    if (b) b.addEventListener("click", openGoldPack);
  }

  /* ==========  Acertijos del día  ========== */

  function decode(id, s) {
    if (id === "carpinchos") {
      var n = +s[0];
      return { n: n, reg: s.slice(1).split("").map(function (ch) { return ch.charCodeAt(0) - 97; }) };
    }
    if (id === "mate") {
      var parts = s.split("|"), edges = [], e = parts[1] || "";
      for (var i = 0; i < e.length; i += 3) {
        var a = AL.indexOf(e[i]);
        edges.push({ a: a, b: e[i + 1] === "h" ? a + 1 : a + 6, dir: e[i + 1], eq: e[i + 2] === "=" });
      }
      return { n: 6, g: parts[0].split("").map(function (ch) { return ch === "." ? null : ch === "M" ? 0 : 1; }), edges: edges };
    }
    var p = s.split("|"), N = +p[0], walls = {}, ws = p[2] || "";
    for (var j = 0; j < ws.length; j += 2) {
      var c = AL.indexOf(ws[j]);
      walls[c + "-" + (ws[j + 1] === "h" ? c + 1 : c + N)] = 1;
    }
    return { n: N, k: p[1].split("").map(function (ch) { return AL.indexOf(ch); }), walls: walls };
  }
  function puzzleData(id, num) {
    var bank = BANK[id];
    return decode(id, bank[(num - 1) % bank.length]);
  }

  function openPuzzle(id, num) {
    var meta = find(XD.puzzles, id);
    C.gameShell(ui("x.pz.title", { g: tx(meta.name), n: num }), function (body) {
      return puzzleGame(body, id, num);
    });
  }

  function puzzleGame(root, id, num) {
    var meta = find(XD.puzzles, id), pz = puzzleData(id, num), t = today();
    var started = 0, elapsed = 0, timer = null, won = false, hist = [];
    var R = rec(id), prevSecs = R.done[num];
    var engine = id === "carpinchos" ? carpEngine : id === "mate" ? mateEngine : trazoEngine;
    var state = engine.init(pz);
    var key = id + "#" + num;
    if (paused[key]) { state = paused[key].state; elapsed = paused[key].elapsed; hist = paused[key].hist; delete paused[key]; }
    var firstTime = !Object.keys(R.done).length;

    $("#game-title").textContent = ui("x.pz.title", { g: tx(meta.name), n: num });
    var note = num !== t ? ui("x.pz.archive") : prevSecs ? ui("x.pz.already", { t: fmtTime(prevSecs) }) : ui("x.pz.startNote");
    root.innerHTML = '<div class="pzx pzx-' + id + '">' +
      '<div class="pzx-top"><div class="pzx-nav">' +
      (num > 1 ? '<button type="button" class="btn btn-small" data-nav="-1">' + esc(ui("x.pz.prev")) + "</button>" : "") +
      '<span class="pzx-num">' + esc(ui("x.pz.num", { n: num })) + "</span>" +
      (num < t ? '<button type="button" class="btn btn-small" data-nav="1">' + esc(ui("x.pz.next")) + "</button>" : "") +
      (num !== t ? '<button type="button" class="btn btn-small btn-ink" data-nav="0">' + esc(ui("x.pz.today")) + "</button>" : "") +
      '</div><span class="pzx-time" role="timer" aria-label="' + esc(ui("x.pz.time")) + '">0:00</span></div>' +
      '<p class="pzx-note">' + esc(note) + "</p>" +
      '<div class="pzx-main"><div class="pzx-board-wrap"><div class="pzx-board" id="pzx-board"></div></div>' +
      '<div class="pzx-side" id="pzx-side">' +
      '<details class="pzx-rules"' + (firstTime ? " open" : "") + "><summary>" + esc(ui("x.pz.rules")) + "</summary><ul>" +
      (meta.rules[S().lang] || meta.rules.es).map(function (r) { return "<li>" + esc(r) + "</li>"; }).join("") + "</ul></details>" +
      '<p class="pzx-status" id="pzx-status"></p>' +
      '<div class="pzx-actions"><button type="button" class="btn btn-small" data-undo>' + esc(ui("x.pz.undo")) + "</button>" +
      '<button type="button" class="btn btn-small" data-clear>' + esc(ui("x.pz.clear")) + "</button></div>" +
      '<p class="pzx-msg" id="pzx-msg" aria-live="polite"></p>' +
      (engine.keys ? '<p class="cg-keys">' + esc(ui(engine.keys)) + "</p>" : "") +
      "</div></div></div>";

    $$("[data-nav]", root).forEach(function (b) {
      b.addEventListener("click", function () {
        var d = +b.getAttribute("data-nav");
        var to = d === 0 ? t : num + d;
        if (to < 1 || to > t) return;
        keep();
        dead = true;
        if (handle && handle.destroy) handle.destroy();
        var meta2 = find(XD.puzzles, id);
        $("#game-title").textContent = ui("x.pz.title", { g: tx(meta2.name), n: to });
        cleanupRef.fn = puzzleGame(root, id, to);
      });
    });
    $("[data-undo]", root).addEventListener("click", function () {
      if (won || !hist.length) return;
      state = hist.pop();
      refresh();
    });
    $("[data-clear]", root).addEventListener("click", function () {
      if (won) return;
      hist.push(engine.clone(state));
      state = engine.init(pz);
      refresh();
    });

    var dead = false;
    function keep() {
      if (dead) return;
      stop();
      if (!won && hist.length) paused[key] = { state: state, elapsed: elapsed, hist: hist };
    }
    function tick() {
      var el = $(".pzx-time", root);
      if (el) el.textContent = fmtTime(Math.floor((elapsed + (started ? performance.now() - started : 0)) / 1000));
    }
    function start() {
      if (started || won) return;
      started = performance.now();
      timer = setInterval(tick, 250);
    }
    function stop() {
      if (started) { elapsed += performance.now() - started; started = 0; }
      clearInterval(timer);
      timer = null;
    }
    function msg(t2, bad) {
      var m = $("#pzx-msg", root);
      if (!m) return;
      m.textContent = t2 || "";
      m.classList.toggle("bad", !!bad);
    }
    var api = {
      set: function (next) {
        if (won) return;
        start();
        hist.push(engine.clone(state));
        if (hist.length > 400) hist.shift();
        state = next;
        refresh();
      },
      get: function () { return state; },
      msg: msg,
      won: function () { return won; }
    };
    var handle = engine.render($("#pzx-board", root), pz, api);

    function refresh() {
      var res = engine.check(pz, state);
      handle.paint(state, res);
      $("#pzx-status", root).textContent = res.status;
      if (res.bad && res.badMsg) msg(res.badMsg, true);
      else if (!res.keepMsg) msg("");
      if (res.solved) win();
    }

    function win() {
      won = true;
      stop();
      var secs = Math.max(1, Math.round(elapsed / 1000));
      var clock = $(".pzx-time", root);
      if (clock) clock.textContent = fmtTime(secs);
      var R2 = rec(id);
      var isToday = num === t;
      if (!R2.done[num]) R2.done[num] = secs;
      if (isToday && R2.last !== t) {
        R2.streak = R2.last === t - 1 ? (R2.streak || 0) + 1 : 1;
        R2.last = t;
      }
      var gotPack = award("pz-" + id);
      save();
      $(".pzx-board", root).classList.add("won");
      var st = streakNow(id);
      var bits = resultPackBits(gotPack);
      var side = $("#pzx-side", root);
      side.innerHTML = '<div class="result" tabindex="-1" id="pzx-res"><h3>' + esc(ui("x.pz.win")) + "</h3>" +
        '<p class="big">' + fmtTime(secs) + "</p>" +
        (st && isToday ? '<p class="pzx-streak">' + XA.streak + esc(st === 1 ? ui("x.pz.streakLabel1") : ui("x.pz.streakLabel", { n: st })) + "</p>" : "") +
        bits.note +
        '<div class="result-actions">' + bits.btn +
        '<a class="btn btn-ink" data-share target="_blank" rel="noopener">' + esc(ui("res.share")) + "</a>" +
        (num > 1 ? '<button type="button" class="btn" data-prevpz>' + esc(ui("x.pz.again")) + "</button>" : "") +
        "</div></div>";
      shareLink($("[data-share]", side), ui("x.share.pz", { g: tx(meta.name), n: num, t: fmtTime(secs), h: C.houseSuffix() }));
      bindPackBtn(side);
      var pv = $("[data-prevpz]", side);
      if (pv) pv.addEventListener("click", function () {
        dead = true;
        if (handle && handle.destroy) handle.destroy();
        cleanupRef.fn = puzzleGame(root, id, num - 1);
      });
      if (!C.RM) C.hop();
      $("#pzx-res", root).focus({ preventScroll: true });
      var res = $("#pzx-res", root);
      if (res && res.getBoundingClientRect().bottom > window.innerHeight) res.scrollIntoView({ block: "nearest", behavior: C.RM ? "auto" : "smooth" });
    }

    refresh();
    tick();
    var cleanupRef = { fn: null };
    return function () {
      keep();
      if (handle && handle.destroy) handle.destroy();
      if (cleanupRef.fn) cleanupRef.fn();
    };
  }

  // Navegación con flechas entre casillas (una sola casilla en el orden de tabulación)
  function roving(board, n, onActivate) {
    var cur = 0;
    function focusCell(i, quiet) {
      var cells = $$(".pz-cell", board);
      cells.forEach(function (c, j) { c.tabIndex = j === i ? 0 : -1; });
      cur = i;
      cells[i].focus({ preventScroll: !!quiet });
    }
    function onKey(e) {
      var t = e.target.closest(".pz-cell");
      if (!t) return;
      var i = +t.getAttribute("data-i"), r = Math.floor(i / n), c = i % n;
      var map = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] };
      if (map[e.key]) {
        e.preventDefault();
        var rr = Math.min(n - 1, Math.max(0, r + map[e.key][0])), cc = Math.min(n - 1, Math.max(0, c + map[e.key][1]));
        focusCell(rr * n + cc);
      } else if (e.key === "Home") { e.preventDefault(); focusCell(r * n); }
      else if (e.key === "End") { e.preventDefault(); focusCell(r * n + n - 1); }
    }
    board.addEventListener("keydown", onKey);
    return { focusCell: focusCell, current: function () { return cur; } };
  }

  /* Carpinchos */
  var carpEngine = {
    init: function (pz) { var a = []; for (var i = 0; i < pz.n * pz.n; i++) a.push(0); return a; },
    clone: function (s) { return s.slice(); },
    check: function (pz, s) {
      var n = pz.n, pos = [], bad = {};
      s.forEach(function (v, i) { if (v === 2) pos.push(i); });
      for (var a = 0; a < pos.length; a++) {
        for (var b = a + 1; b < pos.length; b++) {
          var i = pos[a], j = pos[b];
          var ri = Math.floor(i / n), ci = i % n, rj = Math.floor(j / n), cj = j % n;
          if (ri === rj || ci === cj || pz.reg[i] === pz.reg[j] || (Math.abs(ri - rj) <= 1 && Math.abs(ci - cj) <= 1)) { bad[i] = 1; bad[j] = 1; }
        }
      }
      var nb = Object.keys(bad).length;
      return {
        bad: bad, solved: pos.length === n && !nb,
        status: ui("x.ca.count", { n: pos.length, t: n }),
        badMsg: nb ? ui("x.ca.bad") : ""
      };
    },
    render: function (board, pz, api) {
      var n = pz.n;
      board.className = "pzx-board ca-board";
      board.style.setProperty("--n", n);
      board.setAttribute("role", "grid");
      board.setAttribute("aria-label", ui("x.pz.board"));
      var html = "";
      for (var r = 0; r < n; r++) {
        html += '<div role="row" class="pz-row">';
        for (var c = 0; c < n; c++) {
          var i = r * n + c, g = pz.reg[i];
          var cls = "pz-cell ca-cell";
          if (r > 0 && pz.reg[i - n] !== g) cls += " bt";
          if (c > 0 && pz.reg[i - 1] !== g) cls += " bl";
          html += '<button type="button" role="gridcell" class="' + cls + '" data-i="' + i + '" style="--rc:' + REGION[g] + '" tabindex="' + (i ? -1 : 0) + '"><span class="ca-in"></span></button>';
        }
        html += "</div>";
      }
      board.innerHTML = html;
      var cells = $$(".pz-cell", board);
      var nav = roving(board, n);
      var painting = false, paintSet = {};
      function cycle(i) {
        var s = api.get().slice();
        s[i] = (s[i] + 1) % 3;
        api.set(s);
      }
      function cellAt(x, y) {
        var el = document.elementFromPoint(x, y);
        return el ? el.closest(".ca-cell") : null;
      }
      function down(e) {
        var cell = e.target.closest(".ca-cell");
        if (!cell || api.won()) return;
        if (e.pointerType === "mouse" && e.button !== 0) return;
        var i = +cell.getAttribute("data-i");
        e.preventDefault();
        nav.focusCell(i, true);
        painting = api.get()[i] === 0;
        paintSet = {};
        paintSet[i] = 1;
        cycle(i);
      }
      function move(e) {
        if (!painting) return;
        var cell = cellAt(e.clientX, e.clientY);
        if (!cell) return;
        var i = +cell.getAttribute("data-i");
        if (paintSet[i]) return;
        paintSet[i] = 1;
        if (api.get()[i] === 0) {
          var s = api.get().slice();
          s[i] = 1;
          api.set(s);
        }
      }
      function up() { painting = false; }
      board.addEventListener("pointerdown", down);
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);
      window.addEventListener("pointercancel", up);
      board.addEventListener("keydown", function (e) {
        var cell = e.target.closest(".ca-cell");
        if (!cell) return;
        if (e.key === " " || e.key === "Enter") { e.preventDefault(); cycle(+cell.getAttribute("data-i")); }
      });
      return {
        paint: function (s, res) {
          cells.forEach(function (cell, i) {
            var v = s[i], r = Math.floor(i / n) + 1, c = (i % n) + 1;
            cell.classList.toggle("is-x", v === 1);
            cell.classList.toggle("is-c", v === 2);
            cell.classList.toggle("is-bad", !!res.bad[i]);
            var inner = cell.firstChild;
            var want = v === 2 ? "c" : v === 1 ? "x" : "";
            if (inner.getAttribute("data-v") !== want) {
              inner.setAttribute("data-v", want);
              inner.innerHTML = v === 2 ? XA.carpiToken : v === 1 ? XA.xmark : "";
            }
            cell.setAttribute("aria-label", ui("x.ca.cell", { r: r, c: c, g: pz.reg[i] + 1, s: ui(v === 2 ? "x.ca.carpi" : v === 1 ? "x.ca.mark" : "x.ca.empty") }));
          });
        },
        destroy: function () {
          window.removeEventListener("pointermove", move);
          window.removeEventListener("pointerup", up);
          window.removeEventListener("pointercancel", up);
        }
      };
    }
  };

  /* Mate y termo */
  var mateEngine = {
    init: function (pz) { return pz.g.slice(); },
    clone: function (s) { return s.slice(); },
    check: function (pz, s) {
      var bad = {}, badEdge = {}, filled = 0;
      s.forEach(function (v) { if (v !== null) filled++; });
      function line(cells) {
        [0, 1].forEach(function (v) {
          var on = cells.filter(function (i) { return s[i] === v; });
          if (on.length > 3) on.forEach(function (i) { bad[i] = 1; });
        });
        for (var k = 0; k < 4; k++) {
          var a = s[cells[k]], b = s[cells[k + 1]], c = s[cells[k + 2]];
          if (a !== null && a === b && b === c) { bad[cells[k]] = 1; bad[cells[k + 1]] = 1; bad[cells[k + 2]] = 1; }
        }
      }
      for (var r = 0; r < 6; r++) line([0, 1, 2, 3, 4, 5].map(function (k) { return r * 6 + k; }));
      for (var c = 0; c < 6; c++) line([0, 1, 2, 3, 4, 5].map(function (k) { return k * 6 + c; }));
      pz.edges.forEach(function (e, j) {
        if (s[e.a] !== null && s[e.b] !== null && (s[e.a] === s[e.b]) !== e.eq) { badEdge[j] = 1; bad[e.a] = 1; bad[e.b] = 1; }
      });
      var nb = Object.keys(bad).length;
      return {
        bad: bad, badEdge: badEdge, solved: filled === 36 && !nb,
        status: ui("x.tz.count", { n: filled, t: 36 }),
        badMsg: nb ? ui("x.ma.bad") : ""
      };
    },
    render: function (board, pz, api) {
      board.className = "pzx-board ma-board";
      board.style.setProperty("--n", 6);
      board.setAttribute("role", "grid");
      board.setAttribute("aria-label", ui("x.pz.board"));
      var html = "";
      for (var r = 0; r < 6; r++) {
        html += '<div role="row" class="pz-row">';
        for (var c = 0; c < 6; c++) {
          var i = r * 6 + c, fixed = pz.g[i] !== null;
          html += '<button type="button" role="gridcell" class="pz-cell ma-cell' + (fixed ? " fixed" : "") + '" data-i="' + i + '" tabindex="' + (i ? -1 : 0) + '"' + (fixed ? ' aria-disabled="true"' : "") + '><span class="ma-in"></span></button>';
        }
        html += "</div>";
      }
      html += pz.edges.map(function (e, j) {
        var r = Math.floor(e.a / 6), c = e.a % 6;
        var x = e.dir === "h" ? (c + 1) : (c + 0.5), y = e.dir === "h" ? (r + 0.5) : (r + 1);
        return '<span class="ma-edge ' + (e.eq ? "eq" : "ne") + '" data-e="' + j + '" style="left:calc(' + x + ' * 100% / 6);top:calc(' + y + ' * 100% / 6)" aria-hidden="true">' + (e.eq ? "=" : "×") + "</span>";
      }).join("");
      board.innerHTML = html;
      var cells = $$(".pz-cell", board), edges = $$(".ma-edge", board);
      // los signos también se leen en la etiqueta de cada casilla
      var rel = cells.map(function () { return []; });
      pz.edges.forEach(function (e) {
        var k = e.eq ? "eq" : "ne";
        rel[e.a].push(ui("x.ma." + k + (e.dir === "h" ? "R" : "D")));
        rel[e.b].push(ui("x.ma." + k + (e.dir === "h" ? "L" : "U")));
      });
      var nav = roving(board, 6);
      function cycle(i) {
        if (pz.g[i] !== null || api.won()) return;
        var s = api.get().slice();
        s[i] = s[i] === null ? 0 : s[i] === 0 ? 1 : null;
        api.set(s);
      }
      board.addEventListener("pointerdown", function (e) {
        var cell = e.target.closest(".ma-cell");
        if (!cell) return;
        if (e.pointerType === "mouse" && e.button !== 0) return;
        e.preventDefault();
        var i = +cell.getAttribute("data-i");
        nav.focusCell(i, true);
        cycle(i);
      });
      board.addEventListener("keydown", function (e) {
        var cell = e.target.closest(".ma-cell");
        if (!cell) return;
        if (e.key === " " || e.key === "Enter") { e.preventDefault(); cycle(+cell.getAttribute("data-i")); }
      });
      return {
        paint: function (s, res) {
          cells.forEach(function (cell, i) {
            var v = s[i], r = Math.floor(i / 6) + 1, c = (i % 6) + 1;
            cell.classList.toggle("is-bad", !!res.bad[i]);
            var inner = cell.firstChild, want = v === null ? "" : String(v);
            if (inner.getAttribute("data-v") !== want) {
              inner.setAttribute("data-v", want);
              inner.innerHTML = v === 0 ? XA.mate : v === 1 ? XA.termo : "";
            }
            var st = v === null ? ui("x.ma.empty") : ui(v === 0 ? "x.ma.M" : "x.ma.T");
            if (pz.g[i] !== null) st += ", " + ui("x.ma.fixed");
            if (rel[i].length) st += ", " + rel[i].join(", ");
            cell.setAttribute("aria-label", ui("x.ma.cell", { r: r, c: c, s: st }));
          });
          edges.forEach(function (el, j) { el.classList.toggle("is-bad", !!res.badEdge[j]); });
        }
      };
    }
  };

  /* De un trazo */
  var trazoEngine = {
    keys: "x.tz.keys",
    init: function (pz) { return [pz.k[0]]; },
    clone: function (s) { return s.slice(); },
    check: function (pz, s) {
      var total = pz.n * pz.n;
      return { bad: {}, solved: s.length === total && s[s.length - 1] === pz.k[pz.k.length - 1], status: ui("x.tz.count", { n: s.length, t: total }) };
    },
    render: function (board, pz, api) {
      var n = pz.n, total = n * n, order = {};
      pz.k.forEach(function (c, i) { order[c] = i; });
      board.className = "pzx-board tz-board";
      board.style.setProperty("--n", n);
      board.tabIndex = 0;
      board.setAttribute("role", "application");
      var html = "";
      for (var i = 0; i < total; i++) {
        var num = order[i] !== undefined ? '<span class="tz-num">' + (order[i] + 1) + "</span>" : "";
        html += '<div class="tz-cell" data-i="' + i + '">' + num + "</div>";
      }
      Object.keys(pz.walls).forEach(function (key) {
        var ab = key.split("-"), a = +ab[0], b = +ab[1], r = Math.floor(a / n), c = a % n;
        if (b === a + 1) html += '<span class="tz-wall v" style="left:calc(' + (c + 1) + ' * 100% / ' + n + ');top:calc(' + r + ' * 100% / ' + n + ')"></span>';
        else html += '<span class="tz-wall h" style="left:calc(' + c + ' * 100% / ' + n + ');top:calc(' + (r + 1) + ' * 100% / ' + n + ')"></span>';
      });
      html += '<svg class="tz-line" viewBox="0 0 ' + n + " " + n + '" aria-hidden="true"><polyline points="" /></svg>';
      board.innerHTML = html;
      var cells = $$(".tz-cell", board), poly = $(".tz-line polyline", board);
      function wall(a, b) { return pz.walls[Math.min(a, b) + "-" + Math.max(a, b)]; }
      function adj(a, b) {
        var ra = Math.floor(a / n), ca = a % n, rb = Math.floor(b / n), cb = b % n;
        return Math.abs(ra - rb) + Math.abs(ca - cb) === 1;
      }
      function nextNum(path) {
        var k = 0;
        path.forEach(function (c) { if (order[c] !== undefined) k = Math.max(k, order[c] + 1); });
        return k;
      }
      // intenta avanzar de la punta a la casilla b; devuelve el camino nuevo o un error
      function tryStep(path, b) {
        var end = path[path.length - 1];
        if (path.length > 1 && b === path[path.length - 2]) return { path: path.slice(0, -1) };
        if (!adj(end, b)) return null;
        if (path.indexOf(b) > -1) return null;
        if (wall(end, b)) return { err: ui("x.tz.wall") };
        if (order[b] !== undefined) {
          var want = nextNum(path);
          if (order[b] !== want) return { err: ui("x.tz.order", { n: want + 1 }) };
          if (order[b] === pz.k.length - 1 && path.length + 1 !== total) return { err: ui("x.tz.end", { n: order[b] + 1 }) };
        }
        return { path: path.concat([b]) };
      }
      var drag = false, lastErr = "";
      function idxAt(x, y) {
        var rect = board.getBoundingClientRect();
        var c = Math.floor((x - rect.left) / rect.width * n), r = Math.floor((y - rect.top) / rect.height * n);
        if (r < 0 || c < 0 || r >= n || c >= n) return -1;
        return r * n + c;
      }
      function walkTo(b) {
        var path = api.get(), changed = false, guard = 0;
        while (guard++ < total * 2) {
          var end = path[path.length - 1];
          if (end === b) break;
          if (path.indexOf(b) > -1 && path.length > 1 && path[path.length - 2] === b) { path = path.slice(0, -1); changed = true; break; }
          var re = Math.floor(end / n), ce = end % n, rb = Math.floor(b / n), cb = b % n;
          var stepC = cb !== ce ? re * n + ce + (cb > ce ? 1 : -1) : -1;
          var stepR = rb !== re ? (re + (rb > re ? 1 : -1)) * n + ce : -1;
          var first = Math.abs(cb - ce) >= Math.abs(rb - re) ? [stepC, stepR] : [stepR, stepC];
          var moved = false;
          for (var q = 0; q < 2; q++) {
            var cand = first[q];
            if (cand < 0) continue;
            var t = tryStep(path, cand);
            if (t && t.path) { path = t.path; changed = true; moved = true; break; }
            if (t && t.err) lastErr = t.err;
          }
          if (!moved) break;
        }
        if (changed) { lastErr = ""; api.set(path); }
        else if (lastErr) { api.msg(lastErr, true); }
      }
      function down(e) {
        if (api.won()) return;
        if (e.pointerType === "mouse" && e.button !== 0) return;
        var i = idxAt(e.clientX, e.clientY);
        if (i < 0) return;
        e.preventDefault();
        board.focus({ preventScroll: true });
        var path = api.get(), at = path.indexOf(i);
        lastErr = "";
        if (at > -1) {
          if (at !== path.length - 1) api.set(path.slice(0, at + 1));
          drag = true;
          return;
        }
        var t = tryStep(path, i);
        if (t && t.path) { api.set(t.path); drag = true; return; }
        if (t && t.err) api.msg(t.err, true);
      }
      function move(e) {
        if (!drag || api.won()) return;
        var i = idxAt(e.clientX, e.clientY);
        if (i < 0) return;
        var path = api.get();
        if (i === path[path.length - 1]) return;
        walkTo(i);
      }
      function up() { drag = false; }
      board.addEventListener("pointerdown", down);
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);
      window.addEventListener("pointercancel", up);
      board.addEventListener("keydown", function (e) {
        var map = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] };
        var path = api.get(), end = path[path.length - 1];
        if (map[e.key]) {
          e.preventDefault();
          var r = Math.floor(end / n) + map[e.key][0], c = end % n + map[e.key][1];
          if (r < 0 || c < 0 || r >= n || c >= n) return;
          var t = tryStep(path, r * n + c);
          if (t && t.path) api.set(t.path);
          else if (t && t.err) api.msg(t.err, true);
        } else if (e.key === "Backspace") {
          e.preventDefault();
          if (path.length > 1) api.set(path.slice(0, -1));
        }
      });
      return {
        paint: function (path) {
          var on = {};
          path.forEach(function (c, j) { on[c] = j + 1; });
          cells.forEach(function (cell, i) {
            cell.classList.toggle("on", !!on[i]);
            cell.classList.toggle("tip", i === path[path.length - 1]);
          });
          poly.setAttribute("points", path.map(function (c) { return (c % n + 0.5) + "," + (Math.floor(c / n) + 0.5); }).join(" "));
          var end = path[path.length - 1];
          board.setAttribute("aria-label", ui("x.tz.board", { n: n, k: path.length, r: Math.floor(end / n) + 1, c: end % n + 1 }));
        },
        destroy: function () {
          window.removeEventListener("pointermove", move);
          window.removeEventListener("pointerup", up);
          window.removeEventListener("pointercancel", up);
        }
      };
    }
  };

  /* ==========  Carpi programador  ========== */

  function parseMap(m) {
    var g = { w: m[0].length, h: m.length, rocks: {}, leaves: [], start: null, goal: null };
    m.forEach(function (row, y) {
      row.split("").forEach(function (ch, x) {
        if (ch === "#") g.rocks[x + "," + y] = 1;
        if (ch === "S") g.start = [x, y];
        if (ch === "G") g.goal = [x, y];
        if (ch === "*") g.leaves.push([x, y]);
      });
    });
    return g;
  }

  function xcarpiGame(root) {
    var x = X();
    var li = firstOpen(), main = [], fn = [], edit = "main", busy = false, timers = [], g = null;
    var STEP = C.RM ? 110 : 240;
    var L = function () { return XD.carpiLevels[li]; };

    function firstOpen() { for (var i = 0; i < 6; i++) if (!x.carpi[i]) return i; return 0; }
    function unlocked(i) { return i === 0 || x.carpi[i - 1] > 0 || x.carpi[i] > 0; }
    function later(f, ms) { timers.push(setTimeout(f, ms)); }
    function clearTimers() { timers.forEach(clearTimeout); timers = []; }
    function usesF() { return main.some(function (b) { return b.d === "F"; }); }
    function used() { return main.length + (usesF() ? fn.length : 0); }

    function draw() {
      clearTimers();
      busy = false;
      main = []; fn = []; edit = "main";
      g = parseMap(L().map);
      var cells = "";
      for (var y = 0; y < g.h; y++) {
        for (var xx = 0; xx < g.w; xx++) {
          var k = xx + "," + y, c = "";
          if (g.rocks[k]) c = A.stone;
          else if (xx === g.goal[0] && y === g.goal[1]) c = A.pond;
          var li2 = -1;
          g.leaves.forEach(function (p, j) { if (p[0] === xx && p[1] === y) li2 = j; });
          if (li2 > -1) c = '<span class="xleaf" data-leaf="' + li2 + '">' + XA.leaf + "</span>";
          cells += '<div class="cell" data-c="' + k + '">' + c + "</div>";
        }
      }
      var levels = XD.carpiLevels.map(function (lv, i) {
        var st = x.carpi[i] || 0;
        var stars = st ? '<span class="lvl-stars" aria-hidden="true">' + [1, 2, 3].slice(0, st).map(function () { return A.star; }).join("") + "</span>" : "";
        var lab = unlocked(i) ? ui("cg.levelN", { n: i + 1 }) + (st ? ", " + ui("cg.stars", { n: st }) : "") : ui("cg.locked", { n: i + 1 });
        return '<li><button type="button" class="lvl' + (i === li ? " cur" : "") + (st ? " done" : "") + '" data-l="' + i + '"' + (unlocked(i) ? "" : " disabled") +
          ' aria-label="' + esc(lab) + '"' + (i === li ? ' aria-current="step"' : "") + ">" + (i + 1) + stars + "</button></li>";
      }).join("");
      var keys = ["U", "L", "R", "D"].map(function (d) {
        return '<button type="button" class="k k-' + d + " rot-" + d + '" data-d="' + d + '" aria-label="' + esc(ui("cg." + d)) + '">' + A.arrow + "</button>";
      }).join("");
      root.innerHTML = '<div class="cg xcg">' +
        '<ol class="cg-levels" aria-label="' + esc(ui("cg.levels")) + '">' + levels + "</ol>" +
        '<p class="cg-goal">' + esc(tx(L().goal)) + "</p>" +
        '<div class="cg-main"><div><div class="board x7" role="img" aria-label="' + esc(ui("x.cg.board")) + '">' + cells +
        '<div class="cg-carpi" id="cg-carpi">' + A.carpiMini + "</div></div></div>" +
        '<div class="cg-side"><div class="ctrl-row"><div class="pad">' + keys +
        '<button type="button" class="k k-rep" data-rep aria-label="' + esc(ui("cg.repeatLabel")) + '">' + A.repeat + "<span>" + esc(ui("cg.repeat")) + "</span></button>" +
        '<button type="button" class="k k-F" data-f aria-label="' + esc(ui("x.cg.FLabel")) + '">' + XA.fblock + "</button>" +
        "</div></div>" +
        '<div class="xprogs">' +
        '<div class="prog-wrap xline" data-line="main"><button type="button" class="prog-label xline-btn" data-edit="main" aria-pressed="true">' +
        '<span class="xline-name">' + esc(ui("x.cg.main")) + '</span> <span class="xline-count" id="cnt-main"></span></button><div class="prog" id="prog-main"></div></div>' +
        '<div class="prog-wrap xline" data-line="fn"><button type="button" class="prog-label xline-btn" data-edit="fn" aria-pressed="false">' +
        '<span class="xline-name">' + esc(ui("x.cg.fn")) + '</span> <span class="xline-count" id="cnt-fn"></span></button><div class="prog fprog" id="prog-fn"></div></div>' +
        '<p class="xtotal" id="xtotal"></p></div>' +
        '<div class="cg-actions"><button type="button" class="btn btn-small" data-undo>' + esc(ui("cg.undo")) + "</button>" +
        '<button type="button" class="btn btn-small" data-clear>' + esc(ui("cg.clear")) + "</button>" +
        '<button type="button" class="btn btn-ink" data-run>' + esc(ui("cg.run")) + "</button></div>" +
        '<p class="cg-msg" id="cg-msg" aria-live="polite"></p><p class="cg-keys">' + esc(ui("x.cg.keys")) + "</p></div></div></div>";

      $$("[data-l]", root).forEach(function (b) {
        b.addEventListener("click", function () { if (!busy) { li = +b.getAttribute("data-l"); draw(); } });
      });
      $$("[data-d]", root).forEach(function (b) { b.addEventListener("click", function () { add(b.getAttribute("data-d")); }); });
      $("[data-rep]", root).addEventListener("click", repeatLast);
      $("[data-f]", root).addEventListener("click", function () { add("F"); });
      $$("[data-edit]", root).forEach(function (b) { b.addEventListener("click", function () { setEdit(b.getAttribute("data-edit")); }); });
      $("[data-undo]", root).addEventListener("click", undo);
      $("[data-clear]", root).addEventListener("click", clearAll);
      $("[data-run]", root).addEventListener("click", run);
      place(g.start[0], g.start[1]);
      drawProg();
      var first = $(".k-U", root);
      if (first) first.focus({ preventScroll: true });
    }

    function place(px, py) {
      var c = $("#cg-carpi", root);
      if (!c) return;
      c.style.setProperty("--x", px);
      c.style.setProperty("--y", py);
    }
    function msg(t, bad) {
      var m = $("#cg-msg", root);
      if (!m) return;
      m.textContent = t || "";
      m.classList.toggle("bad", !!bad);
    }
    function chips(list, line) {
      return list.length ? list.map(function (b, i) {
        var label = (b.d === "F" ? ui("x.cg.fn") : ui("cg." + b.d)) + (b.n > 1 ? " ×" + b.n : "");
        var inner = b.d === "F" ? '<span class="fchip">F</span>' : A.arrow;
        return '<span class="chip' + (b.d === "F" ? " chip-f" : " rot-" + b.d) + '" data-i="' + i + '" data-line="' + line + '" role="img" aria-label="' + esc(label) + '">' +
          inner + (b.n > 1 ? '<span class="times" aria-hidden="true">×' + b.n + "</span>" : "") + "</span>";
      }).join("") : '<span class="prog-empty">' + esc(ui(line === "main" ? "x.cg.mainEmpty" : "x.cg.fEmpty")) + "</span>";
    }
    function drawProg() {
      var pm = $("#prog-main", root), pf = $("#prog-fn", root);
      if (!pm) return;
      pm.innerHTML = chips(main, "main");
      pf.innerHTML = chips(fn, "fn");
      $("#cnt-main", root).textContent = ui("x.cg.count", { n: main.length, m: MAXMAIN });
      $("#cnt-fn", root).textContent = ui("x.cg.count", { n: fn.length, m: MAXF });
      $("#xtotal", root).textContent = ui("x.cg.total", { n: used() });
      $$(".xline", root).forEach(function (l) { l.classList.toggle("editing", l.getAttribute("data-line") === edit); });
      $$("[data-edit]", root).forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-edit") === edit)); });
      var list = edit === "main" ? main : fn;
      var rb = $("[data-rep]", root), fb = $("[data-f]", root);
      if (rb) rb.disabled = busy || !list.length || list[list.length - 1].n >= MAXREP;
      if (fb) fb.disabled = busy || edit !== "main";
    }
    function setEdit(k) {
      if (busy) return;
      edit = k === "fn" ? "fn" : "main";
      msg("");
      drawProg();
    }
    function add(d) {
      if (busy || !$("#prog-main", root)) return;
      var list = edit === "main" ? main : fn, max = edit === "main" ? MAXMAIN : MAXF;
      if (d === "F" && edit !== "main") { msg(ui("x.cg.noFinF"), true); return; }
      if (list.length >= max) { msg(ui(edit === "main" ? "x.cg.mainFull" : "x.cg.fFull"), true); return; }
      list.push({ d: d, n: 1 });
      msg("");
      drawProg();
    }
    function repeatLast() {
      if (busy) return;
      var list = edit === "main" ? main : fn;
      if (!list.length) return;
      var last = list[list.length - 1];
      if (last.n >= MAXREP) return;
      last.n++;
      drawProg();
    }
    function undo() {
      if (busy) return;
      var list = edit === "main" ? main : fn;
      if (!list.length) return;
      var last = list[list.length - 1];
      if (last.n > 1) last.n--; else list.pop();
      msg("");
      drawProg();
    }
    function resetBoard() {
      $$(".cell.trail", root).forEach(function (c) { c.classList.remove("trail"); });
      $$(".xleaf", root).forEach(function (l) { l.classList.remove("eaten"); });
      var c = $("#cg-carpi", root);
      if (c) c.classList.remove("win", "bump", "face-left");
      place(g.start[0], g.start[1]);
    }
    function clearAll() {
      if (busy) return;
      main = []; fn = []; edit = "main";
      drawProg();
      resetBoard();
      msg("");
    }
    function lock(on) {
      $$(".k, [data-undo], [data-clear], [data-run], [data-l], [data-edit]", root).forEach(function (b) {
        if (on) { b.dataset.was = b.disabled ? "1" : ""; b.disabled = true; }
        else { b.disabled = b.dataset.was === "1"; }
      });
      if (!on) drawProg();
    }
    function mark(mi, fi) {
      $$(".chip", root).forEach(function (c) {
        var i = +c.getAttribute("data-i"), ln = c.getAttribute("data-line");
        c.classList.toggle("now", (ln === "main" && i === mi) || (ln === "fn" && i === fi));
      });
    }
    function bump(dir) {
      var c = $("#cg-carpi", root);
      c.style.setProperty("--bx", dir[0]);
      c.style.setProperty("--by", dir[1]);
      c.classList.remove("bump");
      void c.offsetWidth;
      c.classList.add("bump");
    }

    function run() {
      if (busy) return;
      if (!main.length) { msg(ui("x.cg.mainEmpty"), true); return; }
      if (usesF() && !fn.length) { msg(ui("x.cg.fNeeded"), true); return; }
      busy = true;
      lock(true);
      msg("");
      resetBoard();
      var bd = $(".board", root);
      if (bd && bd.getBoundingClientRect().top < 0) bd.scrollIntoView({ block: "nearest", behavior: C.RM ? "auto" : "smooth" });
      var carpi = $("#cg-carpi", root), px = g.start[0], py = g.start[1], steps = [], i = 0, got = {};
      main.forEach(function (b, mi) {
        for (var k = 0; k < b.n; k++) {
          if (b.d === "F") fn.forEach(function (fb, fi) { for (var t = 0; t < fb.n; t++) steps.push([fb.d, mi, fi]); });
          else steps.push([b.d, mi, -1]);
        }
      });
      function allLeaves() { return Object.keys(got).length === g.leaves.length; }
      function tick() {
        if (i >= steps.length) return end(allLeaves() ? "short" : "leaves");
        var d = steps[i][0];
        mark(steps[i][1], steps[i][2]);
        i++;
        if (d === "L") carpi.classList.add("face-left");
        else if (d === "R") carpi.classList.remove("face-left");
        var nx = px + DIRS[d][0], ny = py + DIRS[d][1];
        if (nx < 0 || ny < 0 || nx >= g.w || ny >= g.h) { bump(DIRS[d]); return end("out"); }
        if (g.rocks[nx + "," + ny]) { bump(DIRS[d]); return end("rock"); }
        var cell = $('[data-c="' + px + "," + py + '"]', root);
        if (cell) cell.classList.add("trail");
        px = nx; py = ny;
        place(px, py);
        g.leaves.forEach(function (p, j) {
          if (p[0] === px && p[1] === py && !got[j]) {
            got[j] = 1;
            var lf = $('[data-leaf="' + j + '"]', root);
            if (lf) lf.classList.add("eaten");
          }
        });
        if (px === g.goal[0] && py === g.goal[1] && allLeaves()) { later(function () { end("win"); }, STEP); return; }
        later(tick, STEP);
      }
      function end(kind) {
        mark(-1, -1);
        if (kind !== "win") {
          busy = false;
          lock(false);
          if (kind === "leaves") {
            var miss = g.leaves.length - Object.keys(got).length;
            msg(miss === 1 ? ui("x.cg.leaf1") : ui("x.cg.leaves", { n: miss }), true);
          } else msg(ui("cg." + kind), true);
          return;
        }
        $("#cg-carpi", root).classList.add("win");
        var u = used(), par = L().par;
        var stars = u <= par ? 3 : u <= par + 2 ? 2 : 1;
        if (stars > (x.carpi[li] || 0)) x.carpi[li] = stars;
        x.best.xcarpi = { stars: sum(x.carpi) };
        var allDone = x.carpi.every(function (s) { return s > 0; });
        var gotPack = allDone ? award("xcarpi") : false;
        save();
        later(function () { levelResult(stars, u, par, gotPack); }, C.RM ? 120 : 700);
      }
      later(tick, 160);
    }

    function levelResult(stars, u, par, gotPack) {
      var side = $(".cg-side", root);
      var bits = resultPackBits(gotPack);
      side.innerHTML = '<div class="result" tabindex="-1" id="cg-res"><h3>' + esc(ui("cg.win")) + "</h3>" +
        '<div class="stars" role="img" aria-label="' + esc(ui("cg.stars", { n: stars })) + '">' + [1, 2, 3].map(function (n) { return C.starSvg(n <= stars); }).join("") + "</div>" +
        "<p>" + esc(u <= par ? ui("cg.blocksBest", { b: u }) : ui("cg.blocks", { b: u, m: par })) + "</p>" + bits.note +
        '<div class="result-actions">' + bits.btn +
        (li < 5 ? '<button type="button" class="btn btn-ink" data-next>' + esc(ui("cg.next")) + "</button>"
                : '<button type="button" class="btn btn-ink" data-final>' + esc(ui("cg.finish")) + "</button>") +
        '<button type="button" class="btn" data-retry>' + esc(ui(stars < 3 ? "cg.improve" : "cg.retry")) + "</button></div></div>";
      var nx = $("[data-next]", side), fin = $("[data-final]", side);
      if (nx) nx.addEventListener("click", function () { li++; draw(); });
      if (fin) fin.addEventListener("click", finalView);
      $("[data-retry]", side).addEventListener("click", draw);
      bindPackBtn(side);
      busy = false;
      $("#cg-res", root).focus({ preventScroll: true });
      $$("[data-l]", root).forEach(function (b, i) {
        b.disabled = !unlocked(i);
        b.classList.toggle("done", x.carpi[i] > 0);
      });
    }

    function finalView() {
      clearTimers();
      var total = sum(x.carpi);
      var key = total === 18 ? "x.cg.msgAll" : total >= 13 ? "cg.msgGood" : "cg.msgOk";
      var bits = resultPackBits(false);
      root.innerHTML = '<div class="result" tabindex="-1" id="cg-final"><p class="big">' + total + "</p>" +
        "<p>" + esc(ui("x.cg.of")) + "</p>" +
        '<h3 style="margin-top:14px">' + esc(ui(key)) + "</h3>" +
        '<div class="result-actions">' + bits.btn +
        '<a class="btn btn-ink" data-share target="_blank" rel="noopener">' + esc(ui("res.share")) + "</a>" +
        '<button type="button" class="btn" data-again>' + esc(ui("res.again")) + "</button></div></div>";
      bindPackBtn(root);
      shareLink($("[data-share]", root), ui("x.share.carpi", { s: total, h: C.houseSuffix() }));
      $("[data-again]", root).addEventListener("click", function () { li = 0; draw(); });
      $("#cg-final", root).focus({ preventScroll: true });
    }

    function onKey(e) {
      if (!C.dlgGame.open || busy || !$("#prog-main", root)) return;
      var map = { ArrowUp: "U", ArrowDown: "D", ArrowLeft: "L", ArrowRight: "R" };
      if (map[e.key]) { e.preventDefault(); add(map[e.key]); }
      else if (e.key === "f" || e.key === "F") { e.preventDefault(); add("F"); }
      else if (e.key === "r" || e.key === "R") { e.preventDefault(); repeatLast(); }
      else if (e.key === "Backspace") { e.preventDefault(); undo(); }
    }
    document.addEventListener("keydown", onKey);
    draw();
    return function () { clearTimers(); document.removeEventListener("keydown", onKey); };
  }

  /* ==========  Preguntas con puntaje  ========== */

  function xquizGame(root, id) {
    var items = XD.quizzes[id].map(prepQ);
    var total = items.length, max = sum(items.map(function (q) { return q.lv + 2; }));
    var i = 0, score = 0, right = 0, wrong = 0, passed = 0, elapsed = 0, t0 = 0, tick = null, locked = false;
    var title = tx(find(XD.games, id).title);
    function secs(ms) { return Math.floor(ms / 1000) + " s"; }
    function ptsText(n) { return ui(Math.abs(n) === 1 ? "x.qz.pt1" : "x.qz.pts", { n: n < 0 ? "−" + Math.abs(n) : n }); }

    function q() {
      locked = false;
      var it = items[i], pts = it.lv + 2;
      root.innerHTML = '<div class="quiz xquiz"><div class="qz-top"><span>' + esc(ui("qz.of", { n: i + 1, t: total })) + "</span>" +
        '<span class="xqz-pts" aria-label="' + esc(ui("x.qz.ptsLabel", { n: score })) + '">' + esc(ptsText(score)) + "</span>" +
        '<span class="qz-time" id="qz-time" aria-hidden="true">' + secs(elapsed) + "</span></div>" +
        '<div class="qz-bar" aria-hidden="true"><span style="width:' + Math.round(i / total * 100) + '%"></span></div>' +
        '<p class="xqz-lv" aria-label="' + esc(ui("x.qz.level", { n: it.lv }) + ", " + ui("x.qz.worth", { p: pts })) + '"><span class="xqz-bars" aria-hidden="true">' +
        [1, 2, 3].map(function (n) { return "<i" + (n <= it.lv ? ' class="on"' : "") + "></i>"; }).join("") + "</span>" + esc(ui("x.qz.worth", { p: pts })) + "</p>" +
        '<p class="qz-q" id="qz-q" tabindex="-1">' + esc(tx(it.q)) + "</p>" +
        (it.fig ? '<div class="xqz-fig">' + XA.fig[it.fig] + "</div>" : "") +
        '<div class="qz-opts' + (it.url ? " urls" : "") + '" role="group" aria-labelledby="qz-q">' +
        it.opts.map(function (o, k) {
          var label = it.url ? esc(tx(o)).replace(/([.\/-])/g, "$1<wbr>") : esc(tx(o));
          return '<button type="button" class="opt" data-k="' + k + '"><span>' + label + "</span></button>";
        }).join("") +
        '</div><button type="button" class="btn btn-small xqz-pass" data-pass aria-label="' + esc(ui("x.qz.passLabel")) + '">' + esc(ui("x.qz.pass")) + "</button>" +
        '<div class="qz-feedback" id="qz-fb" aria-live="polite"></div>' +
        (i === 0 ? '<p class="qz-note">' + esc(ui("x.qz.rules")) + "</p>" : "") + "</div>";
      $$(".opt", root).forEach(function (b) {
        b.addEventListener("click", function () { answer(+b.getAttribute("data-k")); });
      });
      $("[data-pass]", root).addEventListener("click", function () { answer(-1); });
      t0 = performance.now();
      clearInterval(tick);
      tick = setInterval(function () {
        var el = $("#qz-time", root);
        if (el) el.textContent = secs(elapsed + performance.now() - t0);
      }, 250);
      $("#qz-q", root).focus({ preventScroll: true });
    }

    function answer(k) {
      if (locked) return;
      locked = true;
      clearInterval(tick);
      elapsed += performance.now() - t0;
      var it = items[i], pts = it.lv + 2, ok = k === it.a, pass = k === -1;
      var delta = pass ? 0 : ok ? pts : -1;
      score += delta;
      if (pass) passed++; else if (ok) right++; else wrong++;
      $$(".opt", root).forEach(function (b, j) {
        b.disabled = true;
        if (j === it.a) { b.classList.add("right"); b.insertAdjacentHTML("beforeend", '<span class="mark">' + C.ICON_OK + "</span>"); }
        else if (j === k) { b.classList.add("wrong"); b.insertAdjacentHTML("beforeend", '<span class="mark">' + C.ICON_NO + "</span>"); }
        else b.classList.add("dim");
      });
      var pb = $("[data-pass]", root);
      pb.disabled = true;
      var last = i === total - 1;
      var head = pass ? ui("x.qz.passed") : ui(ok ? "qz.right" : "qz.wrong");
      var chip = pass ? "0" : ok ? "+" + pts : "−1";
      $("#qz-fb", root).innerHTML = '<div class="fb ' + (pass ? "pass" : ok ? "ok" : "no") + '"><strong>' + esc(head) + ' <span class="xqz-delta">' + esc(chip) + "</span></strong>" + esc(tx(it.why)) + "</div>" +
        '<button type="button" class="btn btn-ink" id="qz-next">' + esc(ui(last ? "qz.finish" : "qz.next")) + "</button>";
      var ptsEl = $(".xqz-pts", root);
      if (ptsEl) { ptsEl.textContent = ptsText(score); ptsEl.setAttribute("aria-label", ui("x.qz.ptsLabel", { n: score })); }
      var nb = $("#qz-next", root);
      nb.addEventListener("click", function () { if (last) end(); else { i++; q(); } });
      nb.focus({ preventScroll: true });
      nb.scrollIntoView({ block: "nearest", behavior: C.RM ? "auto" : "smooth" });
    }

    function end() {
      var s = Math.max(1, Math.round(elapsed / 1000)), fin = Math.max(0, score), x = X();
      var prev = x.best[id];
      var better = !prev || fin > prev.score || (fin === prev.score && s < prev.secs);
      if (better) x.best[id] = { score: fin, total: max, secs: s };
      var gotPack = award(id);
      save();
      var key = fin === max ? "x.qz.top" : fin >= max * 0.7 ? "x.qz.high" : fin >= max * 0.4 ? "x.qz.mid" : "x.qz.low";
      var bits = resultPackBits(gotPack);
      root.innerHTML = '<div class="result" tabindex="-1" id="qz-res"><p class="big">' + fin + "</p>" +
        "<p>" + esc(ui("x.qz.of", { t: max })) + "</p>" +
        '<p class="xqz-detail">' + esc(ui("x.qz.detail", { r: right, w: wrong, p: passed, sec: s })) + "</p>" +
        (better && prev ? '<p class="badge-best">' + esc(ui("res.newBest")) + "</p>" : "") +
        '<h3 style="margin-top:14px">' + esc(ui(key)) + "</h3>" + bits.note +
        '<div class="result-actions">' + bits.btn +
        '<a class="btn btn-ink" data-share target="_blank" rel="noopener">' + esc(ui("res.share")) + "</a>" +
        '<button type="button" class="btn" data-again>' + esc(ui("res.again")) + "</button></div></div>";
      bindPackBtn(root);
      shareLink($("[data-share]", root), ui("x.share.quiz", { s: fin, t: max, g: title, h: C.houseSuffix() }));
      $("[data-again]", root).addEventListener("click", function () {
        items = XD.quizzes[id].map(prepQ);
        i = 0; score = 0; right = 0; wrong = 0; passed = 0; elapsed = 0;
        q();
      });
      $("#qz-res", root).focus({ preventScroll: true });
    }

    q();
    return function () { clearInterval(tick); };
  }

  /* Arranque */
  function init(core) {
    C = core;
    D = core.D; A = core.A;
    XD = D.x; XA = window.RUMBO_XART; BANK = window.RUMBO_ACERTIJOS;
    var x = X();
    var params = new URLSearchParams(location.search);
    var lv = (params.get("nivel") || params.get("level") || "").toLowerCase();
    if (lv === "experto" || lv === "expert") x.level = "x";
    if (lv === "clasico" || lv === "clásico" || lv === "classic") x.level = "c";
    if (params.has("demo")) x.gold = XD.gold.map(function (f) { return f.id; });
    save();
    buildPicker();
    C.dlgPack.addEventListener("close", function () {
      if (C.dlgPack.dataset.kind === "gold") {
        C.dlgPack.dataset.kind = "";
        $("#pack-title").textContent = ui("pack.title");
      }
    });
    $("#pack-done").addEventListener("click", function () {
      if (C.dlgPack.dataset.kind !== "gold") return;
      var gb = document.getElementById("xgold");
      if (gb) setTimeout(function () { gb.scrollIntoView({ behavior: C.RM ? "auto" : "smooth", block: "start" }); }, 0);
    });
  }

  return {
    init: init, line: line, renderGames: renderGames, renderAlbum: renderAlbum,
    goldPacks: goldPacks, openGoldPack: openGoldPack, level: level, showDeck: showDeck
  };
})();
