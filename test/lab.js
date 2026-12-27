/* =========================================================
   3D Lab
   - a small spinning galaxy on the home screen
   - inside it: the automation map and the Shopify stores
   script.js creates it and tells it when the section is open.
   The words for each step are in index.html (section "lab").
   ========================================================= */
window.createLab = function (ctx) {
  "use strict";
  var THREE = ctx.THREE, scene = ctx.scene, renderer = ctx.renderer;
  var makeGlow = ctx.makeGlow, glowEdges = ctx.glowEdges, isSmall = ctx.isSmall;
  var BLUE = 0x3fa9ff, PURPLE = 0xa259ff, CYAN = 0x5ef2ff, GREEN = 0x5ef2a0;
  function V(x, y, z) { return new THREE.Vector3(x, y, z); }
  function lerp(a, b, k) { return a + (b - a) * k; }
  function clamp01(p) { return p < 0 ? 0 : p > 1 ? 1 : p; }

  /* ---------- Galaxy ---------- */
  var galaxy = new THREE.Group();
  var N = isSmall ? 4200 : 11000, ARMS = 4;
  var aR = new Float32Array(N), aA = new Float32Array(N), aY = new Float32Array(N),
      aRand = new Float32Array(N), aCol = new Float32Array(N * 3), pos = new Float32Array(N * 3);
  var cCore = new THREE.Color(0xffe6cc), cBlue = new THREE.Color(BLUE), cPurple = new THREE.Color(PURPLE),
      cPink = new THREE.Color(0xff8ad8), cc = new THREE.Color();
  function gauss() { return (Math.random() + Math.random() + Math.random() + Math.random() - 2) * 0.9; }
  for (var i = 0; i < N; i++) {
    var core = Math.random() < 0.2;
    var r = core ? Math.pow(Math.random(), 1.7) * 0.3 : 0.1 + Math.pow(Math.random(), 0.8) * 0.9;
    var arm = (i % ARMS) / ARMS * Math.PI * 2;
    var loose = !core && Math.random() < 0.22;
    aR[i] = r;
    aA[i] = core || loose ? Math.random() * Math.PI * 2
                          : arm + Math.log(r / 0.1) * 1.75 + gauss() * (0.3 + 0.12 / (r + 0.2));
    aY[i] = gauss() * (core ? 0.13 * (1 - r * 2.2) : 0.035);
    aRand[i] = Math.random();
    cc.copy(cBlue).lerp(cPurple, clamp01(r * 1.15 + gauss() * 0.35));
    if (!core && Math.random() < 0.05) cc.lerp(cPink, 0.8);
    cc.lerp(cCore, clamp01(1 - r / 0.34) * 0.95);
    if (Math.random() < 0.06) cc.lerp(new THREE.Color(0xffffff), 0.7);
    cc.toArray(aCol, i * 3);
  }
  var gGeo = new THREE.BufferGeometry();
  gGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  gGeo.setAttribute("aR", new THREE.BufferAttribute(aR, 1));
  gGeo.setAttribute("aA", new THREE.BufferAttribute(aA, 1));
  gGeo.setAttribute("aY", new THREE.BufferAttribute(aY, 1));
  gGeo.setAttribute("aRand", new THREE.BufferAttribute(aRand, 1));
  gGeo.setAttribute("aCol", new THREE.BufferAttribute(aCol, 3));
  var gMat = new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uOpen: { value: 0 }, uHover: { value: 0 }, uDot: { value: 1 }, uScale: { value: 400 } },
    vertexShader: [
      "uniform float uTime; uniform float uOpen; uniform float uHover; uniform float uScale; uniform float uDot;",
      "attribute float aR; attribute float aA; attribute float aY; attribute float aRand; attribute vec3 aCol;",
      "varying vec3 vCol; varying float vAlpha;",
      "void main() {",
      // the disc opens up into a wide ring around the 3D models
      "  float r = mix(aR, 1.9 + aR * 2.6, uOpen);",
      "  float a = aA - uTime * 0.16 + sin(uTime * 0.3 + aR * 5.0) * 0.05;",
      "  vec3 p = vec3(cos(a) * r, aY * (1.0 + uOpen * 1.5) * (1.0 + uHover * 0.8), sin(a) * r);",
      "  vec4 mv = modelViewMatrix * vec4(p, 1.0);",
      "  gl_Position = projectionMatrix * mv;",
      "  float tw = 0.75 + 0.25 * sin(uTime * 2.5 + aRand * 40.0);",
      "  float s = mix(0.018 * uDot, 0.034, uOpen) * (0.5 + pow(aRand, 4.0) * 2.4) * (1.0 + uHover * 0.12);",
      "  gl_PointSize = max(1.0, s * uScale / -mv.z * 2.0);",
      "  vCol = aCol;",
      "  vAlpha = tw * (0.62 + uHover * 0.25) * mix(smoothstep(0.0, 0.3, aR) * 0.72 + 0.28, 1.0, uOpen);",
      "}"
    ].join("\n"),
    fragmentShader: [
      "varying vec3 vCol; varying float vAlpha;",
      "void main() {",
      "  float d = length(gl_PointCoord - 0.5);",
      "  if (d > 0.5) discard;",
      "  gl_FragColor = vec4(vCol, smoothstep(0.5, 0.05, d) * vAlpha);",
      "}"
    ].join("\n"),
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending
  });
  var gPoints = new THREE.Points(gGeo, gMat);
  gPoints.frustumCulled = false;
  galaxy.add(gPoints);
  var haze = makeGlow(0x6a4cff, 2.5, 0.42), heart = makeGlow(0xffc58a, 0.7, 0.7);
  galaxy.add(haze, heart);
  var hit = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8), new THREE.MeshBasicMaterial({ visible: false }));
  hit.userData.section = "lab";
  galaxy.add(hit);
  galaxy.userData.base = V(-2, 3.8, -1);
  scene.add(galaxy);

  /* ---------- Stage: far to the left, away from the desk ---------- */
  var SPOT = V(-13, 6.2, -2);
  var stage = new THREE.Group();
  stage.position.copy(SPOT).add(V(0, 0.55, 0));
  stage.visible = false;
  scene.add(stage);

  var map = null, stores = null, which = "map";
  var open = 0, isOpen = false, rot = { x: 0, y: 0, gx: 0, gy: 0 }, idle = 0, zoom = 1, isPhone = false;
  var onSelect = function () {};

  /* =========================================================
     Automation map
     ========================================================= */
  var ICONS = {
    chart: function (g) {
      g.beginPath(); g.moveTo(-46, 40); g.lineTo(46, 40); g.moveTo(-46, 40); g.lineTo(-46, -40); g.stroke();
      g.beginPath(); g.moveTo(-34, 18); g.lineTo(-14, -6); g.lineTo(6, 8); g.lineTo(38, -30); g.stroke();
    },
    code: function (g) {
      g.beginPath(); g.moveTo(-22, -28); g.lineTo(-48, 0); g.lineTo(-22, 28);
      g.moveTo(22, -28); g.lineTo(48, 0); g.lineTo(22, 28); g.moveTo(9, -38); g.lineTo(-9, 38); g.stroke();
    },
    flow: function (g) {
      g.beginPath(); g.moveTo(-28, 0); g.lineTo(4, 0); g.moveTo(4, 0); g.lineTo(28, -26); g.moveTo(4, 0); g.lineTo(28, 26); g.stroke();
      [[-40, 0], [38, -30], [38, 30]].forEach(function (p) { g.beginPath(); g.arc(p[0], p[1], 11, 0, 7); g.stroke(); });
    },
    sheet: function (g) {
      g.strokeRect(-42, -36, 84, 72);
      g.beginPath(); g.moveTo(-42, -12); g.lineTo(42, -12); g.moveTo(-42, 12); g.lineTo(42, 12); g.moveTo(-12, -36); g.lineTo(-12, 36); g.stroke();
    },
    agent: function (g) {
      g.beginPath(); g.moveTo(0, -46); g.quadraticCurveTo(6, -6, 46, 0); g.quadraticCurveTo(6, 6, 0, 46);
      g.quadraticCurveTo(-6, 6, -46, 0); g.quadraticCurveTo(-6, -6, 0, -46); g.closePath(); g.stroke();
      g.beginPath(); g.arc(0, 0, 7, 0, 7); g.fill();
    },
    bell: function (g) {
      g.strokeRect(-25, -44, 50, 88);
      g.beginPath(); g.moveTo(-8, 33); g.lineTo(8, 33); g.stroke();
      g.beginPath(); g.moveTo(-13, -14); g.lineTo(13, -14); g.moveTo(-13, 2); g.lineTo(6, 2); g.stroke();
      g.beginPath(); g.arc(30, -40, 12, 0, 7); g.fill();
    }
  };
  // Order = the path of a product. "at" is the angle on the ring, null = centre
  var NODES = [
    { name: "Keepa",        icon: "chart", color: BLUE,     at: 166 },
    { name: "Script",       icon: "code",  color: 0x7d8bff, at: 236 },
    { name: "n8n",          icon: "flow",  color: PURPLE,   at: 304 },
    { name: "Google Sheet", icon: "sheet", color: GREEN,    at: 14 },
    { name: "AI agent",     icon: "agent", color: CYAN,     at: null },
    { name: "Telegram",     icon: "bell",  color: 0x8fd0ff, at: 90 }
  ];

  function cardTexture(node, no) {
    var c = document.createElement("canvas");
    c.width = 320; c.height = 300;
    var g = c.getContext("2d"), col = "#" + new THREE.Color(node.color).getHexString();
    g.beginPath();
    if (g.roundRect) g.roundRect(14, 14, 292, 272, 30); else g.rect(14, 14, 292, 272);
    var f = g.createLinearGradient(0, 0, 0, 300);
    f.addColorStop(0, "rgba(16,24,66,0.94)"); f.addColorStop(1, "rgba(9,11,32,0.94)");
    g.fillStyle = f; g.fill();
    g.lineWidth = 4; g.strokeStyle = col; g.shadowColor = col; g.shadowBlur = 16; g.stroke();
    g.save();
    g.translate(160, 112); g.scale(1.28, 1.28);
    g.lineWidth = 6.5; g.lineCap = g.lineJoin = "round"; g.fillStyle = col;
    ICONS[node.icon](g);
    g.restore();
    g.shadowBlur = 0;
    g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "middle";
    g.font = '700 42px "Segoe UI", system-ui, sans-serif';
    g.fillText(node.name, 160, 236, 268);
    g.font = '700 27px "Segoe UI", system-ui, sans-serif'; g.fillStyle = col;
    g.fillText(String(no), 48, 50);
    var t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  }

  function buildMap() {
    var root = new THREE.Group(), m = { root: root, nodes: [], hits: [], sel: -1, tour: null };
    var hexGeo = new THREE.CylinderGeometry(0.3, 0.36, 0.1, 6);
    var baseMat = new THREE.MeshStandardMaterial({ color: 0x1b2050, metalness: 0.5, roughness: 0.4, emissive: 0x0c1030, emissiveIntensity: 1 });
    NODES.forEach(function (n, i) {
      var o = new THREE.Group();
      o.add(new THREE.Mesh(hexGeo, baseMat), glowEdges(hexGeo, n.color, 0.95));
      var ring = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.012, 6, 36), new THREE.MeshBasicMaterial({ color: n.color }));
      ring.rotation.x = Math.PI / 2; ring.position.y = 0.06;
      var beam = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.17, 0.34, 24, 1, true), new THREE.MeshBasicMaterial({
        color: n.color, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
      beam.position.y = 0.23;
      var card = new THREE.Sprite(new THREE.SpriteMaterial({ map: cardTexture(n, i + 1), transparent: true, depthWrite: false }));
      card.renderOrder = 3;
      var glow = makeGlow(n.color, 1.25, 0.35);
      o.add(ring, beam, glow, card);
      var h = new THREE.Mesh(new THREE.BoxGeometry(0.78, 1.1, 0.78), new THREE.MeshBasicMaterial({ visible: false }));
      h.position.y = 0.45; h.userData.pick = i;
      o.add(h); m.hits.push(h);
      root.add(o);
      m.nodes.push({ def: n, obj: o, card: card, glow: glow, beam: beam, ring: ring, on: 0, bump: 0 });
    });
    // The agent in the middle is a glowing core
    var coreGeo = new THREE.IcosahedronGeometry(0.2, 1);
    m.core = new THREE.LineSegments(new THREE.WireframeGeometry(coreGeo), new THREE.LineBasicMaterial({ color: CYAN, transparent: true, opacity: 0.8 }));
    m.core.position.y = 0.27;
    m.nodes[4].obj.add(m.core);

    // Moving products: little glowing boxes
    var P = m.P = isSmall ? 16 : 26;
    m.boxes = new THREE.InstancedMesh(new THREE.BoxGeometry(0.085, 0.085, 0.085), new THREE.MeshBasicMaterial({ color: 0xffffff }), P + 1);
    m.boxes.frustumCulled = false;
    m.glowPos = new Float32Array((P + 1) * 3); m.glowCol = new Float32Array((P + 1) * 3);
    var gg = new THREE.BufferGeometry();
    gg.setAttribute("position", new THREE.BufferAttribute(m.glowPos, 3));
    gg.setAttribute("color", new THREE.BufferAttribute(m.glowCol, 3));
    m.glows = new THREE.Points(gg, new THREE.PointsMaterial({ map: ctx.glowTexture, size: 0.42, vertexColors: true,
      transparent: true, opacity: 0.75, blending: THREE.AdditiveBlending, depthWrite: false }));
    m.glows.frustumCulled = false;
    root.add(m.boxes, m.glows);
    m.items = [];
    for (var k = 0; k < P; k++) { m.items.push({}); respawn(m.items[k], true); }
    m.lines = new THREE.Group();
    root.add(m.lines);
    placeMap(m);
    return m;
  }

  // Most products are filtered out early; only a few reach the sheet
  function respawn(it, first) {
    var f = Math.random();
    it.drop = f < 0.5 ? 1 : f < 0.72 ? 2 : 9;
    it.u = first ? Math.random() * 5 : -Math.random() * 1.6;
    if (first && it.u > it.drop) it.u = Math.random() * it.drop;
    it.fall = 0;
    it.side = Math.random() * 6.28;
  }

  function placeMap(m) {
    var rx = isPhone ? 1.3 : 1.95, rz = isPhone ? 1.45 : 1.6, cs = isPhone ? 0.8 : 0.68;
    m.nodes.forEach(function (n, i) {
      if (n.def.at === null) n.obj.position.set(0, 0.1, 0);
      else {
        var a = n.def.at * Math.PI / 180;
        n.obj.position.set(Math.cos(a) * rx, i === 5 ? 0.35 : 0, -Math.sin(a) * rz);   // the last one stands higher, at the back
      }
      n.cardSize = cs * (n.def.at === null ? 1.08 : 1);
      n.card.position.y = 0.42 + cs * 0.45;
    });
    while (m.lines.children.length) { var o = m.lines.children[0]; o.geometry.dispose(); m.lines.remove(o); }
    m.path = [];
    for (var i = 0; i < 5; i++) {
      var a0 = m.nodes[i].obj.position, b0 = m.nodes[i + 1].obj.position;
      var mid = a0.clone().add(b0).multiplyScalar(0.5);
      if (i < 3) mid.multiplyScalar(1.28);     // follow the ring
      mid.y = 0.55;
      var curve = new THREE.QuadraticBezierCurve3(a0.clone().add(V(0, 0.12, 0)), mid, b0.clone().add(V(0, 0.12, 0)));
      m.path.push(curve);
      m.lines.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 28, 0.011, 6), new THREE.MeshBasicMaterial({
        color: NODES[i + 1].color, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false })));
    }
    // Thin lines: the agent watches every stage
    m.watch = [];
    for (var j = 0; j < 4; j++) {
      var l = new THREE.Line(new THREE.BufferGeometry().setFromPoints([V(0, 0.38, 0), m.nodes[j].obj.position.clone().add(V(0, 0.08, 0))]),
        new THREE.LineBasicMaterial({ color: CYAN, transparent: true, opacity: 0.12, blending: THREE.AdditiveBlending, depthWrite: false }));
      m.lines.add(l); m.watch.push(l);
    }
  }

  var tmp = V(0, 0, 0), dummy = new THREE.Object3D(), col = new THREE.Color();
  var cIn = new THREE.Color(0x6fc0ff), cOut = new THREE.Color(0xff5c7c), cGood = new THREE.Color(GREEN), cTour = new THREE.Color(0xffd66b);

  function putBox(m, i, p, size, color, spin) {
    dummy.position.copy(p); dummy.scale.setScalar(Math.max(0.0001, size)); dummy.rotation.set(spin, spin * 1.3, 0);
    dummy.updateMatrix(); m.boxes.setMatrixAt(i, dummy.matrix); m.boxes.setColorAt(i, color);
    var j = i * 3, k = size > 0.05 ? Math.min(1, size) : 0;
    m.glowPos[j] = p.x; m.glowPos[j + 1] = p.y; m.glowPos[j + 2] = p.z;
    m.glowCol[j] = color.r * k; m.glowCol[j + 1] = color.g * k; m.glowCol[j + 2] = color.b * k;
  }

  function updateMap(m, dt, t) {
    var touring = !!m.tour, sp = dt * ctx.motion;
    m.items.forEach(function (it, i) {
      if (!it.fall) {
        it.u += sp * 0.42;
        if (it.u >= it.drop) { it.u = it.drop; it.fall = 0.001; m.nodes[it.drop].bump = 1; }
        if (it.u >= 5) { m.nodes[5].bump = 1; respawn(it); }
      }
      var size = touring ? 0.45 : 0.85;
      if (it.u < 0) { putBox(m, i, tmp.set(0, -9, 0), 0, cIn, 0); return; }
      var seg = Math.min(4, Math.floor(it.u)), f = it.u - seg;
      if (it.fall) {                                  // filtered out: turns red and falls away
        it.fall += sp * 1.1;
        var n = m.nodes[it.drop].obj.position;
        tmp.copy(n).add(V(Math.cos(it.side) * it.fall * 0.5, 0.15 + it.fall * 0.35 - it.fall * it.fall * 1.5, Math.sin(it.side) * it.fall * 0.5));
        putBox(m, i, tmp, size * (1 - it.fall), cOut, t * 3 + i);
        if (it.fall >= 1) respawn(it);
        return;
      }
      m.path[seg].getPoint(f * f * (3 - 2 * f), tmp);
      col.copy(it.u < 2 ? cIn : cGood);
      if (it.u >= 1.6 && it.u < 2) col.lerp(cGood, (it.u - 1.6) / 0.4);
      putBox(m, i, tmp, size * clamp01(it.u * 6), col, t * 1.5 + i);
    });

    // "Follow one product": one gold box goes through every step
    if (touring) {
      var T = m.tour;
      T.time += dt;
      if (T.moving) {
        var q = clamp01(T.time / 1.3);
        m.path[T.at].getPoint(q * q * (3 - 2 * q), tmp);
        putBox(m, m.P, tmp, 1.7, cTour, t * 2);
        if (q >= 1) { T.at++; T.moving = false; T.time = 0; m.nodes[T.at].bump = 1; select(T.at, true); }
      } else {
        tmp.copy(m.nodes[T.at].obj.position); tmp.y += 0.2 + Math.sin(t * 4) * 0.03;
        putBox(m, m.P, tmp, 1.7, cTour, t * 2);
        if (T.time > 2.9) {
          if (T.at >= 5) { m.tour = null; onSelect({ tour: "end" }); }
          else { T.moving = true; T.time = 0; }
        }
      }
    } else putBox(m, m.P, tmp.set(0, -9, 0), 0, cTour, 0);

    m.boxes.instanceMatrix.needsUpdate = true;
    m.boxes.instanceColor.needsUpdate = true;
    m.glows.geometry.attributes.position.needsUpdate = true;
    m.glows.geometry.attributes.color.needsUpdate = true;

    m.nodes.forEach(function (n, i) {
      var on = m.sel === i;
      n.on = lerp(n.on, on ? 1 : 0, Math.min(1, dt * 7));
      n.bump = Math.max(0, n.bump - dt * 3);
      var s = n.cardSize * (1 + n.on * 0.24 + n.bump * 0.05);
      n.card.scale.set(s, s * 300 / 320, 1);
      n.card.material.opacity = m.sel >= 0 ? 0.62 + n.on * 0.38 : 0.97;
      n.card.renderOrder = on ? 5 : 3;
      n.glow.material.opacity = 0.28 + n.on * 0.6 + n.bump * 0.3;
      n.beam.material.opacity = 0.14 + n.on * 0.3 + n.bump * 0.15;
      n.ring.scale.setScalar(1 + n.bump * 0.35 + n.on * 0.15);
    });
    m.core.rotation.set(t * 0.5, t * 0.8, 0);
    m.watch.forEach(function (l, i) {
      var wave = Math.max(0, Math.sin(t * 1.3 - i * 1.5));
      l.material.opacity = 0.07 + Math.pow(wave, 6) * 0.6 + m.nodes[4].on * 0.2;
    });
  }

  /* =========================================================
     Shopify stores: four real homepages on a ring. The ring rests
     on one store, then turns to the next one.
     ========================================================= */
  // Same order as the list in index.html
  var STORES = [
    { name: "VapeLyf", pic: "shop-2.jpg" },
    { name: "Baby Needs Covered", pic: "shop-3.jpg" },
    { name: "Edens Motions", pic: "shop-4.jpg" },
    { name: "Chic Beauty Depot", pic: "shop-1.jpg" }
  ];
  var QUARTER = Math.PI / 2, REST = 4.5;
  function wrap(a) { return Math.atan2(Math.sin(a), Math.cos(a)); }

  function nameTexture(text) {
    var c = document.createElement("canvas"); c.width = 640; c.height = 90;
    var g = c.getContext("2d");
    g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "middle";
    g.shadowColor = "#a259ff"; g.shadowBlur = 16;
    g.font = '700 50px "Segoe UI", system-ui, sans-serif';
    g.fillText(text, 320, 47, 610);
    var t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    return t;
  }

  function buildStores() {
    var root = new THREE.Group(), p = { root: root, hits: [], cards: [], sel: -1 };
    var W = 2.1, H = W * 602 / 1280, loader = new THREE.TextureLoader();
    STORES.forEach(function (st, i) {
      var g = new THREE.Group(); root.add(g);
      var tex = loader.load("images/" + st.pic);
      tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
      var page = new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshBasicMaterial({ map: tex, transparent: true }));
      page.position.z = 0.032; page.userData.pick = i; g.add(page);
      var box = new THREE.BoxGeometry(W + 0.07, H + 0.07, 0.06);
      g.add(new THREE.Mesh(box, new THREE.MeshBasicMaterial({ color: 0x0b0e2a })));
      var rim = glowEdges(box, i % 2 ? CYAN : PURPLE, 0.9); g.add(rim);
      var tag = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 0.239), new THREE.MeshBasicMaterial({ map: nameTexture(st.name), transparent: true, depthWrite: false }));
      tag.position.set(0, -H / 2 - 0.2, 0.05); g.add(tag);
      p.hits.push(page);
      p.cards.push({ g: g, page: page, rim: rim, tag: tag });
    });
    var stand = new THREE.Group(); stand.position.y = -0.62; root.add(stand);
    [[1.4, 0.011, CYAN], [1.12, 0.008, PURPLE], [0.72, 0.008, CYAN]].forEach(function (r) {
      var o = new THREE.Mesh(new THREE.TorusGeometry(r[0], r[1], 6, 90), new THREE.MeshBasicMaterial({ color: r[2] })); o.rotation.x = QUARTER; stand.add(o);
    });
    var under = makeGlow(0x5a7cff, 3.2, 0.35); under.scale.y = 0.9; stand.add(under);
    p.stand = stand;
    return p;
  }

  function updateStores(p, dt, t) {
    var R = isPhone ? 1.05 : 1.45;
    p.cards.forEach(function (c, i) {
      var a = i * QUARTER + rot.y, front = Math.max(0, Math.cos(a));
      c.g.position.set(Math.sin(a) * R, 0.34 + Math.sin(t * 0.9 + i) * 0.02, Math.cos(a) * R - R * 0.6);
      c.g.rotation.y = wrap(a) * 0.5;
      var near = 0.3 + 0.7 * front * front;
      c.page.material.color.setScalar(near * 0.92);
      c.rim.material.opacity = 0.35 + 0.65 * front;
      c.tag.material.opacity = clamp01((front - 0.75) * 5);
      c.page.userData.off = front < 0.05 && Math.cos(a) < -0.5;     // the one at the back can't be clicked
    });
    p.stand.children[1].scale.setScalar(1 + Math.sin(t * 1.6) * 0.04);
  }

  /* =========================================================
     Used by script.js
     ========================================================= */
  function ensure() {
    if (!map) { map = buildMap(); stage.add(map.root); }
    if (!stores) { stores = buildStores(); stores.root.visible = false; stage.add(stores.root); }
  }
  function home() {
    rot.gy = 0; rot.gx = 0; zoom = 1; idle = 0;
  }
  // Changing project: the old model flies off, the galaxy spins, the new one comes in
  var ghost = null, enter = 1, enterDir = 1, spun = 0;
  function endGhost() {
    if (!ghost) return;
    ghost.obj.visible = false; ghost.obj.position.y = 0; ghost.obj.scale.setScalar(1);
    ghost = null;
  }
  function rootOf(name) { return name === "map" ? map.root : stores.root; }
  function show(name, dir) {
    ensure();
    endGhost();
    if (dir && name !== which) { ghost = { obj: rootOf(which), k: 1, dir: dir }; enter = 0; enterDir = dir; }
    which = name;
    map.root.visible = stores.root.visible = false;
    rootOf(name).visible = true;
    if (ghost) ghost.obj.visible = true;
    stopTour();
    map.sel = stores.sel = -1;
    home();
    rot.y = rot.gy - 0.9; rot.x = 0;
  }
  function select(i, fromTour) {
    if (which === "map") {
      if (!fromTour) stopTour();
      map.sel = i;
    } else {
      stores.sel = i;
      if (i >= 0) { rot.gy += wrap(-i * QUARTER - rot.gy); rot.gx = 0; idle = -6; }     // the short way round
    }
    onSelect({ which: which, index: i });
  }
  function stopTour() { if (map && map.tour) { map.tour = null; onSelect({ tour: "end" }); } }

  return {
    galaxy: galaxy, hit: hit, spot: SPOT,
    look: SPOT.clone().add(V(0, 0.78, 0)),
    prepare: function () {
      if (map) return;
      ensure();
      stage.visible = stores.root.visible = true;        // compile now, so opening it later is smooth
      renderer.compile(scene, ctx.camera);
      stage.visible = false; stores.root.visible = false;
    },
    setPhone: function (v) { if (v !== isPhone) { isPhone = v; if (map) placeMap(map); } },
    setScale: function (v) { gMat.uniforms.uScale.value = v; },
    onSelect: function (f) { onSelect = f; },
    show: show, select: select,
    current: function () { return which; },
    startTour: function () { show("map"); map.tour = { at: 0, moving: false, time: 0 }; select(0, true); onSelect({ tour: "start" }); },
    stopTour: stopTour,
    touring: function () { return !!(map && map.tour); },
    turn: function (dx, dy) { rot.gy += dx; rot.y += dx; rot.gx = Math.max(-0.7, Math.min(0.8, rot.gx + dy)); idle = -3; },
    zoomBy: function (f) { zoom = Math.max(0.55, Math.min(1.5, zoom * f)); idle = Math.min(idle, -2); },
    // How far the camera should be so the model fits the free part of the screen
    distance: function (fovDeg, H, freeW, freeH) {
      var k = H / (2 * Math.tan(fovDeg * Math.PI / 360));
      var need = which === "map" ? (isPhone ? [3.5, 3.4] : [4.9, 3.5]) : (isPhone ? [2.5, 2.5] : [4.1, 2.9]);
      return Math.max(need[0] * k / freeW, need[1] * k / freeH) * zoom;
    },
    pick: function (raycaster) {
      var list = which === "map" ? map.hits : stores.hits;
      var h = raycaster.intersectObjects(list, false).filter(function (x) { return !x.object.userData.off; });
      return h.length && enter > 0.6 ? h[0].object.userData.pick : -1;
    },
    update: function (dt, t, opened, hover) {
      isOpen = opened;
      open = lerp(open, opened ? 1 : 0, Math.min(1, dt * 2.6));
      if (!opened && open < 0.002) open = 0;
      var u = gMat.uniforms, base = galaxy.userData.base, e = open * open * (3 - 2 * open);
      u.uDot.value = Math.max(0.9, Math.min(2.4, (galaxy.userData.baseScale || 1) / 0.62)); u.uTime.value = t + spun; u.uOpen.value = e;
      u.uHover.value = lerp(u.uHover.value, hover && !opened ? 1 : 0, Math.min(1, dt * 6));
      galaxy.position.set(lerp(base.x, SPOT.x, e), lerp(base.y + Math.sin(t * 0.7) * 0.05, SPOT.y, e), lerp(base.z, SPOT.z, e));
      galaxy.rotation.set(lerp(0.72, 0.03, e), 0, lerp(-0.32, 0, e));
      galaxy.scale.setScalar(lerp((galaxy.userData.baseScale || 1) * (1 + u.uHover.value * 0.1), 1, e));
      haze.material.opacity = (0.42 + u.uHover.value * 0.3) * (1 - e);
      heart.material.opacity = (0.7 + u.uHover.value * 0.1) * (1 - e);
      hit.visible = !opened;
      stage.visible = open > 0.25 && !!map;
      if (!stage.visible) { endGhost(); enter = 1; return; }
      if (ghost) {
        ghost.k -= dt * 3.2;
        if (ghost.k <= 0) endGhost();
        else { ghost.obj.position.y = (1 - ghost.k) * 2.4 * ghost.dir; ghost.obj.scale.setScalar(Math.max(0.001, ghost.k)); }
      }
      enter = Math.min(1, enter + dt * 1.5);
      var en = 1 - Math.pow(1 - enter, 3), now = rootOf(which);
      spun += (1 - en) * dt * 9 * enterDir;
      now.position.y = (1 - en) * -2.2 * enterDir;
      now.scale.setScalar(0.25 + 0.75 * en);
      stage.scale.setScalar(Math.max(0.001, clamp01((open - 0.25) / 0.7)));
      idle += dt;
      if (which === "map") { if (idle > 0) rot.gy += dt * ctx.motion * Math.cos(t * 0.4) * 0.09; }      // the map sways
      else if (idle > 0) {                          // the stores rest facing you, then turn to the next one
        if (idle > REST && ctx.motion) { idle = 0.001; rot.gy -= QUARTER; if (stores.sel >= 0) select(-1); }
        rot.gy = lerp(rot.gy, Math.round(rot.gy / QUARTER) * QUARTER, Math.min(1, dt * 5));
        rot.gx = lerp(rot.gx, 0, Math.min(1, dt * 2));
      }
      rot.y = lerp(rot.y, rot.gy, Math.min(1, dt * 4)); rot.x = lerp(rot.x, rot.gx, Math.min(1, dt * 5));
      var m = which === "map" ? map.root : stores.root;
      m.rotation.set(rot.x * 0.6, which === "map" ? rot.y : 0, 0);
      if (which === "map") updateMap(map, dt, t); else updateStores(stores, dt, t);
    }
  };
};
