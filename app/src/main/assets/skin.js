(function () {
  if (window.__vlSkin) return;
  window.__vlSkin = true;

  var $ = function (id) { return document.getElementById(id); };
  function EN() { try { return typeof lang !== "undefined" && lang === "en"; } catch (e) { return false; } }
  function tx(fn, key) { try { return (fn === "t" ? t(key) : ht(key)) || ""; } catch (e) { return ""; } }
  function A() { try { return audio; } catch (e) { return null; } }
  function Tr() { try { return (qIndex >= 0 && queue[qIndex]) || null; } catch (e) { return null; } }
  var en = EN();
  var S = en
    ? { photo: "Change photo", collection: "My collection", profile: "Profile", settings: "Settings", edit: "Edit profile", library: "Library", wave: "For you", waveSub: "A mix from your favorites", open: "Open player", like: "Favorite" }
    : { photo: "Сменить фото", collection: "Моя коллекция", profile: "Профиль", settings: "Настройки", edit: "Редактировать профиль", library: "Библиотека", wave: "Для тебя", waveSub: "Подборка из избранных треков", open: "Открыть плеер", like: "В избранное" };

  var css = document.createElement("style");
  css.textContent = [
    "html.dark{--background:0 0% 0%;--card:0 0% 3.5%;--popover:0 0% 5%;--secondary:0 0% 8.5%;--muted:0 0% 8.5%;--accent:0 0% 11%;--border:0 0% 12%;--input:0 0% 12%;}",
    "html.dark body,html.dark #app{background:#000 !important;}",
    "html.dark #ambient-background{display:none !important;}",
    "@media (max-width:900px){",
    "html,body,.main,.content{background:#000 !important;}",
    ".sidebar,.window-shell,.window-actions,.window-button{display:none !important;}",
    ".content{border:0 !important;border-radius:0 !important;margin:0 !important;padding:6px 16px 0 !important;background:transparent !important;box-shadow:none !important;}",
    "body:not([data-vl-view=\"search\"]) .topbar{display:none !important;}",
    ".row-dur{display:none !important;}",
    ".topbar{padding:10px 16px 4px !important;}",
    "#search-input::placeholder{color:#6b6b70 !important;opacity:1;}",
    "#player{display:none !important;}",

    "#vl-mini{position:fixed;left:12px;right:12px;z-index:34;display:none;height:64px;border-radius:18px;overflow:hidden;cursor:pointer;",
    "bottom:calc(64px + env(safe-area-inset-bottom,0px) + 8px);align-items:center;gap:12px;padding:0 10px 0 10px;box-sizing:border-box;",
    "background:#0d0d0d;background:color-mix(in srgb,var(--vl-accent,#3a3a3a) 24%,#0a0a0a);border:1px solid rgba(255,255,255,.07);",
    "-webkit-tap-highlight-color:transparent;box-shadow:0 8px 24px rgba(0,0,0,.35);transition:background .8s ease,transform .3s cubic-bezier(.22,1,.36,1),opacity .25s;}",
    "#vl-mini.vl-on{display:flex;animation:vlMiniIn .45s cubic-bezier(.22,1,.36,1);}",
    "@keyframes vlMiniIn{from{opacity:0;transform:translateY(18px) scale(.97);}to{opacity:1;transform:none;}}",
    "#vl-mini:active{transform:scale(.985);}",
    "#vl-mini .vl-m-fill{position:absolute;left:0;top:0;bottom:0;width:var(--p,0%);background:rgba(255,255,255,.09);transition:width .4s linear;pointer-events:none;}",
    "#vl-mini .vl-m-art{position:relative;width:44px;height:44px;border-radius:9px;overflow:hidden;background:#2a2a2c center/cover no-repeat;flex:0 0 auto;}",
    "#vl-mini .vl-m-meta{position:relative;min-width:0;flex:1;display:flex;flex-direction:column;gap:1px;}",
    "#vl-mini .vl-m-title{font-size:16px;font-weight:700;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}",
    "#vl-mini .vl-m-artist{font-size:14px;color:rgba(255,255,255,.62);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}",
    "#vl-mini button{position:relative;width:44px;height:44px;display:grid;place-items:center;background:none;border:0;padding:0;color:#fff;flex:0 0 auto;",
    "-webkit-tap-highlight-color:transparent;transition:transform .16s cubic-bezier(.3,.7,.4,1);}",
    "#vl-mini button:active{transform:scale(.82);}",
    "#vl-mini button svg{width:26px;height:26px;display:block;}",
    "@keyframes vlMiniPop{0%{transform:scale(1);}40%{transform:scale(1.4);}100%{transform:scale(1);}}",
    "#vl-mini .vl-m-like.vl-pop svg{animation:vlMiniPop .42s cubic-bezier(.3,.7,.4,1);}",
    "body.vl-full-open #vl-mini{display:none !important;}",

    ".row{border-radius:12px !important;}",
    ".row-art{width:52px !important;height:52px !important;border-radius:9px !important;overflow:hidden;}",
    ".row-title{font-size:17px !important;font-weight:600 !important;}",
    ".row-sub{font-size:15px !important;color:#8e8e93 !important;}",
    ".row-number{display:none !important;}",

    "#view-favorites .favorites-hero{display:none !important;}",
    ".vl-colhead{display:flex;align-items:center;justify-content:space-between;height:48px;margin:2px 0 10px;}",
    ".vl-colhead h1{flex:1;text-align:center;font-size:17px;font-weight:600;margin:0;color:#fff;}",
    ".vl-colhead button{width:44px;height:44px;display:grid;place-items:center;background:none;border:0;color:#fff;padding:0;transition:transform .16s cubic-bezier(.3,.7,.4,1);}",
    ".vl-colhead button:active{transform:scale(.86);}",
    ".vl-colhead svg{width:26px;height:26px;}",
    ".vl-wavecard{display:flex !important;align-items:center;gap:14px;width:100%;height:78px;border:1px solid #1d1d1d;border-radius:22px;color:#fff;margin:0 0 14px;padding:0 18px;text-align:left;",
    "background:linear-gradient(120deg,#171717 0%,#080808 60%,#121212 100%);background-size:200% 100%;animation:vlWaveMove 9s ease-in-out infinite alternate;",
    "transition:transform .16s cubic-bezier(.3,.7,.4,1),border-color .2s;}",
    ".vl-wavecard:active{transform:scale(.975);border-color:#333;}",
    "@keyframes vlWaveMove{from{background-position:0% 0;}to{background-position:100% 0;}}",
    ".vl-wavecard img{width:34px;height:34px;flex:0 0 auto;filter:drop-shadow(0 0 10px rgba(255,255,255,.25));}",
    ".vl-wavecard .vl-wc-text{display:flex;flex-direction:column;min-width:0;flex:1;}",
    ".vl-wavecard small{font-size:13px;font-weight:500;color:#8e8e93;}",
    ".vl-wavecard strong{font-size:22px;font-weight:800;letter-spacing:-.01em;}",
    ".vl-wavecard .vl-wc-play{width:44px;height:44px;border-radius:50%;background:var(--vl-acc,#fff);color:var(--vl-acc-fg,#000);display:grid;place-items:center;flex:0 0 auto;}",
    ".vl-wavecard .vl-wc-play svg{width:18px;height:18px;}",
    ".vl-libraryrow{display:flex !important;align-items:center;justify-content:space-between;width:100%;height:56px;border:0;border-radius:16px;margin:0 0 14px;padding:0 18px;",
    "background:#0b0b0b;border:1px solid #181818;color:#fff;font-size:17px;font-weight:600;transition:transform .16s cubic-bezier(.3,.7,.4,1);}",
    ".vl-libraryrow:active{transform:scale(.98);}",
    ".vl-libraryrow svg{width:20px;height:20px;color:#8e8e93;}",
    ".favorites-liked{border-radius:18px !important;}",
    ".favorites-liked strong{font-size:24px !important;font-weight:800 !important;}",
    ".favorites-section-head{font-size:26px !important;font-weight:800 !important;}",

    ".profile-hero{display:flex !important;flex-direction:column !important;align-items:center !important;text-align:center;gap:10px !important;min-height:0 !important;margin:0 !important;padding:calc(env(safe-area-inset-top,0px) + 28px) 0 0 !important;background:none !important;}",
    ".profile-avatar{flex:0 0 auto !important;width:132px !important;height:132px !important;border-radius:50% !important;padding:0 !important;",
    "background:#111 !important;overflow:visible !important;box-shadow:0 0 0 1px #1f1f1f !important;}",
    ".profile-avatar>span:first-child{border-radius:50% !important;overflow:hidden;background:#111;}",
    ".profile-avatar-hint{display:none !important;}",
    ".vl-ava-edit{position:absolute;right:2px;bottom:2px;width:38px;height:38px;border-radius:50%;background:var(--vl-acc,#fff);color:var(--vl-acc-fg,#000);display:grid;place-items:center;",
    "box-shadow:0 0 0 3px #000;pointer-events:none;}",
    ".vl-ava-edit svg{width:19px;height:19px;}",
    ".profile-identity{width:100%;}",
    ".profile-identity h1{font-size:30px !important;font-weight:800 !important;letter-spacing:-.02em !important;line-height:1.1 !important;margin:2px 0 0 !important;white-space:normal !important;}",
    ".profile-identity p{margin-top:4px !important;font-size:15px !important;}",
    ".profile-kicker{display:none !important;}",
    ".profile-toolbar{display:none !important;}",
    ".vl-prows{display:flex;flex-direction:column;border-radius:18px;overflow:hidden;background:#0b0b0b;border:1px solid #181818;margin:18px 0 22px;}",
    ".vl-prows button{display:flex;align-items:center;justify-content:space-between;height:60px;padding:0 18px;border:0;background:none;color:#fff;font-size:17px;font-weight:600;",
    "text-align:left;transition:background .2s;}",
    ".vl-prows button+button{border-top:1px solid #181818;}",
    ".vl-prows button:active{background:#1c1c1e;}",
    ".vl-prows svg{width:20px;height:20px;color:#8e8e93;}",
    "}"
  ].join("");
  document.head.appendChild(css);

  var I = {
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 5h3.4v14H7zM13.6 5H17v14h-3.4z"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>',
    heartOn: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>',
    camera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l1.6-2.4h6.8L17 8h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.6"/></svg>',
    chevron: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7.5"/><path d="m21 21-4.6-4.6"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>'
  };

  var mini = document.createElement("div");
  mini.id = "vl-mini";
  mini.setAttribute("role", "button");
  mini.setAttribute("aria-label", S.open);
  mini.innerHTML =
    '<div class="vl-m-fill"></div><div class="vl-m-art" id="vl-m-art"></div>' +
    '<div class="vl-m-meta"><div class="vl-m-title" id="vl-m-title"></div><div class="vl-m-artist" id="vl-m-artist"></div></div>' +
    '<button type="button" class="vl-m-like" id="vl-m-like" aria-label="' + S.like + '">' + I.heart + '</button>' +
    '<button type="button" class="vl-m-play" id="vl-m-play" aria-label="Play">' + I.play + '</button>';
  document.body.appendChild(mini);

  var lastArt = "", lastIcon = "", lastFav = null;
  function syncMini() {
    var tr = Tr(), a = A();
    var show = !!tr && document.body.classList.contains("vl-has-bar");
    mini.classList.toggle("vl-on", show);
    document.body.classList.toggle("vl-has-mini", show);
    if (!tr) return;
    $("vl-m-title").textContent = tr.title || "";
    $("vl-m-artist").textContent = tr.artist || "";
    var im = document.querySelector("#pl-art img");
    var art = tr.artwork || (im ? im.src : "");
    if (art !== lastArt) { lastArt = art; $("vl-m-art").style.backgroundImage = art ? 'url("' + String(art).replace(/"/g, "%22") + '")' : ""; }
    if (a) {
      var dur = a.duration > 0 && isFinite(a.duration) ? a.duration : (Number(tr.duration) || 0);
      mini.style.setProperty("--p", (dur ? Math.min(100, Math.max(0, a.currentTime / dur * 100)) : 0) + "%");
      var ic = a.paused ? "play" : "pause";
      if (ic !== lastIcon) { lastIcon = ic; $("vl-m-play").innerHTML = I[ic]; }
    }
    var fav = false;
    try { fav = !!isFavorite(tr); } catch (e) {}
    if (fav !== lastFav) {
      $("vl-m-like").innerHTML = fav ? I.heartOn : I.heart;
      if (lastFav !== null && fav) { var b = $("vl-m-like"); b.classList.remove("vl-pop"); void b.offsetWidth; b.classList.add("vl-pop"); }
      lastFav = fav;
    }
  }
  mini.addEventListener("click", function (e) {
    if (e.target.closest("button")) return;
    if (window.__vlOpenFull) window.__vlOpenFull();
  });
  $("vl-m-play").addEventListener("click", function () { var b = $("pl-play"); if (b) b.click(); setTimeout(syncMini, 80); });
  $("vl-m-like").addEventListener("click", function () { try { toggleFavorite(Tr()); } catch (e) {} setTimeout(syncMini, 60); });
  setInterval(syncMini, 400);

  function buildCollection() {
    var v = $("view-favorites");
    if (!v || v.querySelector(".vl-colhead")) return;
    var head = document.createElement("div");
    head.className = "vl-colhead";
    head.innerHTML =
      '<button type="button" id="vl-col-profile" aria-label="' + S.profile + '">' + I.user + '</button>' +
      '<h1>' + S.collection + '</h1>' +
      '<button type="button" id="vl-col-search" aria-label="Search">' + I.search + '</button>';
    var wave = document.createElement("button");
    wave.type = "button"; wave.className = "vl-wavecard";
    wave.innerHTML = '<img src="/villife-flower.png" alt=""><span class="vl-wc-text"><small>' + (tx("ht", "for_you_based") || S.waveSub) + '</small><strong>' + (tx("ht", "for_you") || S.wave) + '</strong></span><span class="vl-wc-play">' + I.play + '</span>';
    var lib = document.createElement("button");
    lib.type = "button"; lib.className = "vl-libraryrow";
    lib.innerHTML = '<span>' + (tx("t", "nav_library") || S.library) + '</span>' + I.chevron;
    v.insertBefore(lib, v.firstChild);
    v.insertBefore(wave, v.firstChild);
    v.insertBefore(head, v.firstChild);
    var nav = function (view) { var n = document.querySelector('.nav-item[data-view="' + view + '"]'); if (n) n.click(); };
    head.querySelector("#vl-col-profile").addEventListener("click", function () { nav("profile"); });
    head.querySelector("#vl-col-search").addEventListener("click", function () { nav("search"); var i = $("search-input"); if (i) setTimeout(function () { i.focus(); }, 60); });
    wave.addEventListener("click", function () { var w = $("brand-wave"); if (w) w.click(); });
    lib.addEventListener("click", function () { nav("library"); });
  }

  function buildProfile() {
    var v = $("view-profile");
    if (!v || v.querySelector(".vl-prows")) return;
    var hero = v.querySelector(".profile-hero");
    if (!hero) return;
    var rows = document.createElement("div");
    rows.className = "vl-prows";
    rows.innerHTML =
      '<button type="button" id="vl-p-photo"><span>' + S.photo + '</span>' + I.chevron + '</button>' +
      '<button type="button" id="vl-p-settings"><span>' + S.settings + '</span>' + I.chevron + '</button>' +
      '<button type="button" id="vl-p-edit"><span>' + S.edit + '</span>' + I.chevron + '</button>';
    hero.parentNode.insertBefore(rows, hero.nextSibling);
    var trig = $("profile-avatar-trigger");
    if (trig && !trig.querySelector(".vl-ava-edit")) { var badge = document.createElement("span"); badge.className = "vl-ava-edit"; badge.innerHTML = I.camera; trig.appendChild(badge); }
    $("vl-p-photo").addEventListener("click", function () { var b = $("profile-avatar-trigger"); if (b) b.click(); });
    $("vl-p-settings").addEventListener("click", function () { var b = $("profile-settings"); if (b) b.click(); });
    $("vl-p-edit").addEventListener("click", function () { var b = $("profile-edit"); if (b) b.click(); });
  }

  function syncAccent() {
    var acc = "default";
    try { acc = localStorage.getItem("accent") || localStorage.getItem("accent") || "default"; } catch (e) {}   // ключ переименован в новой версии
    var root = document.documentElement;
    var ring = getComputedStyle(root).getPropertyValue("--ring").trim();
    if (acc === "default" || !ring) { root.style.setProperty("--vl-acc", "#fff"); root.style.setProperty("--vl-acc-fg", "#000"); }
    else { root.style.setProperty("--vl-acc", "hsl(" + ring + ")"); root.style.setProperty("--vl-acc-fg", "#fff"); }
  }

  var PANEL = /^(положение панели|panel position|sidebar position)$/i;
  function hidePanelPosition() {
    var nodes = document.querySelectorAll("h1,h2,h3,h4,strong,label,span,div,p");
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      if (n.children.length || n.dataset.vlDone || !PANEL.test((n.textContent || "").trim())) continue;
      n.dataset.vlDone = "1";
      var card = n.parentElement, guard = 0;
      while (card && guard++ < 5) {
        var b = card.querySelectorAll("button").length;
        if (b >= 3 && b <= 6) { card.style.display = "none"; break; }
        card = card.parentElement;
      }
    }
  }
  setInterval(function () { syncAccent(); hidePanelPosition(); }, 1000);
  syncAccent();

  buildCollection();
  buildProfile();
  syncMini();
})();
