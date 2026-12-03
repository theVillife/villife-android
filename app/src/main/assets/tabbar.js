(function () {
  if (window.__vlTabbar) return;
  window.__vlTabbar = true;

  var $ = function (id) { return document.getElementById(id); };
  function isEN() {
    try { if (typeof lang !== "undefined") return lang === "en"; } catch (e) {}
    return false;
  }
  var L = isEN()
    ? { home: "Home", search: "Search", collections: "Collection", profile: "Profile" }
    : { home: "Главная", search: "Поиск", collections: "Коллекция", profile: "Профиль" };

  var style = document.createElement("style");
  style.textContent = [
    "#vl-tabbar{position:fixed;left:0;right:0;bottom:0;z-index:35;display:none;height:calc(64px + env(safe-area-inset-bottom,0px));",
    "padding-bottom:env(safe-area-inset-bottom,0px);background:#000;border-top:1px solid #151515;box-sizing:border-box;}",
    "#vl-tabbar.vl-on{display:flex;}",
    "#vl-tabbar button{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;background:none;border:0;padding:0;font:inherit;font-size:11px;font-weight:600;",
    "color:#6b6b70;-webkit-tap-highlight-color:transparent;transition:color .2s,transform .16s cubic-bezier(.3,.7,.4,1);}",
    "#vl-tabbar button:active{transform:scale(.86);}",
    "#vl-tabbar button.vl-active{color:var(--vl-acc,#fff);}",
    "#vl-tabbar svg{width:28px;height:28px;display:block;transition:transform .3s cubic-bezier(.22,1,.36,1);}",
    "#vl-tabbar button.vl-active svg{transform:scale(1.08);}",
    "#vl-tabbar .vl-ava{width:28px;height:28px;border-radius:50%;overflow:hidden;display:grid;place-items:center;",
    "background:#1c1c1e;color:#fff;font-size:11px;font-weight:700;transition:box-shadow .2s;}",
    "#vl-tabbar .vl-ava img{width:100%;height:100%;object-fit:cover;display:block;}",
    "#vl-tabbar button.vl-active .vl-ava{box-shadow:0 0 0 2px var(--vl-acc,#fff);}",
    "@media (min-width:901px){#vl-tabbar{display:none !important;}}",
    "@media (max-width:900px){",
    "body.vl-has-bar .content-inner{padding-bottom:calc(64px + env(safe-area-inset-bottom,0px) + 1.5rem);}",
    "body.vl-has-mini .content-inner{padding-bottom:calc(64px + 76px + env(safe-area-inset-bottom,0px) + 1.5rem);}}"
  ].join("");
  document.head.appendChild(style);

  var icons = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/></svg>',
    homeOn: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5z"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7.5"/><path d="m21 21-4.6-4.6"/></svg>',
    searchOn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7.5"/><path d="m21 21-4.6-4.6"/></svg>',
    collections: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>',
    collectionsOn: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>'
  };

  var bar = document.createElement("nav");
  bar.id = "vl-tabbar";
  bar.setAttribute("aria-label", "Villife");
  bar.innerHTML =
    '<button type="button" data-tab="home" aria-label="' + L.home + '"><i></i></button>' +
    '<button type="button" data-tab="search" aria-label="' + L.search + '"><i></i></button>' +
    '<button type="button" data-tab="collections" aria-label="' + L.collections + '"><i></i></button>' +
    '<button type="button" data-tab="profile" aria-label="' + L.profile + '"><span class="vl-ava" id="vl-ava"></span></button>';
  document.body.appendChild(bar);

  function paintIcons(tab) {
    ["home", "search", "collections"].forEach(function (k) {
      var holder = bar.querySelector('[data-tab="' + k + '"]');
      var old = holder.querySelector("svg, i");
      var tmp = document.createElement("div"); tmp.innerHTML = icons[tab === k ? k + "On" : k];
      holder.replaceChild(tmp.firstChild, old);
    });
  }
  paintIcons("");

  function nav(view) { return document.querySelector('.nav-item[data-view="' + view + '"]'); }
  var cur = "home";

  bar.addEventListener("click", function (e) {
    var b = e.target.closest("button[data-tab]");
    if (!b) return;
    var tab = b.getAttribute("data-tab");
    var input = $("search-input");
    var target = null;
    if (tab === "home") {
      target = nav("search");
      if (input) { input.value = ""; input.dispatchEvent(new Event("input", { bubbles: true })); input.blur(); }
    } else if (tab === "search") target = nav("search");
    else if (tab === "collections") target = nav("favorites");
    else if (tab === "profile") target = nav("profile");
    cur = tab;
    if (target) target.click();
    if (tab === "search" && input) setTimeout(function () { input.focus(); }, 60);
    if (tab === "home") { var c = document.querySelector(".content"); if (c) c.scrollTo(0, 0); }
    sync();
  });

  function activeView() {
    var a = document.querySelector(".nav-item[data-view].active");
    return a ? a.getAttribute("data-view") : "";
  }

  var lastTab = null;
  function sync() {
    var v = activeView(), tab = "";
    document.body.setAttribute("data-vl-view", v);
    if (v === "search") tab = (cur === "search") ? "search" : "home";
    else if (v === "favorites" || v === "library" || v === "queue" || v === "history") tab = "collections";
    else if (v === "profile") tab = "profile";
    if (v === "search" && cur !== "search") cur = "home";
    if (tab !== lastTab) { lastTab = tab; paintIcons(tab); }
    bar.querySelectorAll("button").forEach(function (b) {
      b.classList.toggle("vl-active", b.getAttribute("data-tab") === tab);
    });

    var src = $("sidebar-profile-avatar"), dst = $("vl-ava");
    if (src && dst && dst.innerHTML !== src.innerHTML) dst.innerHTML = src.innerHTML;

    var app = $("app");
    var appVisible = app && !app.classList.contains("hidden");
    var main = document.querySelector(".main");
    var np = $("now-playing-view");
    var hide = !appVisible || keyboard ||
      (main && (main.classList.contains("wave-open") || main.classList.contains("settings-open"))) ||
      (np && !np.hidden);
    bar.classList.toggle("vl-on", !hide);
    document.body.classList.toggle("vl-has-bar", !hide);
  }

  var keyboard = false;
  document.addEventListener("focusin", function (e) {
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) { keyboard = true; sync(); }
  });
  document.addEventListener("focusout", function () {
    setTimeout(function () {
      var a = document.activeElement;
      keyboard = !!(a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName));
      sync();
    }, 120);
  });

  var pending = false;
  new MutationObserver(function () {
    if (pending) return;
    pending = true;
    requestAnimationFrame(function () { pending = false; sync(); });
  }).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["class", "hidden"] });

  sync();
})();
