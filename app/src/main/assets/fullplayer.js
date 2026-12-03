(function () {
  if (window.__vlFull) return;
  window.__vlFull = true;

  var $ = function (id) { return document.getElementById(id); };
  function isEN() {
    try { if (typeof lang !== "undefined") return lang === "en"; } catch (e) {}
    var s = document.querySelector('[data-i18n="nav_search"]');
    return !!(s && /search/i.test(s.textContent));
  }
  var EN = isEN();
  var T = EN
    ? { now: "Now playing", lyricsLoading: "Loading lyrics…", noLyrics: "No lyrics for this track", queue: "Queue", share: "Share", more: "More", close: "Close", pl: "Playlist", prev: "Previous", next: "Next", play: "Play", like: "Favorite", rep: "Repeat", shuf: "Shuffle", lyr: "Lyrics", wave: "For you", waveSub: "Based on your library", waveTrack: "Wave from track", dislike: "Not interested", kSearch: "Search", kPlaylist: "Playlist", kCollection: "Collection", kLiked: "Liked tracks", kArtist: "Artist" }
    : { now: "Сейчас играет", lyricsLoading: "Загружаем текст…", noLyrics: "Для этого трека нет текста", queue: "Очередь", share: "Поделиться", more: "Ещё", close: "Закрыть", pl: "Плейлист", prev: "Назад", next: "Далее", play: "Играть", like: "В избранное", rep: "Повтор", shuf: "Перемешать", lyr: "Текст песни", wave: "Для тебя", waveSub: "Подборка из твоей библиотеки", waveTrack: "Волна по треку", dislike: "Неинтересно", kSearch: "Поиск", kPlaylist: "Плейлист", kCollection: "Коллекция", kLiked: "Мне нравится", kArtist: "Исполнитель" };

  var I = {
    down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 9 7 7 7-7"/></svg>',
    queue: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h10"/></svg>',
    share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V3m0 0L7.5 7.5M12 3l4.5 4.5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>',
    more: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>',
    prev: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h2.4v14H6zM20 5v14L9.5 12z"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M15.6 5H18v14h-2.4zM4 5v14l10.5-7z"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 5h3.4v14H7zM13.6 5H17v14h-3.4z"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>',
    heartOn: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>',
    repeat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m17 2 4 4-4 4"/><path d="M3 11V9a3 3 0 0 1 3-3h15"/><path d="m7 22-4-4 4-4"/><path d="M21 13v2a3 3 0 0 1-3 3H3"/></svg>',
    shuffle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m16 3 4 4-4 4"/><path d="M4 17h2.5a5 5 0 0 0 4-2l3-4a5 5 0 0 1 4-2H20"/><path d="m16 21 4-4-4-4"/><path d="M4 7h2.5a5 5 0 0 1 4 2M20 17h-2.5a5 5 0 0 1-4-2"/></svg>',
    dis: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/><path d="M3 3l18 18"/></svg>',
    lyrics: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h9M8.5 5v8M13 10h7M13 14h7M4 18h16"/></svg>'
  };

  var css = document.createElement("style");
  css.textContent = [
    "@property --vl-c1{syntax:'<color>';inherits:true;initial-value:#6b3a2e;}",
    "@property --vl-c2{syntax:'<color>';inherits:true;initial-value:#3a1d17;}",
    "#vl-full{position:fixed;inset:0;z-index:60;display:flex;flex-direction:column;color:#fff;overflow:hidden;will-change:transform;",
    "background:linear-gradient(180deg,var(--vl-c1) 0%,var(--vl-c2) 58%,#000 100%);",
    "transform:translateY(100%);visibility:hidden;",
    "transition:transform .46s cubic-bezier(.22,1,.36,1),visibility 0s linear .46s,--vl-c1 .9s ease,--vl-c2 .9s ease;",
    "padding:calc(env(safe-area-inset-top,0px) + 10px) 20px calc(env(safe-area-inset-bottom,0px) + 14px);box-sizing:border-box;",
    "-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none;}",
    "#vl-full.vl-open{transform:none;visibility:visible;transition-delay:0s;}",
    "#vl-full.vl-drag{transition:--vl-c1 .9s ease,--vl-c2 .9s ease;}",
    ":where(#vl-full) button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .16s cubic-bezier(.3,.7,.4,1),opacity .2s,background .25s,box-shadow .25s;}",
    "#vl-full button:active{transform:scale(.88);}",
    "#vl-full svg{display:block;}",
    "@keyframes vlRise{from{opacity:0;transform:translateY(22px);}to{opacity:1;transform:none;}}",
    "#vl-full.vl-open>*{animation:vlRise .55s cubic-bezier(.22,1,.36,1) both;}",
    "#vl-full.vl-open>:nth-child(2){animation-delay:.05s;}#vl-full.vl-open>:nth-child(3){animation-delay:.09s;}",
    "#vl-full.vl-open>:nth-child(4){animation-delay:.13s;}#vl-full.vl-open>:nth-child(5){animation-delay:.17s;}",
    "#vl-full.vl-open>:nth-child(6){animation-delay:.2s;}#vl-full.vl-open>:nth-child(7){animation-delay:.23s;}",
    ".vl-head{display:flex;align-items:center;justify-content:space-between;height:44px;flex:0 0 auto;}",
    ".vl-head button{width:44px;height:44px;display:grid;place-items:center;opacity:.92;}",
    ".vl-head button svg{width:26px;height:26px;}",
    ".vl-head .vl-ttl{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;line-height:1.2;padding:0 6px;}",
    ".vl-ttl small{font-size:13px;font-weight:500;opacity:.62;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;}",
    ".vl-ttl span{font-size:16px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;}",
    ".vl-card{position:relative;flex:1 1 0;min-height:0;margin:12px 0 16px;border-radius:22px;overflow:hidden;background:rgba(255,255,255,.12);}",
    ".vl-cover{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:none;}",
    "@keyframes vlSwap{from{opacity:0;transform:scale(1.06);}to{opacity:1;transform:none;}}",
    ".vl-cover.vl-swap{animation:vlSwap .6s cubic-bezier(.22,1,.36,1);}",
    ".vl-card.vl-show-cover .vl-cover{display:block;}",
    ".vl-lyr{position:absolute;inset:0;overflow-y:auto;overflow-x:hidden;padding:42% 18px 42%;text-align:center;scrollbar-width:none;overscroll-behavior:contain;",
    "-webkit-mask-image:linear-gradient(180deg,transparent 0,#000 16%,#000 84%,transparent 100%);mask-image:linear-gradient(180deg,transparent 0,#000 16%,#000 84%,transparent 100%);}",
    ".vl-lyr::-webkit-scrollbar{display:none;}",
    ".vl-line{margin:0 0 18px;font-size:clamp(24px,7.4vw,32px);line-height:1.18;font-weight:800;letter-spacing:-.01em;word-break:break-word;",
    "opacity:.34;transform:scale(.93);filter:blur(.5px);transition:opacity .5s ease,transform .5s cubic-bezier(.22,1,.36,1),filter .5s ease;}",
    ".vl-line.vl-d1{opacity:.62;filter:blur(0);}.vl-line.vl-d2{opacity:.46;filter:blur(.3px);}",
    ".vl-line.vl-active{opacity:1;transform:scale(1);filter:none;}",
    ".vl-line.vl-pause{font-size:20px;letter-spacing:.3em;}",
    ".vl-lyr.vl-plain{padding:20px 18px;-webkit-mask-image:none;mask-image:none;}",
    ".vl-lyr.vl-plain .vl-line{opacity:.95;transform:none;filter:none;font-size:19px;font-weight:700;margin-bottom:12px;}",
    ".vl-msg{position:absolute;inset:0;display:grid;place-items:center;padding:24px;text-align:center;font-size:18px;font-weight:700;opacity:.75;}",
    ".vl-who{display:flex;align-items:center;gap:14px;flex:0 0 auto;min-height:54px;}",
    ".vl-ava{width:54px;height:54px;border-radius:50%;flex:0 0 auto;display:grid;place-items:center;font-size:19px;font-weight:800;",
    "background:rgba(255,255,255,.2) center/cover no-repeat;transition:background-image .3s;overflow:hidden;}",
    ".vl-meta{min-width:0;flex:1;}",
    ".vl-artist{font-size:21px;font-weight:700;line-height:1.15;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}",
    ".vl-title{font-size:16px;opacity:.72;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}",
    ".vl-who button{width:44px;height:44px;display:grid;place-items:center;flex:0 0 auto;opacity:.92;}",
    ".vl-who button svg{width:26px;height:26px;}",
    ".vl-prog{flex:0 0 auto;margin-top:14px;}",
    ".vl-bar{position:relative;height:28px;display:flex;align-items:center;touch-action:none;}",
    ".vl-bar::before{content:'';position:absolute;left:0;right:0;height:3px;border-radius:3px;background:rgba(255,255,255,.28);}",
    ".vl-fill{position:absolute;left:0;height:3px;border-radius:3px;background:#fff;width:0;transition:width .26s linear;}",
    ".vl-dot{position:absolute;top:50%;width:14px;height:14px;margin:-7px 0 0 -7px;border-radius:50%;background:#fff;left:0;box-shadow:0 1px 4px rgba(0,0,0,.3);transition:left .26s linear,transform .18s cubic-bezier(.3,.7,.4,1);}",
    ".vl-bar.vl-seek .vl-fill,.vl-bar.vl-seek .vl-dot{transition:none;}",
    ".vl-bar.vl-seek .vl-dot{transform:scale(1.5);}",
    ".vl-times{display:flex;justify-content:space-between;font-size:14px;opacity:.7;margin-top:-2px;font-variant-numeric:tabular-nums;}",
    ".vl-ctrl{flex:0 0 auto;display:flex;align-items:center;justify-content:space-between;margin-top:12px;padding:0 4px;}",
    ".vl-ctrl .vl-sp{width:44px;height:44px;}",
    ".vl-ctrl button.vl-sk{width:56px;height:56px;display:grid;place-items:center;}",
    ".vl-ctrl button.vl-sk svg{width:34px;height:34px;}",
    ".vl-ctrl button.vl-pp{width:74px;height:74px;border-radius:50%;display:grid;place-items:center;background:var(--vl-acc,#fff);color:var(--vl-acc-fg,#000);box-shadow:0 8px 28px rgba(0,0,0,.45);}",
    ".vl-ctrl button.vl-pp svg{width:34px;height:34px;}",
    "@keyframes vlIcon{from{opacity:0;transform:scale(.55) rotate(-24deg);}to{opacity:1;transform:none;}}",
    ".vl-pp svg{animation:vlIcon .28s cubic-bezier(.22,1,.36,1);}",
    ".vl-ctrl button.vl-like{width:44px;height:44px;display:grid;place-items:center;}",
    ".vl-ctrl button.vl-dis{opacity:.6;}.vl-ctrl button.vl-dis.vl-on{opacity:1;}",
    ".vl-ctrl button.vl-like svg{width:28px;height:28px;}",
    "@keyframes vlPop{0%{transform:scale(1);}40%{transform:scale(1.42);}100%{transform:scale(1);}}",
    ".vl-like.vl-pop svg{animation:vlPop .42s cubic-bezier(.3,.7,.4,1);}",
    ".vl-pills{flex:0 0 auto;display:flex;gap:14px;margin-top:18px;}",
    ".vl-pills button{position:relative;flex:1;height:52px;border-radius:26px;display:grid;place-items:center;background:rgba(255,255,255,.13);opacity:.85;}",
    ".vl-pills button svg{width:26px;height:26px;}",
    ".vl-pills button.vl-on{opacity:1;background:rgba(255,255,255,.26);}",
    ".vl-pills button.vl-ring{background:transparent;box-shadow:inset 0 0 0 2px var(--vl-acc,#fff);opacity:1;}",
    ".vl-pills button.vl-off{opacity:.4;}",
    ".vl-one{position:absolute;right:30%;top:10px;font-size:10px;font-weight:800;display:none;}",
    ".vl-pills button.vl-rep1 .vl-one{display:block;}",
    ".vl-wave{flex:0 0 auto;margin-top:16px;height:70px;border-radius:20px;display:flex !important;flex-direction:column;align-items:center;justify-content:center;gap:2px;",
    "background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.09);}",
    ".vl-wave small{font-size:13px;opacity:.75;}",
    ".vl-wave strong{font-size:20px;display:flex;align-items:center;gap:8px;max-width:100%;}",
    ".vl-wave strong span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}",
    ".vl-wave strong svg{width:16px;height:16px;}",
    "@media (max-height:700px){.vl-wave{display:none !important;}.vl-card{margin:8px 0 10px;}.vl-ctrl button.vl-pp{width:64px;height:64px;}}",
    "@media (min-width:901px){#vl-full{display:none !important;}}",
    "@media (prefers-reduced-motion:reduce){#vl-full,#vl-full *{animation:none !important;transition-duration:.01s !important;}}",
    "html.reduced-motion #vl-full,html.reduced-motion #vl-full *{animation:none !important;transition-duration:.01s !important;}",
    "body.vl-full-open #now-playing-view{opacity:0 !important;pointer-events:none !important;visibility:hidden !important;}",
    "body.vl-full-open #vl-tabbar,body.vl-full-open #vl-mini{display:none !important;}",
    "body.vl-full-open #track-menu{z-index:90 !important;}"
  ].join("");
  document.head.appendChild(css);

  var el = document.createElement("div");
  el.id = "vl-full";
  el.setAttribute("role", "dialog");
  el.innerHTML =
    '<div class="vl-head"><button type="button" id="vl-close" aria-label="' + T.close + '">' + I.down + '</button>' +
    '<div class="vl-ttl"><small id="vl-ttl1"></small><span id="vl-ttl2">' + T.now + '</span></div>' +
    '<button type="button" id="vl-queue" aria-label="' + T.queue + '">' + I.queue + '</button></div>' +
    '<div class="vl-card" id="vl-card"><img class="vl-cover" id="vl-cover" alt="">' +
    '<div class="vl-lyr" id="vl-lyr"></div><div class="vl-msg" id="vl-msg" hidden></div></div>' +
    '<div class="vl-who"><div class="vl-ava" id="vl-ava2"></div><div class="vl-meta">' +
    '<div class="vl-artist" id="vl-artist"></div><div class="vl-title" id="vl-title"></div></div>' +
    '<button type="button" id="vl-share" aria-label="' + T.share + '">' + I.share + '</button>' +
    '<button type="button" id="vl-more" aria-label="' + T.more + '">' + I.more + '</button></div>' +
    '<div class="vl-prog"><div class="vl-bar" id="vl-bar"><div class="vl-fill" id="vl-fill"></div><div class="vl-dot" id="vl-dot"></div></div>' +
    '<div class="vl-times"><span id="vl-cur">0:00</span><span id="vl-dur">0:00</span></div></div>' +
    '<div class="vl-ctrl"><button type="button" class="vl-like vl-dis" id="vl-dis" aria-label="' + T.dislike + '">' + I.dis + '</button>' +
    '<button type="button" class="vl-sk" id="vl-prev" aria-label="' + T.prev + '">' + I.prev + '</button>' +
    '<button type="button" class="vl-pp" id="vl-pp" aria-label="' + T.play + '">' + I.play + '</button>' +
    '<button type="button" class="vl-sk" id="vl-next" aria-label="' + T.next + '">' + I.next + '</button>' +
    '<button type="button" class="vl-like" id="vl-like" aria-label="' + T.like + '">' + I.heart + '</button></div>' +
    '<div class="vl-pills">' +
    '<button type="button" id="vl-rep" aria-label="' + T.rep + '">' + I.repeat + '<span class="vl-one">1</span></button>' +
    '<button type="button" id="vl-lyrbtn" aria-label="' + T.lyr + '">' + I.lyrics + '</button>' +
    '<button type="button" id="vl-shuf" aria-label="' + T.shuf + '">' + I.shuffle + '</button></div>' +
    '<button type="button" class="vl-wave" id="vl-wave"><small>' + T.waveTrack + '</small><strong>' + I.play + '<span id="vl-wave-title"></span></strong></button>';
  document.body.appendChild(el);

  var card = $("vl-card"), lyr = $("vl-lyr"), msg = $("vl-msg");
  var open = false, lyricsOn = true, lastTrackKey = "", lastArt = "", dragging = false, dragTime = 0;
  var lastPlayIcon = null, lastFav = null;

  function track() {
    try { return (typeof qIndex !== "undefined" && qIndex >= 0 && queue[qIndex]) || null; } catch (e) { return null; }
  }
  function aud() { try { return audio; } catch (e) { return null; } }
  function fmt(s) { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2); }
  function tx(fn, key) { try { return (fn === "t" ? t(key) : ht(key)) || ""; } catch (e) { return ""; } }   // t/ht — переводчики сайта

  function sourceLabel() {
    var src = "", tr = track(), q = "";
    try { src = playbackSource; } catch (e) {}
    try { q = String(lastQuery || "").trim(); } catch (e) {}
    if (src === "playlist") {
      var name = "";
      try { if (activePlaylist && activePlaylistTracks === queue) name = activePlaylist.title || ""; } catch (e) {}
      return [T.kPlaylist, name];
    }
    if (src === "artist") return [T.kArtist, tr && tr.artist ? tr.artist : ""];
    if (src === "library") return [tx("t", "nav_library") || T.kCollection, ""];
    if (src === "favorites") return [T.kCollection, tx("ht", "favorites_liked") || T.kLiked];
    if (src === "search") return [T.kSearch, q];
    if (src === "wave") return [tx("ht", "for_you") || T.wave, ""];
    if (src === "history") return [tx("ht", "history_title") || "", ""];
    return [T.now, ""];
  }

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
      if (mx === r) h = ((g - b) / d + (g < b ? 6 : 0)); else if (mx === g) h = (b - r) / d + 2; else h = (r - g) / d + 4;
      h *= 60;
    }
    return [h, s, l];
  }
  var curC1 = null;
  function applyColor(r, g, b) {
    var hsl = rgbToHsl(r, g, b);
    var s = Math.min(.68, Math.max(.32, hsl[1]));
    var c1 = hslToRgb(hsl[0], s, .34), c2 = hslToRgb(hsl[0], s, .09);
    curC1 = c1;
    el.style.setProperty("--vl-c1", "rgb(" + c1.join(",") + ")");
    el.style.setProperty("--vl-c2", "rgb(" + c2.join(",") + ")");
    document.documentElement.style.setProperty("--vl-accent", "rgb(" + c1.join(",") + ")");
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
        var d = x.getImageData(0, 0, 24, 24).data;
        var bins = [], k;
        for (k = 0; k < 12; k++) bins.push({ w: 0, r: 0, g: 0, b: 0 });
        var allW = 0, aR = 0, aG = 0, aB = 0;
        for (var i = 0; i < d.length; i += 4) {
          var hs = rgbToHsl(d[i], d[i + 1], d[i + 2]);
          var wt = hs[1] * (1 - Math.abs(2 * hs[2] - 1)) + 0.02;
          var bn = bins[Math.min(11, Math.floor(hs[0] / 30))];
          bn.w += wt; bn.r += d[i] * wt; bn.g += d[i + 1] * wt; bn.b += d[i + 2] * wt;
          allW += wt; aR += d[i] * wt; aG += d[i + 1] * wt; aB += d[i + 2] * wt;
        }
        var best = bins[0];
        for (k = 1; k < 12; k++) if (bins[k].w > best.w) best = bins[k];
        if (best.w > allW * 0.12) applyColor(best.r / best.w, best.g / best.w, best.b / best.w);
        else applyColor(aR / allW, aG / allW, aB / allW);        // почти серая обложка
      } catch (e) { hashColor(key); }
    };
    img.onerror = function () { hashColor(key); };
    img.src = src;
  }
  function bars(rgb) {
    try { if (window.VillifeNative) window.VillifeNative.setBars(rgb ? ((255 << 24) | (rgb[0] << 16) | (rgb[1] << 8) | rgb[2]) : (0xFF000000 | 0)); } catch (e) {}
  }

  var avaCache = {}, avaKey = "";
  function initials(name) {
    var p = String(name || "").trim().split(/\s+/).filter(Boolean);
    return ((p[0] || "")[0] || "").toUpperCase() + ((p[1] || "")[0] || "").toUpperCase();
  }
  function showAvatar(src, name) {
    var a = $("vl-ava2");
    if (src) { a.style.backgroundImage = 'url("' + String(src).replace(/"/g, "%22") + '")'; a.textContent = ""; }
    else { a.style.backgroundImage = ""; a.textContent = initials(name); }
  }
  function setAvatar(tr) {
    var name = (tr && tr.artist) || "";
    var key = (tr && (tr.artistId || tr.artist)) || "";
    avaKey = key;
    if (tr && tr.avatar) { showAvatar(tr.avatar, name); return; }
    showAvatar("", name);
    if (!tr || !key) return;
    if (avaCache[key] !== undefined) { if (avaCache[key]) showAvatar(avaCache[key], name); return; }
    if (typeof getJson !== "function") return;
    var url = tr.artistId ? "/api/artist?id=" + encodeURIComponent(tr.artistId) : "/api/artist?name=" + encodeURIComponent(tr.artist);
    getJson(url).then(function (d) {
      var av = (d && d.artist && d.artist.avatar) || "";
      avaCache[key] = av;
      if (av && avaKey === key) showAvatar(av, name);
    }).catch(function () { avaCache[key] = ""; });
  }

  function artSrc() { var im = document.querySelector("#pl-art img"); return im ? (im.currentSrc || im.src) : ""; }
  function syncTrack() {
    var tr = track();
    var title = (tr && tr.title) || ($("pl-title") ? $("pl-title").textContent : "");
    var artist = (tr && tr.artist) || ($("pl-artist") ? $("pl-artist").textContent : "");
    var art = (tr && tr.artwork) || artSrc();
    var key = (tr && (tr.id || "")) + "|" + title + "|" + artist;
    $("vl-title").textContent = title;
    $("vl-wave-title").textContent = title;
    $("vl-artist").textContent = artist;
    var sl = sourceLabel();
    $("vl-ttl1").textContent = sl[1] ? sl[0] : "";
    $("vl-ttl2").textContent = sl[1] || sl[0];
    if (art !== lastArt) {
      lastArt = art;
      var cv = $("vl-cover");
      cv.src = art || "";
      cv.classList.remove("vl-swap"); void cv.offsetWidth; cv.classList.add("vl-swap");
      colorFrom(art, title + artist);
    }
    if (open && key !== lastTrackKey) {
      lastTrackKey = key;
      setAvatar(tr);
      syncLyrics.last = -1; lyr.scrollTo({ top: 0 });
      ensureLyricsLoaded(tr);
    }
  }
  function ensureLyricsLoaded(tr) {
    setTimeout(function () {
      try { if (tr && typeof activeLyricsTrackId !== "undefined" && activeLyricsTrackId !== tr.id && typeof loadTrackLyrics === "function") loadTrackLyrics(tr); } catch (e) {}
    }, 1500);
  }

  var rendered = "";
  function syncLyrics() {
    var src = $("lyrics-content");
    var lines = src ? src.querySelectorAll(".lyrics-line") : [];
    var sig = Array.prototype.map.call(lines, function (n) { return n.classList.contains("lyrics-pause") ? "~" : n.textContent; }).join("\n");
    var has = lines.length > 0, message = "";
    if (!has) {
      var m = src && src.querySelector(".lyrics-message"), loading = src && src.querySelector(".lyrics-loading");
      var nv = $("now-playing-view");
      if (m) message = m.textContent; else if (loading) message = T.lyricsLoading;
      else if (nv && nv.classList.contains("no-lyrics")) message = T.noLyrics; else message = T.lyricsLoading;
    }
    if (sig !== rendered) {
      rendered = sig;
      lyr.innerHTML = "";
      lyr.classList.toggle("vl-plain", has && lines[0].dataset.time === undefined);
      Array.prototype.forEach.call(lines, function (n) {
        var p = document.createElement("p");
        var pause = n.classList.contains("lyrics-pause");
        p.className = "vl-line" + (pause ? " vl-pause" : "");
        p.textContent = pause ? "•••" : n.textContent;
        p.addEventListener("click", function () { if (!pause) n.click(); });   // перемотка к строке — логика сайта
        lyr.appendChild(p);
      });
      syncLyrics.last = -1;
    }
    var mine = lyr.children, activeIdx = -1, i;
    for (i = 0; i < lines.length; i++) if (lines[i].classList.contains("active")) { activeIdx = i; break; }
    for (i = 0; i < mine.length; i++) {
      var d = activeIdx < 0 ? 9 : Math.abs(i - activeIdx);
      mine[i].classList.toggle("vl-active", i === activeIdx);
      mine[i].classList.toggle("vl-d1", d === 1);
      mine[i].classList.toggle("vl-d2", d === 2);
    }
    if (activeIdx >= 0 && activeIdx !== syncLyrics.last) {
      syncLyrics.last = activeIdx;
      var ln = mine[activeIdx];
      if (ln && !lyr.classList.contains("vl-plain"))
        lyr.scrollTo({ top: ln.offsetTop - lyr.clientHeight / 2 + ln.offsetHeight / 2, behavior: "smooth" });
    }
    if (activeIdx < 0) syncLyrics.last = -1;

    var btn = $("vl-lyrbtn");
    btn.classList.toggle("vl-off", !has);
    btn.classList.toggle("vl-ring", lyricsOn);
    var showText = lyricsOn && has;
    lyr.style.display = showText ? "" : "none";
    card.classList.toggle("vl-show-cover", !showText);
    $("vl-cover").style.opacity = (lyricsOn && !has) ? ".25" : "";
    msg.hidden = !(lyricsOn && !has);
    msg.textContent = message;
  }

  function syncProgress() {
    var a = aud(); if (!a) return;
    var tr = track();
    var dur = a.duration > 0 && isFinite(a.duration) ? a.duration : ((tr && Number(tr.duration)) || 0);
    var cur = dragging ? dragTime : a.currentTime;
    var f = dur ? Math.min(1, Math.max(0, cur / dur)) : 0;
    $("vl-fill").style.width = (f * 100) + "%";
    $("vl-dot").style.left = (f * 100) + "%";
    $("vl-cur").textContent = fmt(cur);
    $("vl-dur").textContent = fmt(dur);
    var playIcon = a.paused ? "play" : "pause";
    if (playIcon !== lastPlayIcon) { lastPlayIcon = playIcon; $("vl-pp").innerHTML = I[playIcon]; }
  }
  function syncButtons() {
    var tr = track(), fav = false;
    try { fav = !!(tr && typeof isFavorite === "function" && isFavorite(tr)); } catch (e) {}
    if (fav !== lastFav) {
      $("vl-like").innerHTML = fav ? I.heartOn : I.heart;
      if (lastFav !== null && fav) { var lk = $("vl-like"); lk.classList.remove("vl-pop"); void lk.offsetWidth; lk.classList.add("vl-pop"); }
      lastFav = fav;
    }
    var dis = false;
    try { dis = !!(tr && isNotInterested(tr)); } catch (e) {}
    $("vl-dis").classList.toggle("vl-on", dis);
    var sh = false, rp = "off";
    try { sh = !!shuffleEnabled; } catch (e) {}
    try { rp = repeatMode; } catch (e) {}
    $("vl-shuf").classList.toggle("vl-on", sh);
    $("vl-rep").classList.toggle("vl-on", rp !== "off");
    $("vl-rep").classList.toggle("vl-rep1", rp === "one");
  }

  function barTime(e) {
    var a = aud(), r = $("vl-bar").getBoundingClientRect();
    var f = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    var tr = track();
    var dur = a && a.duration > 0 && isFinite(a.duration) ? a.duration : ((tr && Number(tr.duration)) || 0);
    return f * dur;
  }
  $("vl-bar").addEventListener("pointerdown", function (e) {
    dragging = true; dragTime = barTime(e); this.classList.add("vl-seek");
    try { this.setPointerCapture(e.pointerId); } catch (x) {}
    syncProgress();
  });
  $("vl-bar").addEventListener("pointermove", function (e) { if (dragging) { dragTime = barTime(e); syncProgress(); } });
  $("vl-bar").addEventListener("pointerup", function (e) {
    if (!dragging) return;
    dragging = false; this.classList.remove("vl-seek");
    var s = barTime(e);
    try { if (typeof seekAudio === "function") seekAudio(s); else aud().currentTime = s; } catch (x) {}
    syncProgress();
  });
  $("vl-bar").addEventListener("pointercancel", function () { dragging = false; this.classList.remove("vl-seek"); });

  function click(id) { var b = $(id); if (b) b.click(); }
  $("vl-prev").addEventListener("click", function () { click("pl-prev"); setTimeout(syncAll, 150); });
  $("vl-next").addEventListener("click", function () { click("pl-next"); setTimeout(syncAll, 150); });
  $("vl-pp").addEventListener("click", function () { click("pl-play"); setTimeout(syncProgress, 80); });
  $("vl-shuf").addEventListener("click", function () { click("pl-shuffle"); setTimeout(syncButtons, 80); });
  $("vl-rep").addEventListener("click", function () { click("pl-repeat"); setTimeout(syncButtons, 80); });
  $("vl-dis").addEventListener("click", function () { try { toggleNotInterested(track()); } catch (e) {} setTimeout(syncButtons, 60); });
  $("vl-like").addEventListener("click", function () { try { toggleFavorite(track()); } catch (e) {} setTimeout(syncButtons, 60); });
  $("vl-lyrbtn").addEventListener("click", function () { lyricsOn = !lyricsOn; syncLyrics(); });
  $("vl-close").addEventListener("click", function () { close(); });
  $("vl-queue").addEventListener("click", function () { close(); var q = document.querySelector('.nav-item[data-view="queue"]'); if (q) q.click(); });
  $("vl-wave").addEventListener("click", function () { var tr = track(); close(); try { openWave(tr); } catch (e) {} });

  $("vl-share").addEventListener("click", function () {
    var tr = track(); if (!tr) return;
    var text = (tr.artist ? tr.artist + " — " : "") + (tr.title || "") + (tr.url ? "\n" + tr.url : "");
    try {
      if (window.VillifeNative && window.VillifeNative.share) window.VillifeNative.share(text);
      else if (navigator.share) navigator.share({ title: tr.title || "", text: text });
    } catch (e) {}
  });
  $("vl-more").addEventListener("click", function () {
    var tr = track(); if (!tr) return;
    var r = this.getBoundingClientRect();
    try { openTrackMenu(r.right, r.bottom, tr); } catch (e) {}     // то же меню действий, что и на сайте
  });

  function syncAll() { syncTrack(); syncLyrics(); syncProgress(); syncButtons(); }

  function openFull() {
    if (!track() || open) return;
    open = true;
    lastTrackKey = "";
    el.style.transform = "";
    syncAll();
    el.classList.add("vl-open");
    document.body.classList.add("vl-full-open");
    var tg = $("pl-open-now-playing");
    if (tg && tg.getAttribute("aria-expanded") !== "true") tg.click();   // запускает загрузку текста
    ensureLyricsLoaded(track());
    bars(curC1);
    setTimeout(syncAll, 200);
  }
  function close() {
    if (!open) return false;
    open = false;
    el.style.transform = ""; el.classList.remove("vl-drag");
    el.classList.remove("vl-open");
    document.body.classList.remove("vl-full-open");
    var tg = $("pl-open-now-playing");
    if (tg && tg.getAttribute("aria-expanded") === "true") tg.click();
    bars(null);
    return true;
  }
  window.__vlCloseFull = function () { return close(); };
  window.__vlOpenFull = openFull;

  var gy = 0, gx = 0, gt = 0, gOn = false, gDy = 0;
  el.addEventListener("touchstart", function (e) {
    var tg = e.target;
    var ok = tg.closest(".vl-head,.vl-who") || (tg.closest(".vl-card") && card.classList.contains("vl-show-cover"));
    gOn = !!ok && e.touches.length === 1;
    if (!gOn) return;
    gy = e.touches[0].clientY; gx = e.touches[0].clientX; gt = Date.now(); gDy = 0;
  }, { passive: true });
  el.addEventListener("touchmove", function (e) {
    if (!gOn) return;
    var dy = e.touches[0].clientY - gy, dx = e.touches[0].clientX - gx;
    if (dy < 0 || Math.abs(dx) > Math.abs(dy)) { if (gDy === 0) return; }
    gDy = Math.max(0, dy);
    el.classList.add("vl-drag");
    el.style.transform = "translateY(" + gDy + "px)";
  }, { passive: true });
  el.addEventListener("touchend", function () {
    if (!gOn) return;
    gOn = false;
    el.classList.remove("vl-drag");
    var v = gDy / Math.max(1, Date.now() - gt);
    if (gDy > 140 || (gDy > 40 && v > 0.6)) close();
    else el.style.transform = "";
    gDy = 0;
  });

  document.addEventListener("click", function (e) {
    if (window.innerWidth > 900) return;
    var now = e.target.closest && e.target.closest("#player .pl-now");
    if (!now || e.target.closest("button")) return;
    e.preventDefault(); e.stopPropagation();
    openFull();
  }, true);

  var obs = new MutationObserver(function () { if (open) syncLyrics(); });
  var lc = $("lyrics-content");
  if (lc) obs.observe(lc, { subtree: true, childList: true, attributes: true, attributeFilter: ["class"] });
  setInterval(function () {
    if (!open) { if (track()) syncTrack(); return; }
    syncTrack(); syncProgress(); syncButtons();
    if (!track()) close();
  }, 250);
})();
