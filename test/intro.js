/* =========================================================
   Opening animation (also works as the loading screen)
   Light particles gather into the name, the title fades in, then
   the particles fly into the purple orb and the galaxy as the
   3D desk appears. It waits for Enter: browsers only allow sound
   after a click or a key, and Friday needs his voice.
   ========================================================= */
(function () {
  "use strict";
  var NAME = "Floyd.";       // the word the particles build
  var GATHER = 1.7;          // seconds to build the name
  var FLY = 1.25;            // seconds to fly into the 3D scene

  var box = document.getElementById("loader");
  var canvas = document.getElementById("intro-canvas");
  var title = document.getElementById("intro-title");
  var gate = document.getElementById("intro-enter");
  var g = canvas && canvas.getContext && canvas.getContext("2d");
  if (!box || !g) return;

  var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var W, H, dpr, parts = [], fontPx, count;
  var clock = 0, last = 0, flyAt = -1, targets = null, entered = false, done = false;
  var api = window.FloydIntro = { covering: true, finish: finish };
  document.documentElement.classList.add("intro-on");

  // Three soft dots: blue, purple, white
  var dots = ["63,169,255", "162,89,255", "225,235,255"].map(function (c) {
    var d = document.createElement("canvas");
    d.width = d.height = 32;
    var x = d.getContext("2d"), r = x.createRadialGradient(16, 16, 0, 16, 16, 16);
    r.addColorStop(0, "rgba(255,255,255,1)");
    r.addColorStop(0.22, "rgba(" + c + ",0.95)");
    r.addColorStop(0.5, "rgba(" + c + ",0.22)");
    r.addColorStop(1, "rgba(" + c + ",0)");
    x.fillStyle = r;
    x.fillRect(0, 0, 32, 32);
    return d;
  });

  function setFont(c) {
    c.font = '800 ' + fontPx + 'px "Segoe UI", system-ui, -apple-system, Roboto, Arial, sans-serif';
    c.textAlign = "center";
    c.textBaseline = "middle";
  }

  function build() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    fontPx = Math.round(Math.min(W * 0.27, H * 0.34, 300));
    title.style.top = Math.round(H * 0.44 + fontPx * 0.52 + 14) + "px";
    gate.style.top = Math.round(H * 0.44 + fontPx * 0.52 + (W < 760 ? 84 : 98)) + "px";

    // Find where the letters are
    var t = document.createElement("canvas");
    t.width = W; t.height = Math.ceil(fontPx * 1.4);
    var c = t.getContext("2d", { willReadFrequently: true });
    setFont(c);
    c.fillStyle = "#fff";
    c.fillText(NAME, W / 2, t.height / 2);
    var data = c.getImageData(0, 0, W, t.height).data, spots = [];
    for (var y = 0; y < t.height; y += 2)
      for (var x = 0; x < W; x += 2)
        if (data[(y * W + x) * 4 + 3] > 128) spots.push(x, y);

    count = Math.min(W < 760 ? 1500 : 3000, spots.length / 2);
    var left = W / 2 - fontPx * 1.3, wide = fontPx * 2.6;
    var old = parts;
    parts = [];
    for (var i = 0; i < count; i++) {
      var k = Math.floor((i + Math.random()) / count * (spots.length / 2)) * 2;
      var tx = spots[k] + Math.random() * 2, ty = spots[k + 1] + Math.random() * 2 + H * 0.44 - t.height / 2;
      var a = Math.random() * Math.PI * 2, far = Math.max(W, H) * (0.35 + Math.random() * 0.5);
      var mix = (tx - left) / wide;
      parts.push(old[i] ? Object.assign(old[i], { tx: tx, ty: ty }) : {
        sx: W / 2 + Math.cos(a) * far, sy: H * 0.44 + Math.sin(a) * far * 0.7,
        tx: tx, ty: ty,
        x: 0, y: 0, fx: 0, fy: 0,
        wait: Math.random() * 0.45,
        turn: 0.9 + Math.random() * 1.2,
        size: 2.4 + Math.random() * Math.random() * 5,
        dot: Math.random() < 0.12 ? 2 : Math.random() < mix ? 1 : 0,
        phase: Math.random() * 6.28,
        lag: Math.random() * 0.35,
        toGalaxy: Math.random() < 0.34,
        spread: Math.random() * 6.28, rim: Math.sqrt(Math.random())
      });
    }
  }

  function easeOut(p) { return 1 - Math.pow(1 - p, 3); }
  function easeIn(p) { return p * p * p; }
  function clamp(p) { return p < 0 ? 0 : p > 1 ? 1 : p; }

  function startFly() {
    if (flyAt >= 0) return;
    flyAt = clock;
    parts.forEach(function (p) { p.fx = p.x; p.fy = p.y; });
    api.covering = false;                       // the 3D scene starts drawing again
    document.documentElement.classList.remove("intro-on");
    box.classList.add("open");
  }

  // Called by script.js once the 3D scene is ready (or could not start)
  function finish(points) {
    targets = points || { none: true };
  }

  function draw(now) {
    if (done) return;
    requestAnimationFrame(draw);
    var dt = Math.min((now - last) / 1000 || 0, 0.04);
    last = now;
    clock += dt;

    if (clock > GATHER * 0.8) title.classList.add("show");
    if (targets && clock > GATHER && !gate.classList.contains("show")) { gate.classList.add("show"); }
    if (targets && entered && flyAt < 0) startFly();

    var fly = flyAt < 0 ? 0 : (clock - flyAt) / FLY;
    if (fly > 1.25 || (fly > 0 && (calm || targets.none) && fly > 0.6)) { end(); return; }

    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, W, H);
    g.globalCompositeOperation = "lighter";

    // Faint solid letters under the particles, so the name reads clearly
    var solid = calm ? 0.9 : clamp((clock - GATHER * 0.75) / 0.7) * 0.2;
    if (solid > 0) {
      setFont(g);
      g.globalAlpha = solid * (1 - clamp(fly * 3));
      var gr = g.createLinearGradient(W / 2 - fontPx * 1.3, 0, W / 2 + fontPx * 1.3, 0);
      gr.addColorStop(0, "#3fa9ff"); gr.addColorStop(1, "#a259ff");
      g.fillStyle = gr;
      g.fillText(NAME, W / 2, H * 0.44);
    }
    if (calm) return;

    for (var i = 0; i < parts.length; i++) {
      var p = parts[i], alpha, size = p.size;
      if (flyAt < 0) {
        // spiral in from far away, then shimmer in place
        var q = easeOut(clamp((clock - p.wait) / (GATHER - 0.45)));
        var ang = (1 - q) * p.turn, cs = Math.cos(ang), sn = Math.sin(ang);
        var dx = (p.sx - p.tx) * (1 - q), dy = (p.sy - p.ty) * (1 - q);
        p.x = p.tx + dx * cs - dy * sn + Math.sin(clock * 2 + p.phase) * 0.9;
        p.y = p.ty + dx * sn + dy * cs + Math.cos(clock * 1.7 + p.phase) * 0.9;
        alpha = (0.25 + 0.75 * q) * (0.75 + 0.25 * Math.sin(clock * 5 + p.phase));
        size *= 1 + (1 - q) * 0.8;
      } else if (targets.none) {
        alpha = 1 - clamp(fly / 0.6);
      } else {
        // fly to the orb or the galaxy along a curve
        var e = easeIn(clamp((fly - p.lag * 0.6) / 0.8));
        var goal = p.toGalaxy ? targets.galaxy : targets.orb;
        var gx = goal.x + Math.cos(p.spread + clock) * p.rim * goal.r;
        var gy = goal.y + Math.sin(p.spread + clock) * p.rim * goal.r * (p.toGalaxy ? 0.6 : 1);
        var bend = Math.sin(e * Math.PI) * 70 * (p.toGalaxy ? -1 : 1);
        p.x = p.fx + (gx - p.fx) * e + bend * Math.cos(p.phase) * 0.6;
        p.y = p.fy + (gy - p.fy) * e - Math.abs(bend) * 0.5;
        alpha = 1 - clamp((e - 0.82) / 0.18) * 0.9;
        alpha *= 1 - clamp((fly - 1) / 0.25);
      }
      g.globalAlpha = Math.max(0, alpha);
      g.drawImage(dots[p.dot], p.x - size, p.y - size, size * 2, size * 2);
    }
    g.globalAlpha = 1;
  }

  function end() {
    if (done) return;
    done = true;
    api.covering = false;
    document.documentElement.classList.remove("intro-on");
    box.style.display = "none";
    window.removeEventListener("keydown", key);
    window.removeEventListener("resize", build);
    parts = [];
  }

  function go() { entered = true; if (targets && clock > 0.4) startFly(); }
  function key(e) { if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown") { e.preventDefault(); go(); } }
  box.addEventListener("click", go);              // the button, or anywhere on the screen
  window.addEventListener("keydown", key);
  window.addEventListener("resize", build);
  // Never keep a visitor stuck here if something fails to load
  setTimeout(function () { if (!targets) { targets = { none: true }; } }, 12000);

  build();
  requestAnimationFrame(function (n) { last = n; draw(n); });
})();
