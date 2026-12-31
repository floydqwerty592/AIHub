/* =========================================================
   Floyd's 3D Portfolio
   Plain script, no build step. Uses Three JS from the CDN.
   ========================================================= */

(function () {
  "use strict";

  /* ---------- Basic settings ---------- */
  var isSmall = window.matchMedia("(max-width: 760px)").matches ||
                window.matchMedia("(pointer: coarse)").matches;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var motion = reduceMotion ? 0.3 : 1;

  /* =========================================================
     1. Panels and menu (work even if 3D fails to load)
     ========================================================= */
  var panel = document.getElementById("panel");
  var holoWrap = document.getElementById("holo");

  // Small light particles rising around the hologram
  (function () {
    var box = document.getElementById("holo-particles");
    var count = window.matchMedia("(max-width: 760px)").matches ? 10 : 18;
    for (var i = 0; i < count; i++) {
      var d = document.createElement("span");
      d.className = "holo-dot";
      d.style.setProperty("--x", (Math.random() * 100).toFixed(1) + "%");
      d.style.setProperty("--s", (2 + Math.random() * 3).toFixed(1) + "px");
      d.style.setProperty("--d", (3 + Math.random() * 4).toFixed(2) + "s");
      d.style.setProperty("--delay", (-Math.random() * 6).toFixed(2) + "s");
      d.style.setProperty("--h", (45 + Math.random() * 50).toFixed(0) + "%");
      box.appendChild(d);
    }
  })();
  var panelClose = document.getElementById("panel-close");
  var hero = document.getElementById("hero");
  var loader = document.getElementById("loader");
  var sections = document.querySelectorAll(".section");
  var menuButtons = document.querySelectorAll(".menu button");
  var currentSection = null;
  // Where each section's hologram shows up (anything not listed: right side)
  var labWanted = "map";      // which 3D Lab sample opens first
  var PANEL_POS = { about: "left", ecommerce: "left", contact: "bottom" };

  // These get filled in by the 3D part (if it loads)
  var onOpen = function () {};
  var onClose = function () {};

  function openSection(name) {
    stopTalk();
    closeChat();
    currentSection = name;
    sections.forEach(function (s) {
      s.classList.toggle("show", s.dataset.section === name);
    });
    menuButtons.forEach(function (b) {
      b.classList.toggle("active", b.dataset.section === name);
    });
    // replay the projection when switching from one section to another
    if (holoWrap.classList.contains("open")) {
      holoWrap.classList.remove("open");
      void holoWrap.offsetWidth;
    }
    holoWrap.classList.toggle("wide", name === "projects");
    holoWrap.classList.toggle("lab", name === "lab");
    holoWrap.dataset.pos = PANEL_POS[name] || "right";
    holoWrap.classList.add("open");
    holoWrap.setAttribute("aria-hidden", "false");
    panel.classList.add("open");
    if (name === "va") playVa(); else stopVaVoice();
    panel.setAttribute("aria-hidden", "false");
    panel.scrollTop = 0;
    hero.classList.add("hide");
    onOpen(name);
  }

  function closePanel() {
    if (!currentSection) return;
    currentSection = null;
    stopVaVoice();
    panel.classList.remove("open");
    panel.setAttribute("aria-hidden", "true");
    holoWrap.classList.remove("open");
    holoWrap.setAttribute("aria-hidden", "true");
    menuButtons.forEach(function (b) { b.classList.remove("active"); });
    hero.classList.remove("hide");
    onClose();
  }

  menuButtons.forEach(function (b) {
    b.addEventListener("click", function () { openSection(b.dataset.section); });
  });
  document.querySelector("[data-home]").addEventListener("click", function (e) {
    e.preventDefault();
    stopTalk();
    closeChat();
    closePanel();
  });
  document.querySelector("[data-hire]").addEventListener("click", function () { openSection("contact"); });
  // One press: Friday takes the visitor through the whole portfolio, first to last
  document.querySelector("[data-tour]").addEventListener("click", function () {
    stopTalk();
    getAudioCtx().resume();
    if (!story.on) storyButton.click();           // the tour needs his voice
    if (!tourStart("all")) openSection("projects");
  });
  panelClose.addEventListener("click", closePanel);

  // Picture zoom
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = lightbox.querySelector("img");
  function openZoom(img) {
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  }
  function closeZoom() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
  }
  // The run on the middle monitor, opened big. "from" = where it grows out of, in pixels {x, y, w}
  var runBox = document.getElementById("run-video");
  var runBig = runBox.querySelector("video");
  function runOpen() { return runBox.classList.contains("open"); }
  // Videos the player can show. "voice" = plays with sound
  var DEMOS = {
    run: { src: "images/sourcing-demo.mp4?v=1", poster: "images/sourcing-demo.jpg", name: "The sourcing system running" },
    lead: { src: "images/lead-agent.mp4?v=1", poster: "images/lead-agent.jpg", name: "AI Lead Qualification Agent demo", voice: true }
  };
  function openRun(from, which) {
    var demo = DEMOS[which] || DEMOS.run;
    var frame = runBox.querySelector(".run-frame");
    runBig.poster = demo.poster;
    if (runBig.getAttribute("src") !== demo.src) runBig.src = demo.src;
    runBig.muted = !demo.voice;
    runBox.setAttribute("aria-label", demo.name);
    if (demo.voice) stopTalk();
    runBox.style.setProperty("--fx", (from ? from.x - window.innerWidth / 2 : 0) + "px");
    runBox.style.setProperty("--fy", (from ? from.y - window.innerHeight / 2 : 0) + "px");
    runBox.style.setProperty("--fs", from ? Math.max(0.05, from.w / frame.offsetWidth) : 0.6);
    void frame.offsetWidth;
    runBox.classList.add("open");
    runBox.setAttribute("aria-hidden", "false");
    try { runBig.currentTime = 0; } catch (err) { /* not loaded yet */ }
    var p = runBig.play();
    if (p && p.catch) p.catch(function () { /* the play button is there */ });
    runBox.querySelector(".lightbox-close").focus({ preventScroll: true });
  }
  function closeRun() {
    runBox.classList.remove("open");
    runBox.setAttribute("aria-hidden", "true");
    runBig.pause();
    onRunClose();
  }
  var onRunClose = function () {};
  runBox.addEventListener("click", function (e) { if (e.target !== runBig) closeRun(); });
  document.querySelectorAll("[data-demo]").forEach(function (b) {
    b.addEventListener("click", function () {
      var r = b.getBoundingClientRect();
      openRun({ x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width }, b.getAttribute("data-demo"));
    });
  });
  document.querySelectorAll(".zoomable").forEach(function (img) {
    img.addEventListener("click", function () { openZoom(img); });
  });
  lightbox.addEventListener("click", closeZoom);

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (runOpen()) closeRun();
    else if (lightbox.classList.contains("open")) closeZoom();
    else if (talking) stopTalk();
    else if (chatting) closeChat();
    else closePanel();
  });

  // Hide any picture that is missing, so no broken boxes show
  function hideMissing(img) {
    var slot = img.closest(".store-slot");
    if (slot) { slot.classList.add("empty"); img.style.display = "none"; return; }
    img.style.display = "none";
    var gallery = img.closest(".gallery");
    if (gallery && !Array.prototype.some.call(gallery.querySelectorAll("img"), function (i) {
      return i.style.display !== "none";
    })) {
      gallery.style.display = "none";
      var title = gallery.previousElementSibling;
      if (title && title.classList.contains("table-title")) title.style.display = "none";
    }
  }
  document.querySelectorAll(".panel img").forEach(function (img) {
    img.addEventListener("error", function () { hideMissing(img); });
    if (img.complete && img.naturalWidth === 0 && img.getAttribute("src")) hideMissing(img);
  });

  /* =========================================================
      2. Talking AI orb
     Plays images/intro.mp3 if that file exists,
     otherwise reads the script with the browser's own voice.
     ========================================================= */
  var INTRO = "Hi there, I'm Floyd's AI assistant. Let me introduce him. " +
    "Floyd is an E-commerce and AI Automation Specialist from Bataan, Philippines. " +
    "He's been working online since 2016, and since 2022 he's been finding profitable products for Amazon sellers in the US and UK. " +
    "He builds Shopify stores, and he creates AI systems that source products, track leads, and handle the busywork while he sleeps. " +
    "Click around to see his work, or reach out through Contact. He'd love to hear from you.";
  var talkLines = INTRO.match(/[^.!?]+[.!?]+/g).map(function (s) { return s.trim(); });

  var talkBox = document.getElementById("talk");
  var subtitle = document.getElementById("subtitle");
  var talkStopBtn = document.getElementById("talk-stop");
  var talking = false;
  var talkKick = 0;           // short "bump" for the orb pulse, set on each word
  var talkRun = 0;            // changes every start/stop, so old callbacks are ignored
  var hideTimer = null;
  var onTalkStart = function () {};
  var onTalkEnd = function () {};

  // Your own voice file (optional): images/intro.mp3
  var introAudio = null;
  var audioOk = false;
  try {
    introAudio = new Audio();
    introAudio.preload = "auto";
    introAudio.addEventListener("loadedmetadata", function () {
      audioOk = isFinite(introAudio.duration) && introAudio.duration > 0;
    });
    introAudio.addEventListener("error", function () { audioOk = false; });
    introAudio.src = "images/intro.mp3?v=2";
  } catch (err) { introAudio = null; }

  // Browser voice: pick a natural-sounding English voice if there is one
  var hasSpeech = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  var voice = null;
  function pickVoice() {
    if (!hasSpeech) return;
    var all = window.speechSynthesis.getVoices();
    if (!all.length) return;
    var en = all.filter(function (v) { return /^en([-_]|$)/i.test(v.lang); });
    var wanted = [/natural/i, /google us english/i, /aria|jenny|guy|ava|andrew|emma|brian/i,
                  /google uk english/i, /samantha|daniel|karen|moira/i, /zira|david|mark/i];
    for (var i = 0; i < wanted.length; i++) {
      for (var j = 0; j < en.length; j++) {
        if (wanted[i].test(en[j].name)) { voice = en[j]; return; }
      }
    }
    voice = en.filter(function (v) { return v.lang === "en-US"; })[0] || en[0] || all[0];
  }
  if (hasSpeech) {
    pickVoice();
    if (window.speechSynthesis.addEventListener) {
      window.speechSynthesis.addEventListener("voiceschanged", pickVoice);
    }
  }

  function setSubtitle(text) { subtitle.textContent = text; }

  function startTalk() {
    if (talking) return;
    closePanel();
    closeChat();
    talking = true;
    talkRun++;
    clearTimeout(hideTimer);
    setSubtitle(talkLines[0]);
    talkBox.classList.add("show");
    talkBox.setAttribute("aria-hidden", "false");
    hero.classList.add("hide");
    onTalkStart();
    // with a voice there is no text on the screen, only the Skip button
    talkBox.classList.toggle("quiet", !!(introAudio && audioOk) || hasSpeech);
    if (introAudio && audioOk) playAudio(talkRun);
    else if (hasSpeech) speakLine(0, talkRun);
    else timedLine(0, talkRun);
  }

  function stopTalk() {
    if (!talking) return;
    talking = false;
    talkRun++;
    if (hasSpeech) window.speechSynthesis.cancel();
    if (introAudio) { introAudio.pause(); }
    talkBox.classList.remove("show");
    talkBox.setAttribute("aria-hidden", "true");
    if (!currentSection && !chatting) hero.classList.remove("hide");
    onTalkEnd();
  }

  function finishTalk(run) {
    if (run !== talkRun) return;
    hideTimer = setTimeout(function () { stopTalk(); openChat(); }, 700);
  }

  // Read one sentence at a time with the browser voice (keeps subtitles in step)
  function speakLine(i, run) {
    if (run !== talkRun) return;
    if (i >= talkLines.length) { finishTalk(run); return; }
    setSubtitle(talkLines[i]);
    var u = new SpeechSynthesisUtterance(talkLines[i]);
    if (voice) { u.voice = voice; u.lang = voice.lang; } else { u.lang = "en-US"; }
    u.rate = 1;
    u.pitch = 1;
    var moved = false;
    var started = false;
    function next() {
      if (moved) return;
      moved = true;
      if (!started) {
        // The voice did not work on this computer: show subtitles at reading speed instead
        hasSpeech = false;
        timedLine(i, run);
        return;
      }
      speakLine(i + 1, run);
    }
    u.onstart = function () { started = true; talkKick = 1; };
    u.onboundary = function () { started = true; talkKick = 1; };
    u.onend = next;
    u.onerror = function () { if (run === talkRun) next(); };
    speakLine.current = u;   // keep a reference so the browser doesn't drop it
    window.speechSynthesis.speak(u);
    // Safety net: if the browser never finishes the line, move on anyway
    var guess = 1200 + talkLines[i].length * 85;
    (function check() {
      setTimeout(function () {
        if (moved || run !== talkRun) return;
        if (window.speechSynthesis.speaking || window.speechSynthesis.pending) { check(); return; }
        if (!started) window.speechSynthesis.cancel();
        next();
      }, guess);
    })();
  }

  // Subtitles only (no voice available)
  function timedLine(i, run) {
    if (run !== talkRun) return;
    if (i >= talkLines.length) { finishTalk(run); return; }
    talkBox.classList.remove("quiet");
    setSubtitle(talkLines[i]);
    setTimeout(function () { timedLine(i + 1, run); }, 900 + talkLines[i].length * 65);
  }

  // Your own voice file: subtitles follow the audio
  var lineStarts = (function () {
    var total = talkLines.join(" ").length, sum = 0;
    return talkLines.map(function (l) { var s = sum / total; sum += l.length + 1; return s; });
  })();
  function playAudio(run) {
    setupFridayListener();
    if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
    introAudio.currentTime = 0;
    introAudio.ontimeupdate = function () {
      if (run !== talkRun || !introAudio.duration) return;
      var f = introAudio.currentTime / introAudio.duration, idx = 0;
      for (var i = 0; i < lineStarts.length; i++) if (f >= lineStarts[i]) idx = i;
      setSubtitle(talkLines[idx]);
    };
    introAudio.onended = function () { finishTalk(run); };
    var p = introAudio.play();
    if (p && p.catch) {
      p.catch(function () {
        audioOk = false;
        if (run !== talkRun) return;
        if (hasSpeech) speakLine(0, run); else timedLine(0, run);
      });
    }
  }

  // "Skip intro" goes straight to the questions
  talkStopBtn.addEventListener("click", function () { stopTalk(); openChat(); });

  /* =========================================================
     2b. Talk to Friday (opens after the introduction)
     Voice first: click the orb, ask out loud, and Friday answers out
     loud while the orb moves. No text on the screen in this mode.
     "Type instead" opens the box with the text (also used when the
     browser has no microphone support).

     FRIDAY_URL is the address of the small server that holds the AI
     and the voice (friday-worker.js on Cloudflare). While it is empty, or if the
     server is down, Friday uses the ready-made answers below.
     No keys or passwords belong in this file.
     ========================================================= */
  var FRIDAY_URL = "https://fridayorb.davinsonjoyboy.workers.dev";
  if (FRIDAY_URL) document.getElementById("chat-note").textContent =
    "Friday is an AI and can get things wrong. For anything important, email Floyd.";

  var ANSWERS = [
    { k: /\b(hi|hello|hey|good (morning|afternoon|evening)|kumusta|kamusta)\b/i, w: 1,
      a: "Hello! I'm Friday, Floyd's assistant. Ask me about his Amazon work, his Shopify stores, his AI automations, or how to hire him." },
    { k: /\b(who|what) are you\b|are you (a |an )?(real|human|robot|bot|ai)|your name|friday/i, w: 4,
      a: "I'm Friday, the automated assistant on Floyd's website. I'm not a person. I'm here to tell you about his work and point you to the right place." },
    { k: /who is (floyd|he)|about (floyd|him)|tell me about|introduce|background/i, w: 1, s: "about",
      a: "Floyd is an E-commerce and AI Automation Specialist from Bataan, Philippines. He's worked online since 2016 with clients from the US and UK, and since 2022 he's focused on Amazon product research." },
    { k: /experience|how long|how many years|history|career|worked before|previous/i, w: 3, s: "about",
      a: "Floyd started online in 2016 as an English teacher. Around 2020 he was a real estate virtual assistant, then a market data researcher. Since 2022 he's done Amazon product research, plus Shopify builds and AI automation." },
    { k: /amazon|arbitrage|sourc|product research|wholesale|keepa|profitable|fba/i, w: 3, s: "ecommerce",
      a: "Floyd finds profitable products for Amazon sellers in the US and UK. He does online arbitrage, wholesale, and Amazon-to-Amazon flips, and he checks sales, fees, Buy Box and competition in Keepa before a product goes on the list." },
    { k: /a2a|flip/i, w: 5, s: "projects",
      a: "A2A means Amazon-to-Amazon. Floyd built a daily scanner with Claude that reads live prices and seller data, finds products that dipped, and logs the good flips to a sheet." },
    { k: /shopify|store|website|web ?design|ecommerce|e-commerce/i, w: 3, s: "stores",
      a: "Floyd builds full Shopify stores: products, collections, design, menus, shipping and policies. You can see VapeLyf, Baby Needs Covered and Edens Motions in Sample Stores." },
    { k: /\bai\b|automat|agent|claude|chatgpt|workflow|bot|dashboard/i, w: 3, s: "ai",
      a: "Floyd builds automations that run on their own: sourcing bots, scheduled AI agents, dashboards and spreadsheet automations. He uses Claude and ChatGPT every day, and he checks the output before it goes live." },
    { k: /\b3-?d\b|\blab\b|galaxy|viewer|n8n|telegram|automation map/i, w: 5, s: "lab",
      a: "That's in the 3D Lab. There's a map of how Floyd's sourcing system runs, from Keepa to a Telegram alert, and the Shopify stores he worked on, turning on a ring." },
    { k: /command cent|stock check|restock|out of stock/i, w: 6, s: "ecommerce",
      a: "The Amazon Command Center is an app Floyd built for his daily work. One button opens every sold-out product at its shop, reads the stock and the price, and lists only what's worth buying again." },
    { k: /project|portfolio|built|build|sample|show me|see (his|your) work|proof|result/i, w: 2, s: "projects",
      a: "His main project is an online arbitrage sourcing system built with Claude. It has reviewed over 43,000 deals in one scan and covers more than 330 suppliers. He also built an A2A flip scanner and an hourly AI run agent." },
    { k: /virtual assistant|\bva\b|admin|customer (service|support)|cold call|data entry|canva/i, w: 4, s: "va",
      a: "As a virtual assistant, Floyd handles product listing, spreadsheets, orders and refunds, customer service, supplier messages, lead collection, cold calling and simple Canva graphics." },
    { k: /tool|software|\bapps?\b|selleramp|jungle|google sheet/i, w: 4, s: "about",
      a: "He works with Keepa, SellerAmp, Jungle Scout, BuyBotPro, Seller Central, Shopify, Google Sheets, Apps Script, Canva, Claude and ChatGPT, among others." },
    { k: /what (can|does|do) (he|floyd|you) (do|offer|help)|service|skill|help me|specialt/i, w: 4,
      a: "Three things: Amazon product research, Shopify store builds, and AI automation. He also does virtual assistant work like listings, orders and customer service. Which one do you need?" },
    { k: /where|location|based|country|philippines|time ?zone|hours|schedule|night|available|availability|when/i, w: 3, s: "contact",
      a: "Floyd is in Bataan, Philippines. He works night shift, so he's online during US and UK hours. To check if he's free for a new project, send him a message through Contact." },
    { k: /language|english|tagalog|speak/i, w: 4, s: "about",
      a: "Floyd speaks English and Tagalog. He used to teach English online, too." },
    { k: /educat|degree|college|school|study|studied|graduate/i, w: 4, s: "about",
      a: "Floyd has a Bachelor's degree in Information Technology. His certificates are in the Projects section." },
    { k: /feedback|review|testimonial|client|certificate/i, w: 3, s: "projects",
      a: "Floyd has worked with clients from the US and UK. You'll find client feedback in the Projects section, under Client Feedback and Certificates." },
    { k: /rate|price|cost|charge|how much|salary|budget|fee\b|per hour|hourly rate/i, w: 5, s: "contact",
      a: "I don't have his rates, because it depends on the project. Send Floyd a short message about what you need and he'll reply with details." },
    { k: /contact|hire|email|reach|message|upwork|onlinejobs|work with|interview|\bcall\b/i, w: 4, s: "contact",
      a: "You can email Floyd at floydqwerty592@gmail.com, or find him on Upwork and OnlineJobs.ph. The links are in Contact." },
    { k: /thank|salamat|great|awesome|nice|\bbye\b|goodbye/i, w: 1,
      a: "You're welcome! If you'd like to work with Floyd, the Contact section is the best place to start." }
  ];
  var NO_ANSWER = "I'm not sure about that one. I can tell you about Floyd's Amazon work, Shopify stores, AI automations and experience, or you can ask him directly through Contact.";
  var SECTION_NAMES = { about: "About me", projects: "Projects", stores: "Shopify Stores", ecommerce: "E-commerce",
                        ai: "AI Automation", va: "Virtual Assistant", lab: "3D Lab", contact: "Contact" };
  // Friday as a guide: words -> a place on the timeline [stop, how far into it]. First match wins.
  var PLACES = [
    [/command cent|stock check|restock|out of stock|sold.?out/i, "ecommerce", 0.23],
    [/vape ?lyf|vape ?life/i, "shop", 0.6],
    [/baby needs|baby store/i, "shop", 0.6],
    [/eden'?s? ?motions?/i, "shop", 0.6],
    [/shopify|\b(online )?stores?\b|web ?sites?\b|web ?design/i, "shop", 0.6],
    [/n8n|workflow|automat|\ba\.?i\.?\b/i, "n8n", 0.7],
    [/\ba2a\b|sourcing (system|bot|tool)|automat|\ba\.?i\.?\b|\bagents?\b|\bbots?\b|n8n|telegram|workflow|dashboard/i, "ai", 0.17],
    [/amazon|arbitrage|wholesale|product research|sourcing|keepa|e-? ?commerce/i, "ecommerce", 0.23],
    [/result|project|portfolio|\bworks?\b/i, "ai", 0.93],
    [/contact|\bhire\b|e-?mail|upwork|online ?jobs|reach (him|floyd)/i, "contact", 0.75],
    [/20(16|17|18|19)|teach|esl/i, "years", 0.19],
    [/202[01]|real estate|cold call/i, "years", 0.22],
    [/2022/, "years", 0.62],
    [/about (him|floyd)|history|experience|background|journey|story|timeline|career|2022/i, "years", 0.19]
  ];
  var WANTS = /\b(show|see|seeing|view|watch|look(ing)? at|take (me|us)|bring (me|us)|go (back )?to|go(ing)? (over )?there|open|jump|where (is|are|can)|visit|check( out)?|(know|hear|learn|tell me) (a bit |a little )?more|more (about|on|of)|walk (me|us)|guide (me|us)|navigate|move to|scroll to|explore|(i)?pakita|patingin|tingnan|makita|dalhin|punta|pumunta)\b/i;
  function findPlace(q) {
    for (var i = 0; i < PLACES.length; i++) if (PLACES[i][0].test(q)) return { id: PLACES[i][1], u: PLACES[i][2] };
    return null;
  }
  // Where the visitor asks to go, or null for an ordinary question
  function wantedPlace(q) {
    var clean = q.replace(/[?.!,]/g, " ").replace(/\b(please|hey|hi|ok(ay)?|friday|now|thanks?|can you|could you)\b/gi, " ").replace(/\s+/g, " ").trim();
    if (/^(next|continue|keep going|go on|move on|go next|next (one|part|stop)|scroll( down)?)$/i.test(clean)) return { step: 1 };
    if (/^((go )?back|previous|go up|scroll up|last one)$/i.test(clean)) return { step: -1 };
    if (/^(start over|restart|(go |take me )?(back )?to the (start|beginning))$/i.test(clean)) return { id: "n8n", u: 0 };
    if (/\b(home|the desk|main page|main screen)$/i.test(clean) && /\b(go|back|take|return|show)\b/i.test(clean)) return { desk: true };
    var p = findPlace(clean);
    if (!p) return null;
    var short = clean.split(" ").length <= 3 && !/^(what|who|how|why|when|does|do|is|can|did|has)\b/i.test(clean);
    return short || WANTS.test(clean) ? p : null;
  }
  // The same places by the names Friday's server uses
  var TAGS = { amazon: ["ecommerce", 0.23], stores: ["shop", 0.6], vapelyf: ["shop", 0.6], baby: ["shop", 0.6], edens: ["shop", 0.6],
               automation: ["n8n", 0.7], projects: ["ai", 0.93],
               years: ["years", 0.19], contact: ["contact", 0.75] };
  function tagOf(p) { for (var k in TAGS) if (p && TAGS[k][0] === p.id && Math.abs(TAGS[k][1] - p.u) < 0.001) return k; return p ? p.id : ""; }
  var onScreen = function () { return currentSection ? SECTION_NAMES[currentSection] : "the opening scene, Floyd's 3D desk"; };
  var guideTo = function () { return false; };     // set by the timeline further down
  var onTimeline = function () { return false; };

  var CHIPS = ["Give me a tour", "How does his automation work?", "Show me stores he built", "How do I hire him?"];

  var chatBox = document.getElementById("chat");
  var chatState = document.getElementById("chat-state");
  var chatLog = document.getElementById("chat-log");
  var chatChips = document.getElementById("chat-chips");
  var chatForm = document.getElementById("chat-form");
  var chatInput = document.getElementById("chat-input");
  var chatMic = document.getElementById("chat-mic");
  var chatVoice = document.getElementById("chat-voice");
  var chatting = false;       // the question box is open
  var speaking = false;       // Friday is reading an answer out loud
  var listening = false;      // the microphone is on
  var askRun = 0;             // changes on every question, so a late answer is dropped
  var voiceOn = true;
  var chatHistory = [];
  var chatType = document.getElementById("chat-type");
  var chatGo = document.getElementById("chat-go");
  var voiceMode = false;      // true = talking only, no text on the screen
  var askedByVoice = false;   // the last question was spoken
  var onChatChange = function () {};

  function matchAnswer(q) {
    var best = null, top = 0;
    ANSWERS.forEach(function (x) {
      var hits = q.match(new RegExp(x.k.source, "gi"));
      var score = hits ? x.w + Math.min(3, hits.length) * 0.5 : 0;
      if (score > top) { top = score; best = x; }
    });
    return best;
  }

  function setState(text, mode) {
    chatState.textContent = text;
    chatBox.dataset.mode = mode || "idle";
    onChatChange();
  }
  var IDLE_TEXT = "Ask me anything about Floyd";

  function addLine(who, text) {
    var p = document.createElement("p");
    p.className = "chat-line " + who;
    p.textContent = text;
    chatLog.appendChild(p);
    while (chatLog.children.length > 40) chatLog.removeChild(chatLog.firstChild);
    chatLog.scrollTop = chatLog.scrollHeight;
    return p;
  }

  function setView(view) {
    voiceMode = view === "voice";
    chatBox.dataset.view = view;
    chatType.textContent = voiceMode ? "Type instead" : "Use voice";
    chatType.hidden = !Rec;
    onChatChange();
  }

  function openChat() {
    if (chatting) return;
    tourPause();
    storyStop();
    chatting = true;
    document.body.classList.add("talk-open");
    askedByVoice = false;
    chatGo.hidden = true;
    setView(Rec ? "voice" : "text");
    chatBox.classList.add("show");
    chatBox.setAttribute("aria-hidden", "false");
    hero.classList.add("hide");
    if (!chatLog.children.length) addLine("friday", onTimeline() ? "Hi, I'm Friday. Ask me anything about Floyd, or tell me what you want to see and I'll take you there." :
      "That's the short version. What would you like to know about Floyd?");
    setState(IDLE_TEXT);
    if (!isSmall && !voiceMode) chatInput.focus();
  }

  function closeChat() {
    if (!chatting) return;
    chatting = false;
    tour.next = null;
    document.body.classList.remove("talk-open");
    askRun++;
    stopSpeaking();
    stopListening();
    chatBox.classList.remove("show");
    chatBox.setAttribute("aria-hidden", "true");
    if (chatBox.contains(document.activeElement)) document.activeElement.blur();
    if (!currentSection) hero.classList.remove("hide");
    onChatChange();
  }

  function stopSpeaking() {
    if (speaking && hasSpeech) window.speechSynthesis.cancel();
    if (serverSound) { var s = serverSound; serverSound = null; s.onended = null; try { s.stop(); } catch (err) { /* already ended */ } }
    speaking = false;
  }

  // The answer is over. After a spoken question the microphone opens again,
  // so it feels like a conversation. Silence just ends it.
  function doneSpeaking() {
    speaking = false;
    if (tour.next) { var n = tour.next; tour.next = null; if (tourStart(n[0], n[1])) return; }
    setState(IDLE_TEXT);
    if (voiceMode && askedByVoice) startListening(true);
  }

  // Friday's real voice, made by the server. Resolves false if it isn't available.
  var serverSound = null;
  function speakFromServer(text, pass, run) {
    if (!FRIDAY_URL || !window.fetch) return Promise.resolve(false);
    return fetch(FRIDAY_URL.replace(/\/+$/, "") + "/speak", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: text, pass: pass || "" })
    }).then(function (r) {
      if (!r.ok) throw new Error("no voice");
      return r.arrayBuffer();
    }).then(function (data) {
      return new Promise(function (ok, no) { getAudioCtx().decodeAudioData(data, ok, no); });
    }).then(function (sound) {
      if (run !== askRun || !voiceOn) return true;
      if (!answerAnalyser) {
        answerAnalyser = audioCtx.createAnalyser();
        answerAnalyser.fftSize = 256;
        answerAnalyser.smoothingTimeConstant = 0.7;
        answerAnalyser.connect(audioCtx.destination);
        answerFreq = new Uint8Array(answerAnalyser.frequencyBinCount);
      }
      serverSound = audioCtx.createBufferSource();
      serverSound.buffer = sound;
      serverSound.connect(answerAnalyser);
      serverSound.onended = function () { serverSound = null; if (run === askRun) doneSpeaking(); };
      serverSound.start();
      speaking = true;
      setState("Speaking", "speaking");
      return true;
    }).catch(function () { return false; });
  }
  var answerAnalyser = null, answerFreq = null;
  // the first click (Enter) lets the page make sound for the rest of the visit
  window.addEventListener("click", function () { if ((window.AudioContext || window.webkitAudioContext) && getAudioCtx().state === "suspended") audioCtx.resume(); }, { once: true });
  function needAnalyser() {
    if (answerAnalyser) return;
    answerAnalyser = getAudioCtx().createAnalyser();
    answerAnalyser.fftSize = 256;
    answerAnalyser.smoothingTimeConstant = 0.7;
    answerAnalyser.connect(audioCtx.destination);
    answerFreq = new Uint8Array(answerAnalyser.frequencyBinCount);
  }

  /* ---------- Friday tells Floyd's story on the timeline, by himself ----------
     Each line plays once, when the visitor reaches its stop. The recordings are
     images/story-<name>.mp3. If one is missing, the server makes it. */
  var STORY = {
    "hi": "I'm Friday, and I'll be your guide. Floyd is an E-commerce and AI Automation Specialist from Bataan, Philippines.",
    "y2022": "In 2022, he finds his focus. Amazon. He researches products for sellers in the US and UK, and checks the sales, the fees and the competition before anything makes the list.",
    "four": "And this is now. One timeline, four worlds. Pick one, or click me and tell me what you want to see.",
    "cc1": "Floyd finds profitable products for Amazon sellers in the US and UK, through online arbitrage, wholesale, and Amazon-to-Amazon flips.",
    "cc2": "Nothing here is a guess. He reads the sales, the fees, the competition and the Buy Box history before a product goes on the list.",
    "e2": "Nothing here is a guess. He reads the sales, the fees, the competition and the Buy Box history before a product goes on the list.",
    "a2": "Step one is Keepa. Price and sales history for Amazon products comes in on a schedule.",
    "a3": "Step two. His own script applies his rules, and drops everything that doesn't fit.",
    "a4": "Step three is n8n. Every hour, it looks for the same product in online shops, and compares the prices.",
    "a5": "Step four. Only the matches worth a closer look are saved to a Google Sheet.",
    "a6": "And step five. An AI agent checks every step, and sends alerts to his phone through Telegram.",
    "av": "This is how his sourcing system thinks.",
    "a7": "The result? Over 43,000 deals reviewed in one scan, more than 13,900 products checked, and over 330 suppliers covered.",
    "n2": "Every hour, it looks for the same product in online shops, and compares the prices.",
    "s1": "He also builds Shopify stores from scratch.",
    "s2": "Floyd sorts it out every day, so you can focus on growing your business.",
    "c1": "And that's the tour. If you'd like to work with Floyd, you can email him, or find him on Upwork and OnlineJobs.ph. Or just ask me anything."
  };
  // name, place, from, to. These also play by themselves while scrolling.
  var STOPS = [["hi", "n8n", -1, 0.42], ["n2", "n8n", 0.56, 0.93], ["av", "ai", 0.08, 0.265], ["y2022", "years", 0.5, 0.78], ["four", "split", 0.3, 0.9],
    ["cc1", "ecommerce", 0.154, 0.365], ["cc2", "ecommerce", 0.397, 0.6]];
  // On a tour the camera glides through these while the line plays
  var STEPS = { hi: ["n8n", 0.0, 0.22], y2022: ["years", 0.54, 0.72], four: ["split", 0.45, 0.76],
    cc1: ["ecommerce", 0.218, 0.333], cc2: ["ecommerce", 0.422, 0.563], e2: ["ecommerce", 0.733, 0.828],
    av: ["ai", 0.11, 0.235], a2: ["ai", 0.337, 0.385], a3: ["ai", 0.452, 0.5], a4: ["ai", 0.567, 0.615], a5: ["ai", 0.681, 0.729], a6: ["ai", 0.796, 0.844], a7: ["ai", 0.905, 0.955],
    n2: ["n8n", 0.3, 0.82], s1: ["shop", 0.16, 0.33], s2: ["shop", 0.42, 0.75], c1: ["contact", 0.55, 0.9] };
  var TOURS = { years: "y2022 four", amazon: "cc1 cc2", ecommerce: "cc1 cc2", stores: "s1 s2", automation: "n2 av a2 a3 a4 a5 a6 a7", va: "n2 av", lab: "s1 s2" };
  TOURS.all = ["hi", TOURS.automation, TOURS.ecommerce, TOURS.stores, TOURS.years, "c1"].join(" ");
  TOURS.projects = TOURS.map = TOURS.automation;
  TOURS.vapelyf = TOURS.baby = TOURS.edens = TOURS.stores;
  TOURS.product = TOURS.lab;
  var story = { on: true, said: {}, sound: {}, now: null, node: null, gain: null, since: 0, stop: null, blocked: false, run: 0 };
  try { story.on = localStorage.getItem("friday-story") !== "off"; } catch (err) { /* no storage */ }
  function storyLoad(name) {
    if (story.sound[name]) return story.sound[name];
    var decode = function (r) {
      if (!r.ok) throw new Error("no sound");
      return r.arrayBuffer().then(function (d) { return new Promise(function (ok, no) { getAudioCtx().decodeAudioData(d, ok, no); }); });
    };
    story.sound[name] = fetch("images/story-" + name + ".mp3?v=22").then(decode).catch(function () {
      if (!FRIDAY_URL) throw new Error("no server");
      var ask = function () { return fetch(FRIDAY_URL + "/speak", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text: STORY[name] }) }); };
      if (!window.caches) return ask().then(decode);
      var key = "story-line?" + encodeURIComponent(STORY[name]);
      return caches.open("friday-story").then(function (box) {
        return box.match(key).then(function (kept) {
          return kept || ask().then(function (r) { if (r.ok) box.put(key, r.clone()).catch(function () { /* no room */ }); return r; });
        });
      }, ask).then(decode);
    });
    story.sound[name].catch(function () { /* stays quiet */ });
    return story.sound[name];
  }
  function storyStop() {
    story.run++;
    story.now = null;
    if (!story.node) return;
    var node = story.node, gain = story.gain, t = audioCtx.currentTime;
    story.node = null;
    node.onended = null;
    gain.gain.setValueAtTime(gain.gain.value, t);
    gain.gain.linearRampToValueAtTime(0, t + 0.3);
    try { node.stop(t + 0.32); } catch (err) { /* already ended */ }
  }
  function storySay(name) {
    storyStop();
    var run = story.run;
    story.now = name;
    storyLoad(name).then(function (sound) {
      if (run !== story.run) return;
      needAnalyser();
      story.node = audioCtx.createBufferSource();
      story.gain = audioCtx.createGain();
      story.node.buffer = sound;
      story.node.connect(story.gain);
      story.gain.connect(answerAnalyser);
      story.node.onended = function () { if (run === story.run) { story.node = null; story.now = null; } };
      story.node.start();
      story.said[name] = true;
    }, function () { if (run === story.run) { story.now = null; story.said[name] = true; } });
  }
  /* A tour: Friday talks and the timeline moves along with him, step by step.
     Scrolling or clicking him pauses it. "Continue" goes on from the same step. */
  var tour = { list: null, i: 0, on: false, waiting: false, next: null, spoken: false, timer: null };
  var glideTo = function () {};                    // set by the timeline further down
  function tourStart(name, spoken, from) {
    tour.list = Array.isArray(name) ? name : TOURS[name].split(" ");
    tour.i = from || 0;
    tour.spoken = !!spoken;
    tour.waiting = true;                           // begins as soon as the timeline is on the screen
    storyLoad(tour.list[tour.i]);
    var s = STEPS[tour.list[tour.i]];
    if (!onTimeline() && !guideTo({ id: s[0], u: s[1] })) { tour.waiting = false; tour.list = null; return false; }
    closeChat();
    return true;
  }
  function tourStep() {
    var name = tour.list[tour.i], s = STEPS[name];
    tour.waiting = false;
    tour.on = true;
    storyStop();
    story.said[name] = true;
    if (tour.list[tour.i + 1]) storyLoad(tour.list[tour.i + 1]);
    var run = story.run, went = false;
    function go(sound) {
      if (run !== story.run || !tour.on || went) return;
      went = true;
      var sec = sound ? sound.duration : STORY[name].length * 0.072;
      glideTo(s[0], s[1], s[2], sec + 0.4);
      if (sound) {
        needAnalyser();
        story.now = name;
        story.node = audioCtx.createBufferSource();
        story.gain = audioCtx.createGain();
        story.node.buffer = sound;
        story.node.connect(story.gain);
        story.gain.connect(answerAnalyser);
        story.node.onended = function () { story.node = null; story.now = null; if (run === story.run && tour.on) after(); };
        story.node.start(audioCtx.currentTime + 0.35);
      } else tour.timer = setTimeout(function () { if (run === story.run && tour.on) after(); }, sec * 1000);
    }
    function after() {
      if (++tour.i < tour.list.length) { tour.timer = setTimeout(function () { if (tour.on) tourStep(); }, 200); return; }
      var spoken = tour.spoken;
      tour.on = false;
      tour.list = null;
      if (spoken && onTimeline()) { openChat(); if (voiceMode) startListening(true); }
    }
    storyLoad(name).then(go, function () { go(null); });
    setTimeout(function () { go(null); }, 6000);    // the sound never came: go on with the text on the screen
  }
  function tourPause() {
    tour.waiting = false;
    if (!tour.on) return;
    tour.on = false;
    clearTimeout(tour.timer);
    storyStop();
    glideTo(null);
  }
  // "tour me", "walk me through his automation", "how does the automation work"
  function wantedTour(q) {
    var clean = q.replace(/[?.!,]/g, " ").replace(/\b(please|hey|hi|ok(ay)?|friday|now|thanks?|yes|sure)\b/gi, " ").replace(/\s+/g, " ").trim();
    if (tour.list && /^(continue|resume|go on|keep going|carry on|tuloy)( (the|with the) tour| (na|mo))?$/i.test(clean)) return "resume";
    var ask = /\btour\b|show (me|us) around|(walk|take|guide|bring) (me|us) (through|around)|ipasyal|ikot mo/i.test(clean);
    var how = /\bhow\b.*\b(work|works|working|run|runs)\b|step by step|explain (how|the|his)|paano/i.test(clean);
    if (!ask && !how) return null;
    if (ask && /timeline|portfolio|web ?site|\bsite\b|everything|whole|all of (it|this)|inside/i.test(clean)) return "all";
    var p = findPlace(clean), tag = p && p.id !== "contact" ? tagOf(p) : "";
    if (p && /\b(system|automat|sourcing)/i.test(clean)) tag = "automation";
    if (how && !ask) return tag === "automation" || tag === "projects" && /system|sourcing/i.test(clean) ? "automation" : null;
    return tag || "all";
  }
  // called on every frame of the timeline with where the visitor is
  function storyTick(id, u, now) {
    if (tour.waiting) { tourStep(); return; }
    if (tour.on) return;
    var here = null;
    STOPS.forEach(function (s) { if (s[1] === id && u >= s[2] && u <= s[3]) here = s[0]; });
    if (here !== story.stop) { story.stop = here; story.since = now; }
    if (!story.on || chatting || talking || speaking || listening) { if (story.now) storyStop(); return; }
    // a line goes on until the next stop, but not into another part of the timeline
    if (story.now && ((here && here !== story.now && !story.said[here]) || STEPS[story.now][0] !== id && !(id === "split" && STEPS[story.now][0] === "years"))) storyStop();
    if (!here || story.said[here] || story.now || now - story.since < 350) return;
    var ctx = getAudioCtx();
    if (ctx.state !== "running") {
      // browsers keep pages silent until the first click, tap or key
      if (!story.asked || now - story.asked > 1500) { story.asked = now; ctx.resume(); }
      story.blocked = now - story.since > 700;
      return;
    }
    story.blocked = false;
    storySay(here);
  }

  // Read an answer out loud, one sentence at a time
  function speakAnswer(text, pass, run) {
    if (!voiceOn) { doneSpeaking(); return; }
    speakFromServer(text, pass, run).then(function (ok) {
      if (!ok && run === askRun) speakWithBrowser(text, run);
    });
  }

  function speakWithBrowser(text, run) {
    if (!voiceOn || !hasSpeech) {
      setState(IDLE_TEXT);
      if (voiceMode) setView("text");          // no voice at all: show the answer instead
      return;
    }
    var parts = (text.replace(/[\w.]+@[\w.]+/g, "his email").match(/[^.!?]+[.!?]*/g) || [text])
      .map(function (x) { return x.trim(); }).filter(Boolean);
    speaking = true;
    setState("Speaking", "speaking");
    (function next(i) {
      if (run !== askRun || !speaking) return;
      if (i >= parts.length) { doneSpeaking(); return; }
      var u = new SpeechSynthesisUtterance(parts[i]);
      if (voice) { u.voice = voice; u.lang = voice.lang; } else { u.lang = "en-US"; }
      var done = false;
      function go() { if (!done) { done = true; next(i + 1); } }
      u.onstart = u.onboundary = function () { talkKick = 1; };
      u.onend = go;
      u.onerror = go;
      speakWithBrowser.current = u;
      window.speechSynthesis.speak(u);
      setTimeout(function wait() {
        if (done || run !== askRun) return;
        if (window.speechSynthesis.speaking) setTimeout(wait, 800); else go();
      }, 1500 + parts[i].length * 90);
    })(0);
  }

  // Ask the AI server; use the ready-made answers when there is none or it fails
  function getReply(q, going) {
    var local = matchAnswer(q);
    var ready = local ? local.a : NO_ANSWER;
    if (!FRIDAY_URL || !window.fetch) {
      return new Promise(function (ok) { setTimeout(function () { ok({ text: ready }); }, 450); });
    }
    var stop = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (stop) stop.abort(); }, 15000);
    return fetch(FRIDAY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: chatHistory.slice(-7), at: onScreen(), going: going }),
      signal: stop ? stop.signal : undefined
    }).then(function (r) {
      if (!r.ok) throw new Error("status " + r.status);
      return r.json();
    }).then(function (d) {
      if (!d || typeof d.reply !== "string" || !d.reply.trim()) throw new Error("empty");
      return { text: d.reply.trim(), pass: d.pass, go: d.go, tour: d.tour };
    }).catch(function () { return { text: ready }; }).then(function (r) { clearTimeout(timer); return r; });
  }

  function ask(q, spoken) {
    q = q.replace(/\s+/g, " ").trim().slice(0, 300);
    if (!q || !chatting) return;
    stopSpeaking();
    stopListening();
    var run = ++askRun;
    addLine("you", q);
    chatHistory.push({ role: "user", content: q });
    chatInput.value = "";
    chatBox.classList.add("asked");
    askedByVoice = !!spoken;
    chatGo.hidden = true;
    // wake the sound up while we are still inside the visitor's click (phones need this)
    if (FRIDAY_URL && getAudioCtx().state === "suspended") audioCtx.resume();
    // "tour me", "how does his automation work": the timeline moves while Friday explains
    var trip = wantedTour(q);
    if (trip && (trip === "resume" || TOURS[trip])) {
      chatHistory.push({ role: "assistant", content: "(Friday gave a guided tour of " + (trip === "resume" ? "the next stops" : trip) + ".)" });
      if (trip === "resume" ? tourStart(tour.list, spoken, tour.i) : tourStart(trip, spoken)) return;
      chatHistory.pop();
    }
    // "show me his Shopify work": go there while the answer is on its way
    var place = wantedPlace(q);
    var going = place ? guideTo(place) : false;
    if (going && (place.step || place.desk)) {
      chatHistory.pop();
      setState(IDLE_TEXT);
      if (voiceMode && spoken) setTimeout(function () { if (run === askRun && chatting) startListening(true); }, 900);
      return;
    }
    setState("Thinking", "thinking");
    getReply(q, going ? tagOf(place) : "").then(function (r) {
      if (run !== askRun) return;
      if (TOURS[r.tour]) { going = true; tour.next = [r.tour, spoken]; storyLoad(TOURS[r.tour].split(" ")[0]); }
      if (!going && TAGS[r.go]) going = guideTo({ id: TAGS[r.go][0], u: TAGS[r.go][1] });
      var text = r.text;
      chatHistory.push({ role: "assistant", content: text });
      var line = addLine("friday", text);
      var hit = matchAnswer(q);
      var spot = findPlace(q);
      if (hit && hit.s && !(going && onTimeline())) {
        var there = onTimeline() && spot;
        var name = there ? "Take me there" : "Open " + SECTION_NAMES[hit.s];
        var act = function () { if (!there || !guideTo(spot)) openSection(hit.s); chatGo.hidden = true; };
        var b = document.createElement("button");
        b.type = "button";
        b.className = "chat-open";
        b.textContent = name;
        b.addEventListener("click", act);
        line.appendChild(b);
        chatGo.textContent = name;
        chatGo.onclick = act;
        chatGo.hidden = false;
      }
      chatLog.scrollTop = chatLog.scrollHeight;
      speakAnswer(text, r.pass, run);
    });
  }

  // Microphone (Chrome, Edge and Safari). Hidden where the browser can't do it.
  var Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
  var rec = null;

  /* On phones the browser's own speech tool asks for the microphone again and again.
     OneMic does the same job with one microphone that stays ready for the whole visit:
     one "Allow", then it only records while Friday is listening (blue rings). It notices
     when the visitor stops talking, and Friday's server turns the recording into text.
     The microphone is let go 3 minutes after the last question, or when the page is left. */
  var mic = { stream: null, node: null, user: null, rate: 48000, drop: null };
  function micLive() { return !!(mic.stream && mic.stream.getAudioTracks()[0] && mic.stream.getAudioTracks()[0].readyState === "live"); }
  function micOn(who) {
    mic.user = who;
    if (micLive()) mic.stream.getAudioTracks()[0].enabled = !!who;
    clearTimeout(mic.drop);
    if (!who) mic.drop = setTimeout(dropMic, 180000);
  }
  function dropMic() {
    clearTimeout(mic.drop);
    if (mic.stream) mic.stream.getTracks().forEach(function (t) { t.stop(); });
    if (mic.source) { try { mic.source.disconnect(); mic.node.disconnect(); } catch (err) { /* already gone */ } }
    mic.stream = mic.source = mic.node = null;
  }
  window.addEventListener("pagehide", dropMic);
  function openMic() {
    if (micLive()) return Promise.resolve();
    if (mic.opening) return mic.opening;
    dropMic();
    var ctx = getAudioCtx();
    if (ctx.state === "suspended") ctx.resume();
    mic.opening = navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: true, autoGainControl: true, channelCount: 1 } }).then(function (stream) {
      mic.stream = stream;
      mic.rate = ctx.sampleRate;
      mic.source = ctx.createMediaStreamSource(stream);
      var got = function (data) { if (mic.user) mic.user.hear(data); };
      var old = function () {
        mic.node = ctx.createScriptProcessor(4096, 1, 1);
        mic.node.onaudioprocess = function (e) { got(new Float32Array(e.inputBuffer.getChannelData(0))); };
      };
      if (!ctx.audioWorklet || !window.AudioWorkletNode) return old();
      var code = "registerProcessor('one-mic',class extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(2048);this.n=0}" +
        "process(i){const c=i[0][0];if(c)for(let k=0;k<c.length;k++){this.b[this.n++]=c[k];if(this.n===2048){this.port.postMessage(this.b.slice());this.n=0}}return true}})";
      var url = URL.createObjectURL(new Blob([code], { type: "text/javascript" }));
      return (mic.loaded || (mic.loaded = ctx.audioWorklet.addModule(url))).then(function () {
        mic.node = new AudioWorkletNode(ctx, "one-mic");
        mic.node.port.onmessage = function (e) { got(e.data); };
      }).catch(old);
    }).then(function () {
      var silent = ctx.createGain();
      silent.gain.value = 0;
      mic.source.connect(mic.node);
      mic.node.connect(silent);
      silent.connect(ctx.destination);
      mic.opening = null;
    }, function (err) { mic.opening = null; throw err; });
    return mic.opening;
  }
  // 16 kHz WAV, as text that can travel in JSON
  function packWav(parts, rate) {
    var len = 0, i, k = 0;
    parts.forEach(function (p) { len += p.length; });
    var all = new Float32Array(len), at = 0;
    parts.forEach(function (p) { all.set(p, at); at += p.length; });
    var step = rate / 16000, n = Math.floor(len / step), v = new DataView(new ArrayBuffer(44 + n * 2));
    var word = function (o, s) { for (var j = 0; j < s.length; j++) v.setUint8(o + j, s.charCodeAt(j)); };
    word(0, "RIFF"); v.setUint32(4, 36 + n * 2, true); word(8, "WAVEfmt "); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, 16000, true); v.setUint32(28, 32000, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); word(36, "data"); v.setUint32(40, n * 2, true);
    for (i = 0; i < n; i++) {
      var end = Math.min(len, Math.floor((i + 1) * step)), sum = 0, c = 0;
      for (; k < end; k++) { sum += all[k]; c++; }
      v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, c ? sum / c : 0)) * 32767, true);
    }
    var bytes = new Uint8Array(v.buffer), out = "";
    for (i = 0; i < bytes.length; i += 32768) out += String.fromCharCode.apply(null, bytes.subarray(i, i + 32768));
    return btoa(out);
  }
  function OneMic() { this.parts = []; this.talk = false; this.loud = 0; this.quiet = 0; this.time = 0; this.floor = 0.006; this.peak = 0; this.over = false; }
  OneMic.prototype = {
    start: function () {
      var me = this;
      openMic().then(function () { if (!me.over) micOn(me); }, function () { if (!me.over) { me.over = true; me.onerror({ error: "not-allowed" }); } });
    },
    hear: function (data) {
      var s = 0, i, sec = data.length / mic.rate;
      for (i = 0; i < data.length; i++) s += data[i] * data[i];
      var level = Math.sqrt(s / data.length);
      this.time += sec;
      this.parts.push(data);
      if (!this.talk) {
        while (this.parts.length * sec > 0.55) this.parts.shift();                 // keep the start of the first word
        this.floor = Math.min(0.05, this.floor + (level - this.floor) * (level < this.floor ? 0.3 : 0.015));
        this.loud = level > Math.max(0.011, this.floor * 3) ? this.loud + sec : Math.max(0, this.loud - sec * 0.5);
        if (this.loud > 0.12) { this.talk = true; this.time = 0; }
        else if (this.time > 10) this.end();
        return;
      }
      this.peak = Math.max(this.peak * 0.995, level);
      talkKick = Math.max(talkKick, Math.min(1, level * 9));
      this.quiet = level < Math.max(0.008, this.floor * 2, this.peak * 0.13) ? this.quiet + sec : 0;
      if (this.quiet > 0.75 || this.time > 14) this.send();
    },
    send: function () {
      if (this.over) return;
      var me = this;
      micOn(null);
      this.onspeechend();
      fetch(FRIDAY_URL + "/hear", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ audio: packWav(this.parts, mic.rate) }) })
        .then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; }).then(function (d) {
          if (me.over) return;
          if (d.text) me.onresult({ results: [[{ transcript: d.text }]] });
          me.end();
        });
    },
    end: function () { if (this.over) return; this.over = true; if (mic.user === this) micOn(null); this.onend(); },
    stop: function () { if (this.talk) this.send(); else this.end(); },
    abort: function () { this.over = true; if (mic.user === this) micOn(null); }
  };
  // Use it on phones, and in browsers with no speech tool, once the server says it can hear
  if (FRIDAY_URL && window.fetch && window.isSecureContext && navigator.mediaDevices && navigator.mediaDevices.getUserMedia && (window.AudioContext || window.webkitAudioContext) &&
      (!Rec || window.matchMedia("(pointer: coarse)").matches)) {
    fetch(FRIDAY_URL).then(function (r) { return r.json(); }).then(function (d) {
      if (!d.hears) return;
      Rec = OneMic;
      chatMic.hidden = false;
      chatType.hidden = !chatting && chatType.hidden;
    }).catch(function () { /* keep what the browser has */ });
  }
  if (!Rec) chatMic.hidden = true;
  function startListening(again) {
    if (!Rec || listening) return;
    if (window.AudioContext && FRIDAY_URL && getAudioCtx().state === "suspended") audioCtx.resume();
    stopSpeaking();
    askRun++;
    rec = new Rec();
    var me = rec;
    rec.lang = "en-US";
    rec.interimResults = true;
    var heard = "", quiet = null;
    // Don't wait for the browser to notice the silence: answer as soon as the visitor stops talking
    function answerNow() {
      if (me !== rec || !heard.trim()) return;
      listening = false; rec = null;
      try { me.abort(); } catch (err) { /* already stopped */ }
      ask(heard, true);
    }
    rec.onresult = function (e) {
      if (me !== rec) return;
      clearTimeout(quiet);
      quiet = setTimeout(answerNow, e.results.length && e.results[e.results.length - 1].isFinal ? 250 : 1200);
      heard = Array.prototype.map.call(e.results, function (r) { return r[0].transcript; }).join(" ");
      chatInput.value = heard;
      talkKick = 1;
    };
    rec.onerror = function (e) {
      if (me !== rec) return;
      if (e.error === "not-allowed" || e.error === "service-not-allowed") {
        listening = false; rec = null;
        setView("text");
        setState("The microphone is blocked. You can type instead.");
      }
    };
    // OneMic: the visitor has finished, the words are on their way
    rec.onspeechend = function () {
      if (me !== rec || !(me instanceof OneMic)) return;
      listening = false;
      setState("Thinking", "thinking");
    };
    rec.onend = function () {
      if (me !== rec) return;
      listening = false; rec = null;
      if (heard.trim()) ask(heard, true);
      else setState(again === true ? IDLE_TEXT : "I didn't catch that. Try again.");
    };
    listening = true;
    setState("Listening. Go ahead.", "listening");
    // some browsers never answer when speech is not available: give up after a while
    setTimeout(function () { if (me === rec && listening && !heard && !(me instanceof OneMic)) { stopListening(); setState("I didn't hear anything. Try again."); } }, 15000);
    chatGo.hidden = chatGo.hidden || again !== true;
    try { rec.start(); } catch (err) { listening = false; rec = null; setState(IDLE_TEXT); }
  }
  function stopListening() {
    if (!rec) return;
    listening = false;
    var r = rec;
    rec = null;
    try { r.abort(); } catch (err) { /* already stopped */ }
  }
  // The orb itself is a talk button while the questions are open
  function orbTap() {
    if (talking) { stopTalk(); openChat(); }
    else if (!chatting && onTimeline()) { openChat(); if (Rec) startListening(true); }
    else if (!chatting) startTalk();
    else if (listening) { try { rec.stop(); } catch (err) { stopListening(); } }
    else if (speaking) { stopSpeaking(); askRun++; setState(IDLE_TEXT); }
    else if (Rec) startListening();
    else chatInput.focus();
  }

  CHIPS.forEach(function (c) {
    var b = document.createElement("button");
    b.type = "button";
    b.textContent = c;
    b.addEventListener("click", function () { ask(c); });
    chatChips.appendChild(b);
  });
  chatForm.addEventListener("submit", function (e) { e.preventDefault(); ask(chatInput.value); });
  chatMic.addEventListener("click", function () { if (listening) { try { rec.stop(); } catch (err) { stopListening(); } } else startListening(); });
  chatType.addEventListener("click", function () {
    stopListening();
    stopSpeaking();
    askRun++;
    setView(voiceMode ? "text" : "voice");
    setState(IDLE_TEXT);
    if (!voiceMode) { chatLog.scrollTop = chatLog.scrollHeight; chatInput.focus(); }
  });
  document.getElementById("chat-close").addEventListener("click", closeChat);
  chatVoice.addEventListener("click", function () {
    voiceOn = !voiceOn;
    chatVoice.textContent = voiceOn ? "Voice on" : "Voice off";
    chatVoice.setAttribute("aria-pressed", String(voiceOn));
    if (!voiceOn && speaking) { stopSpeaking(); setState(IDLE_TEXT); }
  });

  /* =========================================================
     3. Virtual Assistant voice (images/va_intro.mp3)
     Starts as soon as the Virtual Assistant opens, stops when
     anything else is opened. The gold orb reads vaVoiceLevel()
     to glow and pulse with the voice.
     ========================================================= */
  var vaAudio = new Audio();
  vaAudio.preload = "auto";
  var vaPlaying = false;
  var vaAvailable = true;
  vaAudio.addEventListener("error", function () { vaAvailable = false; vaPlaying = false; });
  vaAudio.addEventListener("ended", function () { vaPlaying = false; });
  vaAudio.src = "images/va_intro.mp3";

  // On the live site the orb follows the voice itself. When the page is
  // opened straight from the PC the browser blocks that, so it pulses on its own.
  var canListen = location.protocol === "http:" || location.protocol === "https:";
  var audioCtx = null, analyser = null, freq = null;
  function getAudioCtx() {
    if (!audioCtx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AC();
    }
    return audioCtx;
  }
  function setupListener() {
    if (!canListen || analyser) return;
    try {
      getAudioCtx();
      var src = audioCtx.createMediaElementSource(vaAudio);
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.7;
      src.connect(analyser);
      analyser.connect(audioCtx.destination);
      freq = new Uint8Array(analyser.frequencyBinCount);
    } catch (err) { analyser = null; }
  }

  function playVa() {
    if (!vaAvailable) return;
    setupListener();
    if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
    vaAudio.currentTime = 0;
    vaPlaying = true;
    var p = vaAudio.play();
    if (p && p.catch) p.catch(function () { vaPlaying = false; });
  }

  function stopVaVoice() {
    if (!vaPlaying && vaAudio.paused) return;
    vaAudio.pause();
    vaAudio.currentTime = 0;
    vaPlaying = false;
  }

  // Friday's voice file (intro.mp3) gets the same listener
  var fridayAnalyser = null, fridayFreq = null;
  function setupFridayListener() {
    if (!canListen || fridayAnalyser || !introAudio) return;
    try {
      getAudioCtx();
      var src = audioCtx.createMediaElementSource(introAudio);
      fridayAnalyser = audioCtx.createAnalyser();
      fridayAnalyser.fftSize = 256;
      fridayAnalyser.smoothingTimeConstant = 0.7;
      src.connect(fridayAnalyser);
      fridayAnalyser.connect(audioCtx.destination);
      fridayFreq = new Uint8Array(fridayAnalyser.frequencyBinCount);
    } catch (err) { fridayAnalyser = null; }
  }
  // 0 when quiet, up to about 1 when Friday's voice is loud
  function fridayVoiceLevel(ms) {
    if (listening) return 0.10 + talkKick * 0.3 + 0.05 * Math.sin(ms * 0.006);
    if (!talking && !speaking && !story.node) return 0;
    if ((serverSound || story.node) && answerAnalyser) {
      answerAnalyser.getByteFrequencyData(answerFreq);
      var total = 0, m = Math.min(48, answerFreq.length);
      for (var j = 0; j < m; j++) total += answerFreq[j];
      return Math.min(1, (total / (m * 255)) * 1.8);
    }
    if (talking && fridayAnalyser && fridayFreq && introAudio && !introAudio.paused) {
      fridayAnalyser.getByteFrequencyData(fridayFreq);
      var sum = 0, n = Math.min(48, fridayFreq.length);
      for (var i = 0; i < n; i++) sum += fridayFreq[i];
      return Math.min(1, (sum / (n * 255)) * 1.8);
    }
    // browser voice, or the page opened straight from the PC
    return Math.min(1, 0.22 + talkKick * 0.35 + 0.3 * Math.abs(Math.sin(ms * 0.012) * Math.sin(ms * 0.005 + 2)));
  }

  // 0 when quiet, up to about 1 when the voice is loud
  function vaVoiceLevel(ms) {
    if (!vaPlaying) return 0;
    if (analyser && freq) {
      analyser.getByteFrequencyData(freq);
      var sum = 0, n = Math.min(48, freq.length);
      for (var i = 0; i < n; i++) sum += freq[i];
      return Math.min(1, (sum / (n * 255)) * 1.8);
    }
    return 0.3 + 0.45 * Math.abs(Math.sin(ms * 0.011) * Math.sin(ms * 0.0047 + 1));
  }

  // points = where the orb and the galaxy are on the screen (intro.js flies its particles there)
  function hideLoader(points) {
    if (window.FloydIntro) { window.FloydIntro.finish(points); return; }
    loader.classList.add("hide");
    setTimeout(function () { loader.style.display = "none"; }, 900);
  }

  // If Three JS did not load (no internet / old browser), keep the menu working
  if (!window.THREE) {
    hideLoader();
    return;
  }

  /* =========================================================
     2. Renderer, scene, camera
     ========================================================= */
  var canvas = document.getElementById("scene");
  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      antialias: !isSmall,
      powerPreference: "high-performance"
    });
  } catch (err) {
    hideLoader();
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isSmall ? 1.5 : 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  var BG = 0x05060f;
  var BLUE = 0x3fa9ff;
  var PURPLE = 0xa259ff;

  var scene = new THREE.Scene();
  scene.background = new THREE.Color(BG);
  scene.fog = new THREE.FogExp2(BG, 0.04);

  var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);

  /* ---------- Lights ---------- */
  scene.add(new THREE.HemisphereLight(0x8090ff, 0x0b0b22, 1.2));
  var blueLight = new THREE.PointLight(BLUE, 40, 0, 2);
  blueLight.position.set(-4, 4, 3);
  scene.add(blueLight);
  var purpleLight = new THREE.PointLight(PURPLE, 40, 0, 2);
  purpleLight.position.set(4, 4, 3);
  scene.add(purpleLight);
  var fillLight = new THREE.DirectionalLight(0xc8d0ff, 0.6);
  fillLight.position.set(0, 6, 8);
  scene.add(fillLight);

  /* =========================================================
     3. Small helpers
     ========================================================= */

  // Soft round glow picture used for all glow effects
  var glowTexture = (function () {
    var c = document.createElement("canvas");
    c.width = c.height = 128;
    var g = c.getContext("2d");
    var grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    grad.addColorStop(0, "rgba(255,255,255,1)");
    grad.addColorStop(0.25, "rgba(255,255,255,0.55)");
    grad.addColorStop(0.6, "rgba(255,255,255,0.12)");
    grad.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, 128, 128);
    var t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  })();

  function makeGlow(color, size, opacity) {
    var s = new THREE.Sprite(new THREE.SpriteMaterial({
      map: glowTexture,
      color: color,
      transparent: true,
      opacity: opacity === undefined ? 1 : opacity,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    }));
    s.scale.set(size, size, 1);
    return s;
  }

  function glowEdges(geometry, color, opacity) {
    return new THREE.LineSegments(
      new THREE.EdgesGeometry(geometry),
      new THREE.LineBasicMaterial({ color: color, transparent: true, opacity: opacity || 0.9 })
    );
  }

  // A thin rod between two points (used for the headset)
  var rodAxis = new THREE.Vector3(0, 1, 0);
  function rod(a, b, radius, material) {
    var dir = new THREE.Vector3().subVectors(b, a);
    var len = dir.length();
    var m = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, len, 6), material);
    m.position.copy(a).addScaledVector(dir, 0.5);
    m.quaternion.setFromUnitVectors(rodAxis, dir.normalize());
    return m;
  }

  function roundRect(g, x, y, w, h, r) {
    g.beginPath();
    g.moveTo(x + r, y);
    g.lineTo(x + w - r, y);
    g.quadraticCurveTo(x + w, y, x + w, y + r);
    g.lineTo(x + w, y + h - r);
    g.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    g.lineTo(x + r, y + h);
    g.quadraticCurveTo(x, y + h, x, y + h - r);
    g.lineTo(x, y + r);
    g.quadraticCurveTo(x, y, x + r, y);
    g.closePath();
  }

  // Invisible box that makes objects easy to click / tap
  function hitBox(w, h, d) {
    return new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      new THREE.MeshBasicMaterial({ visible: false })
    );
  }

  /* =========================================================
     4. Monitor screen pictures (drawn with canvas)
     ========================================================= */
  var SW = 512, SH = 294; // screen picture size (same shape as the screen)

  function screenBase(g, w, h) {
    var bg = g.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, "#070b24");
    bg.addColorStop(1, "#140a2e");
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);
  }

  // Left screen: scrolling "code"
  function makeCodeScreen() {
    var c = document.createElement("canvas");
    c.width = SW; c.height = SH * 2;
    var g = c.getContext("2d");
    screenBase(g, SW, SH * 2);
    var colors = ["#3fa9ff", "#a259ff", "#5ef2ff", "#6b7bb8", "#ff7ad9", "#6b7bb8"];
    var y = 16, indent = 0;
    while (y < SH * 2 - 14) {
      var x = 22 + indent * 26;
      var parts = 1 + Math.floor(Math.random() * 3);
      for (var i = 0; i < parts; i++) {
        var w = 30 + Math.random() * 110;
        if (x + w > SW - 20) break;
        g.fillStyle = colors[Math.floor(Math.random() * colors.length)];
        g.globalAlpha = 0.85;
        roundRect(g, x, y, w, 9, 4);
        g.fill();
        x += w + 10;
      }
      g.globalAlpha = 1;
      y += 20;
      var r = Math.random();
      if (r < 0.25 && indent < 3) indent++;
      else if (r < 0.45 && indent > 0) indent--;
    }
    var t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(1, 0.5);
    return t;
  }

  // Middle screen: dashboard with charts
  function makeDashScreen() {
    var c = document.createElement("canvas");
    c.width = SW; c.height = SH;
    var g = c.getContext("2d");
    screenBase(g, SW, SH);

    g.fillStyle = "#e8ecff";
    g.font = "bold 18px Segoe UI, Arial, sans-serif";
    g.fillText("AI AUTOMATION", 22, 34);
    g.fillStyle = "#5ef2a0";
    g.beginPath(); g.arc(SW - 112, 28, 5, 0, Math.PI * 2); g.fill();
    g.font = "14px Segoe UI, Arial, sans-serif";
    g.fillText("Agent running", SW - 100, 33);

    // KPI tiles
    var labels = ["Tasks", "Hours saved", "Runs"];
    var values = ["1,284", "312", "96"];
    for (var i = 0; i < 3; i++) {
      var x = 22 + i * 160;
      g.fillStyle = "rgba(120,110,255,0.14)";
      roundRect(g, x, 50, 146, 58, 10); g.fill();
      g.fillStyle = "#9aa3c7";
      g.font = "12px Segoe UI, Arial, sans-serif";
      g.fillText(labels[i], x + 12, 70);
      g.fillStyle = i === 1 ? "#a259ff" : "#3fa9ff";
      g.font = "bold 22px Segoe UI, Arial, sans-serif";
      g.fillText(values[i], x + 12, 97);
    }

    // Line chart
    g.fillStyle = "rgba(120,110,255,0.08)";
    roundRect(g, 22, 122, 300, 152, 10); g.fill();
    var pts = [];
    for (var p = 0; p < 12; p++) {
      pts.push([36 + p * 25, 250 - (p * 7 + Math.sin(p * 1.3) * 18 + 20)]);
    }
    var area = g.createLinearGradient(0, 140, 0, 262);
    area.addColorStop(0, "rgba(63,169,255,0.45)");
    area.addColorStop(1, "rgba(63,169,255,0)");
    g.beginPath();
    g.moveTo(pts[0][0], 262);
    pts.forEach(function (q) { g.lineTo(q[0], q[1]); });
    g.lineTo(pts[pts.length - 1][0], 262);
    g.fillStyle = area; g.fill();
    g.beginPath();
    pts.forEach(function (q, k) { if (k) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); });
    g.strokeStyle = "#3fa9ff"; g.lineWidth = 3; g.stroke();

    // Bar chart
    g.fillStyle = "rgba(120,110,255,0.08)";
    roundRect(g, 334, 122, 156, 152, 10); g.fill();
    for (var b = 0; b < 5; b++) {
      var bh = 30 + ((b * 37) % 80);
      var bar = g.createLinearGradient(0, 262 - bh, 0, 262);
      bar.addColorStop(0, "#a259ff");
      bar.addColorStop(1, "#3fa9ff");
      g.fillStyle = bar;
      roundRect(g, 350 + b * 27, 262 - bh, 16, bh, 4); g.fill();
    }

    var t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }

  // Right screen: task list with checks
  function makeTaskScreen() {
    var c = document.createElement("canvas");
    c.width = SW; c.height = SH;
    var g = c.getContext("2d");
    screenBase(g, SW, SH);
    g.fillStyle = "#e8ecff";
    g.font = "bold 18px Segoe UI, Arial, sans-serif";
    g.fillText("Scheduled tasks", 22, 34);
    for (var i = 0; i < 5; i++) {
      var y = 52 + i * 44;
      g.fillStyle = "rgba(120,110,255,0.12)";
      roundRect(g, 22, y, SW - 44, 34, 8); g.fill();
      var done = i < 3;
      g.fillStyle = done ? "#5ef2a0" : "#a259ff";
      g.beginPath(); g.arc(44, y + 17, 7, 0, Math.PI * 2); g.fill();
      g.fillStyle = "#6b7bb8";
      roundRect(g, 64, y + 12, 120 + ((i * 53) % 150), 10, 5); g.fill();
      g.fillStyle = done ? "rgba(94,242,160,0.8)" : "rgba(162,89,255,0.8)";
      roundRect(g, SW - 112, y + 10, 70, 14, 7); g.fill();
    }
    var t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }

  /* =========================================================
     5. Build the scene
     ========================================================= */
  var clickTargets = [];      // invisible hit boxes
  var groups = {};            // section name -> list of groups (for hover effect)
  var floaters = [];          // things that bob up and down

  function register(section, group, hit) {
    hit.userData.section = section;
    group.add(hit);
    clickTargets.push(hit);
    (groups[section] = groups[section] || []).push(group);
  }

  var darkMetal = new THREE.MeshStandardMaterial({ color: 0x15183a, metalness: 0.6, roughness: 0.35 });
  var darker = new THREE.MeshStandardMaterial({ color: 0x0c0e22, metalness: 0.5, roughness: 0.5 });

  /* ---------- Floor ---------- */
  var grid = new THREE.GridHelper(40, 40, 0x6b4cff, 0x1a2466);
  grid.material.transparent = true;
  grid.material.opacity = 0.4;
  scene.add(grid);

  var floorGlow = new THREE.Mesh(
    new THREE.PlaneGeometry(10, 10),
    new THREE.MeshBasicMaterial({
      map: glowTexture, color: 0x3b4dff, transparent: true, opacity: 0.45,
      blending: THREE.AdditiveBlending, depthWrite: false
    })
  );
  floorGlow.rotation.x = -Math.PI / 2;
  floorGlow.position.y = 0.01;
  scene.add(floorGlow);

  /* ---------- Desk ---------- */
  var desk = new THREE.Group();
  var topGeo = new THREE.BoxGeometry(5.2, 0.12, 2.2);
  var deskTop = new THREE.Mesh(topGeo, darkMetal);
  deskTop.position.y = 1.0;
  desk.add(deskTop);
  var deskEdges = glowEdges(topGeo, BLUE, 0.8);
  deskEdges.position.y = 1.0;
  desk.add(deskEdges);

  var legGeo = new THREE.BoxGeometry(0.1, 0.94, 1.9);
  [-2.45, 2.45].forEach(function (x) {
    var leg = new THREE.Mesh(legGeo, darker);
    leg.position.set(x, 0.47, 0);
    desk.add(leg);
    var e = glowEdges(legGeo, PURPLE, 0.5);
    e.position.copy(leg.position);
    desk.add(e);
  });

  // Glowing strip on the front edge
  var strip = new THREE.Mesh(
    new THREE.BoxGeometry(5.2, 0.025, 0.025),
    new THREE.MeshBasicMaterial({ color: BLUE })
  );
  strip.position.set(0, 0.94, 1.1);
  desk.add(strip);
  var stripGlow = makeGlow(BLUE, 1, 0.35);
  stripGlow.scale.set(6, 0.5, 1);
  stripGlow.position.set(0, 0.94, 1.12);
  desk.add(stripGlow);

  // Keyboard and mouse
  var kbGeo = new THREE.BoxGeometry(1.15, 0.035, 0.36);
  var kb = new THREE.Mesh(kbGeo, darker);
  kb.position.set(0, 1.078, 0.45);
  desk.add(kb);
  var kbEdge = glowEdges(kbGeo, PURPLE, 0.9);
  kbEdge.position.copy(kb.position);
  desk.add(kbEdge);
  var mouse3d = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 8), darker);
  mouse3d.scale.set(1, 0.45, 1.4);
  mouse3d.position.set(0.85, 1.085, 0.48);
  desk.add(mouse3d);

  scene.add(desk);

  /* ---------- Monitors (AI Automation) ---------- */
  var codeTexture = makeCodeScreen();
  var screens = [codeTexture, makeDashScreen(), makeTaskScreen()];
  var monitorSpots = [
    { x: -1.72, z: -0.3, ry: 0.42 },
    { x: 0, z: -0.55, ry: 0 },
    { x: 1.72, z: -0.3, ry: -0.42 }
  ];
  var monitorScreens = [];
  var centerMonitor;

  monitorSpots.forEach(function (spot, i) {
    var m = new THREE.Group();
    var frameGeo = new THREE.BoxGeometry(1.62, 0.96, 0.06);
    m.add(new THREE.Mesh(frameGeo, darker));
    m.add(glowEdges(frameGeo, i === 1 ? BLUE : PURPLE, 0.9));

    var scr = new THREE.Mesh(
      new THREE.PlaneGeometry(1.52, 0.873),
      new THREE.MeshBasicMaterial({ map: screens[i], toneMapped: false })
    );
    scr.position.z = 0.032;
    m.add(scr);
    monitorScreens.push(scr);

    var back = makeGlow(i === 1 ? BLUE : PURPLE, 2.6, 0.35);
    back.position.z = -0.15;
    m.add(back);

    var neck = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.36, 8), darkMetal);
    neck.position.y = -0.62;
    m.add(neck);
    var base = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.03, 0.3), darkMetal);
    base.position.y = -0.8;
    m.add(base);

    m.position.set(spot.x, 1.875, spot.z);
    m.rotation.y = spot.ry;
    register(i === 1 ? "run" : "ai", m, hitBox(1.7, 1.1, 0.3));
    scene.add(m);
    if (i === 1) centerMonitor = m;
  });

  // Middle screen: a real run of the sourcing system, playing over and over without sound.
  // The chart stays on the screen until the video plays (or when it can't).
  var runVideo = null;
  function startRunVideo() {
    if (runVideo || reduceMotion) return;
    var v = runVideo = document.createElement("video");
    v.muted = true; v.defaultMuted = true; v.loop = true; v.playsInline = true;
    v.setAttribute("muted", ""); v.setAttribute("playsinline", "");
    v.preload = "auto";
    v.addEventListener("playing", function () {
      var t = new THREE.VideoTexture(v);
      t.colorSpace = THREE.SRGBColorSpace;
      t.generateMipmaps = true;                    // keeps the small picture sharp from the desk
      t.minFilter = THREE.LinearMipmapLinearFilter;
      monitorScreens[1].material.map = t;
      monitorScreens[1].material.needsUpdate = true;
    }, { once: true });
    v.src = "images/sourcing-run.mp4?v=1";
  }
  // plays only while the desk is showing
  function updateRunVideo() {
    if (!runVideo) return;
    var show = started && !inTimeline && !document.hidden && !runOpen();
    var showDemo = show && !currentSection && document.body.classList.contains("has-home-demo");
    if (showDemo && homeDemoVideo.paused && !homeDemoVideo.asked) {
      if (!homeDemoVideo.src) homeDemoVideo.src = "images/lead-holo.mp4?v=1";
      homeDemoVideo.asked = true;
      var d = homeDemoVideo.play();
      if (d && d.catch) d.catch(function () { /* the picture stays */ });
    } else if (!showDemo && homeDemoVideo.asked) { homeDemoVideo.pause(); homeDemoVideo.asked = false; }
    if (show && runVideo.paused && !runVideo.asked) {
      runVideo.asked = true;
      var p = runVideo.play();
      var later = function () { setTimeout(function () { runVideo.asked = false; }, 1500); };
      if (p && p.then) p.then(function () { runVideo.asked = false; }, later); else later();
    } else if (!show && !runVideo.paused) runVideo.pause();
  }
  setInterval(updateRunVideo, 400);

  // Soft blue light from the screens
  var screenLight = new THREE.PointLight(BLUE, 6, 6, 2);
  screenLight.position.set(0, 1.9, 0.4);
  scene.add(screenLight);

  /* ---------- AI orb (About) ---------- */
  var orb = new THREE.Group();
  // Thousands of small glowing points that breathe, and ripple with Friday's voice
  var FRIDAY_COUNT = isSmall ? 2600 : 6000;
  var fPos = new Float32Array(FRIDAY_COUNT * 3);
  var fRand = new Float32Array(FRIDAY_COUNT);
  var fTone = new Float32Array(FRIDAY_COUNT);
  var golden = Math.PI * (3 - Math.sqrt(5));
  for (var fi = 0; fi < FRIDAY_COUNT; fi++) {
    var fr;
    var fy = 1 - (fi / (FRIDAY_COUNT - 1)) * 2;        // spread evenly over the sphere
    var fRad = Math.sqrt(1 - fy * fy);
    var fTh = golden * fi;
    if (Math.random() < 0.72) fr = 0.55 * (0.97 + Math.random() * 0.06);   // the surface
    else fr = 0.55 * Math.cbrt(Math.random()) * 0.92;                       // some inside, for depth
    fPos[fi * 3] = Math.cos(fTh) * fRad * fr;
    fPos[fi * 3 + 1] = fy * fr;
    fPos[fi * 3 + 2] = Math.sin(fTh) * fRad * fr;
    fRand[fi] = Math.random();
    fTone[fi] = Math.random();
  }
  var fGeo = new THREE.BufferGeometry();
  fGeo.setAttribute("position", new THREE.BufferAttribute(fPos, 3));
  fGeo.setAttribute("aRand", new THREE.BufferAttribute(fRand, 1));
  fGeo.setAttribute("aTone", new THREE.BufferAttribute(fTone, 1));
  var fridayMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uLevel: { value: 0 },
      uSize: { value: 0.037 },
      uScale: { value: 400 },
      uBlue: { value: new THREE.Color(BLUE) },
      uPurple: { value: new THREE.Color(PURPLE) }
    },
    vertexShader: [
      "uniform float uTime; uniform float uLevel; uniform float uSize; uniform float uScale;",
      "attribute float aRand; attribute float aTone;",
      "varying float vTone; varying float vAlpha;",
      "void main() {",
      "  vec3 n = normalize(position + 1e-5);",
      "  float breath = 0.035 * sin(uTime * 0.9 + aRand * 6.2832);",
      "  float wave = sin(n.x * 6.0 + uTime * 3.1) * sin(n.y * 5.0 - uTime * 2.6) * sin(n.z * 7.0 + uTime * 2.2);",
      "  float shimmer = sin(uTime * 9.0 + aRand * 25.0);",
      "  float ripple = uLevel * (0.38 * wave + 0.12 * shimmer);",
      "  vec3 p = position * (1.0 + breath + ripple);",
      "  vec4 mv = modelViewMatrix * vec4(p, 1.0);",
      "  gl_Position = projectionMatrix * mv;",
      "  gl_PointSize = uSize * (0.55 + aRand * 0.9) * (1.0 + uLevel * 0.7) * uScale / -mv.z;",
      "  vTone = aTone;",
      "  vAlpha = 0.7 + 0.3 * uLevel;",
      "}"
    ].join("\n"),
    fragmentShader: [
      "uniform vec3 uBlue; uniform vec3 uPurple; uniform float uLevel;",
      "varying float vTone; varying float vAlpha;",
      "void main() {",
      "  float d = length(gl_PointCoord - 0.5);",
      "  if (d > 0.5) discard;",
      "  float a = smoothstep(0.5, 0.0, d);",
      "  vec3 col = mix(uBlue, uPurple, vTone);",
      "  col = mix(col, vec3(1.0), smoothstep(0.85, 1.0, vTone) * 0.6);",
      "  gl_FragColor = vec4(col * (1.0 + uLevel * 0.9), a * vAlpha);",
      "}"
    ].join("\n"),
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  var fridayPoints = new THREE.Points(fGeo, fridayMat);
  orb.add(fridayPoints);

  var orbGlow = makeGlow(0x6a5cff, 3.2, 0.9);
  orb.add(orbGlow);

  // Little dots circling the orb
  var dots = [];
  for (var d = 0; d < 3; d++) {
    var dot = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 6),
      new THREE.MeshBasicMaterial({ color: d === 1 ? PURPLE : 0x9fd8ff }));
    dot.add(makeGlow(d === 1 ? PURPLE : BLUE, 0.4, 0.9));
    orb.add(dot);
    dots.push(dot);
  }

  var orbLight = new THREE.PointLight(0x7b6bff, 12, 10, 2);
  orb.add(orbLight);

  register("about", orb, new THREE.Mesh(new THREE.SphereGeometry(0.95, 12, 8),
    new THREE.MeshBasicMaterial({ visible: false })));
  scene.add(orb);
  floaters.push({ obj: orb, amp: 0.12, speed: 0.9, phase: 0, spin: 0 });

  /* ---------- Parcel boxes (E-commerce) ---------- */
  var cardboard = new THREE.MeshStandardMaterial({ color: 0xc98a4a, emissive: 0x4a2a10, emissiveIntensity: 0.6, roughness: 0.85, metalness: 0.05 });
  var tapeMat = new THREE.MeshStandardMaterial({ color: 0xe6cf9f, roughness: 0.6 });
  function makeParcel(size) {
    var p = new THREE.Group();
    var geo = new THREE.BoxGeometry(size, size * 0.8, size * 0.9);
    p.add(new THREE.Mesh(geo, cardboard));
    p.add(glowEdges(geo, BLUE, 0.8));
    var tape = new THREE.Mesh(new THREE.BoxGeometry(size * 0.18, size * 0.81, size * 0.91), tapeMat);
    p.add(tape);
    var label = new THREE.Mesh(new THREE.PlaneGeometry(size * 0.3, size * 0.2),
      new THREE.MeshBasicMaterial({ color: 0xffffff }));
    label.position.set(size * 0.25, 0, size * 0.451);
    p.add(label);
    register("ecommerce", p, hitBox(size * 1.25, size * 1.1, size * 1.15));
    scene.add(p);
    return p;
  }

  var parcel = makeParcel(0.76);
  floaters.push({ obj: parcel, amp: 0.09, speed: 0.8, phase: 0, spin: 0.25 });

  var V = function (x, y, z) { return new THREE.Vector3(x, y, z); };

  /* ---------- Shopify logo hologram (Shopify Stores I Built) ---------- */
  var SHOP_BAG = "M15.337 23.979l7.216-1.561s-2.604-17.613-2.625-17.73c-.018-.116-.114-.192-.211-.192s-1.929-.136-1.929-.136-1.275-1.274-1.439-1.411c-.045-.037-.075-.057-.121-.074l-.914 21.104h.023zM11.71 11.305s-.81-.424-1.774-.424c-1.447 0-1.504.906-1.504 1.141 0 1.232 3.24 1.715 3.24 4.629 0 2.295-1.44 3.76-3.406 3.76-2.354 0-3.54-1.465-3.54-1.465l.646-2.086s1.245 1.066 2.28 1.066c.675 0 .975-.545.975-.932 0-1.619-2.654-1.694-2.654-4.359-.034-2.237 1.571-4.416 4.827-4.416 1.257 0 1.875.361 1.875.361l-.945 2.715-.02.01zM11.17.83c.136 0 .271.038.405.135-.984.465-2.064 1.639-2.508 3.992-.656.213-1.293.405-1.889.578C7.697 3.75 8.951.84 11.17.84V.83zm1.235 2.949v.135c-.754.232-1.583.484-2.394.736.466-1.777 1.333-2.645 2.085-2.971.193.501.309 1.176.309 2.1zm.539-2.234c.694.074 1.141.867 1.429 1.755-.349.114-.735.231-1.158.366v-.252c0-.752-.096-1.371-.271-1.871v.002zm2.992 1.289c-.02 0-.06.021-.078.021s-.289.075-.714.21c-.423-1.233-1.176-2.37-2.508-2.37h-.115C12.135.209 11.669 0 11.265 0 8.159 0 6.675 3.877 6.21 5.846c-1.194.365-2.063.636-2.16.674-.675.213-.694.232-.772.87-.075.462-1.83 14.063-1.83 14.063L15.009 24l.927-21.166z";
  var SHOP_S = "M11.71 11.305s-.81-.424-1.774-.424c-1.447 0-1.504.906-1.504 1.141 0 1.232 3.24 1.715 3.24 4.629 0 2.295-1.44 3.76-3.406 3.76-2.354 0-3.54-1.465-3.54-1.465l.646-2.086s1.245 1.066 2.28 1.066c.675 0 .975-.545.975-.932 0-1.619-2.654-1.694-2.654-4.359-.034-2.237 1.571-4.416 4.827-4.416 1.257 0 1.875.361 1.875.361l-.945 2.715-.02.01z";
  // The logo on a see-through sheet. edge = the plain copies behind the front one, which give it depth.
  function makeShopSheet(edge) {
    var size = isSmall ? 256 : 512;
    var c = document.createElement("canvas");
    c.width = c.height = size;
    var g = c.getContext("2d");
    g.scale(size / 26, size / 26);
    g.translate(1, 1);
    var s = new Path2D(SHOP_S), bag = new Path2D(SHOP_BAG);
    if (!edge) { g.fillStyle = "#ffffff"; g.fill(s); }
    g.fillStyle = edge ? "#3f8f2f" : "#8fd657";
    g.fill(bag);
    // thin hologram lines
    g.globalCompositeOperation = "destination-out";
    g.fillStyle = "rgba(0, 0, 0, 0.32)";
    for (var y = 0; y < 24; y += 0.6) g.fillRect(-1, y, 26, 0.2);
    var t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  }
  var SHOP_GREEN = 0x95e06a;
  var shopHolo = new THREE.Group();
  var shopGeo = new THREE.PlaneGeometry(1.05, 1.05);
  var shopFace = new THREE.MeshBasicMaterial({
    map: makeShopSheet(false), transparent: true, opacity: 0.72, depthWrite: false, side: THREE.DoubleSide, toneMapped: false
  });
  var shopEdge = new THREE.MeshBasicMaterial({
    map: makeShopSheet(true), transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide, toneMapped: false
  });
  for (var layer = 6; layer >= 0; layer--) {
    var sheet = new THREE.Mesh(shopGeo, layer ? shopEdge : shopFace);
    sheet.position.set(0, 0.1, -layer * 0.016);
    sheet.renderOrder = 7 - layer;
    shopHolo.add(sheet);
  }
  var shopGlow = makeGlow(SHOP_GREEN, 2.2, 0.28);
  shopGlow.position.set(0, 0.1, -0.2);
  shopHolo.add(shopGlow);

  // Projector underneath, same as the Projects screen
  var shopProjector = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.05, 20), darker);
  shopProjector.position.y = -0.8;
  shopHolo.add(shopProjector);
  var shopRing = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.012, 6, 32), new THREE.MeshBasicMaterial({ color: SHOP_GREEN }));
  shopRing.rotation.x = Math.PI / 2;
  shopRing.position.y = -0.77;
  shopHolo.add(shopRing);
  var shopBeam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.46, 0.13, 0.34, 24, 1, true),
    new THREE.MeshBasicMaterial({
      color: SHOP_GREEN, transparent: true, opacity: 0.14,
      blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide
    })
  );
  shopBeam.position.y = -0.59;
  shopHolo.add(shopBeam);

  var shopHit = hitBox(1.1, 1.5, 0.7);
  shopHit.position.y = -0.1;
  register("stores", shopHolo, shopHit);
  scene.add(shopHolo);
  floaters.push({ obj: shopHolo, amp: 0.08, speed: 0.75, phase: 1.3, spin: 0 });

  /* ---------- Envelope (Contact) ---------- */
  var envelope = new THREE.Group();
  var envGeo = new THREE.BoxGeometry(0.62, 0.025, 0.4);
  envelope.add(new THREE.Mesh(envGeo, new THREE.MeshStandardMaterial({
    color: 0xe9ecff, emissive: 0x5a6bff, emissiveIntensity: 0.25, roughness: 0.6
  })));
  envelope.add(glowEdges(envGeo, PURPLE, 1));
  var flap = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints([V(-0.31, 0.014, -0.2), V(0, 0.014, 0.05), V(0.31, 0.014, -0.2)]),
    new THREE.LineBasicMaterial({ color: PURPLE })
  );
  envelope.add(flap);
  var envGlow = makeGlow(PURPLE, 1.4, 0.55);
  envelope.add(envGlow);
  var envHit = hitBox(0.9, 0.4, 0.7);
  register("contact", envelope, envHit);
  envelope.rotation.y = -0.35;
  scene.add(envelope);
  floaters.push({ obj: envelope, amp: 0.04, speed: 1.3, phase: 0.5, spin: 0 });

  /* ---------- Hologram screen (Projects) ---------- */
  var CYAN = 0x5ef2ff;
  function makeHoloTexture() {
    var c = document.createElement("canvas");
    c.width = 512; c.height = 320;
    var g = c.getContext("2d");
    g.fillStyle = "rgba(20, 60, 120, 0.35)";
    g.fillRect(0, 0, 512, 320);
    // scan lines
    g.fillStyle = "rgba(94, 242, 255, 0.07)";
    for (var y = 0; y < 320; y += 6) g.fillRect(0, y, 512, 2);
    // title
    g.fillStyle = "#bff8ff";
    g.font = "bold 30px Segoe UI, Arial, sans-serif";
    g.fillText("PROJECTS", 28, 52);
    g.fillStyle = "rgba(94, 242, 255, 0.8)";
    g.fillRect(28, 66, 120, 3);
    // two project cards
    for (var i = 0; i < 2; i++) {
      var x = 28 + i * 236;
      g.strokeStyle = "rgba(94, 242, 255, 0.85)";
      g.lineWidth = 2;
      roundRect(g, x, 92, 220, 196, 12); g.stroke();
      g.fillStyle = "rgba(94, 242, 255, 0.12)";
      roundRect(g, x + 14, 106, 192, 96, 8); g.fill();
      // little chart inside each card
      g.strokeStyle = i ? "#c49bff" : "#5ef2ff";
      g.lineWidth = 3;
      g.beginPath();
      for (var p = 0; p < 7; p++) {
        var px = x + 26 + p * 28, py = 186 - (p * 9 + Math.sin(p * 1.7 + i) * 14 + 12);
        if (p) g.lineTo(px, py); else g.moveTo(px, py);
      }
      g.stroke();
      g.fillStyle = "rgba(191, 248, 255, 0.85)";
      roundRect(g, x + 14, 218, 150, 12, 6); g.fill();
      g.fillStyle = "rgba(191, 248, 255, 0.45)";
      roundRect(g, x + 14, 242, 180, 9, 5); g.fill();
      roundRect(g, x + 14, 260, 120, 9, 5); g.fill();
    }
    var t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }

  var holo = new THREE.Group();
  var holoScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(1.5, 0.94),
    new THREE.MeshBasicMaterial({
      map: makeHoloTexture(), transparent: true, opacity: 0.9,
      side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending
    })
  );
  holo.add(holoScreen);
  var holoFrame = glowEdges(new THREE.PlaneGeometry(1.56, 1.0), CYAN, 0.95);
  holo.add(holoFrame);
  var holoGlow = makeGlow(CYAN, 2.6, 0.3);
  holoGlow.position.z = -0.05;
  holo.add(holoGlow);

  // Small projector under the screen with a beam of light
  var projector = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.06, 20), darker);
  projector.position.y = -0.95;
  holo.add(projector);
  var projRing = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.012, 6, 32),
    new THREE.MeshBasicMaterial({ color: CYAN }));
  projRing.rotation.x = Math.PI / 2;
  projRing.position.y = -0.92;
  holo.add(projRing);
  var beam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.75, 0.14, 0.45, 24, 1, true),
    new THREE.MeshBasicMaterial({
      color: CYAN, transparent: true, opacity: 0.12,
      blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide
    })
  );
  beam.position.y = -0.7;
  holo.add(beam);

  var holoHit = hitBox(1.7, 1.5, 0.4);
  holoHit.position.y = -0.2;
  register("projects", holo, holoHit);
  scene.add(holo);
  floaters.push({ obj: holo, amp: 0.08, speed: 0.8, phase: 2.6, spin: 0 });

  /* ---------- Hologram person with a headset (Virtual Assistant) ---------- */
  var vaHolo = new THREE.Group();
  var vaFill = new THREE.MeshBasicMaterial({
    color: BLUE, transparent: true, opacity: 0.22,
    blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide
  });
  var vaWire = new THREE.LineBasicMaterial({ color: 0x8fd0ff, transparent: true, opacity: 0.55 });

  // Shoulders and chest
  var bustPts = [[0, -0.5], [0.36, -0.5], [0.43, -0.42], [0.44, -0.3], [0.38, -0.2],
                 [0.22, -0.12], [0.1, -0.06], [0.085, 0.04], [0, 0.06]]
    .map(function (p) { return new THREE.Vector2(p[0], p[1]); });
  var bust = new THREE.Mesh(new THREE.LatheGeometry(bustPts, isSmall ? 16 : 24), vaFill);
  bust.scale.set(1, 1, 0.62);
  vaHolo.add(bust);
  var bustLines = new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.LatheGeometry(bustPts, 12)), vaWire);
  bustLines.scale.copy(bust.scale);
  vaHolo.add(bustLines);

  // Head
  var head = new THREE.Mesh(new THREE.SphereGeometry(0.17, 20, 14), vaFill);
  head.scale.set(0.92, 1.08, 0.95);
  head.position.y = 0.23;
  vaHolo.add(head);
  var headLines = new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.SphereGeometry(0.17, 10, 7)), vaWire);
  headLines.scale.copy(head.scale);
  headLines.position.copy(head.position);
  vaHolo.add(headLines);

  // Headset: band, ear cups and microphone
  var setMat = new THREE.MeshBasicMaterial({ color: PURPLE });
  var band = new THREE.Mesh(new THREE.TorusGeometry(0.195, 0.016, 6, 24, Math.PI), setMat);
  band.position.y = 0.23;
  vaHolo.add(band);
  [-1, 1].forEach(function (side) {
    var cup = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, 0.05, 16), setMat);
    cup.rotation.z = Math.PI / 2;
    cup.position.set(side * 0.19, 0.23, 0);
    vaHolo.add(cup);
  });
  vaHolo.add(rod(V(-0.2, 0.2, 0.02), V(-0.16, 0.11, 0.12), 0.01, setMat));
  vaHolo.add(rod(V(-0.16, 0.11, 0.12), V(-0.06, 0.09, 0.17), 0.01, setMat));
  var micTip = new THREE.Mesh(new THREE.SphereGeometry(0.024, 10, 8), new THREE.MeshBasicMaterial({ color: 0x9fd8ff }));
  micTip.position.set(-0.06, 0.09, 0.17);
  micTip.add(makeGlow(BLUE, 0.25, 0.9));
  vaHolo.add(micTip);

  var vaGlow = makeGlow(BLUE, 2.0, 0.3);
  vaGlow.position.z = -0.08;
  vaHolo.add(vaGlow);

  // Small projector underneath, same as the Projects screen
  var vaProjector = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 0.05, 20), darker);
  vaProjector.position.y = -0.8;
  vaHolo.add(vaProjector);
  var vaRing = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.011, 6, 32), new THREE.MeshBasicMaterial({ color: CYAN }));
  vaRing.rotation.x = Math.PI / 2;
  vaRing.position.y = -0.77;
  vaHolo.add(vaRing);
  var vaBeam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.5, 0.12, 0.26, 24, 1, true),
    new THREE.MeshBasicMaterial({
      color: CYAN, transparent: true, opacity: 0.12,
      blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide
    })
  );
  vaBeam.position.y = -0.63;
  vaHolo.add(vaBeam);

  var vaHit = hitBox(1.0, 1.4, 0.6);
  vaHit.position.y = -0.15;
  register("va", vaHolo, vaHit);
  scene.add(vaHolo);
  floaters.push({ obj: vaHolo, amp: 0.07, speed: 0.9, phase: 1.1, spin: 0 });

  /* ---------- Galaxy (3D Lab), see lab.js ---------- */
  var lab = window.createLab ? window.createLab({
    THREE: THREE, scene: scene, camera: camera, renderer: renderer, isSmall: isSmall, motion: motion,
    makeGlow: makeGlow, glowEdges: glowEdges, glowTexture: glowTexture
  }) : null;
  if (lab) clickTargets.push(lab.hit);
  else document.querySelector('.menu [data-section="lab"]').hidden = true;

  /* ---------- Background stars ---------- */
  var starCount = isSmall ? 180 : 500;
  var starPos = new Float32Array(starCount * 3);
  for (var s = 0; s < starCount; s++) {
    var radius = 8 + Math.random() * 14;
    var theta = Math.random() * Math.PI * 2;
    var phi = Math.acos(Math.random() * 1.6 - 0.6);
    starPos[s * 3] = radius * Math.sin(phi) * Math.cos(theta);
    starPos[s * 3 + 1] = radius * Math.cos(phi) + 2;
    starPos[s * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
  }
  var starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
  var stars = new THREE.Points(starGeo, new THREE.PointsMaterial({
    color: 0x9fb0ff, size: 0.06, transparent: true, opacity: 0.8,
    blending: THREE.AdditiveBlending, depthWrite: false
  }));
  scene.add(stars);



  /* =========================================================
     6. Glow for the object whose panel is open
     ========================================================= */
  var glowSetup = {
    about:     { groups: [orb], color: 0x6a5cff, size: 4.6, strength: 0.75 },
    ecommerce: { groups: [parcel], color: BLUE, size: 2.2, strength: 0.7 },
    ai:        { groups: groups.ai, color: BLUE, size: 3.4, strength: 0.45 },
    va:        { groups: [vaHolo], color: BLUE, size: 2.6, strength: 0.65 },
    stores:    { groups: [shopHolo], color: SHOP_GREEN, size: 3.0, strength: 0.5 },
    contact:   { groups: [envelope], color: PURPLE, size: 1.9, strength: 0.85 },
    projects:  { groups: [holo], color: CYAN, size: 3.4, strength: 0.5 }
  };
  var halos = {};
  var glowLevel = {};
  Object.keys(glowSetup).forEach(function (name) {
    var cfg = glowSetup[name];
    glowLevel[name] = 0;
    halos[name] = cfg.groups.map(function (g) {
      var s = makeGlow(cfg.color, cfg.size, 0);
      if (name === "ai") s.position.z = -0.12;
      if (name === "stores") s.position.y = 0.25;
      if (name === "projects") s.position.z = -0.08;
      g.add(s);
      return s;
    });
  });

  /* ---------- Gold orb for the Virtual Assistant (shows up when it opens) ---------- */
  var goldOrb = new THREE.Group();
  // Bright core
  var goldCoreBall = new THREE.Mesh(new THREE.SphereGeometry(0.11, 20, 14),
    new THREE.MeshBasicMaterial({ color: 0xffe2a0 }));
  goldOrb.add(goldCoreBall);
  var goldCoreGlow = makeGlow(0xffc760, 1.0, 1);
  goldOrb.add(goldCoreGlow);

  // Layers of small hexagons around the core, each layer turning its own way
  function hexShell(radius, count, size, color, opacity) {
    var pts = [], up = new THREE.Vector3(0, 1, 0), side = new THREE.Vector3(1, 0, 0);
    for (var h = 0; h < count; h++) {
      var y = 1 - (h + 0.5) / count * 2, rr = Math.sqrt(1 - y * y), th = golden * h * 1.7;
      var n = new THREE.Vector3(Math.cos(th) * rr, y, Math.sin(th) * rr).normalize();
      var u = new THREE.Vector3().crossVectors(Math.abs(n.y) > 0.9 ? side : up, n).normalize();
      var v = new THREE.Vector3().crossVectors(n, u);
      var c = n.clone().multiplyScalar(radius), corners = [];
      for (var k = 0; k < 6; k++) {
        var a = k * Math.PI / 3;
        corners.push(c.clone().addScaledVector(u, Math.cos(a) * size).addScaledVector(v, Math.sin(a) * size));
      }
      for (k = 0; k < 6; k++) pts.push(corners[k], corners[(k + 1) % 6]);
    }
    return new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts),
      new THREE.LineBasicMaterial({ color: color, transparent: true, opacity: opacity,
        blending: THREE.AdditiveBlending, depthWrite: false }));
  }
  var goldShells = [
    hexShell(0.27, 14, 0.06, 0xffd27a, 0.9),
    hexShell(0.43, 30, 0.065, 0xd9a441, 0.6),
    hexShell(0.6, 56, 0.06, 0xa8742a, 0.45)
  ];
  goldShells.forEach(function (sh) { goldOrb.add(sh); });

  // Thin data lines, with bright pulses flowing in to the core
  var DATA_LINES = isSmall ? 18 : 28, PULSES = 3, DATA_OUT = 1.15, DATA_IN = 0.14;
  var dataDirs = [], linePts = [];
  for (var dl = 0; dl < DATA_LINES; dl++) {
    var dd = new THREE.Vector3(Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random() * 2 - 1).normalize();
    dataDirs.push(dd);
    linePts.push(dd.clone().multiplyScalar(DATA_OUT), dd.clone().multiplyScalar(DATA_IN));
  }
  goldOrb.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(linePts),
    new THREE.LineBasicMaterial({ color: 0xc8923a, transparent: true, opacity: 0.16,
      blending: THREE.AdditiveBlending, depthWrite: false })));
  var pulsePos = new Float32Array(DATA_LINES * PULSES * 3);
  var pulseGeo = new THREE.BufferGeometry();
  pulseGeo.setAttribute("position", new THREE.BufferAttribute(pulsePos, 3));
  var pulseMat = new THREE.PointsMaterial({
    color: 0xffd88a, size: 0.06, map: glowTexture, transparent: true,
    blending: THREE.AdditiveBlending, depthWrite: false
  });
  goldOrb.add(new THREE.Points(pulseGeo, pulseMat));
  var dataOffsets = [];
  for (var dp = 0; dp < DATA_LINES * PULSES; dp++) dataOffsets.push(Math.random());
  var dataFlow = 0;

  var goldGlow = makeGlow(0xc8923a, 2.6, 0.8);
  goldOrb.add(goldGlow);
  var goldLight = new THREE.PointLight(0xd9a441, 0, 8, 2);
  goldOrb.add(goldLight);
  // Click the gold orb to hear the intro again
  var goldHit = new THREE.Mesh(new THREE.SphereGeometry(0.8, 12, 8), new THREE.MeshBasicMaterial({ visible: false }));
  goldHit.userData.section = "va";
  goldOrb.add(goldHit);
  goldOrb.visible = false;
  goldOrb.scale.setScalar(0.001);
  goldOrb.userData.base = V(2.2, 3.4, 0.6);
  scene.add(goldOrb);
  var goldLevel = 0, goldVoice = 0;

  /* =========================================================
     7. Layout (wide screen vs phone)
     ========================================================= */
  var view = {
    look: V(0, 2, 0), lookGoal: V(0, 2, 0), homeLook: V(0, 2, 0),
    dist: 9, distGoal: 9, homeDist: 9,
    yaw: 0, yawGoal: 0,
    pitch: 0.2, pitchGoal: 0.2,
    shiftX: 0, shiftY: 0, shiftXGoal: 0, shiftYGoal: 0, homeShiftY: 0
  };
  var phone = false;

  // The hologram video sits in the free space right of the 3D objects. No room = the small button shows instead.
  var homeDemo = document.getElementById("home-demo");
  var homeDemoVideo = homeDemo.querySelector("video");
  function placeHomeDemo(w, portrait, tanH) {
    var edge = 0;
    [[vaHolo, 0.62, 70], [holo, 0.72, 0], [shopHolo, 0.45, 82]].forEach(function (o) {
      var p = o[0].userData.base;
      var at = function (x) { return (0.5 + x / ((view.homeDist - p.z) * tanH) / 2) * w; };
      edge = Math.max(edge, at(p.x + o[1]), at(p.x) + o[2]);
    });
    var free = w - edge - 44;                       // 20px left, 24px right
    var room = !portrait && free >= 185;
    var size = Math.min(430, free);
    homeDemo.style.width = size + "px";
    homeDemo.style.left = edge + 20 + Math.min(50, (free - size) / 2) + "px";
    document.body.classList.toggle("has-home-demo", room);
  }

  function layout() {
    var w = window.innerWidth, h = window.innerHeight;
    var aspect = w / h;
    var portrait = aspect < 0.9;
    phone = w <= 760;
    holo.userData.baseScale = portrait ? 0.62 : 0.8;
    vaHolo.userData.baseScale = portrait ? 0.72 : 0.9;
    shopHolo.userData.baseScale = portrait ? 0.72 : 0.9;

    camera.fov = portrait ? 55 : 42;
    camera.aspect = aspect;

    // Where things float
    if (portrait) {
      orb.userData.base = V(0, 3.75, -0.3);
      parcel.userData.base = V(-1.75, 4.6, -0.2);
      parcel.userData.baseScale = 0.9;
      vaHolo.userData.base = V(1.75, 6.7, -0.8);
      holo.userData.base = V(1.8, 5.12, -0.6);
      shopHolo.userData.base = V(1.9, 3.72, 0.1);
      view.homeLook.set(0, 3.45, 0);
    } else {
      orb.userData.base = V(0, 3.5, -0.3);
      parcel.userData.base = V(-3.6, 1.75, 0.45);     // placeParcel moves it into the empty space
      vaHolo.userData.base = V(3.4, 4.25, -1.3);
      holo.userData.base = V(3.1, 2.55, -0.7);
      shopHolo.userData.base = V(3.55, 1.05, 0.3);
      view.homeLook.set(0, 2.2, 0);
    }
    envelope.userData.base = V(1.35, 1.13, 0.55);
    goldOrb.userData.base = portrait ? V(0.9, 5.9, 0.8) : V(2.2, 3.4, 0.6);

    // Pull the camera back far enough so everything fits the width
    var halfWidth = portrait ? 2.9 : 4.9;
    var hfov = 2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2) * aspect);
    var fitDist = halfWidth / Math.tan(hfov / 2) + 1.2;
    view.homeDist = Math.max(portrait ? 9.5 : 9, Math.min(fitDist, 17));
    placeHomeDemo(w, portrait, Math.tan(hfov / 2));

    // On phones the name block sits at the top, so the scene moves a bit lower
    view.homeShiftY = portrait ? -h * (phone ? 0.108 : 0.12) : -h * 0.03;

    renderer.setSize(w, h);
    fridayMat.uniforms.uScale.value = renderer.domElement.height / 2;
    if (lab) {
      lab.setPhone(phone || portrait);
      lab.setScale(renderer.domElement.height / 2);
      placeGalaxy(portrait);
    }
    refocus();
    placeTools(w, h, portrait);
    if (!portrait) placeParcel(w, h);
    camera.updateProjectionMatrix();
  }

  // The camera at its home spot, whatever it is doing now
  function homeCamera(w, h) {
    var cam = camera.clone();
    cam.position.set(view.homeLook.x, view.homeLook.y + Math.sin(0.2) * view.homeDist, view.homeLook.z + Math.cos(0.2) * view.homeDist);
    cam.lookAt(view.homeLook);
    cam.setViewOffset(w, h, 0, view.homeShiftY, w, h);
    cam.updateMatrixWorld();
    return cam;
  }

  // Tools list: under the buttons, left of the desk. Fewest columns that fit; no room = a moving row at the bottom.
  var portraitNow = function () { return window.innerWidth / window.innerHeight < 0.9; };
  var toolsBox = document.getElementById("tools");
  var toolsList = toolsBox.querySelector("ul");
  var toolsCopy = toolsList.cloneNode(true);     // makes the moving row endless
  toolsCopy.setAttribute("aria-hidden", "true");
  toolsList.parentNode.appendChild(toolsCopy);
  function placeTools(w, h, portrait) {
    var act = hero.querySelector(".hero-act"), pill = hero.querySelector(".demo-pill");
    var under = pill.offsetHeight ? pill : act;
    var top = under.offsetTop + under.offsetHeight + 24;
    var freeH = h - hero.offsetTop - top - 18;
    var desk = V(-2.6, 1, 1.1).project(homeCamera(w, h));
    var freeW = (desk.x * 0.5 + 0.5) * w - hero.offsetLeft - 8;
    var fits = false;
    document.body.classList.remove("tools-strip");
    toolsBox.style.top = top + "px";
    // [columns, tight rows]. Tight rows also when that leaves the floating box more room.
    [[1, 0], [2, 0], [2, 1], [3, 0], [3, 1]].forEach(function (o) {
      if (portrait || phone || (fits && !(o[0] === 2 && o[1] && freeW - toolsBox.offsetWidth < 122))) return;
      toolsBox.classList.toggle("tight", !!o[1]);
      toolsList.style.gridTemplateRows = "repeat(" + Math.ceil(toolsList.children.length / o[0]) + ", auto)";
      fits = toolsBox.offsetWidth <= freeW && toolsBox.offsetHeight <= freeH;
    });
    document.body.classList.toggle("tools-strip", !fits);
  }

  // The box floats in the empty space at the left: between the tools list and the desk,
  // or under the list, or (when the tools are in the bottom row) under the buttons.
  function placeParcel(w, h) {
    var cam = homeCamera(w, h), z = 0.45;
    var px = function (v) { v.project(cam); return (v.x * 0.5 + 0.5) * w; };
    var left = hero.offsetLeft, listRight = left + toolsBox.offsetWidth;
    var listBottom = hero.offsetTop + toolsBox.offsetTop + toolsBox.offsetHeight;
    var deskLeft = px(V(-2.6, 1, 1.1));
    var unit = px(V(-2.6, 1.75, z)) - px(V(-3.6, 1.75, z));     // pixels in one step of the scene
    var full = 0.76 * unit, size, x, y;
    if (document.body.classList.contains("tools-strip")) {
      var top = hero.offsetTop + parseFloat(toolsBox.style.top) - 24, end = h - 50;
      size = Math.min(full, (end - top - 44) / 1.2, (deskLeft - left) / 1.5);
      x = (left + deskLeft) / 2;
      y = (top + end) / 2 + 16;
    } else if (deskLeft - listRight > 130) {                    // right beside the desk, well below the 3D Lab label
      size = Math.min(full, (deskLeft - listRight) / 1.45);
      x = Math.max((listRight + deskLeft) / 2, deskLeft - size * 1.05);
      y = Math.max(h * 0.655, hero.offsetTop + parseFloat(toolsBox.style.top) - 24 + size * 1.05);
    } else {
      size = Math.min(full, (h - listBottom - 16) / 1.4);
      x = left + toolsBox.offsetWidth / 2;
      y = (listBottom + h) / 2 + 4;
    }
    parcel.userData.baseScale = Math.max(0.3, size / full);
    var dir = V(x / w * 2 - 1, 1 - y / h * 2, 0.5).unproject(cam).sub(cam.position);
    parcel.userData.base.copy(cam.position).addScaledVector(dir, (z - cam.position.z) / dir.z);
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { layout(); });

  // The galaxy sits in the empty space between the name block and the orb
  function placeGalaxy(portrait) {
    var g = lab.galaxy.userData;
    if (portrait) { g.base.set(-1.6, 6.62, -0.8); g.baseScale = 0.6; return; }
    var w = window.innerWidth, h = window.innerHeight, right = 0;
    hero.querySelectorAll("h1, .hero-title, .hero-tags span").forEach(function (el) {
      var r = document.createRange();
      r.selectNodeContents(el);
      var b = r.getBoundingClientRect();
      right = Math.max(right, b.right + 14);
    });
    var free = w / 2 - 125 - right;            // up to the label over the orb
    var rad = Math.max(64, Math.min(free * 0.46, h * 0.16));
    var cx = right + Math.max(rad * 1.08, Math.min(free / 2, rad * 1.7));
    var cy = Math.max(178, h * 0.235);
    if (free < 120) { rad = 44; cx = w / 2 - 125 - rad - 12; cy = 132; }   // small window: beside the name
    // turn that spot on the screen into a spot in the scene
    var cam = homeCamera(w, h);
    var dir = V(cx / w * 2 - 1, 1 - cy / h * 2, 0.5).unproject(cam).sub(cam.position);
    g.base.copy(cam.position).addScaledVector(dir, (-1 - cam.position.z) / dir.z);
    var edge = g.base.clone().add(V(1, 0, 0)).project(cam);
    g.baseScale = rad / Math.max(1, (edge.x * 0.5 + 0.5) * w - cx);
  }

  /* ---------- Camera focus ---------- */
  var focusPoint = {
    about: function () { return orb.userData.base.clone(); },
    ai: function () { return centerMonitor.position.clone(); },
    ecommerce: function () { return parcel.userData.base.clone(); },
    va: function () { return goldOrb.userData.base.clone(); },
    stores: function () { return shopHolo.userData.base.clone(); },
    contact: function () { return envelope.userData.base.clone().add(V(0, 0.2, 0)); },
    projects: function () { return holo.userData.base.clone().add(V(0, -0.2, 0)); },
    lab: function () { return lab ? lab.look.clone() : view.homeLook.clone(); }
  };
  function labDistance() {
    var w = window.innerWidth, h = window.innerHeight;
    return phone ? lab.distance(camera.fov, h, w, h * 0.5 - 96)
                 : lab.distance(camera.fov, h, w - (holoWrap.offsetWidth || 460) - 40, h - 96);
  }

  function refocus() {
    var w = window.innerWidth, h = window.innerHeight;
    var labOn = currentSection === "lab" && lab;
    view.pitchGoal = !labOn ? 0.2 : lab.current() === "map" ? 0.56 : 0.1;
    if (labOn) {
      view.lookGoal.copy(focusPoint.lab());
      view.distGoal = labDistance();
      view.yawGoal = 0;
      view.shiftXGoal = phone ? 0 : ((holoWrap.offsetWidth || 460) + 14) / 2;
      view.shiftYGoal = phone ? h * 0.25 - 48 : -24;
    } else if (currentSection) {
      view.lookGoal.copy(focusPoint[currentSection]());
      view.distGoal = view.homeDist * (currentSection === "contact" ? 0.5 : currentSection === "va" ? 0.48 : 0.62);
      var pos = PANEL_POS[currentSection] || "right";
      if (phone) {
        view.shiftXGoal = 0;
        view.shiftYGoal = h * (currentSection === "projects" ? 0.36 : 0.31);  // above the hologram
      } else if (pos === "left") {
        view.shiftXGoal = -((holoWrap.offsetWidth || 460) + 14) / 2;        // right of the hologram
        view.shiftYGoal = 0;
      } else if (pos === "bottom") {
        view.shiftXGoal = 0;
        view.shiftYGoal = ((holoWrap.offsetHeight || h * 0.5) + 4) / 2;     // above the hologram
      } else {
        view.shiftXGoal = ((holoWrap.offsetWidth || 460) + 14) / 2;         // left of the hologram
        view.shiftYGoal = 0;
      }
    } else if (chatting && !voiceMode) {
      // orb sits above the question box
      view.lookGoal.copy(orb.userData.base);
      view.distGoal = view.homeDist * (phone ? 0.62 : 0.8);
      view.shiftXGoal = 0;
      view.shiftYGoal = h * (phone ? 0.27 : 0.15);
    } else if (talking || chatting) {
      view.lookGoal.copy(orb.userData.base).add(V(0, -0.35, 0));
      view.distGoal = view.homeDist * 0.72;
      view.shiftXGoal = 0;
      view.shiftYGoal = phone ? -h * 0.05 : 0;
    } else {
      view.lookGoal.copy(view.homeLook);
      view.distGoal = view.homeDist;
      view.shiftXGoal = 0;
      view.shiftYGoal = view.homeShiftY;
    }
  }

  onOpen = function (name) {
    if (inTimeline) leaveTimeline(true);
    labNav.classList.toggle("show", name === "lab" && !!lab);
    if (name === "lab" && lab) showLab(labWanted);
    else if (lab) lab.stopTour();
    labWanted = "map";
    refocus();
  };
  onClose = function () { if (lab) lab.stopTour(); labNav.classList.remove("show"); refocus(); backToTimeline(); };
  onTalkStart = function () { refocus(); updateTalkLabel(); };
  onTalkEnd = function () { refocus(); updateTalkLabel(); backToTimeline(); };
  onChatChange = function () {
    refocus();
    updateTalkLabel();
    backToTimeline();
    if (inTimeline && !chatting) frameBox.contentWindow.focus();
  };

  /* =========================================================
     8. Floating labels
     ========================================================= */
  var labelsWrap = document.getElementById("labels");
  var labelDefs = [
    // yPhone: on phones the orb label sits under the orb, and the monitors label on the monitors
    { section: "about", text: "Click to know more about me", obj: orb, y: 1.15, yPhone: -1.0, talk: true },
    { section: "ai", text: "AI Automation", obj: centerMonitor, y: 0.72, yPhone: -0.6 },
    { section: "run", text: "Click to expand", obj: centerMonitor, y: -0.86, yPhone: -1.02, run: true },
    { section: "ecommerce", text: "E-commerce", obj: parcel, y: 0.68 },
    { section: "va", text: "Virtual Assistant", obj: vaHolo, y: 0.6 },
    { section: "stores", text: "Shopify Stores I Built", obj: shopHolo, y: 0.72 },
    { section: "contact", text: "Contact", obj: envelope, y: 0.35 },
    { section: "projects", text: "Projects", obj: holo, y: 0.72 }
  ];
  if (lab) labelDefs.push({ section: "lab", text: "3D Lab", obj: lab.galaxy, y: -1.28, yPhone: -1.2, free: true });
  var talkLabel = null;
  labelDefs.forEach(function (def) {
    var el = document.createElement("button");
    el.className = "label" + (def.talk ? " talk-label" : "") + (def.run ? " run-label" : "");
    el.textContent = def.text;
    el.addEventListener("click", function () {
      if (def.talk) orbTap();
      else if (def.run) growRun();
      else openSection(def.section);
    });
    labelsWrap.appendChild(el);
    def.el = el;
    if (def.talk) talkLabel = el;
  });
  function updateTalkLabel() {
    talkLabel.textContent = talking ? "Speaking... click to skip" :
      !chatting ? "Click to know more about me" :
      listening ? "Listening... click when done" :
      speaking ? "Speaking... click to stop" :
      chatBox.dataset.mode === "thinking" ? "Thinking..." :
      voiceMode && chatState.textContent !== IDLE_TEXT ? chatState.textContent :
      Rec ? "Click me to talk" : "Ask me anything";
    talkLabel.classList.toggle("speaking", talking || speaking || listening);
  }

  var tmpV = new THREE.Vector3();
  function updateLabels() {
    var w = window.innerWidth, h = window.innerHeight;
    var heroBox = hero.classList.contains("hide") ? null : hero.getBoundingClientRect();
    labelDefs.forEach(function (def) {
      var obj = typeof def.obj === "function" ? def.obj() : def.obj;
      tmpV.copy(obj.position);
      var dy = (phone && def.yPhone !== undefined) ? def.yPhone : def.y;
      tmpV.y += dy * (obj.userData.baseScale || 1);
      tmpV.project(camera);
      var x = (tmpV.x * 0.5 + 0.5) * w;
      var y = (-tmpV.y * 0.5 + 0.5) * h;
      // Hidden while a panel is open, while talking (except the orb label),
      // off screen, or where it would sit on the name block
      var visible = !currentSection && dive < 0.02 && ((!talking && !chatting) || def.talk) &&
                    tmpV.z < 1 && x > 20 && x < w - 20 && y > 70 && y < h - 10;
      if (visible && heroBox && def.obj === parcel && !portraitNow() && !document.body.classList.contains("tools-strip")) {
        var list = toolsBox.getBoundingClientRect();
        var btn = hero.querySelector(".hire").getBoundingClientRect();
        if ((x < list.right + 60 && y < list.bottom + 34) || (x < btn.right + 56 && y < btn.bottom + 34)) visible = false;
      } else if (visible && heroBox && !def.talk && !def.free &&
          x > heroBox.left - 60 && x < heroBox.right + 60 && y > heroBox.top - 10 && y < heroBox.bottom + (phone || document.body.classList.contains("has-home-demo") ? 30 : 90)) {
        visible = false;
      }
      def.el.classList.toggle("hidden", !visible);
      def.el.classList.toggle("hover", hovered === def.section);
      if (visible) {
        def.el.style.transform = "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px) translate(-50%,-100%)";
      }
    });
  }

  /* =========================================================
     9. Mouse / touch
     ========================================================= */
  var raycaster = new THREE.Raycaster();
  var pointer = new THREE.Vector2();
  var hovered = null;
  var down = null;
  var dragging = false;

  function setPointer(e) {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
  }
  function pick() {
    raycaster.setFromCamera(pointer, camera);
    var hits = raycaster.intersectObjects(clickTargets, false);
    return hits.length ? hits[0].object.userData.section : null;
  }

  // the middle monitor grows into the big video
  function growRun() {
    var a = new THREE.Vector3(-0.76, 0, 0.04).applyMatrix4(centerMonitor.matrixWorld).project(camera);
    var b = new THREE.Vector3(0.76, 0, 0.04).applyMatrix4(centerMonitor.matrixWorld).project(camera);
    openRun({ x: ((a.x + b.x) / 4 + 0.5) * window.innerWidth, y: (0.5 - (a.y + b.y) / 4) * window.innerHeight,
              w: Math.abs(b.x - a.x) / 2 * window.innerWidth });
  }

  /* ---------- 3D Lab: panel buttons, hover projector, turn and zoom ---------- */
  var labPop = document.getElementById("lab-pop");
  var labPopOver = false, labPopUntil = 0, labPopOpen = false;
  var fingers = {}, pinch = 0;

  function labOpen() { return currentSection === "lab" && !!lab; }
  function press(list, on) { list.forEach(function (b) { b.setAttribute("aria-pressed", String(on(b))); }); }
  var labTabs = document.querySelectorAll("[data-lab-tab]");
  var labNodes = document.querySelectorAll("#lab-nodes button");
  var labSpots = document.querySelectorAll("#lab-spots button");
  var labTour = document.getElementById("lab-tour");

  // All 3D projects, in the order you scroll through them
  var labList = Array.prototype.map.call(labTabs, function (b) { return b.dataset.labTab; });
  var labNav = document.getElementById("lab-nav");
  var labWheel = 0, labWheelAt = 0;

  function stepLab(dir) {
    if (!labOpen()) return;
    var i = (labList.indexOf(lab.current()) + dir + labList.length) % labList.length;
    showLab(labList[i], dir);
    panel.scrollTop = 0;
    refocus();
  }

  function showLab(name, dir) {
    lab.show(name, dir);
    var at = labList.indexOf(name);
    labNav.querySelector("b").textContent = labTabs[at].textContent;
    labNav.querySelector("span").textContent = (at + 1) + " of " + labList.length;
    press(labTabs, function (b) { return b.dataset.labTab === name; });
    document.querySelectorAll("[data-lab-view]").forEach(function (v) { v.hidden = v.dataset.labView !== name; });
    press(labNodes, function () { return false; });
    press(labSpots, function () { return false; });
  }
  if (lab) {
    lab.onSelect(function (s) {
      if (s.tour) { labTour.textContent = s.tour === "start" ? "Stop" : "Follow one product"; return; }
      var list = s.which === "map" ? labNodes : labSpots;
      press(list, function (b) { return b === list[s.index]; });
      // bring the picked step into view inside the panel
      var b = list[s.index];
      if (b) {
        var pr = panel.getBoundingClientRect(), br = b.getBoundingClientRect();
        if (br.top < pr.top + 60 || br.bottom > pr.bottom - 44)
          panel.scrollBy({ top: br.top - pr.top - pr.height * 0.4, behavior: reduceMotion ? "auto" : "smooth" });
      }
    });
    labTabs.forEach(function (b) { b.addEventListener("click", function () {
      var dir = labList.indexOf(b.dataset.labTab) - labList.indexOf(lab.current());
      if (dir) stepLab(dir);
    }); });
    labNav.querySelectorAll("[data-step]").forEach(function (b) { b.addEventListener("click", function () { stepLab(Number(b.dataset.step)); }); });
    labNav.querySelectorAll("[data-zoom]").forEach(function (b) { b.addEventListener("click", function () { lab.zoomBy(Number(b.dataset.zoom)); }); });
    document.addEventListener("keydown", function (e) {
      if (!labOpen() || /INPUT|TEXTAREA/.test(e.target.tagName) || panel.contains(e.target)) return;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") stepLab(1);
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") stepLab(-1);
    });
    [labNodes, labSpots].forEach(function (list) {
      list.forEach(function (b, i) {
        b.addEventListener("click", function () { lab.select(b.getAttribute("aria-pressed") === "true" ? -1 : i); });
      });
    });
    labTour.addEventListener("click", function () { if (lab.touring()) { lab.stopTour(); lab.select(-1); } else lab.startTour(); });
    labPop.querySelectorAll("[data-lab]").forEach(function (b) {
      b.addEventListener("click", function () { labWanted = b.dataset.lab; openSection("lab"); });
    });
    labPop.addEventListener("pointerenter", function () { labPopOver = true; });
    labPop.addEventListener("pointerleave", function () { labPopOver = false; });
    labelDefs.forEach(function (d) {
      if (d.section !== "lab") return;
      ["pointerenter", "focus"].forEach(function (n) { d.el.addEventListener(n, function (e) { if (e.pointerType !== "touch") d.over = true; }); });
      ["pointerleave", "blur"].forEach(function (n) { d.el.addEventListener(n, function () { d.over = false; }); });
      lab.label = d;
    });
    canvas.addEventListener("wheel", function (e) {
      if (!labOpen()) return;
      e.preventDefault();
      if (e.ctrlKey) { lab.zoomBy(Math.exp(Math.max(-60, Math.min(60, e.deltaY)) * 0.006)); return; }   // touchpad pinch
      // one scroll = one project
      var now = performance.now();
      if (now - labWheelAt < 850) return;
      if (now - labWheelAt > 1400 && Math.abs(labWheel) < 1) labWheel = 0;
      labWheel += e.deltaY;
      if (Math.abs(labWheel) > 40) { stepLab(labWheel > 0 ? 1 : -1); labWheel = 0; labWheelAt = now; }
    }, { passive: false });
  }

  // The projector stays while the mouse is on the galaxy, its label or the cards
  function updateLabPop(now) {
    if (hovered === "lab" || labPopOver || lab.label.over) labPopUntil = now + 260;
    var show = now < labPopUntil && dive < 0.02 && !currentSection && !talking && !chatting;
    if (show !== labPopOpen) {
      labPopOpen = show;
      labPop.classList.toggle("show", show);
      labPop.setAttribute("aria-hidden", String(!show));
      if (show) labPop.dataset.placed = "";
    }
    if (show) {
      tmpV.copy(lab.galaxy.position).project(camera);
      var x = (tmpV.x * 0.5 + 0.5) * window.innerWidth, y = (-tmpV.y * 0.5 + 0.5) * window.innerHeight;
      var half = labPop.offsetWidth / 2, left = Math.max(half + 10, Math.min(window.innerWidth - half - 10, x));
      if (!labPop.dataset.placed) {            // the cards stay still while they are open
        labPop.dataset.placed = String(left - half);
        labPop.style.transform = "translate(" + (left - half).toFixed(1) + "px," + y.toFixed(1) + "px)";
      }
      labPop.style.setProperty("--from", (x - Number(labPop.dataset.placed)).toFixed(1) + "px");
    }
    return show;
  }

  /* ---------- The timeline: scroll on the desk to go into the monitor ----------
     It lives in its own frame (timeline/index.html). While it is open this 3D
     scene rests. Menu buttons and the buttons inside it open the normal panels,
     and closing a panel goes back to the same place on the timeline. */
  var frameBox = document.getElementById("timeline");
  var tourHint = document.getElementById("tour-hint");
  var tourFlash = document.getElementById("tour-flash");
  var dive = 0, diveGoal = 0;         // 0 = desk, 1 = at the monitor
  var inTimeline = false, comeBack = false, timelineState = "off", flash = 0, wheelSum = 0;
  var goPlace = null;                 // where Friday is taking the visitor from the desk
  glideTo = function (id, a, b, sec) { tellTimeline({ type: "glide", id: id, a: a, b: b, sec: sec }); };
  onTimeline = function () { return inTimeline; };
  var deskScreen = onScreen;
  onScreen = function () { return inTimeline ? "his timeline, " + (buddy.at || "the start") : deskScreen(); };
  guideTo = function (p) {
    if (timelineState === "failed" || currentSection) return false;
    if (p.desk) { if (inTimeline) leaveTimeline(false); return true; }
    if (inTimeline) { tellTimeline(p.step ? { type: "step", by: p.step } : { type: "jump", id: p.id, u: p.u }); return true; }
    if (p.step) return false;
    loadTimeline();
    goPlace = p;
    diveGoal = 1;
    return true;
  };

  function tellTimeline(m) { m.portfolio = true; frameBox.contentWindow.postMessage(m, "*"); }
  function loadTimeline() {
    if (timelineState !== "off") return;
    timelineState = "loading";
    frameBox.src = "timeline/index.html?v=21#in";
  }
  function deskFree() {
    return !inTimeline && !currentSection && !talking && !chatting && !lightbox.classList.contains("open") && !runOpen() &&
      timelineState !== "failed" && !(window.FloydIntro && window.FloydIntro.covering);
  }
  function enterTimeline(how, id, u) {
    inTimeline = true;
    comeBack = false;
    frameBox.classList.add("show");
    frameBox.setAttribute("aria-hidden", "false");
    document.body.classList.add("in-timeline");
    tellTimeline({ type: how, id: id, u: u });
    if (!chatting) frameBox.contentWindow.focus();
    buddyStart();
    flash = 0;
    tourFlash.style.opacity = 0;
  }
  // stay = come back here when the panel or the talk closes
  function leaveTimeline(stay) {
    inTimeline = false;
    comeBack = !!stay;
    tellTimeline({ type: "pause" });
    tourPause();
    storyStop();
    story.blocked = false;
    goPlace = null;
    frameBox.classList.remove("show");
    frameBox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("in-timeline");
    window.focus();
    flash = 1;
    diveGoal = 0;
    dive = stay ? 0 : 0.96;
    clock.getDelta();
  }
  function backToTimeline() {
    if (!comeBack) return;
    setTimeout(function () {
      if (comeBack && !currentSection && !talking && !chatting) enterTimeline("resume");
    }, 60);
  }
  window.addEventListener("message", function (e) {
    if (e.source !== frameBox.contentWindow || !e.data || !e.data.timeline) return;
    var m = e.data;
    if (m.type === "ready") timelineState = "ready";
    else if (m.type === "touch") wakeSound();
    else if (m.type === "scrolled") tourPause();
    else if (m.type === "failed") { timelineState = "failed"; diveGoal = 0; goPlace = null; }
    else if (!inTimeline) return;
    else if (m.type === "at") { buddy.vel = m.vel; buddy.end = m.end; buddy.ex = m.x; buddy.ey = m.y; buddy.at = m.on; buddy.id = m.id; buddy.u = m.u; if (Math.abs(m.vel) > 0.05) buddy.still = performance.now(); }
    else if (m.type === "back" && m.esc && chatting) { tellTimeline({ type: "wake" }); closeChat(); }
    else if (m.type === "back") leaveTimeline(false);
    else if (m.type === "open" && (m.section === "run" || m.section === "lead")) {
      tourPause();
      storyStop();
      tellTimeline({ type: "pause" });
      onRunClose = function () { onRunClose = function () {}; if (inTimeline) { tellTimeline({ type: "resume" }); frameBox.contentWindow.focus(); } };
      openRun(null, m.section);
    } else if (m.type === "open" && document.querySelector('.section[data-section="' + m.section + '"]')) {
      if (m.which) labWanted = m.which;
      openSection(m.section);
    } else if (m.type === "talk") { if (!chatting || (!listening && !speaking)) orbTap(); }
  });
  // get it ready quietly once the desk is showing
  (function waitForDesk() {
    if (!started || (window.FloydIntro && window.FloydIntro.covering)) { setTimeout(waitForDesk, 400); return; }
    startRunVideo();
    setTimeout(loadTimeline, 1500);
  })();
  function goIn() { loadTimeline(); if (deskFree()) diveGoal = 1; }
  tourHint.addEventListener("click", goIn);
  window.addEventListener("wheel", function (e) {
    if (!deskFree() || e.ctrlKey) return;
    e.preventDefault();
    wheelSum = e.deltaY > 0 ? wheelSum + e.deltaY : 0;
    if (wheelSum > 50) { wheelSum = 0; goIn(); }
    if (e.deltaY < 0) diveGoal = 0;
  }, { passive: false });
  document.addEventListener("keydown", function (e) {
    if (!deskFree() || /INPUT|TEXTAREA/.test(e.target.tagName)) return;
    if (e.key === "ArrowDown" || e.key === "PageDown") { e.preventDefault(); goIn(); }
    if (e.key === "ArrowUp" || e.key === "PageUp" || e.key === "Escape") diveGoal = 0;
  });
  document.querySelector("[data-home]").addEventListener("click", function () {
    if (inTimeline) leaveTimeline(false);
    comeBack = false;
    diveGoal = 0;
  });

  var diveLook = new THREE.Vector3(), diveTo = new THREE.Vector3();
  // Moves the camera into the monitor. Returns how far it is (0 to 1).
  function updateDive(dt) {
    if (goPlace && ((!chatting && !tour.waiting) || currentSection)) goPlace = null;
    if (!deskFree() && !inTimeline && !goPlace) diveGoal = 0;
    var speed = diveGoal ? (reduceMotion ? 3 : 0.75) : 1.3;
    dive = diveGoal > dive ? Math.min(diveGoal, dive + dt * speed) : Math.max(diveGoal, dive - dt * speed);
    var k = dive * dive * (3 - 2 * dive);
    if (dive > 0) {
      diveTo.copy(centerMonitor.position);
      diveTo.z += 0.5;
      diveTo.y += 0.01;
      camera.position.lerp(diveTo, k);
      diveLook.copy(view.look).lerp(centerMonitor.position, Math.min(1, k * 1.25));
    }
    flash = Math.max(0, flash - dt * 1.5);
    var ready = timelineState === "ready";
    tourFlash.style.opacity = Math.max(flash, ready ? Math.max(0, (dive - 0.86) / 0.14) : 0).toFixed(3);
    hero.classList.toggle("away", dive > 0.06);
    tourHint.classList.toggle("show", deskFree() && (dive < 0.04 || (dive > 0.9 && !ready)));
    tourHint.lastChild.textContent = dive > 0.9 && !ready ? "Loading the timeline" : isSmall ? "Swipe up to explore" : "Scroll to explore";
    if (dive >= 1 && ready && !inTimeline) {
      if (goPlace) { var g = goPlace; goPlace = null; enterTimeline("jump", g.id, g.u); }
      else enterTimeline("start");
    }
    return k;
  }

  /* ---------- Friday at the side of the timeline ----------
     He is there on every stop, leans with the scroll, moves with his voice and
     flies into the big orb at the end. Click him to talk. */
  var buddy = { el: document.getElementById("buddy"), c: document.getElementById("buddy-orb"), label: document.getElementById("buddy-label"),
                vel: 0, end: 0, ex: 0, ey: 0, y: 0, lean: 0, on: false, still: 0, nudges: 0, since: 0, last: 0, t: 0, sparks: [] };
  (function () {
    var n = isSmall ? 520 : 900, ga = Math.PI * (3 - Math.sqrt(5)), dpr = Math.min(window.devicePixelRatio || 1, 2);
    buddy.c.width = buddy.c.height = 240 * dpr;
    buddy.g = buddy.c.getContext("2d");
    buddy.g.scale(dpr, dpr);
    buddy.pts = [];
    for (var i = 0; i < n; i++) {
      var y = 1 - (i / (n - 1)) * 2, q = Math.sqrt(1 - y * y), stray = i % 11 === 0;
      buddy.pts.push([Math.cos(ga * i) * q, y, Math.sin(ga * i) * q, stray ? 1.06 + Math.random() * 0.3 : 1]);
    }
    buddy.bins = [];
    for (var c = 0; c < 6; c++) for (var a = 0; a < 5; a++) {
      var k = c / 5, r = k < 0.5 ? lerp(46, 150, k * 2) : lerp(150, 248, k * 2 - 1), g = k < 0.5 ? lerp(96, 70, k * 2) : lerp(70, 176, k * 2 - 1);
      buddy.bins.push({ color: "rgba(" + Math.round(r) + "," + Math.round(g) + ",255," + (0.16 + a * 0.21).toFixed(2) + ")", p: [] });
    }
  })();
  function buddyDraw(dt) {
    var g = buddy.g, t = buddy.t, lv = fridayVoice, R = (isSmall ? 23 : 31) * (1 + talkLevel * 0.08 + lv * 0.16), C = 120;
    g.globalCompositeOperation = "source-over";
    g.clearRect(0, 0, 240, 240);
    var halo = g.createRadialGradient(C, C, R * 0.5, C, C, Math.min(118, R * (2.5 + lv * 1.1)));
    halo.addColorStop(0, "rgba(140,90,255," + (0.42 + lv * 0.35).toFixed(3) + ")");
    halo.addColorStop(0.4, "rgba(110,70,255,0.13)");
    halo.addColorStop(1, "rgba(90,70,255,0)");
    g.fillStyle = halo;
    g.fillRect(0, 0, 240, 240);
    var heart = g.createRadialGradient(C, C, 0, C, C, R);
    heart.addColorStop(0, "rgba(9,4,34,0.94)");
    heart.addColorStop(0.72, "rgba(20,9,66,0.9)");
    heart.addColorStop(1, "rgba(110,62,250,0.55)");
    g.fillStyle = heart;
    g.beginPath(); g.arc(C, C, R * 0.97, 0, 6.2832); g.fill();
    g.globalCompositeOperation = "lighter";
    // sparks left behind while scrolling
    if (Math.abs(buddy.vel) > 0.12 && buddy.sparks.length < 34 && motion === 1) for (var s = 0; s < 2; s++) {
      var a0 = Math.random() * 6.28;
      buddy.sparks.push({ x: C + Math.cos(a0) * R * 0.8, y: C + Math.sin(a0) * R * 0.8, vx: (Math.random() - 0.5) * 22, vy: buddy.vel * 46 + (Math.random() - 0.5) * 20, l: 1 });
    }
    buddy.sparks = buddy.sparks.filter(function (p) {
      p.l -= dt * 1.25; p.x += p.vx * dt; p.y += p.vy * dt;
      if (p.l <= 0) return false;
      g.fillStyle = "rgba(190,150,255," + (p.l * 0.8).toFixed(2) + ")";
      g.fillRect(p.x, p.y, 1.9, 1.9);
      return true;
    });
    var ry = t * (0.3 + talkLevel * 0.35), cy = Math.cos(ry), sy = Math.sin(ry), rx = 0.35 + buddy.lean * 0.5, cx = Math.cos(rx), sx = Math.sin(rx);
    var amp = 0.05 + talkLevel * 0.05 + lv * 0.34;
    buddy.bins.forEach(function (b) { b.p.length = 0; });
    for (var i = 0; i < buddy.pts.length; i++) {
      var q = buddy.pts[i], X = q[0], Y = q[1], Z = q[2];
      var w = Math.sin(X * 3.1 + t * 0.7 + 1.6 * Math.sin(Y * 2.3 - t * 0.5)) * 0.5 + Math.sin(Y * 4.3 - t * 0.6 + 1.4 * Math.sin(Z * 3.1 + t * 0.4)) * 0.35 + Math.sin(Z * 6.7 + X * 4 + t) * 0.15;
      var k = R * q[3] * (1 + amp * w), x = X * cy + Z * sy, z = -X * sy + Z * cy, y2 = Y * cx - z * sx, z2 = Y * sx + z * cx;
      if (z2 < -0.12) continue;
      var rim = 1 - z2, bright = q[3] > 1 ? 0.3 : 0.16 + 0.62 * Math.max(0, Math.min(1, (w + 0.35) / 1.2)) + 0.5 * rim * rim;
      var col = Math.max(0, Math.min(5, Math.round((w + 0.55) / 1.35 * 5))), al = Math.max(0, Math.min(4, Math.floor(bright * 5)));
      buddy.bins[col * 5 + al].p.push(C + x * k, C - y2 * k, (0.95 + 0.7 * Math.max(0, w)) * (isSmall ? 1.05 : 1.2));
    }
    buddy.bins.forEach(function (b) {
      if (!b.p.length) return;
      g.fillStyle = b.color;
      for (var j = 0; j < b.p.length; j += 3) { var d = b.p[j + 2]; g.fillRect(b.p[j] - d / 2, b.p[j + 1] - d / 2, d, d); }
    });
    // rings: blue ripples while he listens, a running arc while he thinks
    g.lineWidth = 1.6;
    if (listening) for (var h = 0; h < 2; h++) {
      var f = (t * 0.7 + h * 0.5) % 1;
      g.strokeStyle = "rgba(126,226,255," + ((1 - f) * 0.8).toFixed(3) + ")";
      g.beginPath(); g.arc(C, C, R * (1.25 + f * 0.95), 0, 6.2832); g.stroke();
    }
    if (chatting && chatBox.dataset.mode === "thinking") {
      g.strokeStyle = "rgba(210,180,255,0.9)";
      g.beginPath(); g.arc(C, C, R * 1.42, t * 4.2, t * 4.2 + 1.9); g.stroke();
    }
  }
  function buddyFrame(now) {
    if (!inTimeline) { buddy.on = false; return; }
    requestAnimationFrame(buddyFrame);
    var dt = Math.min(0.05, Math.max(0, (now - buddy.last) / 1000)), w = window.innerWidth, h = window.innerHeight, phone = w <= 760;
    buddy.last = now;
    buddy.t += dt * motion;
    storyTick(buddy.id, buddy.u, now);
    talkLevel = lerp(talkLevel, talking || speaking || story.node ? 1 : listening ? 0.6 : 0, Math.min(1, dt * 4));
    talkKick = Math.max(0, talkKick - dt * 4);
    fridayVoice = lerp(fridayVoice, fridayVoiceLevel(performance.now()), Math.min(1, dt * 12));
    buddy.lean = lerp(buddy.lean, Math.max(-1, Math.min(1, buddy.vel * 0.9)) * motion, Math.min(1, dt * 5));
    var e = buddy.end * buddy.end * (3 - 2 * buddy.end);
    var x0 = phone ? w - 48 : w - 92, y0 = phone ? 122 : h - 96;
    var x = lerp(x0, buddy.ex * w, e) + Math.sin(buddy.t * 0.7) * 3, y = lerp(y0, buddy.ey * h, e) + Math.sin(buddy.t * 1.1) * 5 + buddy.lean * (phone ? 16 : 34) * (1 - e);
    buddy.el.style.transform = "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px)";
    buddy.c.style.setProperty("--big", (1 + e * 1.6).toFixed(3));
    buddy.c.style.opacity = Math.max(0, 1 - Math.max(0, e - 0.55) / 0.4).toFixed(3);
    buddy.el.classList.toggle("end", e > 0.5);
    if (e < 0.98) buddyDraw(dt);
    if (fridayVoice > 0.004 || buddy.sent) { buddy.sent = fridayVoice > 0.004; tellTimeline({ type: "voice", level: fridayVoice }); }
    // the small label: what he is doing, or an offer when the visitor has stopped for a while
    var idle = now - buddy.still, text = "";
    if (chatting) {
      text = listening ? "Listening" : speaking ? "" : chatBox.dataset.mode === "thinking" ? "Thinking" : chatState.textContent !== IDLE_TEXT ? chatState.textContent : voiceMode ? "Click me to talk" : "";
    } else if (tour.on) text = tour.i === 0 ? "Scroll or click me to pause" : "";
    else if (tour.list && !tour.waiting && now - buddy.still < 12000) text = "Tour paused. Click me and say continue.";
    else if (story.blocked && story.on) text = "Click anywhere for sound";
    else if (now - buddy.since < 9000 && !story.node) text = "Click me anytime to ask";
    else if (idle > 22000 && idle < 30000 && buddy.nudges < 3) { text = "Need help? Ask me."; buddy.nudge = true; }
    if (buddy.nudge && idle >= 30000) { buddy.nudge = false; buddy.nudges++; buddy.still = now; }
    var show = text || (chatting ? "" : "Talk to Friday");
    if (buddy.label.textContent !== show) buddy.label.textContent = show;
    buddy.label.style.display = show ? "" : "none";
    buddy.el.classList.toggle("say", !!text);
    buddy.el.classList.toggle("busy", chatting);
  }
  // The first click, tap or key anywhere turns the sound on
  function wakeSound() { if (story.blocked && audioCtx) audioCtx.resume(); }
  ["pointerup", "keydown", "click"].forEach(function (n) { window.addEventListener(n, wakeSound, true); });
  var storyButton = document.getElementById("story-sound");
  function storyShow() {
    storyButton.setAttribute("aria-pressed", String(story.on));
    storyButton.setAttribute("aria-label", "Friday's story: sound " + (story.on ? "on" : "off"));
  }
  storyShow();
  storyButton.addEventListener("click", function () {
    story.on = !story.on;
    story.blocked = false;
    if (!story.on) tourPause();
    if (story.on) { getAudioCtx().resume(); if (story.stop) story.said[story.stop] = false; } else storyStop();
    try { localStorage.setItem("friday-story", story.on ? "on" : "off"); } catch (err) { /* no storage */ }
    storyShow();
    frameBox.contentWindow.focus();
  });
  function buddyStart() {
    if (story.on) ["hi", "n2"].forEach(function (n, i) { setTimeout(function () { if (inTimeline) storyLoad(n); }, i * 1200); });
    buddy.last = buddy.still = performance.now();
    if (!buddy.since) buddy.since = buddy.last;
    if (!buddy.on) { buddy.on = true; requestAnimationFrame(buddyFrame); }
  }
  buddy.el.addEventListener("click", function () { buddy.still = performance.now(); orbTap(); });
  // Scrolling and keys still work when the pointer is over Friday, the menu or the question box
  window.addEventListener("wheel", function (e) {
    if (!inTimeline || e.ctrlKey || (e.target.closest && e.target.closest(".chat-log"))) return;
    e.preventDefault();
    tellTimeline({ type: "wheel", by: e.deltaY * (e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? window.innerHeight : 1) });
  }, { passive: false });
  document.addEventListener("keydown", function (e) {
    if (!inTimeline || /INPUT|TEXTAREA/.test(e.target.tagName) || !/^(Arrow(Up|Down|Left|Right)|Page(Up|Down))$/.test(e.key)) return;
    e.preventDefault();
    tellTimeline({ type: "key", key: e.key });
  });

  canvas.addEventListener("pointermove", function (e) {
    setPointer(e);
    if (labOpen()) {
      var f = fingers[e.pointerId];
      if (f) {
        var mx = e.clientX - f.x, my = e.clientY - f.y;
        f.x = e.clientX; f.y = e.clientY;
        var ids = Object.keys(fingers);
        if (ids.length > 1) {
          var a = fingers[ids[0]], b = fingers[ids[1]], gap = Math.hypot(a.x - b.x, a.y - b.y);
          if (pinch) lab.zoomBy(pinch / Math.max(20, gap));
          pinch = gap;
          dragging = true;
        } else {
          if (down && Math.hypot(e.clientX - down.x, e.clientY - down.y) > 6) dragging = true;
          if (dragging) lab.turn(mx * 0.0085, my * 0.006);
        }
      }
      raycaster.setFromCamera(pointer, camera);
      canvas.style.cursor = f && dragging ? "grabbing" : lab.pick(raycaster) >= 0 ? "pointer" : "grab";
      hovered = null;
      return;
    }
    if (e.pointerType === "mouse") {
      view.yawGoal = pointer.x * 0.3;     // look around a little following the mouse
      hovered = pick();
      canvas.style.cursor = hovered ? "pointer" : "default";
    } else if (down) {
      var dx = e.clientX - down.x;        // touch: drag to turn
      if (Math.abs(dx) > 6) dragging = true;
      if (deskFree()) {                   // swipe up: into the timeline
        if (Math.abs(e.clientY - down.y) > 10) dragging = true;
        if (down.y - e.clientY > 60) goIn();
        else if (e.clientY - down.y > 60) diveGoal = 0;
      }
      view.yawGoal = Math.max(-0.5, Math.min(0.5, down.yaw - dx * 0.004));
    }
  });
  canvas.addEventListener("pointerleave", function () {
    hovered = null;
    canvas.style.cursor = "default";
  });
  canvas.addEventListener("pointerdown", function (e) {
    down = { x: e.clientX, y: e.clientY, yaw: view.yawGoal };
    dragging = false;
    pinch = 0;
    if (labOpen()) {
      fingers[e.pointerId] = { x: e.clientX, y: e.clientY };
      if (Object.keys(fingers).length > 1) dragging = true;
      try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* fine without it */ }
    }
  });
  function liftFinger(e) { delete fingers[e.pointerId]; pinch = 0; }
  canvas.addEventListener("pointercancel", function (e) { liftFinger(e); down = null; });
  canvas.addEventListener("pointerup", function (e) {
    liftFinger(e);
    if (!down) return;
    var moved = Math.hypot(e.clientX - down.x, e.clientY - down.y);
    down = null;
    if (dragging || moved > 8) return;
    setPointer(e);
    if (labOpen()) {
      raycaster.setFromCamera(pointer, camera);
      var n = lab.pick(raycaster);
      if (n >= 0) lab.select(n);
      return;                      // an empty click keeps the 3D Lab open
    }
    var section = pick();
    if (section === "about") orbTap();
    else if (section === "run") growRun();
    else if (section) openSection(section);
    else closePanel();
  });

  /* =========================================================
     10. Animation loop
     ========================================================= */
  var clock = new THREE.Clock();
  var started = false;
  var talkLevel = 0;
  var fridayVoice = 0;

  function lerp(a, b, k) { return a + (b - a) * k; }

  function animate() {
    requestAnimationFrame(animate);
    // Rest while the opening animation covers the screen
    if (started && window.FloydIntro && window.FloydIntro.covering) return;
    if (inTimeline) return;                    // the timeline is on top
    var dt = Math.min(clock.getDelta(), 0.05);
    var t = clock.elapsedTime * motion;

    // Floating objects
    floaters.forEach(function (f) {
      var base = f.obj.userData.base;
      f.obj.position.set(base.x, base.y + Math.sin(t * f.speed + f.phase) * f.amp, base.z);
      if (f.spin) {
        f.obj.rotation.y = t * f.spin + f.phase;
        f.obj.rotation.x = Math.sin(t * 0.5 + f.phase) * 0.25;
      }
      if (f.sway) f.obj.rotation.y = -0.6 + Math.sin(t * 0.4) * f.sway;
    });

    // AI orb, with a pulse while it talks
    talkLevel = lerp(talkLevel, talking || speaking ? 1 : listening ? 0.6 : 0, Math.min(1, dt * 4));
    talkKick = Math.max(0, talkKick - dt * 4);
    fridayVoice = lerp(fridayVoice, fridayVoiceLevel(performance.now()), Math.min(1, dt * 12));
    var speak = talkLevel * 0.04 + fridayVoice * 0.12;
    fridayMat.uniforms.uTime.value = t;
    fridayMat.uniforms.uLevel.value = Math.max(fridayVoice, talkLevel * 0.15);
    fridayPoints.rotation.y = t * (0.12 + talkLevel * 0.35);
    fridayPoints.rotation.x = Math.sin(t * 0.2) * 0.25;
    var pulse = 1 + Math.sin(t * 2) * 0.06 + talkLevel * (0.2 + speak * 2);
    orbGlow.scale.set(3.2 * pulse, 3.2 * pulse, 1);
    orbLight.intensity = 10 + Math.sin(t * 2) * 3 + talkLevel * (14 + speak * 60);
    dots.forEach(function (dot, i) {
      var a = t * (0.9 + i * 0.3 + talkLevel * 1.5) + i * 2.1;
      dot.position.set(Math.cos(a) * (0.9 + i * 0.12), Math.sin(a * 1.3) * 0.35, Math.sin(a) * (0.9 + i * 0.12));
    });

    // Scrolling code on the left screen
    codeTexture.offset.y = (t * 0.05) % 1;

    // Glow for the open panel (and the orb while it talks)
    var k = Math.min(1, dt * 3);
    Object.keys(glowLevel).forEach(function (name) {
      var on = currentSection === name || (name === "about" && (talking || chatting));
      glowLevel[name] = lerp(glowLevel[name], on ? 1 : 0, k);
      var o = glowLevel[name] * glowSetup[name].strength * (0.85 + Math.sin(t * 2.4) * 0.15);
      halos[name].forEach(function (s) { s.material.opacity = o; });
    });
    cardboard.emissiveIntensity = 0.6 + glowLevel.ecommerce * 0.9;
    envGlow.material.opacity = 0.45 + Math.sin(t * 2.2) * 0.15 + glowLevel.contact * 0.4;
    monitorScreens.forEach(function (scr) { scr.material.color.setScalar(1 + glowLevel.ai * 0.35); });

    // Hover or open: grow a little
    Object.keys(groups).forEach(function (name) {
      var grow = (hovered === name || currentSection === name) ? 1.08 : 1;
      groups[name].forEach(function (g) {
        var goal = grow * (g.userData.baseScale || 1);
        g.scale.setScalar(lerp(g.scale.x, goal, Math.min(1, dt * 8)));
      });
    });

    // Gold orb: grows in when the Virtual Assistant opens, glows with the voice
    goldLevel = lerp(goldLevel, currentSection === "va" ? 1 : 0, Math.min(1, dt * 4));
    goldVoice = lerp(goldVoice, vaVoiceLevel(performance.now()), Math.min(1, dt * 12));
    var goldOn = goldLevel > 0.01;
    goldOrb.visible = goldOn;
    var hitAt = clickTargets.indexOf(goldHit);
    if (goldOn && hitAt < 0) clickTargets.push(goldHit);
    if (!goldOn && hitAt >= 0) clickTargets.splice(hitAt, 1);
    if (goldOn) {
      var gb = goldOrb.userData.base;
      goldOrb.position.set(gb.x, gb.y + Math.sin(t * 1.1) * 0.08, gb.z);
      goldOrb.scale.setScalar(Math.max(0.001, goldLevel * (1 + goldVoice * 0.12)));
      // core pulses with the voice
      goldCoreBall.scale.setScalar(1 + goldVoice * 0.9 + Math.sin(t * 3) * 0.05);
      var cg = 1.0 * (1 + goldVoice * 1.6 + Math.sin(t * 3) * 0.08);
      goldCoreGlow.scale.set(cg, cg, 1);
      // hexagon layers turn, faster when the voice is loud
      var spin = 1 + goldVoice * 1.5;
      goldShells[0].rotation.set(t * 0.2, t * 0.6 * spin, 0);
      goldShells[1].rotation.set(-t * 0.15, -t * 0.4 * spin, t * 0.1);
      goldShells[2].rotation.set(t * 0.08, t * 0.22 * spin, -t * 0.06);
      // data pulses flow in to the core, faster with the voice
      dataFlow += dt * (0.35 + goldVoice * 1.8);
      for (var li = 0; li < DATA_LINES; li++) {
        for (var pi = 0; pi < PULSES; pi++) {
          var idx = li * PULSES + pi;
          var prog = (dataFlow + dataOffsets[idx] + pi / PULSES) % 1;
          var rad = DATA_OUT + (DATA_IN - DATA_OUT) * prog;
          pulsePos[idx * 3] = dataDirs[li].x * rad;
          pulsePos[idx * 3 + 1] = dataDirs[li].y * rad;
          pulsePos[idx * 3 + 2] = dataDirs[li].z * rad;
        }
      }
      pulseGeo.attributes.position.needsUpdate = true;
      pulseMat.size = 0.05 + goldVoice * 0.04;
      var gp = 1 + Math.sin(t * 2) * 0.05 + goldVoice * 0.7;
      goldGlow.scale.set(2.6 * gp, 2.6 * gp, 1);
      goldGlow.material.opacity = 0.55 + goldVoice * 0.45;
      goldLight.intensity = goldLevel * (6 + goldVoice * 34);
    }

    // Galaxy and 3D Lab
    if (lab) {
      var pop = updateLabPop(performance.now());
      if (labOpen()) view.distGoal = labDistance();
      lab.update(dt, t, labOpen(), pop || hovered === "lab");
    }

    holo.rotation.y = -0.35 + Math.sin(t * 0.3) * 0.12;
    vaHolo.rotation.y = -0.45 + Math.sin(t * 0.35) * 0.15;
    vaFill.opacity = 0.2 + Math.sin(t * 6) * 0.03 + (Math.sin(t * 19 + 1) > 0.97 ? -0.12 : 0);
    shopHolo.rotation.y = -0.3 + Math.sin(t * 0.4 + 2) * 0.32;
    shopFace.opacity = 0.7 + glowLevel.stores * 0.25 + Math.sin(t * 5) * 0.03 + (Math.sin(t * 17 + 2) > 0.975 ? -0.22 : 0);
    shopBeam.material.opacity = 0.13 + Math.sin(t * 2 + 2) * 0.03;
    vaBeam.material.opacity = 0.1 + Math.sin(t * 2 + 1) * 0.03;
    holoScreen.material.opacity = 0.82 + Math.sin(t * 7) * 0.04 + (Math.sin(t * 23) > 0.97 ? -0.25 : 0);
    beam.material.opacity = 0.1 + Math.sin(t * 2) * 0.03;
    stars.rotation.y = t * 0.01;

    // Camera: smooth movement toward its goals
    var ease = Math.min(1, dt * 2.5);
    view.yaw = lerp(view.yaw, view.yawGoal + Math.sin(t * 0.15) * 0.06, ease);
    view.pitch = lerp(view.pitch, view.pitchGoal, ease);
    view.look.lerp(view.lookGoal, ease);
    view.dist = lerp(view.dist, view.distGoal, ease);
    view.shiftX = lerp(view.shiftX, view.shiftXGoal, ease);
    view.shiftY = lerp(view.shiftY, view.shiftYGoal, ease);

    var cp = Math.cos(view.pitch);
    camera.position.set(
      view.look.x + Math.sin(view.yaw) * cp * view.dist,
      view.look.y + Math.sin(view.pitch) * view.dist,
      view.look.z + Math.cos(view.yaw) * cp * view.dist
    );
    var inside = updateDive(dt);
    if (inTimeline) return;
    camera.lookAt(inside > 0 ? diveLook : view.look);

    // Shift the picture so panels and the name block don't cover the focused object
    var W = window.innerWidth, H = window.innerHeight, sx = view.shiftX * (1 - inside), sy = view.shiftY * (1 - inside);
    if (Math.abs(sx) > 0.5 || Math.abs(sy) > 0.5) {
      camera.setViewOffset(W, H, sx, sy, W, H);
    } else if (camera.view && camera.view.enabled) {
      camera.clearViewOffset();
    }

    renderer.render(scene, camera);
    updateLabels();

    if (!started) {
      started = true;
      if (lab) lab.prepare();
      hideLoader({ orb: onScreen(orb, 0.55), galaxy: lab ? onScreen(lab.galaxy, 0.8) : onScreen(orb, 0.55) });
    }
  }

  // Middle and size of an object on the screen, in pixels
  function onScreen(obj, size) {
    var a = obj.position.clone().project(camera);
    var b = obj.position.clone().add(V(size * (obj.userData.baseScale || 1), 0, 0)).project(camera);
    var w = window.innerWidth / 2;
    return { x: (a.x + 1) * w, y: (1 - a.y) * window.innerHeight / 2, r: Math.abs(b.x - a.x) * w };
  }

  window.addEventListener("resize", layout);
  layout();
  // Start the camera at its home spot
  view.look.copy(view.lookGoal);
  view.dist = view.distGoal;
  view.shiftY = view.shiftYGoal;
  animate();
})();
