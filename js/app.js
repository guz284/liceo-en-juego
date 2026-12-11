/* Liceo en juego. Todo queda en el navegador de quien juega. */
(function () {
  "use strict";

  var CFG = window.RUMBO_CONFIG || {};
  var D = window.RUMBO_DATA;
  var A = window.RUMBO_ART;
  var X = window.RUMBO_X && D.x && window.RUMBO_ACERTIJOS ? window.RUMBO_X : null;
  var KEY = "rumbo.v1";
  var SHOW_KEY = "rumbo.show.v1";
  var RM = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  var MAXB = 12, MAXREP = 5;
  var DIRS = { U: [0, -1], D: [0, 1], L: [-1, 0], R: [1, 0] };
  var ICON_OK = '<svg viewBox="0 0 24 24" aria-hidden="true" width="22" height="22"><path d="M5 12.5 L10 17 L19 7" stroke="currentColor" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var ICON_NO = '<svg viewBox="0 0 24 24" aria-hidden="true" width="22" height="22"><path d="M6.5 6.5 L17.5 17.5 M17.5 6.5 L6.5 17.5" stroke="currentColor" stroke-width="3.2" fill="none" stroke-linecap="round"/></svg>';

  /* Utilidades */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function load(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function persist(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* sin almacenamiento */ } }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function sum(a) { return a.reduce(function (x, y) { return x + y; }, 0); }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function find(list, id) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i]; return null; }

  /* Estado */
  function blank() {
    return { v: 1, lang: null, role: null, house: null, owned: [], packs: [], given: {}, best: {}, carpi: [0, 0, 0, 0, 0], fresh: [] };
  }
  var S = blank();
  var saved = load(KEY);
  if (saved && saved.v === 1) Object.keys(saved).forEach(function (k) { S[k] = saved[k]; });
  if (!Array.isArray(S.carpi) || S.carpi.length !== 5) S.carpi = [0, 0, 0, 0, 0];

  var params = new URLSearchParams(location.search);
  function dropParam(name) {
    try {
      params.delete(name);
      var q = params.toString();
      history.replaceState(null, "", location.pathname + (q ? "?" + q : "") + location.hash);
    } catch (e) { /* nada */ }
  }
  if (params.has("reset")) {
    var keepLang = S.lang;
    S = blank(); S.lang = keepLang;
    try { localStorage.removeItem(SHOW_KEY); } catch (e) { /* nada */ }
    dropParam("reset");
  }
  if (params.has("demo")) S.owned = D.figus.map(function (f) { return f.id; });
  var qlang = params.get("lang");
  if (qlang === "es" || qlang === "en") S.lang = qlang;
  if (!S.lang) S.lang = /^en\b/i.test(navigator.language || "") ? "en" : "es";
  function save() { persist(KEY, S); }
  save();

  /* Textos */
  var CORTO = CFG.corto || "Rumbo";
  function tx(v, vars) {
    var s = v == null ? "" : typeof v === "string" ? v : (v[S.lang] != null ? v[S.lang] : v.es);
    if (vars) Object.keys(vars).forEach(function (k) { s = s.split("{" + k + "}").join(vars[k]); });
    return s.split("{centro}").join(CORTO);
  }
  function ui(key, vars) { return tx(D.ui[key] != null ? D.ui[key] : key, vars); }
  function house(id) { return find(D.houses, id); }
  function figColor(f) { return f.house ? house(f.house).deep : find(D.sets, f.set).color; }
  function rot(f) { return (((f.num * 37) % 9) - 4) / 2; }
  function surveyUrl() { var e = CFG.encuesta || {}; return String(e[S.lang] || e.es || "").trim(); }
  function houseSuffix() { return S.house && S.house !== "none" ? ui("share.house", { h: house(S.house).name }) : ""; }
  function starSvg(on) { return A.star.replace('class="star"', 'class="star' + (on ? " on" : "") + '"'); }

  /* Elementos fijos */
  var dlgGame = $("#dlg-game"), dlgPack = $("#dlg-pack"), dlgFigu = $("#dlg-figu"), dlgShow = $("#dlg-show");
  function anyOpen() { return dlgGame.open || dlgPack.open || dlgFigu.open || dlgShow.open; }

  /* Carpi habla */
  var say = null, tipN = 0;
  function carpiLine() {
    if (say) return ui(say.key, say.vars);
    if (!S.role) return ui("carpi.intro");
    if (S.packs.length) return ui("carpi.pack");
    var xl = X ? X.line() : null;
    if (xl) return xl;
    if (S.owned.length === D.figus.length) return ui("carpi.full");
    if (S.house && S.house !== "none") return ui("carpi.house", { h: house(S.house).name });
    return ui("carpi." + S.role);
  }
  function speak(key, vars) {
    say = key ? { key: key, vars: vars } : null;
    $("#bubble").textContent = carpiLine();
  }
  function hop() {
    var b = $("#carpi-btn");
    b.classList.remove("hop");
    void b.offsetWidth;
    b.classList.add("hop", "happy");
    clearTimeout(hop.t);
    hop.t = setTimeout(function () { b.classList.remove("happy"); }, 1100);
  }

  var toastT;
  function toast(msg) {
    var t = $("#toast");
    t.textContent = msg;
    t.classList.add("on");
    clearTimeout(toastT);
    toastT = setTimeout(function () { t.classList.remove("on"); }, 2800);
  }

  /* Construcción inicial */
  function buildOnce() {
    $("#brand-head").innerHTML = A.carpiHead;
    $("#carpi-btn").innerHTML = A.carpi;
    $("#survey-carpi").innerHTML = A.carpi;
    $$("[data-art]").forEach(function (n) { n.innerHTML = A.family[n.getAttribute("data-art")]; });

    var ro = $("#role-options");
    D.roles.forEach(function (r) {
      var w = document.createElement("div");
      w.className = "pick-option";
      w.innerHTML = '<input class="sr-only" type="radio" name="role" id="role-' + r.id + '" value="' + r.id + '">' +
        '<label for="role-' + r.id + '"><span class="box" aria-hidden="true">' + A.cross + '</span><span class="lbl"></span></label>';
      ro.appendChild(w);
      w.querySelector("input").addEventListener("change", function () { chooseRole(r.id); });
    });

    var ho = $("#house-options");
    D.houses.concat([{ id: "none" }]).forEach(function (h) {
      var w = document.createElement("div");
      w.className = "pick-option";
      if (h.deep) w.style.setProperty("--hc", h.deep);
      w.innerHTML = '<input class="sr-only" type="radio" name="house" id="house-' + h.id + '" value="' + h.id + '">' +
        '<label for="house-' + h.id + '"><span class="box" aria-hidden="true">' + A.cross + '</span>' + A.house[h.id] + '<span class="lbl"></span></label>';
      ho.appendChild(w);
      w.querySelector("input").addEventListener("change", function () { chooseHouse(h.id); });
    });

    $$(".lang button").forEach(function (b) {
      b.addEventListener("click", function () { S.lang = b.getAttribute("data-lang"); save(); updateAll(); });
    });
    $("#carpi-btn").addEventListener("click", function () {
      tipN = tipN % 5 + 1;
      speak("carpi.tip" + tipN);
      hop();
    });
    $("#open-pack").addEventListener("click", openPack);
    $("#pack-pill").addEventListener("click", function () {
      if (S.packs.length) openPack();
      else if (X) X.openGoldPack();
    });
    $("#show-open").addEventListener("click", openShow);
    $("#survey-btn").addEventListener("click", function (e) {
      if (!surveyUrl()) { e.preventDefault(); return; }
      if (S.owned.indexOf("carpi") === -1) {
        S.owned.push("carpi");
        S.fresh = ["carpi"];
        S.given.survey = true;
        save();
        toast(ui("survey.unlocked"));
        renderAlbum();
        updateHero();
      }
    });
    $("#pack-done").addEventListener("click", function () {
      dlgPack.close();
      var al = document.getElementById("album");
      if (al) al.scrollIntoView({ behavior: RM ? "auto" : "smooth", block: "start" });
    });

    var armed = null;
    $("#reset-btn").addEventListener("click", function () {
      var b = this;
      if (!armed) {
        b.textContent = ui("footer.resetConfirm");
        armed = setTimeout(function () { armed = null; b.textContent = ui("footer.reset"); }, 4000);
        return;
      }
      clearTimeout(armed); armed = null;
      var lang = S.lang;
      S = blank(); S.lang = lang; save();
      say = null;
      updateAll();
      toast(ui("footer.resetDone"));
    });

    [dlgGame, dlgPack, dlgFigu].forEach(function (d) {
      $$("[data-close]", d).forEach(function (b) { b.addEventListener("click", function () { d.close(); }); });
      d.addEventListener("click", function (e) {
        if (e.target !== d) return;
        var r = d.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close();
      });
      d.addEventListener("close", onDialogClose);
    });
    dlgShow.addEventListener("close", function () { SH = null; onDialogClose(); });
    document.addEventListener("keydown", showKeys);

    $("#figu-card").addEventListener("click", function () { this.classList.toggle("flipped"); });
    $("#figu-flip").addEventListener("click", function () { $("#figu-card").classList.toggle("flipped"); });
    $("#figu-prev").addEventListener("click", function () { stepViewer(-1); });
    $("#figu-next").addEventListener("click", function () { stepViewer(1); });
    document.addEventListener("keydown", function (e) {
      if (!dlgFigu.open) return;
      if (e.key === "ArrowLeft") { e.preventDefault(); stepViewer(-1); }
      else if (e.key === "ArrowRight") { e.preventDefault(); stepViewer(1); }
    });
    if (X) X.init(core());
  }

  // Lo que el nivel experto necesita del sitio
  function core() {
    return {
      S: function () { return S; }, D: D, A: A, CFG: CFG, RM: RM, ICON_OK: ICON_OK, ICON_NO: ICON_NO,
      $: $, $$: $$, esc: esc, shuffle: shuffle, find: find, pad: pad, rot: rot, starSvg: starSvg,
      save: save, ui: ui, tx: tx, toast: toast, speak: speak, hop: hop, house: house, houseSuffix: houseSuffix,
      dlgGame: dlgGame, dlgPack: dlgPack, dlgFigu: dlgFigu, dlgShow: dlgShow, anyOpen: anyOpen,
      bindShare: bindShare, gameShell: gameShell, openViewerWith: openViewerWith,
      renderGames: renderGames, renderAlbum: renderAlbum, renderPill: renderPill, updateHero: updateHero
    };
  }

  function onDialogClose() {
    if (gameCleanup) { gameCleanup(); gameCleanup = null; }
    say = null;
    renderGames();
    renderAlbum();
    renderPill();
    updateHero();
  }

  /* Elección de rol y casa */
  function chooseRole(id) {
    S.role = id;
    if (!S.given.welcome) {
      S.given.welcome = true;
      S.packs.push(4);
      setTimeout(function () { var p = $("#pack-pill"); p.classList.remove("pop"); void p.offsetWidth; p.classList.add("pop"); }, 30);
    }
    save();
    speak("carpi." + id);
    hop();
    updateAll(true);
  }
  function chooseHouse(id) {
    S.house = id;
    save();
    if (id === "none") speak("carpi.houseNone");
    else speak("carpi.house", { h: house(id).name });
    hop();
    updateAll(true);
  }

  /* Render */
  function i18nStatic() {
    document.documentElement.lang = S.lang;
    document.title = ui("meta.title");
    $$("[data-t]").forEach(function (n) { n.textContent = ui(n.getAttribute("data-t")); });
    $$("[data-t-aria]").forEach(function (n) { n.setAttribute("aria-label", ui(n.getAttribute("data-t-aria"))); });
    $$(".lang button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === S.lang)); });
    $("#brand-school").textContent = CFG.colegio || "Colegio Rumbo";
    $("#made").textContent = ui("footer.made", { c: CFG.colegio || "Colegio Rumbo" });
  }

  function updateHero(keepSay) {
    D.roles.forEach(function (r) {
      var inp = $("#role-" + r.id);
      inp.checked = S.role === r.id;
      inp.nextElementSibling.querySelector(".lbl").textContent = tx(r.label);
    });
    $("#house-field").hidden = !S.role;
    $("#house-legend").textContent = S.role ? ui("house.legend." + S.role) : "";
    D.houses.concat([{ id: "none" }]).forEach(function (h) {
      var inp = $("#house-" + h.id);
      inp.checked = S.house === h.id;
      inp.nextElementSibling.querySelector(".lbl").textContent = h.id === "none" ? ui("house.none") : h.name;
    });

    var q = $("#quick");
    q.hidden = !S.role;
    q.innerHTML = "";
    if (S.role) {
      D.quick[S.role].forEach(function (it) {
        var n;
        if (it.href) {
          n = document.createElement("a");
          n.href = it.href;
          n.textContent = tx(it.t);
        } else {
          n = document.createElement("button");
          n.type = "button";
          n.textContent = it.act === "pack" && !S.packs.length ? tx(it.alt) : tx(it.t);
          n.addEventListener("click", function () {
            if (it.act === "show") openShow();
            else if (S.packs.length) openPack();
            else document.getElementById("album").scrollIntoView({ behavior: RM ? "auto" : "smooth" });
          });
        }
        q.appendChild(n);
      });
    }
    $("#bubble").textContent = carpiLine();
    $("#carpi-btn").setAttribute("aria-label", ui("carpi.label"));
  }

  function renderBadge() {
    var b = $("#house-badge");
    var h = S.house && S.house !== "none" ? house(S.house) : null;
    b.classList.toggle("on", !!h);
    if (h) {
      b.style.setProperty("--house", h.deep);
      b.innerHTML = A.house[h.id] + "<span>" + esc(ui("house.badge", { h: h.name })) + "</span>";
    } else {
      b.innerHTML = "";
    }
  }

  function renderChallenges() {
    var roles = S.role ? [S.role] : ["est", "fam"];
    $("#timeline").innerHTML = D.challenges.map(function (c, i) {
      var lines = roles.map(function (r) {
        return '<p><span class="for-label">' + esc(ui(S.role ? "for.you" : "for." + r)) + "</span>" + esc(tx(c[r])) + "</p>";
      }).join("");
      return '<li class="step"><span class="step-num" aria-hidden="true">' + (i + 1) + "</span>" +
        '<div class="step-card"><p class="months">' + esc(tx(c.months)) + "</p><h3>" + esc(tx(c.title)) + "</h3>" +
        '<p class="step-what">' + esc(tx(c.what)) + '</p><div class="for-box">' + lines + "</div></div></li>";
    }).join("");
  }

  function bestText(id) {
    var b = S.best[id];
    if (!b) return "";
    return id === "carpi" ? ui("game.bestStars", { s: b.stars }) : ui("game.bestQuiz", { s: b.score, t: b.total });
  }

  function renderGames() {
    var box = $("#games");
    box.innerHTML = D.gameList.map(function (g) {
      var best = bestText(g.id), done = !!S.given[g.id];
      return '<article class="game"><div class="game-art">' + A.game[g.id] + "</div>" +
        '<div class="game-body"><h3>' + esc(tx(g.title)) + '</h3><p class="game-desc">' + esc(tx(g.desc)) + "</p>" +
        '<p class="game-meta"><span>' + esc(tx(g.meta)) + "</span>" + (best ? '<span class="best">' + esc(best) + "</span>" : "") + "</p>" +
        '<div class="game-foot"><button class="btn btn-ink" type="button" data-play="' + g.id + '">' + esc(ui(best ? "game.again" : "game.play")) + "</button>" +
        '<span class="pack-status' + (done ? " done" : "") + '">' + esc(ui(done ? "game.packDone" : "game.packTodo")) + "</span></div></div></article>";
    }).join("");
    $$("[data-play]", box).forEach(function (b) {
      b.addEventListener("click", function () { openGame(b.getAttribute("data-play")); });
    });
    if (X) X.renderGames();
  }

  function miniFront(f) {
    return '<span class="fm-top"><span>' + pad(f.num) + "</span></span>" +
      '<span class="fm-art">' + A.figu[f.id] + "</span>" +
      '<span class="fm-title">' + esc(tx(f.title)) + "</span>";
  }

  function renderAlbum() {
    var total = D.figus.length, have = S.owned.length;
    $("#album-progress").textContent = ui("album.progress", { n: have, t: total });
    $("#album-bar").style.width = Math.round(have / total * 100) + "%";
    var ob = $("#open-pack");
    ob.hidden = !S.packs.length;
    ob.textContent = ui("album.open") + (S.packs.length > 1 ? " (" + S.packs.length + ")" : "");
    $("#album-hint").textContent = !S.role ? ui("album.start") : have === total ? ui("carpi.full") : ui("album.how");

    $("#album-sets").innerHTML = D.sets.map(function (set) {
      var figs = D.figus.filter(function (f) { return f.set === set.id; });
      var got = figs.filter(function (f) { return S.owned.indexOf(f.id) > -1; }).length;
      var slots = figs.map(function (f) {
        if (S.owned.indexOf(f.id) > -1) {
          return '<button type="button" class="figu-mini' + (S.fresh.indexOf(f.id) > -1 ? " fresh" : "") + '" data-figu="' + f.id +
            '" style="--c:' + figColor(f) + ";--r:" + rot(f) + 'deg" aria-label="' + esc(ui("album.view", { name: tx(f.title) })) + '">' + miniFront(f) + "</button>";
        }
        return '<div class="slot" role="img" aria-label="' + esc(ui("album.empty", { n: f.num })) + '"><span class="slot-num" aria-hidden="true">' + pad(f.num) + "</span>" +
          (f.special ? '<span class="slot-note" aria-hidden="true">' + esc(ui("album.specialNote")) + "</span>" : "") + "</div>";
      }).join("");
      return '<section class="album-set" style="--set:' + set.color + '"><h3>' + esc(tx(set.name)) +
        ' <span class="count">' + got + "/" + figs.length + '</span></h3><div class="slots">' + slots + "</div></section>";
    }).join("");
    $$("[data-figu]").forEach(function (b) {
      b.addEventListener("click", function () { openViewer(b.getAttribute("data-figu")); });
    });
    if (S.fresh.length && !anyOpen()) { S.fresh = []; save(); }
    if (X) X.renderAlbum();
  }

  function renderSurvey() {
    var url = surveyUrl(), a = $("#survey-btn");
    if (url) {
      a.href = url;
      a.classList.remove("is-disabled");
      a.removeAttribute("aria-disabled");
      a.removeAttribute("role");
      $("#survey-note").textContent = ui("survey.note");
    } else {
      a.removeAttribute("href");
      a.classList.add("is-disabled");
      a.setAttribute("aria-disabled", "true");
      a.setAttribute("role", "link");
      $("#survey-note").textContent = ui("survey.soon");
    }
  }

  function renderJoin() {
    var a = $("#join-btn"), wa = String(CFG.whatsapp || "").replace(/\D/g, ""), url = surveyUrl();
    if (wa) a.href = "https://wa.me/" + wa + "?text=" + encodeURIComponent(ui("fam.waText"));
    else if (url) a.href = url;
    else a.href = "#contanos";
    if (/^https?:/.test(a.getAttribute("href"))) { a.target = "_blank"; a.rel = "noopener"; }
    else { a.removeAttribute("target"); a.removeAttribute("rel"); }
  }

  function renderPill() {
    var p = $("#pack-pill"), n = S.packs.length, g = X ? X.goldPacks() : 0;
    p.hidden = !(n + g) || anyOpen();
    if (n || !g) p.textContent = n + g === 1 ? ui("pill.one") : ui("pill.many", { n: n + g });
    else p.textContent = g === 1 ? ui("x.pill.gold1") : ui("x.pill.goldN", { n: g });
    p.classList.toggle("gold", !n && g > 0);
  }

  function showScores() {
    var s = load(SHOW_KEY) || {}, o = {};
    D.houses.forEach(function (h) { o[h.id] = Math.max(0, parseInt(s[h.id], 10) || 0); });
    return o;
  }

  function renderMiniBoard() {
    var sc = showScores();
    $("#mini-board").innerHTML = D.houses.map(function (h) {
      return '<div class="mb-col" style="--hc:' + h.color + ";--hd:" + h.deep + '">' + A.house[h.id] +
        '<span class="mb-name">' + esc(h.name) + '</span><span class="mb-score">' + sc[h.id] + "</span></div>";
    }).join("");
  }

  function updateAll(keepSay) {
    i18nStatic();
    updateHero(keepSay);
    renderBadge();
    renderChallenges();
    renderGames();
    renderAlbum();
    renderSurvey();
    renderJoin();
    renderPill();
    renderMiniBoard();
  }

  /* Sobres */
  function award(src) {
    if (S.given[src]) return false;
    S.given[src] = true;
    S.packs.push(3);
    return true;
  }

  function openPack() {
    if (!S.packs.length) return;
    if (dlgGame.open) dlgGame.close();
    var size = S.packs.shift();
    var pool = shuffle(D.figus.filter(function (f) { return !f.special && S.owned.indexOf(f.id) === -1; }));
    var got = pool.slice(0, size);
    got.forEach(function (f) { S.owned.push(f.id); });
    S.fresh = got.map(function (f) { return f.id; });
    save();

    var stage = $("#pack-stage");
    stage.classList.remove("open");
    stage.innerHTML = '<button type="button" class="pack" id="pack-btn" aria-label="' + esc(ui("pack.tap")) + '">' + A.pack + "</button>" +
      '<div class="pack-cards" aria-hidden="true">' + got.map(function (f, i) {
        return '<div class="pc" style="--i:' + i + ";--r:" + rot(f) + 'deg"><div class="figu-mini" style="--c:' + figColor(f) + '">' + miniFront(f) + "</div></div>";
      }).join("") + "</div>";
    $("#pack-msg").textContent = ui("pack.tap");
    var done = $("#pack-done");
    done.hidden = true;
    if (!dlgPack.open) dlgPack.showModal();
    renderPill();
    var pb = $("#pack-btn");
    pb.focus();
    pb.addEventListener("click", function () {
      stage.classList.add("open");
      $("#pack-msg").textContent = got.length ? ui("pack.got", { n: got.length }) : ui("pack.none");
      done.hidden = false;
      setTimeout(function () { done.focus({ preventScroll: true }); }, RM ? 0 : 1000);
    }, { once: true });
  }

  /* Visor de figuritas */
  var vIds = [], vI = 0, vDraw = null;
  function openViewer(id) {
    vDraw = null;
    vIds = D.figus.filter(function (f) { return S.owned.indexOf(f.id) > -1; }).map(function (f) { return f.id; });
    vI = Math.max(0, vIds.indexOf(id));
    $("#figu-card").classList.remove("gold");
    drawViewer();
    dlgFigu.showModal();
    renderPill();
  }
  function openViewerWith(ids, id, draw) {
    vDraw = draw;
    vIds = ids;
    vI = Math.max(0, vIds.indexOf(id));
    drawViewer();
    dlgFigu.showModal();
    renderPill();
  }
  function drawViewer() {
    if (vDraw) { vDraw(vIds[vI], vI, vIds.length); return; }
    var f = find(D.figus, vIds[vI]);
    var card = $("#figu-card");
    card.style.setProperty("--c", figColor(f));
    card.classList.remove("flipped");
    $("#figu-title").textContent = ui("figu.title") + " " + pad(f.num);
    $("#figu-front").innerHTML = miniFront(f);
    $("#figu-back").innerHTML = '<p class="fb-kicker">' + esc(ui("figu.did")) + '</p><p class="fb-fact">' + esc(tx(f.fact)) + "</p>" +
      '<p class="fb-rumbo"><strong>' + esc(ui("figu.rumbo")) + "</strong>" + esc(tx(f.rumbo)) + "</p>";
    $("#figu-src").innerHTML = esc(ui("figu.source")) + ' <a href="' + esc(f.src.url) + '" target="_blank" rel="noopener">' + esc(f.src.name) + "</a>";
    $("#figu-pos").textContent = (vI + 1) + " / " + vIds.length;
    $("#figu-prev").disabled = vIds.length < 2;
    $("#figu-next").disabled = vIds.length < 2;
  }
  function stepViewer(d) {
    if (vIds.length < 2) return;
    vI = (vI + d + vIds.length) % vIds.length;
    drawViewer();
  }

  /* Juegos */
  var gameCleanup = null;
  function gameShell(title, start) {
    $("#game-title").textContent = title;
    var body = $("#game-body");
    body.innerHTML = "";
    if (gameCleanup) { gameCleanup(); gameCleanup = null; }
    if (!dlgGame.open) dlgGame.showModal();
    renderPill();
    gameCleanup = start(body) || null;
  }
  function openGame(id) {
    var g = find(D.gameList, id);
    $("#game-title").textContent = tx(g.title);
    var body = $("#game-body");
    body.innerHTML = "";
    if (gameCleanup) { gameCleanup(); gameCleanup = null; }
    dlgGame.showModal();
    renderPill();
    gameCleanup = id === "carpi" ? carpiGame(body) : quizGame(body, id);
  }

  // "Desafiar a alguien" es un enlace a WhatsApp; en celulares usa el menú de compartir
  function pageUrl() { return location.origin + location.pathname; }
  function shareHref(text) { return "https://wa.me/?text=" + encodeURIComponent(text + " " + pageUrl()); }
  function bindShare(a, text) {
    a.href = shareHref(text);
    a.addEventListener("click", function (e) {
      var top = false;
      try { top = window.top === window.self; } catch (err) { top = false; }
      if (navigator.share && top) {
        e.preventDefault();
        navigator.share({ text: text, url: pageUrl() }).catch(function () { /* cancelado */ });
      }
    });
  }

  function parseMap(m) {
    var g = { w: m[0].length, h: m.length, rocks: {}, start: null, goal: null };
    m.forEach(function (row, y) {
      row.split("").forEach(function (ch, x) {
        if (ch === "#") g.rocks[x + "," + y] = 1;
        if (ch === "S") g.start = [x, y];
        if (ch === "G") g.goal = [x, y];
      });
    });
    return g;
  }

  // Menor cantidad de bloques para llegar a la laguna
  function minBlocks(g, rep) {
    var seen = {}, front = [g.start], d = 0;
    seen[g.start.join(",")] = 1;
    while (front.length) {
      d++;
      var next = [];
      for (var i = 0; i < front.length; i++) {
        for (var k in DIRS) {
          for (var n = 1; n <= (rep ? MAXREP : 1); n++) {
            var nx = front[i][0] + DIRS[k][0] * n, ny = front[i][1] + DIRS[k][1] * n;
            if (nx < 0 || ny < 0 || nx >= g.w || ny >= g.h || g.rocks[nx + "," + ny]) break;
            if (nx === g.goal[0] && ny === g.goal[1]) return d;
            if (!seen[nx + "," + ny]) { seen[nx + "," + ny] = 1; next.push([nx, ny]); }
          }
        }
      }
      front = next;
    }
    return 99;
  }

  function carpiGame(root) {
    var li = firstOpen(), prog = [], busy = false, timers = [], g = null, opt = 0;
    var STEP = RM ? 110 : 260;

    function firstOpen() { for (var i = 0; i < 5; i++) if (!S.carpi[i]) return i; return 0; }
    function unlocked(i) { return i === 0 || S.carpi[i - 1] > 0 || S.carpi[i] > 0; }
    function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
    function clearTimers() { timers.forEach(clearTimeout); timers = []; }
    function L() { return D.carpiLevels[li]; }

    function draw() {
      clearTimers();
      busy = false;
      prog = [];
      g = parseMap(L().map);
      opt = minBlocks(g, L().repeat);
      var cells = "";
      for (var y = 0; y < g.h; y++) {
        for (var x = 0; x < g.w; x++) {
          var c = g.rocks[x + "," + y] ? A.stone : (x === g.goal[0] && y === g.goal[1]) ? A.pond : "";
          cells += '<div class="cell" data-c="' + x + "," + y + '">' + c + "</div>";
        }
      }
      var levels = D.carpiLevels.map(function (lv, i) {
        var st = S.carpi[i] || 0;
        var stars = st ? '<span class="lvl-stars" aria-hidden="true">' + [1, 2, 3].slice(0, st).map(function () { return A.star; }).join("") + "</span>" : "";
        var lab = unlocked(i) ? ui("cg.levelN", { n: i + 1 }) + (st ? ", " + ui("cg.stars", { n: st }) : "") : ui("cg.locked", { n: i + 1 });
        return '<li><button type="button" class="lvl' + (i === li ? " cur" : "") + '" data-l="' + i + '"' + (unlocked(i) ? "" : " disabled") +
          ' aria-label="' + esc(lab) + '"' + (i === li ? ' aria-current="step"' : "") + ">" + (i + 1) + stars + "</button></li>";
      }).join("");
      var keys = ["U", "L", "R", "D"].map(function (d) {
        return '<button type="button" class="k k-' + d + " rot-" + d + '" data-d="' + d + '" aria-label="' + esc(ui("cg." + d)) + '">' + A.arrow + "</button>";
      }).join("");
      var repBtn = L().repeat ? '<button type="button" class="k k-rep" data-rep aria-label="' + esc(ui("cg.repeatLabel")) + '">' + A.repeat + "<span>" + esc(ui("cg.repeat")) + "</span></button>" : "";

      root.innerHTML = '<div class="cg">' +
        '<ol class="cg-levels" aria-label="' + esc(ui("cg.levels")) + '">' + levels + "</ol>" +
        '<p class="cg-goal">' + esc(tx(L().goal)) + "</p>" +
        '<div class="cg-main"><div><div class="board" role="img" aria-label="' + esc(ui("cg.board")) + '">' + cells +
        '<div class="cg-carpi" id="cg-carpi">' + A.carpiMini + "</div></div></div>" +
        '<div class="cg-side"><div class="ctrl-row"><div class="pad">' + keys + repBtn + "</div></div>" +
        '<div class="prog-wrap"><p class="prog-label">' + esc(ui("cg.prog")) + ' <span id="cg-count"></span></p><div class="prog" id="cg-prog"></div></div>' +
        '<div class="cg-actions"><button type="button" class="btn btn-small" data-undo>' + esc(ui("cg.undo")) + "</button>" +
        '<button type="button" class="btn btn-small" data-clear>' + esc(ui("cg.clear")) + "</button>" +
        '<button type="button" class="btn btn-ink" data-run>' + esc(ui("cg.run")) + "</button></div>" +
        '<p class="cg-msg" id="cg-msg" aria-live="polite"></p><p class="cg-keys">' + esc(ui("cg.keys")) + "</p></div></div></div>";

      $$("[data-l]", root).forEach(function (b) {
        b.addEventListener("click", function () { if (!busy) { li = +b.getAttribute("data-l"); draw(); } });
      });
      $$("[data-d]", root).forEach(function (b) { b.addEventListener("click", function () { add(b.getAttribute("data-d")); }); });
      var rb = $("[data-rep]", root);
      if (rb) rb.addEventListener("click", repeatLast);
      $("[data-undo]", root).addEventListener("click", undo);
      $("[data-clear]", root).addEventListener("click", clearProg);
      $("[data-run]", root).addEventListener("click", run);
      place(g.start[0], g.start[1]);
      drawProg();
      var first = $(".k-U", root);
      if (first) first.focus({ preventScroll: true });
    }

    function place(x, y) {
      var c = $("#cg-carpi", root);
      if (!c) return;
      c.style.setProperty("--x", x);
      c.style.setProperty("--y", y);
    }
    function msg(t, bad) {
      var m = $("#cg-msg", root);
      if (!m) return;
      m.textContent = t || "";
      m.classList.toggle("bad", !!bad);
    }
    function drawProg() {
      var box = $("#cg-prog", root);
      if (!box) return;
      box.innerHTML = prog.length ? prog.map(function (b, i) {
        return '<span class="chip rot-' + b.d + '" data-i="' + i + '" role="img" aria-label="' + esc(ui("cg." + b.d) + (b.n > 1 ? " ×" + b.n : "")) + '">' +
          A.arrow + (b.n > 1 ? '<span class="times" aria-hidden="true">×' + b.n + "</span>" : "") + "</span>";
      }).join("") : '<span class="prog-empty">' + esc(ui("cg.progEmpty")) + "</span>";
      $("#cg-count", root).textContent = ui("cg.count", { n: prog.length, m: MAXB });
      var rb = $("[data-rep]", root);
      if (rb) rb.disabled = busy || !prog.length || prog[prog.length - 1].n >= MAXREP;
    }
    function lock(on) {
      $$(".k, [data-undo], [data-clear], [data-run], [data-l]", root).forEach(function (b) {
        if (on) { b.dataset.was = b.disabled ? "1" : ""; b.disabled = true; }
        else { b.disabled = b.dataset.was === "1"; }
      });
      if (!on) drawProg();
    }
    function add(d) {
      if (busy || !$("#cg-prog", root)) return;
      if (prog.length >= MAXB) { msg(ui("cg.full"), true); return; }
      prog.push({ d: d, n: 1 });
      msg("");
      drawProg();
    }
    function repeatLast() {
      if (busy || !prog.length || !$("#cg-prog", root)) return;
      var last = prog[prog.length - 1];
      if (last.n >= MAXREP) return;
      last.n++;
      drawProg();
    }
    function undo() {
      if (busy || !prog.length || !$("#cg-prog", root)) return;
      var last = prog[prog.length - 1];
      if (last.n > 1) last.n--; else prog.pop();
      msg("");
      drawProg();
    }
    function resetBoard() {
      $$(".cell.trail", root).forEach(function (c) { c.classList.remove("trail"); });
      var c = $("#cg-carpi", root);
      if (c) c.classList.remove("win", "bump", "face-left");
      place(g.start[0], g.start[1]);
    }
    function clearProg() {
      if (busy) return;
      prog = [];
      drawProg();
      resetBoard();
      msg("");
    }
    function markChip(i) {
      $$(".chip", root).forEach(function (c, j) { c.classList.toggle("now", j === i); });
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
      if (!prog.length) { msg(ui("cg.empty"), true); return; }
      busy = true;
      lock(true);
      msg("");
      resetBoard();
      var bd = $(".board", root);
      if (bd && bd.getBoundingClientRect().top < 0) bd.scrollIntoView({ block: "nearest", behavior: RM ? "auto" : "smooth" });
      var carpi = $("#cg-carpi", root), x = g.start[0], y = g.start[1], steps = [], i = 0;
      prog.forEach(function (b, bi) { for (var k = 0; k < b.n; k++) steps.push([b.d, bi]); });
      function tick() {
        if (i >= steps.length) return end("short");
        var d = steps[i][0], bi = steps[i][1];
        i++;
        markChip(bi);
        if (d === "L") carpi.classList.add("face-left");
        else if (d === "R") carpi.classList.remove("face-left");
        var nx = x + DIRS[d][0], ny = y + DIRS[d][1];
        if (nx < 0 || ny < 0 || nx >= g.w || ny >= g.h) { bump(DIRS[d]); return end("out"); }
        if (g.rocks[nx + "," + ny]) { bump(DIRS[d]); return end("rock"); }
        var cell = $('[data-c="' + x + "," + y + '"]', root);
        if (cell) cell.classList.add("trail");
        x = nx; y = ny;
        place(x, y);
        if (x === g.goal[0] && y === g.goal[1]) { later(function () { end("win"); }, STEP); return; }
        later(tick, STEP);
      }
      later(tick, 160);
    }

    function end(kind) {
      markChip(-1);
      if (kind !== "win") {
        busy = false;
        lock(false);
        msg(ui("cg." + kind), true);
        return;
      }
      $("#cg-carpi", root).classList.add("win");
      var used = prog.length;
      var stars = used <= opt ? 3 : used <= opt + 2 ? 2 : 1;
      if (stars > (S.carpi[li] || 0)) S.carpi[li] = stars;
      S.best.carpi = { stars: sum(S.carpi) };
      var allDone = S.carpi.every(function (s) { return s > 0; });
      var gotPack = allDone ? award("carpi") : false;
      save();
      later(function () { levelResult(stars, used, allDone, gotPack); }, RM ? 120 : 700);
    }

    function levelResult(stars, used, allDone, gotPack) {
      var side = $(".cg-side", root);
      side.innerHTML = '<div class="result" tabindex="-1" id="cg-res"><h3>' + esc(ui("cg.win")) + "</h3>" +
        '<div class="stars" role="img" aria-label="' + esc(ui("cg.stars", { n: stars })) + '">' + [1, 2, 3].map(function (n) { return starSvg(n <= stars); }).join("") + "</div>" +
        "<p>" + esc(used <= opt ? ui("cg.blocksBest", { b: used }) : ui("cg.blocks", { b: used, m: opt })) + "</p>" +
        (gotPack ? '<p class="pack-note">' + esc(ui("res.pack")) + "</p>" : "") +
        '<div class="result-actions">' +
        (li < 4 ? '<button type="button" class="btn btn-ink" data-next>' + esc(ui("cg.next")) + "</button>"
                : '<button type="button" class="btn btn-ink" data-final>' + esc(ui("cg.finish")) + "</button>") +
        '<button type="button" class="btn" data-retry>' + esc(ui(stars < 3 ? "cg.improve" : "cg.retry")) + "</button></div></div>";
      var nx = $("[data-next]", side), fin = $("[data-final]", side);
      if (nx) nx.addEventListener("click", function () { li++; draw(); });
      if (fin) fin.addEventListener("click", finalView);
      $("[data-retry]", side).addEventListener("click", draw);
      busy = false;
      $("#cg-res", root).focus({ preventScroll: true });
      $$("[data-l]", root).forEach(function (b, i) {
        b.disabled = !unlocked(i);
        b.classList.toggle("done", S.carpi[i] > 0);
      });
    }

    function finalView() {
      clearTimers();
      var total = sum(S.carpi);
      var key = total === 15 ? "cg.msg15" : total >= 11 ? "cg.msgGood" : "cg.msgOk";
      root.innerHTML = '<div class="result" tabindex="-1" id="cg-final"><p class="big">' + total + "</p>" +
        "<p>" + esc(ui("cg.of15")) + "</p>" +
        '<h3 style="margin-top:14px">' + esc(ui(key)) + "</h3>" +
        (S.packs.length ? '<p class="pack-note">' + esc(ui("res.pack")) + "</p>" : "") +
        '<div class="result-actions">' +
        (S.packs.length ? '<button type="button" class="btn btn-hl" data-openpack>' + esc(ui("res.openPack")) + "</button>" : "") +
        '<a class="btn btn-ink" data-share target="_blank" rel="noopener">' + esc(ui("res.share")) + "</a>" +
        '<button type="button" class="btn" data-again>' + esc(ui("res.again")) + "</button></div></div>";
      var op = $("[data-openpack]", root);
      if (op) op.addEventListener("click", openPack);
      bindShare($("[data-share]", root), ui("share.carpi", { s: total, h: houseSuffix() }));
      $("[data-again]", root).addEventListener("click", function () { li = 0; draw(); });
      $("#cg-final", root).focus({ preventScroll: true });
    }

    function onKey(e) {
      if (!dlgGame.open || busy || !$("#cg-prog", root)) return;
      var map = { ArrowUp: "U", ArrowDown: "D", ArrowLeft: "L", ArrowRight: "R" };
      if (map[e.key]) { e.preventDefault(); add(map[e.key]); }
      else if ((e.key === "r" || e.key === "R") && L().repeat) { e.preventDefault(); repeatLast(); }
      else if (e.key === "Backspace") { e.preventDefault(); undo(); }
    }
    document.addEventListener("keydown", onKey);
    draw();
    return function () { clearTimers(); document.removeEventListener("keydown", onKey); };
  }

  function quizGame(root, id) {
    var G = D.games[id], items = G.items, total = items.length;
    var i = 0, score = 0, elapsed = 0, t0 = 0, tick = null, locked = false;
    var title = tx(find(D.gameList, id).title);
    function secs(ms) { return Math.floor(ms / 1000) + " s"; }

    function q() {
      locked = false;
      var it = items[i], opts = G.binary || it.opts;
      root.innerHTML = '<div class="quiz"><div class="qz-top"><span>' + esc(ui("qz.of", { n: i + 1, t: total })) + "</span>" +
        '<span class="qz-time" id="qz-time" aria-hidden="true">' + secs(elapsed) + "</span></div>" +
        '<div class="qz-bar" aria-hidden="true"><span style="width:' + Math.round(i / total * 100) + '%"></span></div>' +
        '<p class="qz-q" id="qz-q" tabindex="-1">' + esc(tx(it.q)) + "</p>" +
        '<div class="qz-opts' + (G.binary ? " two" : "") + '" role="group" aria-labelledby="qz-q">' +
        opts.map(function (o, k) { return '<button type="button" class="opt" data-k="' + k + '"><span>' + esc(tx(o)) + "</span></button>"; }).join("") +
        '</div><div class="qz-feedback" id="qz-fb" aria-live="polite"></div>' +
        (i === 0 ? '<p class="qz-note">' + esc(ui("qz.timeNote")) + "</p>" : "") + "</div>";
      $$(".opt", root).forEach(function (b) {
        b.addEventListener("click", function () { answer(+b.getAttribute("data-k")); });
      });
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
      var it = items[i], ok = k === it.a;
      if (ok) score++;
      $$(".opt", root).forEach(function (b, j) {
        b.disabled = true;
        if (j === it.a) { b.classList.add("right"); b.insertAdjacentHTML("beforeend", '<span class="mark">' + ICON_OK + "</span>"); }
        else if (j === k) { b.classList.add("wrong"); b.insertAdjacentHTML("beforeend", '<span class="mark">' + ICON_NO + "</span>"); }
        else b.classList.add("dim");
      });
      var last = i === total - 1;
      $("#qz-fb", root).innerHTML = '<div class="fb ' + (ok ? "ok" : "no") + '"><strong>' + esc(ui(ok ? "qz.right" : "qz.wrong")) + "</strong>" + esc(tx(it.why)) + "</div>" +
        '<button type="button" class="btn btn-ink" id="qz-next">' + esc(ui(last ? "qz.finish" : "qz.next")) + "</button>";
      var nb = $("#qz-next", root);
      nb.addEventListener("click", function () { if (last) end(); else { i++; q(); } });
      nb.focus({ preventScroll: true });
      nb.scrollIntoView({ block: "nearest", behavior: RM ? "auto" : "smooth" });
    }

    function end() {
      var s = Math.max(1, Math.round(elapsed / 1000));
      var prev = S.best[id];
      var better = !prev || score > prev.score || (score === prev.score && s < prev.secs);
      if (better) S.best[id] = { score: score, total: total, secs: s };
      var gotPack = award(id);
      save();
      var key = score === total ? "qz.perfect" : score >= total - 2 ? "qz.good" : score >= total / 2 ? "qz.mid" : "qz.low";
      root.innerHTML = '<div class="result" tabindex="-1" id="qz-res"><p class="big">' + esc(ui("qz.score", { s: score, t: total })) + "</p>" +
        "<p>" + esc(s === 1 ? ui("qz.time1") : ui("qz.time", { sec: s })) + "</p>" +
        (better && prev ? '<p class="badge-best">' + esc(ui("res.newBest")) + "</p>" : "") +
        '<h3 style="margin-top:14px">' + esc(ui(key)) + "</h3>" +
        (gotPack ? '<p class="pack-note">' + esc(ui("res.pack")) + "</p>" : "") +
        '<div class="result-actions">' +
        (S.packs.length ? '<button type="button" class="btn btn-hl" data-openpack>' + esc(ui("res.openPack")) + "</button>" : "") +
        '<a class="btn btn-ink" data-share target="_blank" rel="noopener">' + esc(ui("res.share")) + "</a>" +
        '<button type="button" class="btn" data-again>' + esc(ui("res.again")) + "</button></div></div>";
      var op = $("[data-openpack]", root);
      if (op) op.addEventListener("click", openPack);
      bindShare($("[data-share]", root), ui("share.quiz", { s: score, t: total, g: title, h: houseSuffix() }));
      $("[data-again]", root).addEventListener("click", function () { i = 0; score = 0; elapsed = 0; q(); });
      $("#qz-res", root).focus({ preventScroll: true });
    }

    q();
    return function () { clearInterval(tick); };
  }

  /* Modo show */
  var SH = null;
  function deckFor(kind) { return kind === "x" && X ? X.showDeck() : shuffle(D.show.slice()); }
  function openShow() {
    var kind = X && X.level() === "x" ? "x" : "c";
    SH = { sc: showScores(), kind: kind, deck: deckFor(kind), qi: 0, revealed: false, view: "q", armed: null };
    drawShow();
    dlgShow.showModal();
    renderPill();
  }
  function saveShow() { persist(SHOW_KEY, SH.sc); renderMiniBoard(); }

  function drawShow() {
    var w = $("#show-wrap");
    w.innerHTML = '<div class="show-head"><h2 id="show-title">' + A.carpiHead + esc(ui("show.title")) + "</h2>" +
      '<div class="show-tools">' + (X ? '<div class="deck-pick" role="group" aria-label="' + esc(ui("x.show.deck")) + '">' +
        ["c", "x"].map(function (k) { return '<button type="button" data-deck="' + k + '" aria-pressed="' + (SH.kind === k) + '">' + esc(ui("x.show." + k)) + "</button>"; }).join("") + "</div>" : "") +
      '<button type="button" class="btn btn-small" data-podium>' + esc(ui("show.podium")) + "</button>" +
      '<button type="button" class="btn btn-small" data-sreset>' + esc(ui("show.reset")) + "</button>" +
      '<button type="button" class="btn btn-small btn-ink" data-sexit>' + esc(ui("show.exit")) + "</button></div></div>" +
      '<div class="scores">' + D.houses.map(function (h, i) {
        return '<div class="score" style="--hc:' + h.color + ";--hd:" + h.deep + '"><span class="score-key" aria-hidden="true">' + (i + 1) + "</span>" + A.house[h.id] +
          '<span class="score-name">' + esc(h.name) + '</span><span class="score-num" id="sc-' + h.id + '" aria-live="polite">' + SH.sc[h.id] + "</span>" +
          '<div class="score-btns"><button type="button" data-sub="' + h.id + '" aria-label="' + esc(ui("show.sub", { h: h.name })) + '">−1</button>' +
          '<button type="button" data-add="' + h.id + '" data-n="1" aria-label="' + esc(ui("show.add", { n: 1, h: h.name })) + '">+1</button>' +
          '<button type="button" data-add="' + h.id + '" data-n="5" aria-label="' + esc(ui("show.add", { n: 5, h: h.name })) + '">+5</button></div></div>';
      }).join("") + "</div>" +
      '<div id="show-main" style="display:flex;flex:1"></div>' +
      '<p class="show-help">' + esc(ui("show.help")) + "</p>";
    $("[data-podium]", w).addEventListener("click", function () { setView(SH.view === "podium" ? "q" : "podium"); });
    $$("[data-deck]", w).forEach(function (b) {
      b.addEventListener("click", function () {
        var k = b.getAttribute("data-deck");
        if (k === SH.kind) return;
        SH.kind = k; SH.deck = deckFor(k); SH.qi = 0; SH.revealed = false; SH.view = "q";
        drawShow();
        var nb = $('[data-deck="' + k + '"]', w);
        if (nb) nb.focus();
      });
    });
    $("[data-sexit]", w).addEventListener("click", function () { dlgShow.close(); });
    var rb = $("[data-sreset]", w);
    rb.addEventListener("click", function () {
      if (!SH.armed) {
        rb.textContent = ui("show.resetConfirm");
        SH.armed = setTimeout(function () { if (SH) { SH.armed = null; rb.textContent = ui("show.reset"); } }, 4000);
        return;
      }
      clearTimeout(SH.armed);
      SH.armed = null;
      rb.textContent = ui("show.reset");
      D.houses.forEach(function (h) { SH.sc[h.id] = 0; updateScore(h.id); });
      saveShow();
      if (SH.view === "podium") drawMain();
    });
    $$("[data-add]", w).forEach(function (b) {
      b.addEventListener("click", function () { addPts(b.getAttribute("data-add"), +b.getAttribute("data-n")); });
    });
    $$("[data-sub]", w).forEach(function (b) {
      b.addEventListener("click", function () { addPts(b.getAttribute("data-sub"), -1); });
    });
    drawMain();
  }

  function updateScore(id) {
    var n = $("#sc-" + id);
    if (!n) return;
    n.textContent = SH.sc[id];
    n.classList.remove("bump");
    void n.offsetWidth;
    n.classList.add("bump");
  }
  function addPts(id, n) {
    if (!SH) return;
    SH.sc[id] = Math.max(0, SH.sc[id] + n);
    updateScore(id);
    saveShow();
    if (SH.view === "podium") drawMain();
  }
  function setView(v) {
    SH.view = v;
    drawMain();
    if (v === "podium") confetti();
  }
  function reveal() { if (SH.view === "q" && !SH.revealed && SH.qi < SH.deck.length) { SH.revealed = true; drawMain(); } }
  function nextQ() {
    if (SH.view !== "q") { setView("q"); return; }
    if (SH.qi < SH.deck.length) { SH.qi++; SH.revealed = false; drawMain(); }
  }

  function drawMain() {
    var m = $("#show-main");
    if (!m) return;
    if (SH.view === "podium") {
      var sorted = D.houses.slice().sort(function (a, b) { return SH.sc[b.id] - SH.sc[a.id]; });
      var top = SH.sc[sorted[0].id];
      var tie = sorted.filter(function (h) { return SH.sc[h.id] === top; }).length > 1;
      var max = Math.max(1, top);
      var title = top === 0 ? ui("show.podium") : tie ? ui("show.tie") : ui("show.win", { h: sorted[0].name });
      m.innerHTML = '<div class="podium"><h3>' + esc(title) + '</h3><div class="podium-row">' + D.houses.map(function (h) {
        var v = SH.sc[h.id];
        return '<div class="pod" style="--hc:' + h.color + ";--hd:" + h.deep + '">' + A.house[h.id] + '<span class="pod-name">' + esc(h.name) + "</span>" +
          '<div class="pod-bar" style="height:' + (44 + Math.round(v / max * 150)) + 'px">' + v + "</div></div>";
      }).join("") + '</div><div class="show-actions" style="margin-top:0"><button type="button" class="btn btn-ink" data-back>' + esc(ui("show.back")) + "</button></div></div>";
      $("[data-back]", m).addEventListener("click", function () { setView("q"); });
      return;
    }
    if (SH.qi >= SH.deck.length) {
      m.innerHTML = '<div class="show-q"><p class="show-qt">' + esc(ui("show.end")) + "</p>" +
        '<div class="show-actions"><button type="button" class="btn btn-hl" data-pod>' + esc(ui("show.podium")) + "</button>" +
        '<button type="button" class="btn btn-ink" data-again>' + esc(ui("show.again")) + "</button></div></div>";
      $("[data-pod]", m).addEventListener("click", function () { setView("podium"); });
      $("[data-again]", m).addEventListener("click", function () { SH.deck = deckFor(SH.kind); SH.qi = 0; SH.revealed = false; drawMain(); });
      return;
    }
    var q = SH.deck[SH.qi], letters = "ABCD";
    m.innerHTML = '<div class="show-q"><p class="show-qn">' + esc(ui("show.q", { n: SH.qi + 1, t: SH.deck.length })) + "</p>" +
      '<p class="show-qt">' + esc(tx(q.q)) + '</p><div class="show-opts">' + q.opts.map(function (o, k) {
        var cls = SH.revealed ? (k === q.a ? " right" : " dim") : "";
        return '<div class="show-opt' + cls + '"><b>' + letters[k] + "</b><span>" + esc(tx(o)) + "</span>" + (SH.revealed && k === q.a ? '<span class="mark" style="margin-left:auto">' + ICON_OK + "</span>" : "") + "</div>";
      }).join("") + "</div>" +
      (SH.revealed ? '<p class="show-why">' + esc(tx(q.why)) + "</p>" : "") +
      '<div class="show-actions">' + (SH.revealed ? "" : '<button type="button" class="btn btn-hl" data-reveal>' + esc(ui("show.reveal")) + "</button>") +
      '<button type="button" class="btn btn-ink" data-snext>' + esc(ui("show.next")) + "</button></div></div>";
    var rv = $("[data-reveal]", m);
    if (rv) rv.addEventListener("click", reveal);
    $("[data-snext]", m).addEventListener("click", nextQ);
  }

  function showKeys(e) {
    if (!SH || !dlgShow.open) return;
    if (/^[1-4]$/.test(e.key)) { e.preventDefault(); addPts(D.houses[+e.key - 1].id, 1); }
    else if (e.key === " " || e.key === "Spacebar") { e.preventDefault(); reveal(); }
    else if (e.key === "ArrowRight") { e.preventDefault(); nextQ(); }
    else if (e.key === "p" || e.key === "P") { e.preventDefault(); setView(SH.view === "podium" ? "q" : "podium"); }
  }

  function confetti() {
    if (RM || !SH) return;
    var top = Math.max.apply(null, D.houses.map(function (h) { return SH.sc[h.id]; }));
    if (!top) return;
    var c = document.createElement("div");
    c.className = "confetti";
    c.setAttribute("aria-hidden", "true");
    var cols = D.houses.map(function (h) { return h.color; }).concat(["#FFE45C", "#1E2A78"]);
    for (var i = 0; i < 70; i++) {
      var p = document.createElement("i");
      p.style.left = (Math.random() * 100) + "%";
      p.style.background = cols[i % cols.length];
      p.style.animationDuration = (1.8 + Math.random() * 1.6) + "s";
      p.style.animationDelay = (Math.random() * 0.5) + "s";
      c.appendChild(p);
    }
    dlgShow.appendChild(c);
    setTimeout(function () { c.remove(); }, 4300);
  }

  /* Arranque */
  buildOnce();
  updateAll();
})();
