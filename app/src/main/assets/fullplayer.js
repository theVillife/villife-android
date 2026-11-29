(function () {
  if (window.__vlFull) return;
  window.__vlFull = true;

  var $ = function (id) { return document.getElementById(id); };
  var EN = (function () {
    var s = document.querySelector('[data-i18n="nav_search"]');
    return !!(s && /search/i.test(s.textContent));
  })();
  var T = EN
    ? { now: "Now playing", wave: "For you", waveSub: "Based on your library", lyricsLoading: "Loading lyrics…", noLyrics: "No lyrics for this track" }
    : { now: "Сейчас играет", wave: "Для тебя", waveSub: "Подборка из твоей библиотеки", lyricsLoading: "Загружаем текст…", noLyrics: "Для этого трека нет текста" };

  var I = {
    down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 9 7 7 7-7"/></svg>',
    queue: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h10"/></svg>',
    prev: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h2.4v14H6zM20 5v14L9.5 12z"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M15.6 5H18v14h-2.4zM4 5v14l10.5-7z"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 5h3.4v14H7zM13.6 5H17v14h-3.4z"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>',
    heartOn: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>',
    repeat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m17 2 4 4-4 4"/><path d="M3 11V9a3 3 0 0 1 3-3h15"/><path d="m7 22-4-4 4-4"/><path d="M21 13v2a3 3 0 0 1-3 3H3"/></svg>',
    shuffle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m16 3 4 4-4 4"/><path d="M4 17h2.5a5 5 0 0 0 4-2l3-4a5 5 0 0 1 4-2H20"/><path d="m16 21 4-4-4-4"/><path d="M4 7h2.5a5 5 0 0 1 4 2M20 17h-2.5a5 5 0 0 1-4-2"/></svg>',
    lyrics: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h9M8.5 5v8M13 10h7M13 14h7M4 18h16"/></svg>'
  };

  var css = document.createElement("style");
  css.textContent = [
    "#vl-full{position:fixed;inset:0;z-index:60;display:flex;flex-direction:column;color:#fff;overflow:hidden;",
    "background:linear-gradient(180deg,var(--vl-c1,#6b3a2e) 0%,var(--vl-c2,#3a1d17) 100%);",
    "transform:translateY(100%);visibility:hidden;transition:transform .34s cubic-bezier(.22,1,.36,1),visibility 0s linear .34s,background .5s;",
    "padding:calc(env(safe-area-inset-top,0px) + 10px) 20px calc(env(safe-area-inset-bottom,0px) + 14px);box-sizing:border-box;",
    "-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none;}",
    "#vl-full.vl-open{transform:none;visibility:visible;transition-delay:0s;}",
    "#vl-full button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent;}",
    "#vl-full svg{display:block;}",
    ".vl-head{display:flex;align-items:center;justify-content:space-between;height:44px;flex:0 0 auto;}",
    ".vl-head button{width:44px;height:44px;display:grid;place-items:center;opacity:.9;}",
    ".vl-head button svg{width:26px;height:26px;}",
    ".vl-head .vl-ttl{flex:1;text-align:center;font-size:15px;font-weight:600;opacity:.92;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}",
    ".vl-card{position:relative;flex:1 1 0;min-height:0;margin:12px 0 16px;border-radius:22px;overflow:hidden;background:rgba(255,255,255,.12);}",
    ".vl-cover{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:none;}",
    ".vl-card.vl-show-cover .vl-cover{display:block;}",
    ".vl-card.vl-show-cover .vl-lyr{display:none;}",
    ".vl-lyr{position:absolute;inset:0;overflow-y:auto;overflow-x:hidden;padding:42% 18px 42%;text-align:center;scrollbar-width:none;",
    "-webkit-mask-image:linear-gradient(180deg,transparent 0,#000 18%,#000 82%,transparent 100%);mask-image:linear-gradient(180deg,transparent 0,#000 18%,#000 82%,transparent 100%);}",
    ".vl-lyr::-webkit-scrollbar{display:none;}",
    ".vl-line{margin:0 0 18px;font-size:clamp(24px,7.4vw,32px);line-height:1.18;font-weight:800;letter-spacing:-.01em;opacity:.34;transition:opacity .3s;word-break:break-word;}",
    ".vl-line.vl-active{opacity:1;}",
    ".vl-line.vl-pause{opacity:.5;font-size:20px;letter-spacing:.3em;}",
    ".vl-lyr.vl-plain{padding:20px 18px;-webkit-mask-image:none;mask-image:none;}",
    ".vl-lyr.vl-plain .vl-line{opacity:.95;font-size:19px;font-weight:700;margin-bottom:12px;}",
    ".vl-msg{position:absolute;inset:0;display:grid;place-items:center;padding:24px;text-align:center;font-size:18px;font-weight:700;opacity:.7;}",
    ".vl-who{display:flex;align-items:center;gap:14px;flex:0 0 auto;min-height:54px;}",
    ".vl-ava{width:54px;height:54px;border-radius:50%;background:rgba(255,255,255,.2) center/cover no-repeat;flex:0 0 auto;}",
    ".vl-meta{min-width:0;flex:1;}",
    ".vl-artist{font-size:21px;font-weight:700;line-height:1.15;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}",
    ".vl-title{font-size:16px;opacity:.72;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}",
    ".vl-prog{flex:0 0 auto;margin-top:16px;}",
    ".vl-bar{position:relative;height:28px;display:flex;align-items:center;touch-action:none;}",
    ".vl-bar::before{content:'';position:absolute;left:0;right:0;height:3px;border-radius:3px;background:rgba(255,255,255,.28);}",
    ".vl-fill{position:absolute;left:0;height:3px;border-radius:3px;background:#fff;width:0;}",
    ".vl-dot{position:absolute;top:50%;width:14px;height:14px;margin:-7px 0 0 -7px;border-radius:50%;background:#fff;left:0;box-shadow:0 1px 4px rgba(0,0,0,.3);}",
    ".vl-times{display:flex;justify-content:space-between;font-size:14px;opacity:.7;margin-top:-2px;font-variant-numeric:tabular-nums;}",
    ".vl-ctrl{flex:0 0 auto;display:flex;align-items:center;justify-content:space-between;margin-top:14px;padding:0 4px;}",
    ".vl-ctrl .vl-sp{width:44px;height:44px;}",
    ".vl-ctrl button.vl-sk{width:56px;height:56px;display:grid;place-items:center;}",
    ".vl-ctrl button.vl-sk svg{width:34px;height:34px;}",
    ".vl-ctrl button.vl-pp{width:74px;height:74px;border-radius:50%;display:grid;place-items:center;background:#faff4d;color:#1b1b12;}",
    ".vl-ctrl button.vl-pp svg{width:34px;height:34px;}",
    ".vl-ctrl button.vl-like{width:44px;height:44px;display:grid;place-items:center;}",
    ".vl-ctrl button.vl-like svg{width:28px;height:28px;}",
    ".vl-pills{flex:0 0 auto;display:flex;gap:14px;margin-top:20px;}",
    ".vl-pills button{position:relative;flex:1;height:52px;border-radius:26px;display:grid;place-items:center;background:rgba(255,255,255,.13);opacity:.85;}",
    ".vl-pills button svg{width:26px;height:26px;}",
    ".vl-pills button.vl-on{opacity:1;background:rgba(255,255,255,.24);}",
    ".vl-pills button.vl-ring{background:transparent;box-shadow:inset 0 0 0 2px #fff;opacity:1;}",
    ".vl-pills button.vl-off{opacity:.4;}",
    ".vl-one{position:absolute;right:30%;top:10px;font-size:10px;font-weight:800;display:none;}",
    ".vl-pills button.vl-rep1 .vl-one{display:block;}",
    ".vl-wave{flex:0 0 auto;margin-top:16px;height:70px;border-radius:20px;display:flex !important;flex-direction:column;align-items:center;justify-content:center;gap:2px;",
    "background:linear-gradient(120deg,rgba(0,0,0,.38),rgba(255,255,255,.14));}",
    ".vl-wave small{font-size:13px;opacity:.75;}",
    ".vl-wave strong{font-size:20px;display:flex;align-items:center;gap:8px;}",
    ".vl-wave strong svg{width:16px;height:16px;}",
    "@media (max-height:700px){.vl-wave{display:none !important;}.vl-card{margin:8px 0 10px;}.vl-ctrl button.vl-pp{width:64px;height:64px;}}",
    "@media (min-width:901px){#vl-full{display:none !important;}}",
    "body.vl-full-open #now-playing-view{opacity:0 !important;pointer-events:none !important;visibility:hidden !important;}",
    "body.vl-full-open #vl-tabbar{display:none !important;}"
  ].join("");
  document.head.appendChild(css);

  var el = document.createElement("div");
  el.id = "vl-full";
  el.setAttribute("role", "dialog");
  el.innerHTML =
    '<div class="vl-head"><button type="button" id="vl-close" aria-label="Close">' + I.down + '</button>' +
    '<div class="vl-ttl">' + T.now + '</div>' +
    '<button type="button" id="vl-queue" aria-label="Queue">' + I.queue + '</button></div>' +
    '<div class="vl-card" id="vl-card"><img class="vl-cover" id="vl-cover" alt="">' +
    '<div class="vl-lyr" id="vl-lyr"></div><div class="vl-msg" id="vl-msg" hidden></div></div>' +
    '<div class="vl-who"><div class="vl-ava" id="vl-ava2"></div><div class="vl-meta">' +
    '<div class="vl-artist" id="vl-artist"></div><div class="vl-title" id="vl-title"></div></div></div>' +
    '<div class="vl-prog"><div class="vl-bar" id="vl-bar"><div class="vl-fill" id="vl-fill"></div><div class="vl-dot" id="vl-dot"></div></div>' +
    '<div class="vl-times"><span id="vl-cur">0:00</span><span id="vl-dur">0:00</span></div></div>' +
    '<div class="vl-ctrl"><div class="vl-sp"></div>' +
    '<button type="button" class="vl-sk" id="vl-prev" aria-label="Prev">' + I.prev + '</button>' +
    '<button type="button" class="vl-pp" id="vl-pp" aria-label="Play">' + I.play + '</button>' +
    '<button type="button" class="vl-sk" id="vl-next" aria-label="Next">' + I.next + '</button>' +
    '<button type="button" class="vl-like" id="vl-like" aria-label="Like">' + I.heart + '</button></div>' +
    '<div class="vl-pills">' +
    '<button type="button" id="vl-rep" aria-label="Repeat">' + I.repeat + '<span class="vl-one">1</span></button>' +
    '<button type="button" id="vl-lyrbtn" aria-label="Lyrics">' + I.lyrics + '</button>' +
    '<button type="button" id="vl-shuf" aria-label="Shuffle">' + I.shuffle + '</button></div>' +
    '<button type="button" class="vl-wave" id="vl-wave"><small>' + T.waveSub + '</small><strong>' + I.play + T.wave + '</strong></button>';
  document.body.appendChild(el);

  var card = $("vl-card"), lyr = $("vl-lyr"), msg = $("vl-msg");
  var open = false, lyricsOn = true, lastTrackKey = "", lastArt = "", dragging = false;

  function track() {
    try { return (typeof qIndex !== "undefined" && qIndex >= 0 && queue[qIndex]) || null; } catch (e) { return null; }
  }
  function aud() { try { return audio; } catch (e) { return null; } }
  function fmt(s) {
    s = Math.max(0, Math.floor(s || 0));
    return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2);
  }

  // ---------- цвет из обложки ----------
  function hslToRgb(h, s, l) {
    var a = s * Math.min(l, 1 - l);
    var f = function (n) { var k = (n + h / 30) % 12; return l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)); };
    return [Math.round(f(0) * 255), Math.round(f(8) * 255), Math.round(f(4) * 255)];
  }
  function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    var mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, h = 0, s = 0, d = mx - mn;
    if (d) {
      s = l > .5 ? d / (2 - mx - mn) : d / (mx + mn);
      if (mx === r) h = ((g - b) / d + (g < b ? 6 : 0));
      else if (mx === g) h = (b - r) / d + 2; else h = (r - g) / d + 4;
      h *= 60;
    }
    return [h, s, l];
  }
  function applyColor(r, g, b) {
    var hsl = rgbToHsl(r, g, b);
    var s = Math.min(.68, Math.max(.32, hsl[1]));
    var c1 = hslToRgb(hsl[0], s, .36), c2 = hslToRgb(hsl[0], s, .15);
    el.style.setProperty("--vl-c1", "rgb(" + c1.join(",") + ")");
    el.style.setProperty("--vl-c2", "rgb(" + c2.join(",") + ")");
    if (open) bars(c1);
  }
  function hashColor(str) {
    var h = 0; for (var i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
    var rgb = hslToRgb(h % 360, .5, .4); applyColor(rgb[0], rgb[1], rgb[2]);
  }
  function colorFrom(src, key) {
    if (!src) { hashColor(key); return; }
    var img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = function () {
      try {
        var c = document.createElement("canvas"); c.width = c.height = 24;
        var x = c.getContext("2d"); x.drawImage(img, 0, 0, 24, 24);
        var d = x.getImageData(0, 0, 24, 24).data, R = 0, G = 0, B = 0, W = 0;
        for (var i = 0; i < d.length; i += 4) {
          var mx = Math.max(d[i], d[i + 1], d[i + 2]), mn = Math.min(d[i], d[i + 1], d[i + 2]);
          var w = 0.15 + (mx - mn) / 255; // насыщенные пиксели важнее
          R += d[i] * w; G += d[i + 1] * w; B += d[i + 2] * w; W += w;
        }
        applyColor(R / W, G / W, B / W);
      } catch (e) { hashColor(key); }
    };
    img.onerror = function () { hashColor(key); };
    img.src = src;
  }
  function bars(rgb) {
    try {
      if (window.VillifeNative) window.VillifeNative.setBars(rgb ? ((255 << 24) | (rgb[0] << 16) | (rgb[1] << 8) | rgb[2]) : 0xFF12140F | 0);
    } catch (e) {}
  }

  // ---------- данные трека ----------
  function artSrc() {
    var im = document.querySelector("#pl-art img");
    return im ? (im.currentSrc || im.src) : "";
  }
  function syncTrack() {
    var t = track();
    var title = (t && t.title) || ($("pl-title") ? $("pl-title").textContent : "");
    var artist = (t && t.artist) || ($("pl-artist") ? $("pl-artist").textContent : "");
    var art = artSrc();
    var key = (t && (t.id || "")) + "|" + title + "|" + artist;
    $("vl-title").textContent = title;
    $("vl-artist").textContent = artist;
    if (art !== lastArt) {
      lastArt = art;
      $("vl-cover").src = art || "";
      $("vl-ava2").style.backgroundImage = art ? 'url("' + art.replace(/"/g, "%22") + '")' : "";
      colorFrom(art, title + artist);
    }
    if (key !== lastTrackKey) {
      lastTrackKey = key;
      if (open) ensureLyricsLoaded(t);
    }
  }
  function ensureLyricsLoaded(t) {
    setTimeout(function () {
      try {
        if (t && typeof activeLyricsTrackId !== "undefined" && activeLyricsTrackId !== t.id && typeof loadTrackLyrics === "function") loadTrackLyrics(t);
      } catch (e) {}
    }, 1500);
  }

  // ---------- текст песни (зеркало блока сайта) ----------
  var rendered = "";
  function syncLyrics() {
    var src = document.getElementById("lyrics-content");
    var lines = src ? src.querySelectorAll(".lyrics-line") : [];
    var sig = Array.prototype.map.call(lines, function (n) { return n.classList.contains("lyrics-pause") ? "~" : n.textContent; }).join("\n");
    var has = lines.length > 0;
    var message = "";
    if (!has) {
      var m = src && src.querySelector(".lyrics-message");
      var loading = src && src.querySelector(".lyrics-loading");
      var nv = document.getElementById("now-playing-view");
      if (m) message = m.textContent; else if (loading) message = T.lyricsLoading;
      else if (nv && nv.classList.contains("no-lyrics")) message = T.noLyrics;
      else message = T.lyricsLoading;
    }
    if (sig !== rendered) {
      rendered = sig;
      lyr.innerHTML = "";
      var plain = has && lines[0].dataset.time === undefined;
      lyr.classList.toggle("vl-plain", plain);
      Array.prototype.forEach.call(lines, function (n) {
        var p = document.createElement("p");
        p.className = "vl-line" + (n.classList.contains("lyrics-pause") ? " vl-pause" : "");
        p.textContent = n.classList.contains("lyrics-pause") ? "•••" : n.textContent;
        p.addEventListener("click", function () { if (!n.classList.contains("lyrics-pause")) n.click(); });
        lyr.appendChild(p);
      });
    }
    // активная строка
    var mine = lyr.children, activeIdx = -1;
    for (var i = 0; i < lines.length && i < mine.length; i++) {
      var on = lines[i].classList.contains("active");
      mine[i].classList.toggle("vl-active", on);
      if (on) activeIdx = i;
    }
    if (activeIdx >= 0 && activeIdx !== syncLyrics.last) {
      syncLyrics.last = activeIdx;
      var ln = mine[activeIdx];
      lyr.scrollTo({ top: ln.offsetTop - lyr.clientHeight / 2 + ln.offsetHeight / 2, behavior: "smooth" });
    }
    if (activeIdx < 0) syncLyrics.last = -1;
    msg.hidden = has || !lyricsOn;
    msg.textContent = message;
    var btn = $("vl-lyrbtn");
    btn.classList.toggle("vl-off", !has);
    var showCover = !lyricsOn;
    card.classList.toggle("vl-show-cover", showCover);
    btn.classList.toggle("vl-ring", lyricsOn);
    if (!lyricsOn) msg.hidden = true;
    lyr.style.display = (lyricsOn && has) ? "" : "none";
    if (lyricsOn && !has) card.classList.add("vl-show-cover");
    if (lyricsOn && !has) { msg.hidden = false; $("vl-cover").style.opacity = ".25"; } else { $("vl-cover").style.opacity = ""; }
  }

  // ---------- прогресс и кнопки ----------
  function syncProgress() {
    var a = aud();
    if (!a) return;
    var dur = a.duration > 0 && isFinite(a.duration) ? a.duration : ((track() && Number(track().duration)) || 0);
    var cur = dragging ? dragTime : a.currentTime;
    var f = dur ? Math.min(1, Math.max(0, cur / dur)) : 0;
    $("vl-fill").style.width = (f * 100) + "%";
    $("vl-dot").style.left = (f * 100) + "%";
    $("vl-cur").textContent = fmt(cur);
    $("vl-dur").textContent = fmt(dur);
    $("vl-pp").innerHTML = a.paused ? I.play : I.pause;
  }
  function syncButtons() {
    var t = track(), fav = false;
    try { fav = !!(t && typeof isFavorite === "function" && isFavorite(t)); } catch (e) {}
    $("vl-like").innerHTML = fav ? I.heartOn : I.heart;
    var sh = false, rp = "off";
    try { sh = !!shuffleEnabled; } catch (e) {}
    try { rp = repeatMode; } catch (e) {}
    $("vl-shuf").classList.toggle("vl-on", sh);
    $("vl-rep").classList.toggle("vl-on", rp !== "off");
    $("vl-rep").classList.toggle("vl-rep1", rp === "one");
  }

  var dragTime = 0;
  function barTime(e) {
    var a = aud(); var r = $("vl-bar").getBoundingClientRect();
    var f = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    var dur = a && a.duration > 0 && isFinite(a.duration) ? a.duration : 0;
    return f * dur;
  }
  $("vl-bar").addEventListener("pointerdown", function (e) {
    dragging = true; dragTime = barTime(e);
    try { this.setPointerCapture(e.pointerId); } catch (x) {}
    syncProgress();
  });
  $("vl-bar").addEventListener("pointermove", function (e) { if (dragging) { dragTime = barTime(e); syncProgress(); } });
  function endDrag(e) {
    if (!dragging) return;
    dragging = false;
    var t = barTime(e);
    try { if (typeof seekAudio === "function") seekAudio(t); else aud().currentTime = t; } catch (x) {}
    syncProgress();
  }
  $("vl-bar").addEventListener("pointerup", endDrag);
  $("vl-bar").addEventListener("pointercancel", function () { dragging = false; });

  function click(id) { var b = $(id); if (b) b.click(); }
  $("vl-prev").addEventListener("click", function () { click("pl-prev"); setTimeout(syncAll, 120); });
  $("vl-next").addEventListener("click", function () { click("pl-next"); setTimeout(syncAll, 120); });
  $("vl-pp").addEventListener("click", function () { click("pl-play"); setTimeout(syncProgress, 80); });
  $("vl-shuf").addEventListener("click", function () { click("pl-shuffle"); setTimeout(syncButtons, 80); });
  $("vl-rep").addEventListener("click", function () { click("pl-repeat"); setTimeout(syncButtons, 80); });
  $("vl-like").addEventListener("click", function () {
    try { toggleFavorite(track()); } catch (e) {}
    setTimeout(syncButtons, 60);
  });
  $("vl-lyrbtn").addEventListener("click", function () { lyricsOn = !lyricsOn; syncLyrics(); });
  $("vl-close").addEventListener("click", function () { close(); });
  $("vl-queue").addEventListener("click", function () {
    close();
    var q = document.querySelector('.nav-item[data-view="queue"]'); if (q) q.click();
  });
  $("vl-wave").addEventListener("click", function () {
    close();
    var w = $("brand-wave"); if (w) w.click();
  });

  // ---------- открытие/закрытие ----------
  function syncAll() { syncTrack(); syncLyrics(); syncProgress(); syncButtons(); }

  function openFull() {
    if (!track() || open) return;
    open = true;
    syncAll();
    el.classList.add("vl-open");
    document.body.classList.add("vl-full-open");
    var tg = $("pl-open-now-playing");
    if (tg && tg.getAttribute("aria-expanded") !== "true") tg.click();   // запускает загрузку текста
    ensureLyricsLoaded(track());
    var c = getComputedStyle(el).getPropertyValue("--vl-c1");
    var m = /(\d+),\s*(\d+),\s*(\d+)/.exec(c || "");
    bars(m ? [+m[1], +m[2], +m[3]] : null);
    setTimeout(syncAll, 200);
  }
  function close() {
    if (!open) return false;
    open = false;
    el.classList.remove("vl-open");
    document.body.classList.remove("vl-full-open");
    var tg = $("pl-open-now-playing");
    if (tg && tg.getAttribute("aria-expanded") === "true") tg.click();
    bars(null);
    return true;
  }
  window.__vlCloseFull = function () { return close(); };

  // открыть по нажатию на мини-плеер (обложка/название)
  document.addEventListener("click", function (e) {
    if (window.innerWidth > 900) return;
    var now = e.target.closest && e.target.closest("#player .pl-now");
    if (!now || e.target.closest("button")) return;
    e.preventDefault(); e.stopPropagation();
    openFull();
  }, true);

  // обновления
  var obs = new MutationObserver(function () { if (open) syncLyrics(); });
  var lc = document.getElementById("lyrics-content");
  if (lc) obs.observe(lc, { subtree: true, childList: true, attributes: true, attributeFilter: ["class"] });
  setInterval(function () {
    if (!open) return;
    syncTrack(); syncProgress(); syncButtons();
    var t = track(); if (!t) close();
  }, 250);
})();
