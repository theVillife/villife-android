(function () {
  if (window.__vlTabbar) return;
  window.__vlTabbar = true;

  var $ = function (id) { return document.getElementById(id); };
  var ruLabels = { home: "Домой", search: "Поиск", collections: "Мои коллекции", profile: "Профиль" };
  var enLabels = { home: "Home", search: "Search", collections: "My collections", profile: "Profile" };

  var style = document.createElement("style");
  style.textContent = [
    "#vl-tabbar{position:fixed;left:0;right:0;bottom:0;z-index:35;display:none;height:calc(58px + env(safe-area-inset-bottom,0px));",
    "padding-bottom:env(safe-area-inset-bottom,0px);background:hsl(var(--background) / .94);",
    "backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border-top:1px solid hsl(var(--border));}",
    "#vl-tabbar.vl-on{display:flex;}",
    "#vl-tabbar button{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;",
    "background:none;border:0;padding:0;color:hsl(var(--muted-foreground));font:inherit;font-size:11px;font-weight:500;",
    "-webkit-tap-highlight-color:transparent;}",
    "#vl-tabbar button.vl-active{color:hsl(var(--foreground));font-weight:700;}",
    "#vl-tabbar svg{width:24px;height:24px;}",
    "#vl-tabbar .vl-ava{width:24px;height:24px;border-radius:50%;overflow:hidden;display:grid;place-items:center;",
    "background:hsl(var(--muted));color:hsl(var(--foreground));font-size:11px;font-weight:700;}",
    "#vl-tabbar .vl-ava img{width:100%;height:100%;object-fit:cover;display:block;}",
    "#vl-tabbar button.vl-active .vl-ava{box-shadow:0 0 0 2px hsl(var(--foreground));}",
    "#vl-tabbar span.vl-lbl{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:0 2px;}",
    "@media (min-width:901px){#vl-tabbar{display:none !important;}}",
    "@media (max-width:900px){",
    "body.vl-has-bar #player{bottom:calc(58px + env(safe-area-inset-bottom,0px) + .625rem) !important;}",
    "body.vl-has-bar .content-inner{padding-bottom:calc(58px + env(safe-area-inset-bottom,0px) + 1rem);}}"
  ].join("");
  document.head.appendChild(style);

  var icons = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
    collections: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m16 6 4 14"/><path d="M12 6v14"/><path d="M8 8v12"/><path d="M4 4v16"/></svg>'
  };

  var bar = document.createElement("nav");
  bar.id = "vl-tabbar";
  bar.setAttribute("aria-label", "Villife");
  bar.innerHTML =
    '<button type="button" data-tab="home"><i></i><span class="vl-lbl"></span></button>' +
    '<button type="button" data-tab="search"><i></i><span class="vl-lbl"></span></button>' +
    '<button type="button" data-tab="collections"><i></i><span class="vl-lbl"></span></button>' +
    '<button type="button" data-tab="profile"><span class="vl-ava" id="vl-ava"></span><span class="vl-lbl"></span></button>';
  document.body.appendChild(bar);

  function labels() {
    var s = document.querySelector('[data-i18n="nav_search"]');
    var en = s && /search/i.test(s.textContent);
    return en ? enLabels : ruLabels;
  }

  function setupStatic() {
    var L = labels();
    ["home", "search", "collections"].forEach(function (k) {
      var b = bar.querySelector('[data-tab="' + k + '"]');
      b.querySelector("i").outerHTML = icons[k];
    });
    ["home", "search", "collections", "profile"].forEach(function (k) {
      bar.querySelector('[data-tab="' + k + '"] .vl-lbl').textContent = L[k];
    });
  }
  setupStatic();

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
    } else if (tab === "search") {
      target = nav("search");
    } else if (tab === "collections") {
      target = nav("library");
    } else if (tab === "profile") {
      target = nav("profile");
    }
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

  function sync() {
    var v = activeView();
    var tab = "";
    if (v === "search") tab = (cur === "search") ? "search" : "home";
    else if (v === "library") tab = "collections";
    else if (v === "profile") tab = "profile";
    if (v === "search" && cur !== "search") cur = "home";
    bar.querySelectorAll("button").forEach(function (b) {
      b.classList.toggle("vl-active", b.getAttribute("data-tab") === tab);
    });

    // аватарка из боковой панели сайта
    var src = $("sidebar-profile-avatar"), dst = $("vl-ava");
    if (src && dst && dst.innerHTML !== src.innerHTML) dst.innerHTML = src.innerHTML;

    // когда панель нужна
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
