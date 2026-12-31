/* ==========================================================================
   A LITTLE PIECE OF OUR STORY ♡
   Pure Vanilla ES6+ JavaScript — Preview Edition (Bouquet, Us & Memories)
   ========================================================================== */

(() => {
  "use strict";

  /* ------------------------------------------------------------------------
     1. STICKER ART LIBRARY (Crisp inline SVGs for scrapbook board)
  ------------------------------------------------------------------------- */
  const STICKER_CATALOG = {
    bow: `<svg viewBox="0 0 64 48" fill="none"><path d="M32 24 C20 6, 4 8, 6 24 C8 35, 22 33, 32 24 Z" fill="#f8c3d4" stroke="#d987a2" stroke-width="2"/><path d="M32 24 C44 6, 60 8, 58 24 C56 35, 42 33, 32 24 Z" fill="#f8c3d4" stroke="#d987a2" stroke-width="2"/><path d="M28 28 C23 36, 17 42, 13 44 M36 28 C41 36, 47 42, 51 44" stroke="#d987a2" stroke-width="3.6" stroke-linecap="round"/><ellipse cx="32" cy="24" rx="5.5" ry="4.5" fill="#ee96b2" stroke="#d987a2" stroke-width="1.6"/></svg>`,
    daisy: `<svg viewBox="0 0 60 60" fill="none"><g transform="translate(30,30)"><ellipse cx="0" cy="-14" rx="6" ry="11" fill="#fffdf9" stroke="#e4d6c8" stroke-width="1.2"/><ellipse cx="0" cy="-14" rx="6" ry="11" fill="#fffdf9" stroke="#e4d6c8" stroke-width="1.2" transform="rotate(60)"/><ellipse cx="0" cy="-14" rx="6" ry="11" fill="#fffdf9" stroke="#e4d6c8" stroke-width="1.2" transform="rotate(120)"/><ellipse cx="0" cy="-14" rx="6" ry="11" fill="#fffdf9" stroke="#e4d6c8" stroke-width="1.2" transform="rotate(180)"/><ellipse cx="0" cy="-14" rx="6" ry="11" fill="#fffdf9" stroke="#e4d6c8" stroke-width="1.2" transform="rotate(240)"/><ellipse cx="0" cy="-14" rx="6" ry="11" fill="#fffdf9" stroke="#e4d6c8" stroke-width="1.2" transform="rotate(300)"/><circle cx="0" cy="0" r="8" fill="#f9d878" stroke="#e2b955" stroke-width="1.2"/></g></svg>`,
    butterfly: `<svg viewBox="0 0 60 50" fill="none"><path d="M29 25 C18 6, 4 10, 6 24 C8 34, 20 33, 29 25 Z" fill="#d9c9f5" stroke="#a68ed1" stroke-width="1.8"/><path d="M29 26 C20 30, 11 37, 16 42 C21 45, 28 36, 29 26 Z" fill="#f9cbda" stroke="#d994aa" stroke-width="1.5"/><path d="M31 25 C42 6, 56 10, 54 24 C52 34, 40 33, 31 25 Z" fill="#d9c9f5" stroke="#a68ed1" stroke-width="1.8"/><path d="M31 26 C40 30, 49 37, 44 42 C39 45, 32 36, 31 26 Z" fill="#f9cbda" stroke="#d994aa" stroke-width="1.5"/><ellipse cx="30" cy="25" rx="2.2" ry="9" fill="#7c5d66"/></svg>`,
    sparkle: `<svg viewBox="0 0 56 56" fill="none"><path d="M24 8 C24 20, 28 24, 40 24 C28 24, 24 28, 24 40 C24 28, 20 24, 8 24 C20 24, 24 20, 24 8 Z" fill="#f8c8da" stroke="#df8ea9" stroke-width="1.5"/><path d="M42 32 C42 38, 44 40, 50 40 C44 40, 42 42, 42 48 C42 42, 40 40, 34 40 C40 40, 42 38, 42 32 Z" fill="#fae29f"/></svg>`
  };

  /* ------------------------------------------------------------------------
     2. CURATED DATA FROM photos/us/ AND photos/memories/
  ------------------------------------------------------------------------- */
  const encodePath = (p) => p.split("/").map((seg) => encodeURIComponent(seg)).join("/");

  const US_PHOTOS = [
    {
      id: "us1",
      src: encodePath("photos/us/WhatsApp Image 2026-12-31 at 11.43.27 PM (1).jpeg"),
      caption: "our favorite laughing duo ♡",
      date: "us • office giggles",
      note: "Matching chin poses & zero chill!",
      tape: "washi-pink",
      frame: "frame-cream",
      rotation: -2.4,
      likes: 12
    },
    {
      id: "us2",
      src: encodePath("photos/us/WhatsApp Image 2026-12-31 at 11.43.26 PM (3).jpeg"),
      caption: "that sweet little smile ♡",
      date: "us • lavender hoodie",
      note: "Always lighting up the table.",
      tape: "washi-lavender",
      frame: "frame-pink",
      rotation: 2.2,
      likes: 15
    },
    {
      id: "us3",
      src: encodePath("photos/us/WhatsApp Image 2026-12-31 at 11.43.27 PM.jpeg"),
      caption: "zero seriousness allowed",
      date: "us • silly mode",
      note: "Two synchronized goofballs.",
      tape: "washi-blue",
      frame: "frame-cream",
      rotation: -1.8,
      likes: 11
    },
    {
      id: "us4",
      src: encodePath("photos/us/WhatsApp Image 2026-12-31 at 11.43.26 PM (5).jpeg"),
      caption: "that adorable scrunch-nose smile ♡",
      date: "us • playful day",
      note: "Peak cute-and-goofy energy.",
      tape: "washi-peach",
      frame: "frame-blue",
      rotation: 2.8,
      likes: 14
    },
    {
      id: "us5",
      src: encodePath("photos/us/WhatsApp Image 2026-12-31 at 11.43.27 PM (2).jpeg"),
      caption: "goofy grin & thinking pose",
      date: "us • desk break",
      note: "Our iconic contrast energy.",
      tape: "washi-cream",
      frame: "frame-lavender",
      rotation: -2.5,
      likes: 9
    },
    {
      id: "us6",
      src: encodePath("photos/us/WhatsApp Image 2026-12-31 at 11.43.26 PM (4).jpeg"),
      caption: "classic goofy face mode",
      date: "us • evening hangout",
      note: "Never change this energy!",
      tape: "washi-pink",
      frame: "frame-cream",
      rotation: 1.9,
      likes: 10
    },
    {
      id: "us7",
      src: encodePath("photos/us/WhatsApp Image 2026-12-31 at 11.43.27 PM (3).jpeg"),
      caption: "the calm before the chaos",
      date: "us • candid",
      note: "Two seconds before laughing again.",
      tape: "washi-blue",
      frame: "frame-pink",
      rotation: -1.5,
      likes: 13
    }
  ];

  const MEMORY_PHOTOS = [
    {
      id: "mem1",
      src: encodePath("photos/memories/WhatsApp Image 2026-12-30 at 8.05.15 PM.jpeg"),
      caption: "my very first office chai — twice in a day! ♡",
      date: "first time • chai",
      note: "In my whole 1 year at office I never had chai twice in a day — somehow with you I ended the year doing it!",
      tape: "washi-peach",
      frame: "frame-cream",
      rotation: -2.1,
      likes: 16
    },
    {
      id: "mem2",
      src: encodePath("photos/memories/WhatsApp Image 2026-12-31 at 11.43.26 PM (6).jpeg"),
      caption: "our very first printed photo strips ♡",
      date: "first time • 2026 / 04 / 20",
      note: "My favorite little black-and-white keepsake, made purely because of you.",
      tape: "washi-lavender",
      frame: "frame-cream",
      rotation: 2.3,
      likes: 19
    },
    {
      id: "mem3",
      src: encodePath("photos/memories/WhatsApp Image 2026-12-31 at 11.43.26 PM (1).jpeg"),
      caption: "our first Starbucks together ♡",
      date: "first time • Starbucks",
      note: "Two drinks, endless laughs, and another first I'll always cherish because I shared it with you.",
      tape: "washi-pink",
      frame: "frame-pink",
      rotation: -1.8,
      likes: 14
    },
    {
      id: "mem4",
      src: encodePath("photos/memories/WhatsApp Image 2026-12-31 at 11.43.24 PM.jpeg"),
      caption: "your very first Nike pair side by side with mine ✨",
      date: "first time • Nike",
      note: "Seeing you get your first Nike shoes and keeping our pairs together felt so genuinely special.",
      tape: "washi-blue",
      frame: "frame-blue",
      rotation: 2.5,
      likes: 11
    },
    {
      id: "mem5",
      src: encodePath("photos/memories/WhatsApp Image 2026-12-31 at 11.43.26 PM (2).jpeg"),
      caption: "our first Palmonas visit & your first Palmonas ♡",
      date: "first time • Palmonas",
      note: "Going to Palmonas for the first time and gifting you your first Palmonas — a moment I'm so glad I got to experience with you.",
      tape: "washi-cream",
      frame: "frame-cream",
      rotation: -2.2,
      likes: 13
    },
    {
      id: "mem6",
      src: encodePath("photos/memories/WhatsApp Image 2026-12-31 at 11.43.26 PM.jpeg"),
      caption: "surviving long workdays",
      date: "memory • desk mood",
      note: "Power naps & moral support!",
      tape: "washi-lavender",
      frame: "frame-lavender",
      rotation: 1.7,
      likes: 10
    }
  ];

  const MEMORY_VIDEOS = [
    {
      id: "vid1",
      src: encodePath("photos/memories/WhatsApp Video 2026-12-31 at 11.43.25 PM.mp4"),
      caption: "little clip #1 ♡",
      meta: "captured moment",
      tape: "washi-pink",
      rotation: -1.4
    },
    {
      id: "vid2",
      src: encodePath("photos/memories/WhatsApp Video 2026-12-31 at 11.43.26 PM.mp4"),
      caption: "little clip #2 ✨",
      meta: "pure giggles",
      tape: "washi-blue",
      rotation: 1.2
    },
    {
      id: "vid3",
      src: encodePath("photos/memories/WhatsApp Video 2026-12-31 at 11.43.27 PM.mp4"),
      caption: "little clip #3 ✿",
      meta: "favorite energy",
      tape: "washi-lavender",
      rotation: -1.0
    },
    {
      id: "vid4",
      src: encodePath("photos/memories/mem1.mp4"),
      caption: "opening your gift — that surprised reaction! ♡",
      meta: "priceless moment ✨",
      tape: "washi-peach",
      rotation: 1.5
    },
    {
      id: "vid5",
      src: encodePath("photos/memories/mem2.mp4"),
      caption: "still smiling at how surprised & happy you were ✿",
      meta: "pure joy",
      tape: "washi-cream",
      rotation: -1.3
    }
  ];

  const ALL_GALLERY_PHOTOS = [...US_PHOTOS, ...MEMORY_PHOTOS];

  const STORY = {
    ch1Message:
      "When we met, my life honestly felt a lot like Shahid Kapoor in \"Jab We Met\" — quiet, stuck in my own head, barely smiling (and this photo is literal proof of it! 😂).\n\nThen slowly, somehow, things changed... all because of you, Shrushti. With that warm smile, endless silliness, loud-happy energy, and soft kind heart, you quietly turned heavy days light and boring routines into moments I actually look forward to.\n\nYou're genuinely one of the brightest, sweetest souls — someone who cares deeply, laughs wholeheartedly, and makes everyone around her feel a little more alive. I'm so lucky our paths crossed, Galgoto. 🌻♡",
    cards: [
      { icon: "🤪", title: "Your random craziness", note: "From tongue-out selfies to the cutest goofy faces mid-shift — life is never boring around you.", tint: "tint-pink" },
      { icon: "😊", title: "Your beautiful smile", note: "The kind of smile that quietly makes any heavy workday feel so much lighter.", tint: "tint-butter" },
      { icon: "🌤️", title: "The way you make ordinary days memorable", note: "Even a quick samosa party or simple walk somehow becomes my favorite part of the day.", tint: "tint-blue" },
      { icon: "💬", title: "All those silly conversations", note: "From serious heart-to-hearts to the most wonderfully chaotic banter.", tint: "tint-lavender" },
      { icon: "🤫", title: "The little things only we understand", note: "A single look across the room and we both already know we're about to burst out laughing.", tint: "tint-peach" },
      { icon: "🌷", title: "How genuinely kind you are", note: "You bring warmth, patience, and softness everywhere you go — I'm so lucky to know such a good soul like you.", tint: "tint-sage" }
    ],
    letter: {
      date: "New Year's Eve • 2026",
      heading: "To Galgoto 🌻,",
      body:
        "When life had me living like Shahid Kapoor in \"Jab We Met\", you walked in like Geet and reminded me how to laugh, be crazy, enjoy little things and actually live life. 💗 As we step into 2027, just stay the same and keep being YOU! And if life ever makes you lose that Geet inside you, I'll be your Shahid, bringing that smile back just like movie. Happy New Year! 💗 🧿",
      signText: "Always cheering for you,",
      signature: "Someone Who Cares ♡",
      ps: "P.S. Look closely at the tiny golden star in the top corner of this letter... ✨"
    },
    openWhen: [
      { id: "ow1", title: "you're sad", theme: "ow-theme-blue", sticker: "☁️", message: "Take a slow breath — you don't have to carry a heavy day all by yourself. Send me a text, let's have a samosa party or talk nonsense until the clouds pass. I'm always here. ♡" },
      { id: "ow2", title: "you miss me", theme: "ow-theme-pink", sticker: "💌", message: "I'm literally one message or call away! Scroll through our goofy selfies above whenever you need proof that we're overdue for another hangout." },
      { id: "ow3", title: "you need a smile", theme: "ow-theme-butter", sticker: "🌻", message: "Just picture us doing synchronized tongue-out selfies and making the goofiest faces at our desks. Zero seriousness allowed! 😊" },
      { id: "ow4", title: "you feel alone", theme: "ow-theme-lavender", sticker: "🌙", message: "Even on quiet nights, remember you have someone who genuinely cares about you and is quietly proud of you every single day." },
      { id: "ow5", title: "you need motivation", theme: "ow-theme-peach", sticker: "✨", message: "You are so much stronger, smarter, and more capable than your tired days try to tell you. Take it one small step at a time — you've totally got this!" },
      { id: "ow6", title: "you need a reminder of how special you are", theme: "ow-theme-sage", sticker: "🌷", message: "Your smile, your laugh, your silly energy, and your soft heart make life noticeably brighter for everyone lucky enough to know you. Never forget that. ♡" },
      { id: "ow7", title: "you want to remember our memories", theme: "ow-theme-cream", sticker: "📸", message: "Instead of remembering our memories alone, just call me — we'll make new ones to live right now! ♡" }
    ],
    teddyMessages: [
      "Sending you the biggest bear hug! ♡",
      "You're seriously the sweetest good soul ever.",
      "Reminder: drink some water & smile today!",
      "Samosa party soon? ✿",
      "Plot twist: you're my favorite person to laugh with!"
    ],
    hiddenSecret: "You found the hidden star! ✨ No matter how busy life gets, you'll always have a permanent spot in my favorite memories — and a standing invitation for samosa whenever you want. ♡",
    oneMoreThingTitle: "One more thing... ✨",
    oneMoreThingBody: "No matter how many years pass or how much life changes, I hope you always keep this little piece of our story close and remember how deeply appreciated you are.\n\nHappy New Year 2027, you good soul. Let's make the next chapter even sweeter! ♡",
    bloomMessage: "You made this flower bloom — just like how you brighten every day around you! ✿"
  };

  /* ------------------------------------------------------------------------
     3. LIGHTWEIGHT LOCAL PREFS (likes, mute, volume, layout)
  ------------------------------------------------------------------------- */
  const PREFS_KEY = "ourStoryGiftPrefs_v2";
  const loadPrefs = () => {
    try {
      return JSON.parse(localStorage.getItem(PREFS_KEY) || "{}");
    } catch {
      return {};
    }
  };
  const savePrefs = (partial) => {
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify({ ...loadPrefs(), ...partial }));
    } catch { /* ignore */ }
  };

  const prefs = loadPrefs();
  const likedMap = prefs.likes || {};
  let currentLayout = prefs.layout || "scattered";
  let isMuted = Boolean(prefs.muted);
  let volumeLevel = typeof prefs.volume === "number" ? prefs.volume : 0.45;
  let isMusicPlaying = false;
  let currentLightboxIndex = 0;
  let teddyIdx = 0;
  let typewriterTimer = null;
  let envIsOpening = false;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  let toastTimer = null;
  const showToast = (msg, ms = 2600) => {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, ms);
  };

  /* ------------------------------------------------------------------------
     4. WEB AUDIO SOUND EFFECTS & BUILT-IN MUSIC BOX LULLABY
  ------------------------------------------------------------------------- */
  let audioCtx = null;
  let musicBoxTimer = null;
  let musicBoxStep = 0;

  const ensureAudioCtx = () => {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  };

  const playTone = (freq, startOffset, duration, type = "sine", gainPeak = 0.08) => {
    if (isMuted) return;
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak * Math.max(0.15, volumeLevel), now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  };

  const playPaperRustle = () => {
    if (isMuted) return;
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    const len = Math.floor(ctx.sampleRate * 0.22);
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.sin((i / len) * Math.PI);
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 1800;
    filter.Q.value = 0.8;
    const gain = ctx.createGain();
    gain.gain.value = 0.08 * Math.max(0.2, volumeLevel);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start();
  };

  const sfx = {
    envelopeOpen() {
      playPaperRustle();
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => playTone(f, 0.08 + i * 0.09, 0.75, "triangle", 0.09));
    },
    click() { playTone(698.46, 0, 0.14, "sine", 0.05); },
    miniLetter() {
      playPaperRustle();
      playTone(587.33, 0.05, 0.42, "triangle", 0.07);
      playTone(880, 0.16, 0.55, "sine", 0.06);
    },
    sparkle() {
      [783.99, 987.77, 1174.66, 1567.98].forEach((f, i) => playTone(f, i * 0.06, 0.52, "sine", 0.06));
    },
    heart() {
      playTone(659.25, 0, 0.18, "sine", 0.05);
      playTone(880, 0.07, 0.24, "sine", 0.05);
    }
  };

  const LULLABY = [
    523.25, 659.25, 783.99, 659.25, 587.33, 783.99,
    493.88, 659.25, 783.99, 659.25, 523.25, 0,
    440.0, 523.25, 659.25, 523.25, 392.0, 493.88,
    587.33, 783.99, 987.77, 880.0, 783.99, 0
  ];

  const startMusicBox = () => {
    stopMusicBox();
    ensureAudioCtx();
    musicBoxTimer = setInterval(() => {
      if (!isMusicPlaying || isMuted) return;
      const freq = LULLABY[musicBoxStep % LULLABY.length];
      musicBoxStep++;
      if (freq > 0) {
        playTone(freq, 0, 1.05, "sine", 0.055);
        playTone(freq * 2, 0.01, 0.4, "triangle", 0.018);
      }
    }, 520);
  };

  const stopMusicBox = () => {
    if (musicBoxTimer) {
      clearInterval(musicBoxTimer);
      musicBoxTimer = null;
    }
  };

  const updateMusicUI = () => {
    $("#music-player").classList.toggle("is-playing", isMusicPlaying && !isMuted);
    $("#music-play-btn").textContent = isMusicPlaying ? "❚❚" : "▶";
    $("#music-mute-btn").textContent = isMuted ? "🔇" : "🔊";
    $("#music-volume").value = String(volumeLevel);
    $(".sound-icon-on").hidden = isMuted;
    $(".sound-icon-off").hidden = !isMuted;
  };

  const setMuted = (muted) => {
    isMuted = muted;
    savePrefs({ muted: isMuted });
    updateMusicUI();
  };

  /* ------------------------------------------------------------------------
     5. CONFETTI & FLOATING HEARTS
  ------------------------------------------------------------------------- */
  const fxCanvas = $("#fx-canvas");
  const fxCtx = fxCanvas.getContext("2d");
  let particles = [];
  let fxRaf = null;

  const resizeFx = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    fxCanvas.width = window.innerWidth * dpr;
    fxCanvas.height = window.innerHeight * dpr;
    fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  window.addEventListener("resize", resizeFx);
  resizeFx();

  const CONFETTI_COLORS = ["#f6b3c7", "#e3d2f7", "#c5e1f8", "#fce0c5", "#fae29f", "#d7ebd4", "#fff4f7"];

  const burstConfetti = (count = 50, originX = window.innerWidth / 2, originY = window.innerHeight * 0.42) => {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2.4 + Math.random() * 6.2;
      particles.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3,
        size: 5 + Math.random() * 6,
        color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        rot: Math.random() * 360,
        vrot: (Math.random() - 0.5) * 10,
        shape: Math.random() > 0.3 ? "rect" : "circle",
        life: 1,
        decay: 0.008 + Math.random() * 0.009
      });
    }
    if (!fxRaf) animateFx();
  };

  const animateFx = () => {
    fxCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    particles = particles.filter((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.13;
      p.vx *= 0.99;
      p.rot += p.vrot;
      p.life -= p.decay;
      if (p.life <= 0) return false;
      fxCtx.save();
      fxCtx.globalAlpha = Math.max(0, p.life);
      fxCtx.translate(p.x, p.y);
      fxCtx.rotate((p.rot * Math.PI) / 180);
      fxCtx.fillStyle = p.color;
      if (p.shape === "circle") {
        fxCtx.beginPath();
        fxCtx.arc(0, 0, p.size * 0.5, 0, Math.PI * 2);
        fxCtx.fill();
      } else {
        fxCtx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
      }
      fxCtx.restore();
      return true;
    });
    fxRaf = particles.length > 0 ? requestAnimationFrame(animateFx) : null;
  };

  const spawnHearts = (x, y, count = 6) => {
    const layer = $("#floating-hearts-layer");
    const glyphs = ["♡", "♥", "✿", "✦", "💕"];
    const colors = ["#e87ea0", "#c99ee0", "#f3a884", "#f1a2bd", "#e5b869"];
    for (let i = 0; i < count; i++) {
      const span = document.createElement("span");
      span.className = "pop-heart";
      span.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
      span.style.left = `${x}px`;
      span.style.top = `${y}px`;
      span.style.color = colors[Math.floor(Math.random() * colors.length)];
      span.style.fontSize = `${16 + Math.random() * 14}px`;
      span.style.setProperty("--dx", `${(Math.random() - 0.5) * 110}px`);
      span.style.setProperty("--dy", `${75 + Math.random() * 95}px`);
      span.style.setProperty("--rot", `${(Math.random() - 0.5) * 32}deg`);
      span.style.setProperty("--dur", `${1.05 + Math.random() * 0.6}s`);
      layer.appendChild(span);
      setTimeout(() => span.remove(), 1800);
    }
  };

  const spawnHeartsFromEl = (el, count = 6) => {
    if (!el) return;
    const rect = el.getBoundingClientRect();
    spawnHearts(rect.left + rect.width / 2, rect.top + rect.height / 2, count);
  };

  /* ------------------------------------------------------------------------
     6. RENDER SECTIONS
  ------------------------------------------------------------------------- */
  const renderPolaroidCard = (p, globalIdx, extraClass = "") => {
    const isLiked = Boolean(likedMap[p.id]);
    const likeCount = p.likes + (isLiked ? 1 : 0);
    return `
      <article class="polaroid scrap-card ${extraClass} ${p.frame}" style="--rot:${p.rotation}deg">
        <span class="washi ${p.tape} washi-top-center"></span>
        <button type="button" class="scrap-photo-btn" data-open-lightbox="${globalIdx}">
          <div class="polaroid-img-wrap">
            <img src="${p.src}" alt="${p.caption}" loading="lazy">
          </div>
          <p class="polaroid-caption">${p.caption}</p>
        </button>
        <div class="scrap-meta-row">
          <span class="scrap-date">${p.date}</span>
          <button type="button" class="like-btn ${isLiked ? "is-liked" : ""}" data-like-id="${p.id}" aria-label="Like memory">
            <span>${isLiked ? "♥" : "♡"}</span>
            <span>${likeCount}</span>
          </button>
        </div>
        ${p.note ? `<div class="scrap-note-tag">${p.note}</div>` : ""}
      </article>
    `;
  };

  const renderFans = () => {
    const top3 = [MEMORY_PHOTOS[2], MEMORY_PHOTOS[0], US_PHOTOS[1]];
    $("#welcome-polaroid-fan").innerHTML = top3
      .map((p) => `<div class="mini-fan-polaroid"><img src="${p.src}" alt="${p.caption}" loading="lazy"></div>`)
      .join("");

    const top5 = [US_PHOTOS[3], MEMORY_PHOTOS[1], US_PHOTOS[0], MEMORY_PHOTOS[2], US_PHOTOS[2]];
    $("#finale-photo-fan").innerHTML = top5
      .map((p) => `<div class="finale-mini-shot"><img src="${p.src}" alt="${p.caption}" loading="lazy"></div>`)
      .join("");
    tagWidePhotos();
  };

  const tagWidePhotos = () => {
    $$(".scrap-card img, .memory-shot-card img, .mini-fan-polaroid img, .finale-mini-shot img").forEach((img) => {
      const apply = () => {
        const card = img.closest(".scrap-card, .memory-shot-card, .mini-fan-polaroid, .finale-mini-shot");
        if (card && img.naturalWidth && img.naturalHeight) {
          card.classList.toggle("is-wide", img.naturalWidth > img.naturalHeight * 1.15);
        }
      };
      if (img.complete) apply();
      else img.addEventListener("load", apply, { once: true });
    });
  };

  const renderUsScrapbook = () => {
    const board = $("#scrapbook-board");
    board.className = `scrapbook-board layout-${currentLayout}`;
    $$(".layout-btn").forEach((b) => b.classList.toggle("is-active", b.dataset.layout === currentLayout));
    board.innerHTML = US_PHOTOS.map((p, idx) => renderPolaroidCard(p, idx)).join("");
    tagWidePhotos();
  };

  const renderMemoriesReel = () => {
    const offset = US_PHOTOS.length;
    $("#memories-photo-grid").innerHTML = MEMORY_PHOTOS
      .map((p, idx) => renderPolaroidCard(p, offset + idx, "memory-shot-card"))
      .join("");
    tagWidePhotos();

    $("#memories-video-grid").innerHTML = MEMORY_VIDEOS.map((v) => `
      <article class="video-memory-card" style="--vrot:${v.rotation}deg">
        <span class="washi ${v.tape} washi-top-center"></span>
        <div class="video-frame">
          <video controls playsinline preload="metadata">
            <source src="${v.src}" type="video/mp4">
            Your browser cannot play this video.
          </video>
        </div>
        <p class="video-caption">${v.caption}</p>
        <span class="video-meta">${v.meta}</span>
      </article>
    `).join("");
  };

  const renderStickers = () => {
    const placed = [
      { type: "bow", x: 7, y: 6, r: -14 },
      { type: "daisy", x: 93, y: 9, r: 12 },
      { type: "butterfly", x: 91, y: 91, r: -10 },
      { type: "sparkle", x: 8, y: 92, r: 8 }
    ];
    const layer = $("#sticker-layer");
    layer.innerHTML = placed
      .map((st) => `
        <button type="button" class="placed-sticker" style="--sx:${st.x}%;--sy:${st.y}%;--srot:${st.r}deg;--sscale:1" aria-label="Cute sticker">
          ${STICKER_CATALOG[st.type]}
        </button>
      `).join("");

    $$(".placed-sticker", layer).forEach((el) => {
      el.addEventListener("click", () => {
        sfx.heart();
        spawnHeartsFromEl(el, 5);
      });
    });
  };

  const renderChapters = () => {
    $("#ch1-message").textContent = STORY.ch1Message;

    $("#remind-cards-grid").innerHTML = STORY.cards.map((card) => `
      <div class="flip-card reveal is-visible" role="button" tabindex="0" aria-label="${card.title}">
        <div class="flip-card-inner">
          <div class="flip-face flip-front ${card.tint}">
            <span class="washi washi-cream washi-top-center" style="width:74px;height:20px;"></span>
            <span class="flip-icon" aria-hidden="true">${card.icon}</span>
            <h3>${card.title}</h3>
            <span class="flip-tap-hint">tap to flip ♡</span>
          </div>
          <div class="flip-face flip-back">
            <p>${card.note}</p>
          </div>
        </div>
      </div>
    `).join("");

    $$(".flip-card").forEach((el) => {
      const flip = () => { el.classList.toggle("is-flipped"); sfx.click(); };
      el.addEventListener("click", flip);
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); }
      });
    });

    $("#letter-date").textContent = STORY.letter.date;
    $("#letter-heading").textContent = STORY.letter.heading;
    $("#letter-sign-text").textContent = STORY.letter.signText;
    $("#letter-signature").textContent = STORY.letter.signature;
    $("#letter-ps").textContent = STORY.letter.ps;

    const owGrid = $("#open-when-grid");
    owGrid.innerHTML = STORY.openWhen.map((item, i) => {
      const rot = (i % 2 === 0 ? -1 : 1) * (1.2 + (i % 3) * 0.8);
      return `
        <button type="button" class="ow-envelope ${item.theme}" data-ow-id="${item.id}" style="transform:rotate(${rot}deg)" aria-label="Open when ${item.title}">
          <span class="ow-back" aria-hidden="true"></span>
          <span class="ow-note-peek" aria-hidden="true">for you ♡</span>
          <span class="ow-pocket" aria-hidden="true"></span>
          <span class="ow-flap" aria-hidden="true"></span>
          <span class="ow-sticker" aria-hidden="true">${item.sticker}</span>
          <span class="ow-label">Open when ${item.title}</span>
        </button>
      `;
    }).join("");

    $$(".ow-envelope", owGrid).forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = STORY.openWhen.find((o) => o.id === btn.dataset.owId);
        if (!item) return;
        btn.classList.add("is-open");
        sfx.miniLetter();
        spawnHeartsFromEl(btn, 6);
        setTimeout(() => {
          $("#openwhen-modal-sticker").textContent = item.sticker;
          $("#openwhen-modal-title").textContent = item.title;
          $("#openwhen-modal-body").textContent = item.message;
          $("#openwhen-modal-sign").textContent = `— ${STORY.letter.signature}`;
          $("#openwhen-modal").hidden = false;
          setTimeout(() => btn.classList.remove("is-open"), 400);
        }, 380);
      });
    });
  };

  /* ------------------------------------------------------------------------
     7. OPENING ENVELOPE & BOUQUET EXPERIENCE
  ------------------------------------------------------------------------- */
  const openMagicEnvelope = () => {
    if (envIsOpening) return;
    envIsOpening = true;
    const env = $("#magic-envelope");
    const screen = $("#opening-screen");
    const hint = $("#opening-hint");

    env.classList.add("is-opening", "is-shaking");
    hint.style.opacity = "0";
    sfx.envelopeOpen();

    setTimeout(() => {
      env.classList.remove("is-shaking");
      env.classList.add("is-seal-broken");
      const rect = env.getBoundingClientRect();
      burstConfetti(48, rect.left + rect.width / 2, rect.top + rect.height / 2);
      spawnHearts(rect.left + rect.width / 2, rect.top + rect.height / 2, 10);
    }, 460);

    setTimeout(() => env.classList.add("is-flap-open"), 780);
    setTimeout(() => env.classList.add("is-letter-out"), 1320);
    setTimeout(() => env.classList.add("is-letter-unfold"), 1980);
    setTimeout(() => {
      screen.classList.add("is-fading");
      document.body.classList.remove("is-locked");
      window.scrollTo({ top: 0, behavior: "instant" });
      revealVisibleNow();
    }, 2680);
    setTimeout(() => {
      screen.hidden = true;
    }, 3550);
  };

  const replayExperience = () => {
    const env = $("#magic-envelope");
    const screen = $("#opening-screen");
    const hint = $("#opening-hint");
    envIsOpening = false;
    env.classList.remove("is-opening", "is-shaking", "is-seal-broken", "is-flap-open", "is-letter-out", "is-letter-unfold");
    hint.style.opacity = "1";
    screen.hidden = false;
    screen.classList.remove("is-fading");
    document.body.classList.add("is-locked");
    foldLetter();
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  /* ------------------------------------------------------------------------
     8. HANDWRITTEN LETTER TYPEWRITER
  ------------------------------------------------------------------------- */
  const startTypewriter = () => {
    clearInterval(typewriterTimer);
    const bodyEl = $("#letter-body");
    const footerEl = $("#letter-footer");
    const skipBtn = $("#letter-skip-btn");
    const chars = Array.from(STORY.letter.body);

    bodyEl.textContent = "";
    bodyEl.classList.add("is-typing");
    footerEl.classList.add("is-hidden");
    skipBtn.hidden = false;

    let i = 0;
    typewriterTimer = setInterval(() => {
      i++;
      bodyEl.textContent = chars.slice(0, i).join("");
      if (i >= chars.length) finishTypewriter();
    }, 24);
  };

  const finishTypewriter = () => {
    clearInterval(typewriterTimer);
    $("#letter-body").textContent = STORY.letter.body;
    $("#letter-body").classList.remove("is-typing");
    $("#letter-footer").classList.remove("is-hidden");
    $("#letter-skip-btn").hidden = true;
  };

  const openLetter = () => {
    $("#letter-folded-cover").hidden = true;
    $("#physical-letter").hidden = false;
    sfx.miniLetter();
    startTypewriter();
  };

  const foldLetter = () => {
    clearInterval(typewriterTimer);
    $("#physical-letter").hidden = true;
    $("#letter-folded-cover").hidden = false;
  };

  /* ------------------------------------------------------------------------
     9. LIGHTBOX & SURPRISE MODALS
  ------------------------------------------------------------------------- */
  const openLightbox = (idx) => {
    currentLightboxIndex = (idx + ALL_GALLERY_PHOTOS.length) % ALL_GALLERY_PHOTOS.length;
    const p = ALL_GALLERY_PHOTOS[currentLightboxIndex];
    const isLiked = Boolean(likedMap[p.id]);
    $("#lightbox-img").src = p.src;
    $("#lightbox-img").alt = p.caption;
    $("#lightbox-caption").textContent = p.caption;
    $("#lightbox-date").textContent = p.date;
    $("#lightbox-note").textContent = p.note;
    $("#lightbox-likes").textContent = String(p.likes + (isLiked ? 1 : 0));
    $("#lightbox-heart-btn span:first-child").textContent = isLiked ? "♥" : "♡";
    $("#lightbox-modal").hidden = false;
    sfx.click();
  };

  const toggleLike = (id, sourceEl) => {
    likedMap[id] = !likedMap[id];
    savePrefs({ likes: likedMap });
    if (likedMap[id]) {
      sfx.heart();
      spawnHeartsFromEl(sourceEl, 6);
    }
    renderUsScrapbook();
    renderMemoriesReel();
    if (!$("#lightbox-modal").hidden) {
      const p = ALL_GALLERY_PHOTOS[currentLightboxIndex];
      if (p && p.id === id) {
        const liked = Boolean(likedMap[id]);
        $("#lightbox-likes").textContent = String(p.likes + (liked ? 1 : 0));
        $("#lightbox-heart-btn span:first-child").textContent = liked ? "♥" : "♡";
      }
    }
  };

  const showSurpriseModal = ({ emoji = "✨", title, body }) => {
    $("#surprise-emoji").textContent = emoji;
    $("#surprise-title").textContent = title;
    $("#surprise-body").textContent = body;
    $("#surprise-another-btn").hidden = true;
    $("#surprise-modal").hidden = false;
  };

  /* ------------------------------------------------------------------------
     10. SCROLL REVEAL & CHAPTER NAVIGATION
  ------------------------------------------------------------------------- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("is-visible");
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -20px 0px" });

  const revealVisibleNow = () => {
    $$(".reveal").forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) el.classList.add("is-visible");
    });
  };

  const setupObservers = () => {
    $$(".reveal").forEach((el) => revealObserver.observe(el));

    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          $$("#chapter-nav a").forEach((a) => a.classList.toggle("is-active", a.dataset.section === entry.target.id));
        }
      });
    }, { threshold: 0.3 });
    $$("main .story-section").forEach((sec) => navObserver.observe(sec));
  };

  /* ------------------------------------------------------------------------
     11. EVENT WIRING
  ------------------------------------------------------------------------- */
  const wireEvents = () => {
    $("#magic-envelope").addEventListener("click", openMagicEnvelope);
    $("#sound-toggle-top").addEventListener("click", () => setMuted(!isMuted));

    $("#start-trip-btn").addEventListener("click", (e) => {
      sfx.click();
      spawnHeartsFromEl(e.currentTarget, 7);
      $("#chapter-1").scrollIntoView({ behavior: "smooth" });
    });

    $("#bloom-flower-btn").addEventListener("click", (e) => {
      const btn = e.currentTarget;
      const bloomed = btn.classList.toggle("is-bloomed");
      $("#bloom-label").textContent = bloomed ? "bloomed for you ✿" : "tap to bloom ✿";
      if (bloomed) {
        sfx.sparkle();
        const rect = btn.getBoundingClientRect();
        burstConfetti(26, rect.left + rect.width / 2, rect.top + rect.height / 2);
        spawnHeartsFromEl(btn, 6);
        showToast(STORY.bloomMessage, 4500);
      }
    });

    $$(".layout-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentLayout = btn.dataset.layout;
        savePrefs({ layout: currentLayout });
        renderUsScrapbook();
        sfx.click();
      });
    });

    document.addEventListener("click", (e) => {
      const openBtn = e.target.closest("[data-open-lightbox]");
      if (openBtn) {
        openLightbox(Number(openBtn.dataset.openLightbox));
        return;
      }
      const likeBtn = e.target.closest("[data-like-id]");
      if (likeBtn) {
        toggleLike(likeBtn.dataset.likeId, likeBtn);
      }
    });

    $("#read-letter-btn").addEventListener("click", openLetter);
    $("#letter-skip-btn").addEventListener("click", finishTypewriter);
    $("#letter-replay-btn").addEventListener("click", startTypewriter);
    $("#letter-fold-btn").addEventListener("click", foldLetter);

    $("#secret-star-btn").addEventListener("click", (e) => {
      sfx.sparkle();
      spawnHeartsFromEl(e.currentTarget, 8);
      burstConfetti(30);
      showSurpriseModal({ emoji: "🌟", title: "You found a secret note!", body: STORY.hiddenSecret });
    });

    $("#one-more-thing-btn").addEventListener("click", (e) => {
      sfx.sparkle();
      const rect = e.currentTarget.getBoundingClientRect();
      burstConfetti(60, rect.left + rect.width / 2, rect.top);
      spawnHeartsFromEl(e.currentTarget, 9);
      showSurpriseModal({ emoji: "💌", title: STORY.oneMoreThingTitle, body: STORY.oneMoreThingBody });
    });

    $("#replay-all-btn").addEventListener("click", () => {
      sfx.click();
      replayExperience();
    });

    let bubbleTimer = null;
    $("#teddy-btn").addEventListener("click", (e) => {
      const btn = e.currentTarget;
      $("#teddy-bubble-text").textContent = STORY.teddyMessages[teddyIdx % STORY.teddyMessages.length];
      teddyIdx++;
      $("#teddy-bubble").hidden = false;
      btn.classList.remove("is-bouncing");
      void btn.offsetWidth;
      btn.classList.add("is-bouncing");
      sfx.heart();
      spawnHeartsFromEl(btn, 5);
      clearTimeout(bubbleTimer);
      bubbleTimer = setTimeout(() => { $("#teddy-bubble").hidden = true; }, 3800);
    });

    $("#music-expand-btn").addEventListener("click", () => {
      $("#music-player").classList.toggle("is-collapsed");
      sfx.click();
    });
    $("#music-play-btn").addEventListener("click", () => {
      ensureAudioCtx();
      isMusicPlaying = !isMusicPlaying;
      if (isMusicPlaying) startMusicBox();
      else stopMusicBox();
      updateMusicUI();
    });
    $("#music-mute-btn").addEventListener("click", () => setMuted(!isMuted));
    $("#music-volume").addEventListener("input", (e) => {
      volumeLevel = Number(e.target.value);
      savePrefs({ volume: volumeLevel });
      updateMusicUI();
    });

    // Pause other videos when one starts playing
    document.addEventListener("play", (e) => {
      if (e.target.tagName === "VIDEO") {
        $$("video").forEach((v) => { if (v !== e.target) v.pause(); });
      }
    }, true);

    // Lightbox controls (desktop + mobile + swipe + keys)
    $("#lightbox-close").addEventListener("click", () => { $("#lightbox-modal").hidden = true; });
    $("#lightbox-prev").addEventListener("click", () => openLightbox(currentLightboxIndex - 1));
    $("#lightbox-next").addEventListener("click", () => openLightbox(currentLightboxIndex + 1));
    $("#lightbox-prev-m").addEventListener("click", () => openLightbox(currentLightboxIndex - 1));
    $("#lightbox-next-m").addEventListener("click", () => openLightbox(currentLightboxIndex + 1));
    $("#lightbox-heart-btn").addEventListener("click", (e) => {
      const p = ALL_GALLERY_PHOTOS[currentLightboxIndex];
      if (p) toggleLike(p.id, e.currentTarget);
    });

    let touchStartX = 0;
    $("#lightbox-modal").addEventListener("touchstart", (e) => { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
    $("#lightbox-modal").addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 48) openLightbox(currentLightboxIndex + (dx < 0 ? 1 : -1));
    }, { passive: true });

    ["lightbox-modal", "openwhen-modal", "surprise-modal"].forEach((id) => {
      $(`#${id}`).addEventListener("click", (e) => {
        if (e.target.id === id) e.target.hidden = true;
      });
    });
    $("#openwhen-close").addEventListener("click", () => { $("#openwhen-modal").hidden = true; });
    $("#surprise-close").addEventListener("click", () => { $("#surprise-modal").hidden = true; });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        $("#lightbox-modal").hidden = true;
        $("#openwhen-modal").hidden = true;
        $("#surprise-modal").hidden = true;
      } else if (!$("#lightbox-modal").hidden) {
        if (e.key === "ArrowLeft") openLightbox(currentLightboxIndex - 1);
        if (e.key === "ArrowRight") openLightbox(currentLightboxIndex + 1);
      }
    });
  };

  /* ------------------------------------------------------------------------
     12. INIT
  ------------------------------------------------------------------------- */
  const init = () => {
    renderFans();
    renderUsScrapbook();
    renderMemoriesReel();
    renderStickers();
    renderChapters();
    updateMusicUI();
    wireEvents();
    setupObservers();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
