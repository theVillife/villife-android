(function () {
  if (window.__vlNative) return;
  window.__vlNative = true;

  var N = window.VillifeNative;                // мост из Android (нет в обычном браузере)
  var $ = function (id) { return document.getElementById(id); };
  function A() { try { return audio; } catch (e) { return null; } }       // audio может подменяться (кроссфейд)
  function Tr() { try { return (qIndex >= 0 && queue[qIndex]) || null; } catch (e) { return null; } }
  function abs(u) { try { return u ? new URL(u, location.href).href : ""; } catch (e) { return ""; } }

  var lastKey = "", lastPush = 0, wired = null, duckVol = null;

  function push(force) {
    var a = A(), tr = Tr();
    if (!N || !a || !tr) return;
    var playing = !a.paused && !a.ended;
    var art = abs(tr.artwork || (document.querySelector("#pl-art img") || {}).src || "");
    var dur = a.duration > 0 && isFinite(a.duration) ? a.duration : (Number(tr.duration) || 0);
    var key = [tr.id || tr.title, tr.title, tr.artist, art, playing, Math.round(dur)].join("|");
    var now = Date.now();
    if (!force && key === lastKey && now - lastPush < 5000) return;
    lastKey = key; lastPush = now;
    try { N.media(tr.title || "", tr.artist || "", art, playing, Math.round((a.currentTime || 0) * 1000), Math.round(dur * 1000)); } catch (e) {}
  }

  function wire() {
    var a = A();
    if (!a || a === wired) return;
    wired = a;
    ["play", "pause", "ended", "seeked", "loadedmetadata", "durationchange"].forEach(function (ev) {
      a.addEventListener(ev, function () { if (a === A()) { push(true); save(); } });
    });
  }

  function click(id) { var b = $(id); if (b) b.click(); }
  window.__vlCmd = function (cmd) {
    var a = A();
    if (!a) return;
    if (cmd === "play") { if (a.paused) click("pl-play"); }
    else if (cmd === "pause") { if (!a.paused) click("pl-play"); }
    else if (cmd === "next") click("pl-next");
    else if (cmd === "prev") click("pl-prev");
    else if (cmd.indexOf("seek:") === 0) {
      var s = Number(cmd.slice(5)) / 1000;
      try { seekAudio(s); } catch (e) { a.currentTime = s; }
    } else if (cmd === "duck:1") {
      if (duckVol === null) { duckVol = a.volume; a.volume = Math.max(0, a.volume * 0.3); }
    } else if (cmd === "duck:0") {
      if (duckVol !== null) { a.volume = duckVol; duckVol = null; }
    }
    setTimeout(function () { push(true); }, 150);
  };

  var lastSave = 0;
  function save() {
    var tr = Tr(), a = A();
    if (!tr || !a) return;
    try {
      var start = Math.max(0, qIndex - 20);
      localStorage.setItem("vl_resume", JSON.stringify({
        q: queue.slice(start, start + 120), i: qIndex - start,
        pos: a.currentTime || 0,
        src: typeof playbackSource !== "undefined" ? playbackSource : "library"
      }));
      lastSave = Date.now();
    } catch (e) {}
  }
  document.addEventListener("visibilitychange", function () { if (document.hidden) save(); });
  window.addEventListener("pagehide", save);

  var restored = false;
  function tryRestore() {
    if (restored) return;
    var app = $("app");
    if (!app || app.classList.contains("hidden")) return;
    if (typeof playAt !== "function" || typeof qIndex === "undefined") return;
    restored = true;
    if (qIndex >= 0) return;                    // пользователь уже что-то запустил
    var s;
    try { s = JSON.parse(localStorage.getItem("vl_resume") || "null"); } catch (e) { s = null; }
    if (!s || !Array.isArray(s.q) || !s.q[s.i]) return;
    var want = s.q[s.i], tries = 0, pausedOnce = false;
    try { playAt(s.q, s.i, s.src); } catch (e) { return; }
    var iv = setInterval(function () {
      tries++;
      var b = A(), cur = Tr();
      if (b && cur && cur.id === want.id) {
        if (!pausedOnce && !b.paused) { pausedOnce = true; try { pausePlayback(); } catch (e) { b.pause(); } }
        if (b.readyState >= 1) {
          if (Math.abs(b.currentTime - s.pos) > 1.5 && b.paused) {
            try { seekAudio(s.pos); } catch (e) { b.currentTime = s.pos; }
          } else { clearInterval(iv); }
        }
      }
      if (tries > 40) clearInterval(iv);
    }, 250);
  }

  setInterval(function () {
    wire();
    tryRestore();
    var a = A();
    if (a && !a.paused) { push(false); if (Date.now() - lastSave > 5000) save(); }
    else push(false);
  }, 1000);
})();
