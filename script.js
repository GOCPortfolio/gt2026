/* =====================================================================
   GENNY & TOMMYBOY | #GT2026  -  ALL EDITABLE TEXT AND SETTINGS LIVE HERE
   Edit only this CONFIG object. The app code below it never needs changing.
   Lines marked  // TODO  are placeholders that still need the couple's real details.
   ===================================================================== */
const CONFIG = {
  site: {
    url: "https://gocportfolio.github.io/gt2026/"
  },

  couple: {
    bride: {
      title: "Miss", given: "Genevieve Tochi", surname: "Iroh",
      display: "Genny",
      parents: "Daughter of Late Alhaji SI & Mrs Fidelia Iroh"
    },
    groom: {
      title: "Mr", given: "Thompson Ifechukwu", surname: "Opene",
      display: "Tommyboy",
      parents: "Son of Late Chief Hycent & Mrs Florence Opene"
    },
    seal: "G&T",
    hashtag: "#GT2026",
    tagline: "To Have And To Hold"     // TODO confirm tagline
  },

  event: {
    startISO: "2026-12-26T10:00:00+01:00",   // Africa/Lagos (WAT, UTC+1)
    durationHours: 4,                         // TODO confirm length (used for the calendar entry)
    dateText: "Saturday, 26th December 2026",
    timeText: "10:00 AM Prompt",
    city: "Jos, Plateau State",
    calendarTitle: "Genny & Tommyboy's Wedding"
  },

  // Wording at the top of the invitation card (taken from the printed card)
  invitation: {
    familyA: "Late Alhaji S.I & Mrs Fidelia Iroh",
    familyB: "Late Chief Hycent & Mrs Florence Opene",
    request: "Cordially request the honor of your presence at the solemnization of Holy Matrimony of their children",
    dateIntro: "on",
    showParentsUnderNames: false             // parents are already named above; set true to show them under each name too
  },

  // Colours of the Day (shown as round swatches). Accent swatch looks metallic.
  colours: [
    { name: "White",           hex: "#ffffff" },
    { name: "Sage Green",      hex: "#8f9f84" },
    { name: "Champagne Gold",  hex: "#d4b36a", accent: true },
    { name: "Burgundy",        hex: "#7e1230" }
  ],

  // Venues. Leave mapQuery empty to show "details coming soon" with no map buttons.
  // mapQuery = the exact address text as Google Maps shows it. mapsUrl = optional pasted link that overrides it.
  venues: [
    { key: "ceremony",  label: "Church Ceremony", name: "Ark of Covenant Restoration Center", subName: "Solemnization of Holy Matrimony",
      address: "Dadin Kowa New Abj Road, Jos", mapQuery: "Ark of Covenant Restoration Center, Dadin Kowa New Abj Road, Jos", mapsUrl: "" },
    { key: "reception", label: "Reception", name: "Emerald Resort and Gardens", subName: "Follows immediately after the ceremony",
      address: "Zaramaganda Rafeild Road, Jos", mapQuery: "Emerald Resort and Gardens, Zaramaganda Rafeild Road, Jos", mapsUrl: "" }   // TODO check spelling of the road on Google Maps
  ],

  father: { label: "Father of the Day", names: "", role: "" },     // optional, hidden while names is empty

  story: {                                                         // TODO replace with the couple's own words
    heading: "Our Story",
    intro: "Every love story is beautiful, but ours is our favourite.",
    moments: [
      { label: "Where it began", title: "Our Beginning",
        text: "Every great love story has a beginning, and ours is one we will always cherish.",
        img: { src: "assets/g08.webp", w: 720, h: 1080, alt: "Genny and Tommyboy seated together in a studio portrait" } },
      { label: "The journey", title: "Growing Together",
        text: "Season after season, we chose each other and grew stronger in love and friendship.",
        img: { src: "assets/g02.webp", w: 1018, h: 718, alt: "Tommyboy and Genny during their traditional ceremony" } },
      { label: "The promise", title: "Forever Begins",
        text: "On 26th December 2026 we say \u201CI do\u201D and begin our forever. We would love for you to be there.",
        img: { src: "assets/g11.webp", w: 719, h: 1080, alt: "Genny and Tommyboy standing close together" } }
    ],
    closing: "Two hearts. One love. Forever."
  },

  // Gallery: full image + small -sm thumbnail (WebP). Portrait and landscape are interleaved.
  gallery: [
    { src: "assets/g10.webp", w: 750,  h: 1050, alt: "Genny and Tommyboy in traditional attire" },
    { src: "assets/g02.webp", w: 1018, h: 718,  alt: "Tommyboy placing the ring on Genny's finger" },
    { src: "assets/g01.webp", w: 853,  h: 1280, alt: "Genny covering Tommyboy's eyes in a studio portrait" },
    { src: "assets/g04.webp", w: 1050, h: 750,  alt: "Genny receiving a blessing from an elder" },
    { src: "assets/g03.webp", w: 720,  h: 1080, alt: "Tommyboy and Genny embracing" },
    { src: "assets/g07.webp", w: 1050, h: 750,  alt: "Tommyboy and Genny during the traditional rites" },
    { src: "assets/g05.webp", w: 720,  h: 1080, alt: "Tommyboy smiling in a black shirt" },
    { src: "assets/g06.webp", w: 720,  h: 1080, alt: "Genny in a black gown and uniform cap" },
    { src: "assets/g11.webp", w: 719,  h: 1080, alt: "Genny and Tommyboy in uniform and a black gown" },
    { src: "assets/g09.webp", w: 544,  h: 1080, alt: "Genny and Tommyboy with their traditional cake" },
    { src: "assets/g08.webp", w: 720,  h: 1080, alt: "Genny and Tommyboy seated together" }
  ],

  toast: [
    "Here is to love that begins as friendship and grows into forever.",
    "Here is to laughter that fills every room you walk into.",
    "Here is to patience, kindness and holding on through every season.",
    "Here is to a home built on trust, joy and grace.",
    "May every day together be sweeter than the last.",
    "I found the one whom my soul loves."
  ],
  toastRef: "Song of Solomon 3:4",

  contact: {
    name: "our wedding coordinators",
    numbers: ["0806 859 0616", "0703 458 6272", "0806 471 0762"],   // RSVP numbers from the printed card
    callNumber: "0806 859 0616",
    whatsappNumber: "2348068590616"      // TODO confirm this number is on WhatsApp (international format, no plus)
  },

  rsvp: {
    endpoint: "https://script.google.com/macros/s/AKfycbyF8Y2AU2n9D3q5NMH5Aos-haH1IbuQC1tDMdFfckPHaSMNx8pBHQzOClU7yWxngYSkkA/exec",
    verifyUrl: "",        // leave empty to use the endpoint above for QR check-in links
    maxGuests: 6,
    codePrefix: "GT"
  },

  gifts: {                                       // TODO bank details are intentionally empty. The bank card appears once filled.
    message: "Your presence is the greatest gift. If you wish to bless us further, we are truly grateful.",
    bank: "",
    accountNumber: "",
    accountName: ""
  },

  faq: [
    { q: "What is the dress code?", a: "White, Sage Green, Champagne Gold and Burgundy. We would love to see you in our colours of the day.", swatches: true },
    { q: "Where can I park?", a: "Parking details will be shared closer to the day." },          // TODO
    { q: "Where can I stay?", a: "Accommodation suggestions in Jos will be shared closer to the day." }, // TODO
    { q: "Who can I contact for help?", contact: true },     // appears once contact.callNumber or whatsappNumber is filled
    { q: "Who created this beautiful wedding website?",
      a: "This website was proudly designed by G.O.C | Brand Strategist \u00D7 AI, where we create beautiful, personalized digital wedding experiences.",
      extra: "Planning your wedding? Let's create yours too!",
      link: { label: "Chat with us on WhatsApp (+2348027134537)", href: "https://wa.me/2348027134537" } }
  ],

  vendors: [],                                   // add more rows: { role: "Photography", name: "Studio name" }
  developer: { role: "Website Design & Digital Experience", name: "G.O.C | Brand Strategist \u00D7 AI" },   // always the last row

  footer: { thanks: "Thank you for being part of our story. We cannot wait to celebrate with you." },

  share: { message: "You are invited to celebrate the wedding of Genny & Tommyboy on Saturday, 26th December 2026. #GT2026" },

  music: { src: "assets/music.mp3", volume: 0.55 },
  hero: { interval: 5500 },
  storageKey: "gt2026"
};

/* =====================================================================
   APP CODE (no need to edit below this line)
   ===================================================================== */

/*QR-START*/
const QR = (function () {
  "use strict";
  const ECC = { L: { f: 1, i: 0 }, M: { f: 0, i: 1 } };
  const EPB = [
    [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
    [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28]
  ];
  const NB = [
    [-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
    [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49]
  ];
  const rawModules = v => {
    let r = (16 * v + 128) * v + 64;
    if (v >= 2) { const n = Math.floor(v / 7) + 2; r -= (25 * n - 10) * n - 55; if (v >= 7) r -= 36; }
    return r;
  };
  const dataCw = (v, e) => Math.floor(rawModules(v) / 8) - EPB[e][v] * NB[e][v];
  const alignPos = v => {
    if (v === 1) return [];
    const n = Math.floor(v / 7) + 2, size = v * 4 + 17;
    const step = v === 32 ? 26 : Math.ceil((v * 4 + 4) / (n * 2 - 2)) * 2;
    const r = [6];
    for (let p = size - 7; r.length < n; p -= step) r.splice(1, 0, p);
    return r;
  };
  const gmul = (x, y) => { let z = 0; for (let i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11D); z ^= ((y >>> i) & 1) * x; } return z; };
  const rsDivisor = deg => {
    const res = new Array(deg).fill(0); res[deg - 1] = 1; let root = 1;
    for (let i = 0; i < deg; i++) {
      for (let j = 0; j < res.length; j++) { res[j] = gmul(res[j], root); if (j + 1 < res.length) res[j] ^= res[j + 1]; }
      root = gmul(root, 2);
    }
    return res;
  };
  const rsRemainder = (data, div) => {
    const res = div.map(() => 0);
    for (const b of data) { const f = b ^ res.shift(); res.push(0); div.forEach((c, i) => { res[i] ^= gmul(c, f); }); }
    return res;
  };

  function penalty(m, size) {
    let p = 0, dark = 0;
    for (let pass = 0; pass < 2; pass++) {
      for (let a = 0; a < size; a++) {
        let run = 1;
        for (let b = 1; b < size; b++) {
          const cur = pass ? m[b][a] : m[a][b], prev = pass ? m[b - 1][a] : m[a][b - 1];
          if (cur === prev) { run++; if (run === 5) p += 3; else if (run > 5) p++; } else run = 1;
        }
      }
    }
    for (let y = 0; y < size - 1; y++) for (let x = 0; x < size - 1; x++) {
      const c = m[y][x]; if (c === m[y][x + 1] && c === m[y + 1][x] && c === m[y + 1][x + 1]) p += 3;
    }
    const A = [1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 0], B = [0, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1];
    for (let pass = 0; pass < 2; pass++) for (let a = 0; a < size; a++) for (let b = 0; b + 11 <= size; b++) {
      let ma = true, mb = true;
      for (let k = 0; k < 11 && (ma || mb); k++) {
        const v = +(pass ? m[b + k][a] : m[a][b + k]);
        if (v !== A[k]) ma = false; if (v !== B[k]) mb = false;
      }
      if (ma || mb) p += 40;
    }
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (m[y][x]) dark++;
    const total = size * size, k = Math.ceil(Math.abs(dark * 20 - total * 10) / total) - 1;
    return p + Math.max(0, k) * 10;
  }

  function encode(text, eccName) {
    const ec = ECC[eccName || "M"], e = ec.i;
    const bytes = Array.from(new TextEncoder().encode(text));
    let ver;
    for (ver = 1; ver <= 40; ver++) {
      if (4 + (ver <= 9 ? 8 : 16) + bytes.length * 8 <= dataCw(ver, e) * 8) break;
    }
    if (ver > 40) throw new Error("QR: text too long");
    const bits = [];
    const push = (val, n) => { for (let i = n - 1; i >= 0; i--) bits.push((val >>> i) & 1); };
    push(4, 4); push(bytes.length, ver <= 9 ? 8 : 16); bytes.forEach(b => push(b, 8));
    const cap = dataCw(ver, e) * 8;
    push(0, Math.min(4, cap - bits.length));
    while (bits.length % 8) bits.push(0);
    for (let pad = 0xEC; bits.length < cap; pad ^= 0xEC ^ 0x11) push(pad, 8);
    const data = [];
    for (let i = 0; i < bits.length; i += 8) { let b = 0; for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j]; data.push(b); }

    // error correction + interleave
    const nb = NB[e][ver], eccLen = EPB[e][ver], raw = Math.floor(rawModules(ver) / 8);
    const nShort = nb - raw % nb, shortLen = Math.floor(raw / nb);
    const div = rsDivisor(eccLen), blocks = [];
    for (let i = 0, k = 0; i < nb; i++) {
      const dl = shortLen - eccLen + (i < nShort ? 0 : 1);
      const d = data.slice(k, k + dl); k += dl;
      const ecc = rsRemainder(d, div);
      if (i < nShort) d.push(0);
      blocks.push(d.concat(ecc));
    }
    const all = [];
    for (let i = 0; i < blocks[0].length; i++) blocks.forEach((blk, j) => { if (i !== shortLen - eccLen || j >= nShort) all.push(blk[i]); });

    // matrix
    const size = ver * 4 + 17;
    const m = Array.from({ length: size }, () => new Array(size).fill(false));
    const fn = Array.from({ length: size }, () => new Array(size).fill(false));
    const setF = (x, y, v) => { m[y][x] = v; fn[y][x] = true; };
    for (let i = 0; i < size; i++) { setF(6, i, i % 2 === 0); setF(i, 6, i % 2 === 0); }
    const finder = (cx, cy) => {
      for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) {
        const d = Math.max(Math.abs(dx), Math.abs(dy)), x = cx + dx, y = cy + dy;
        if (x >= 0 && x < size && y >= 0 && y < size) setF(x, y, d !== 2 && d !== 4);
      }
    };
    finder(3, 3); finder(size - 4, 3); finder(3, size - 4);
    const ap = alignPos(ver), na = ap.length;
    for (let i = 0; i < na; i++) for (let j = 0; j < na; j++) {
      if ((i === 0 && j === 0) || (i === 0 && j === na - 1) || (i === na - 1 && j === 0)) continue;
      for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) setF(ap[i] + dx, ap[j] + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
    }
    const bit = (x, i) => ((x >>> i) & 1) !== 0;
    const drawFormat = mask => {
      const d = (ec.f << 3) | mask; let rem = d;
      for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
      const bs = ((d << 10) | rem) ^ 0x5412;
      for (let i = 0; i <= 5; i++) setF(8, i, bit(bs, i));
      setF(8, 7, bit(bs, 6)); setF(8, 8, bit(bs, 7)); setF(7, 8, bit(bs, 8));
      for (let i = 9; i < 15; i++) setF(14 - i, 8, bit(bs, i));
      for (let i = 0; i < 8; i++) setF(size - 1 - i, 8, bit(bs, i));
      for (let i = 8; i < 15; i++) setF(8, size - 15 + i, bit(bs, i));
      setF(8, size - 8, true);
    };
    drawFormat(0);
    if (ver >= 7) {
      let rem = ver; for (let i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >>> 11) * 0x1F25);
      const bs = (ver << 12) | rem;
      for (let i = 0; i < 18; i++) { const c = bit(bs, i), a = size - 11 + (i % 3), b = Math.floor(i / 3); setF(a, b, c); setF(b, a, c); }
    }
    // data placement
    let bi = 0;
    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let vert = 0; vert < size; vert++) for (let j = 0; j < 2; j++) {
        const x = right - j, up = ((right + 1) & 2) === 0, y = up ? size - 1 - vert : vert;
        if (!fn[y][x] && bi < all.length * 8) { m[y][x] = bit(all[bi >>> 3], 7 - (bi & 7)); bi++; }
      }
    }
    const applyMask = mask => {
      for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
        let inv;
        switch (mask) {
          case 0: inv = (x + y) % 2 === 0; break;
          case 1: inv = y % 2 === 0; break;
          case 2: inv = x % 3 === 0; break;
          case 3: inv = (x + y) % 3 === 0; break;
          case 4: inv = (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0; break;
          case 5: inv = x * y % 2 + x * y % 3 === 0; break;
          case 6: inv = (x * y % 2 + x * y % 3) % 2 === 0; break;
          default: inv = ((x + y) % 2 + x * y % 3) % 2 === 0;
        }
        if (!fn[y][x] && inv) m[y][x] = !m[y][x];
      }
    };
    let best = 0, bestP = Infinity;
    for (let mask = 0; mask < 8; mask++) {
      applyMask(mask); drawFormat(mask);
      const p = penalty(m, size);
      if (p < bestP) { bestP = p; best = mask; }
      applyMask(mask);   // undo
    }
    applyMask(best); drawFormat(best);
    return { size: size, modules: m, version: ver };
  }

  function draw(canvas, qr, px, quiet, dark, light) {
    quiet = quiet == null ? 4 : quiet;
    const n = qr.size + quiet * 2, scale = Math.max(1, Math.floor(px / n));
    canvas.width = canvas.height = n * scale;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = light || "#fff"; ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = dark || "#2a0a20";
    for (let y = 0; y < qr.size; y++) for (let x = 0; x < qr.size; x++) {
      if (qr.modules[y][x]) ctx.fillRect((x + quiet) * scale, (y + quiet) * scale, scale, scale);
    }
  }
  return { encode: encode, draw: draw };
})();
/*QR-END*/

(function () {
  "use strict";

  /* ---------- tiny helpers ---------- */
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const get = (obj, path) => path.split(".").reduce((o, k) => (o == null ? o : o[k]), obj);
  const reduceMotion = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const params = new URLSearchParams(location.search);
  const html = document.documentElement;
  const mainEl = $("#site");
  const C = CONFIG;
  const store = {
    get(k) { try { return localStorage.getItem(C.storageKey + "-" + k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(C.storageKey + "-" + k, v); } catch (e) { /* ignore */ } },
    del(k) { try { localStorage.removeItem(C.storageKey + "-" + k); } catch (e) { /* ignore */ } }
  };
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const digits = s => String(s || "").replace(/\D/g, "");
  const short = () => C.couple.bride.display + " & " + C.couple.groom.display;

  /* ---------- toast ---------- */
  let toastTimer;
  function showToast(msg) {
    const t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
  }

  /* ---------- fill text from CONFIG ---------- */
  $$("[data-cfg]").forEach(n => {
    const v = get(C, n.getAttribute("data-cfg"));
    if (v == null || v === "") { n.hidden = true; } else { n.textContent = v; }
  });
  if (!C.invitation.showParentsUnderNames) $$("[data-parents]").forEach(n => { n.hidden = true; });
  const guest = (params.get("guest") || "").trim().slice(0, 60);
  if (guest) {
    const g1 = $("#envGuest"), g2 = $("#guestCard");
    g1.textContent = g2.textContent = "Dear " + guest + ",";
    g1.hidden = g2.hidden = false;
  }

  /* ---------- sound ---------- */
  let audio = null, fadeTimer = null;
  let muted = store.get("muted") === "1";
  const soundBtn = $("#soundBtn");
  function syncSound() {
    soundBtn.setAttribute("aria-pressed", muted ? "true" : "false");
    soundBtn.setAttribute("aria-label", muted ? "Unmute music" : "Mute music");
    soundBtn.classList.toggle("is-muted", muted);
  }
  function fadeTo(target, ms) {
    if (!audio) return;
    clearInterval(fadeTimer);
    const start = audio.volume, steps = Math.max(1, Math.round(ms / 50));
    let i = 0;
    fadeTimer = setInterval(() => {
      i++; try { audio.volume = Math.min(1, Math.max(0, start + (target - start) * (i / steps))); } catch (e) { /* iOS: read-only volume */ }
      if (i >= steps) { clearInterval(fadeTimer); if (target === 0) audio.pause(); }
    }, 50);
  }
  function startMusic() {
    if (muted || !C.music || !C.music.src) return;
    try {
      if (!audio) { audio = new Audio(C.music.src); audio.loop = true; audio.preload = "auto"; }
      audio.volume = 0;
      const p = audio.play();
      if (p && p.then) p.then(() => fadeTo(C.music.volume || 0.5, 2200)).catch(() => {});
    } catch (e) { /* ignore */ }
  }
  soundBtn.addEventListener("click", () => {
    muted = !muted; store.set("muted", muted ? "1" : "0"); syncSound();
    if (muted) fadeTo(0, 400); else startMusic();
  });
  syncSound();

  /* ---------- hero slider ---------- */
  const hero = (function () {
    const slider = $("#heroSlider"), slides = $$(".hs", slider), dotsBox = $("#heroDots");
    let idx = 0, timer = null, started = false, busy = false;
    const dots = slides.map((_, i) => {
      const b = el("button"); b.type = "button"; b.className = "dot";
      b.setAttribute("aria-label", "Show photo " + (i + 1) + " of " + slides.length);
      b.addEventListener("click", () => { go(i); if (started) play(); });
      dotsBox.appendChild(b); return b;
    });
    function paint() { dots.forEach((d, i) => d.setAttribute("aria-current", i === idx ? "true" : "false")); }
    function go(n) {
      n = (n + slides.length) % slides.length;
      if (n === idx || busy) return;
      const next = slides[n];
      const swap = () => {
        slides[idx].classList.remove("is-active"); next.classList.add("is-active"); idx = n; paint(); busy = false;
      };
      busy = true;
      if (next.complete && next.naturalWidth) swap();
      else { next.loading = "eager"; next.addEventListener("load", swap, { once: true }); next.addEventListener("error", () => { busy = false; }, { once: true }); }
    }
    function stop() { clearInterval(timer); timer = null; }
    function play() {
      stop(); if (reduceMotion) return;
      timer = setInterval(() => go(idx + 1), C.hero.interval || 5500);
    }
    // swipe
    let sx = null;
    slider.addEventListener("pointerdown", e => { sx = e.clientX; });
    slider.addEventListener("pointerup", e => {
      if (sx == null) return; const dx = e.clientX - sx; sx = null;
      if (Math.abs(dx) > 40) { go(idx + (dx < 0 ? 1 : -1)); if (started) play(); }
    });
    slider.addEventListener("pointercancel", () => { sx = null; });
    document.addEventListener("visibilitychange", () => { if (document.hidden) stop(); else if (started) play(); });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(es => { es.forEach(en => { if (!started) return; if (en.isIntersecting) play(); else stop(); }); }, { threshold: 0.1 }).observe(slider);
    }
    paint();
    return { start() { started = true; play(); } };
  })();

  /* ---------- envelope intro ---------- */
  (function () {
    const intro = $("#intro"), env = $("#env"), seal = $("#seal"), card = $("#envCard"), flap = $("#envFlap");
    const wrap = $("#sealWrap"), halfL = $("#sealL"), halfR = $("#sealR"), flowers = $("#sealFlowers");
    const title = $("#envTitle"), guestEl = $("#envGuest"), hint = $("#introHint"), skip = $("#skipBtn");
    let started = false, done = false;
    const timers = [], anims = [];
    const T = (fn, ms) => timers.push(setTimeout(fn, ms));
    const A = (node, kf, opt) => {
      const a = node.animate(kf, Object.assign({ fill: "forwards", easing: "cubic-bezier(.4,0,.2,1)" }, opt));
      anims.push(a); return a;
    };

    function siteReady() {
      html.classList.add("site-ready");
      hero.start();
      const top = $("#top"); if (top) { top.setAttribute("tabindex", "-1"); try { top.focus({ preventScroll: true }); } catch (e) { /* ignore */ } }
    }
    function finish() {
      if (done) return; done = true;
      timers.forEach(clearTimeout);
      intro.hidden = true; intro.style.display = "none";
      html.classList.remove("intro-lock");
      mainEl.removeAttribute("inert");
      window.scrollTo(0, 0);
      siteReady();
    }
    function fadeOut(ms) {
      timers.forEach(clearTimeout);
      const a = intro.animate([{ opacity: 1 }, { opacity: 0 }], { duration: ms, fill: "forwards", easing: "ease" });
      a.onfinish = finish; setTimeout(finish, ms + 150);
    }

    if (params.has("nointro")) { finish(); return; }

    html.classList.add("intro-lock");
    mainEl.setAttribute("inert", "");
    try { seal.focus({ preventScroll: true }); } catch (e) { /* ignore */ }

    function burst() {
      const n = 16;
      for (let i = 0; i < n; i++) {
        const s = el("i", "spark"); wrap.appendChild(s);
        const ang = (Math.PI * 2 * i) / n + Math.random() * 0.4, dist = 50 + Math.random() * 60;
        const a = s.animate([
          { transform: "translate(-50%,-50%) scale(.2)", opacity: 1 },
          { transform: "translate(calc(-50% + " + Math.cos(ang) * dist + "px), calc(-50% + " + Math.sin(ang) * dist + "px)) scale(1)", opacity: 0 }
        ], { duration: 700 + Math.random() * 300, easing: "cubic-bezier(.2,.7,.3,1)", fill: "forwards" });
        a.onfinish = () => s.remove();
      }
    }

    function sequence() {
      seal.classList.add("pressed"); seal.blur();
      T(() => {
        burst();
        A(halfL, [{ transform: "none", opacity: 1 }, { transform: "translate(-16px,8px) rotate(-18deg)", opacity: 0 }], { duration: 650 });
        A(halfR, [{ transform: "none", opacity: 1 }, { transform: "translate(16px,8px) rotate(18deg)", opacity: 0 }], { duration: 650 });
        A(flowers, [{ opacity: 1 }, { opacity: 0 }], { duration: 500 });
        A(title, [{ opacity: 1 }, { opacity: 0 }], { duration: 400 });
        if (!guestEl.hidden) A(guestEl, [{ opacity: 1 }, { opacity: 0 }], { duration: 400 });
        A(hint, [{ opacity: 1 }, { opacity: 0 }], { duration: 300 });
      }, 150);
      T(() => A(flap, [{ transform: "rotateX(0deg)" }, { transform: "rotateX(180deg)" }], { duration: 850, easing: "cubic-bezier(.45,0,.2,1)" }), 450);
      T(() => {
        const h = card.getBoundingClientRect().height;
        A(card, [{ transform: "translateX(-50%) translateY(0)" }, { transform: "translateX(-50%) translateY(" + (-h * 0.62) + "px)" }], { duration: 800, easing: "cubic-bezier(.3,.6,.2,1)" });
      }, 1050);
      T(() => {
        // lift the photo out of the envelope and fly it to fill the screen
        const r = card.getBoundingClientRect();
        anims.filter(a => a.effect && a.effect.target === card).forEach(a => a.cancel());
        intro.appendChild(card);
        card.classList.add("flying");
        card.style.cssText = "left:" + r.left + "px;top:" + r.top + "px;width:" + r.width + "px;height:" + r.height + "px;";
        const s = Math.min(innerWidth * 0.94 / r.width, innerHeight * 0.8 / r.height);
        const dx = innerWidth / 2 - (r.left + r.width / 2), dy = innerHeight / 2 - (r.top + r.height / 2);
        A(card, [{ transform: "none" }, { transform: "translate(" + dx + "px," + dy + "px) scale(" + s + ")" }], { duration: 950, easing: "cubic-bezier(.55,0,.15,1)" });
        A(env, [{ transform: "none", opacity: 1 }, { transform: "translateY(35vh) scale(.94)", opacity: 0 }], { duration: 800, delay: 120, easing: "ease-in" });
        A($(".intro-bg", intro), [{ opacity: 1 }, { opacity: 0.0 }], { duration: 700, delay: 500 });
      }, 1900);
      T(() => fadeOut(650), 2900);
    }

    function open() {
      if (started) return; started = true;
      startMusic();
      hint.style.pointerEvents = "none";
      if (reduceMotion) { fadeOut(450); } else { sequence(); }
    }
    seal.addEventListener("click", open);
    skip.addEventListener("click", () => { startMusic(); started = true; fadeOut(350); });
  })();

  /* ---------- Colours of the Day ---------- */
  const swatchList = $("#swatchList");
  C.colours.forEach(c => {
    const li = el("li"); const dot = el("span", "sw" + (c.accent ? " metal" : ""));
    dot.style.setProperty("--sw", c.hex); dot.setAttribute("role", "img"); dot.setAttribute("aria-label", c.name + " " + c.hex);
    li.appendChild(dot); li.appendChild(el("span", "sw-name", c.name)); swatchList.appendChild(li);
  });

  /* ---------- countdown ---------- */
  const target = new Date(C.event.startISO).getTime();
  const cdNums = {}; $$(".cd-num").forEach(n => { cdNums[n.dataset.u] = n; });
  let cdTimer;
  function setNum(k, v) {
    const n = cdNums[k], s = String(v).padStart(2, "0");
    if (n.textContent !== s) {
      n.textContent = s;
      if (!reduceMotion) { n.classList.remove("flip"); void n.offsetWidth; n.classList.add("flip"); }
    }
  }
  function tick() {
    const diff = target - Date.now();
    if (diff <= 0) {
      $("#cdGrid").hidden = true; $("#cdMarried").hidden = false; $("#cdMarriedSub").hidden = false;
      $("#calRow").hidden = true; clearInterval(cdTimer); return;
    }
    const s = Math.floor(diff / 1000);
    setNum("d", Math.floor(s / 86400)); setNum("h", Math.floor(s % 86400 / 3600));
    setNum("m", Math.floor(s % 3600 / 60)); setNum("s", s % 60);
  }
  tick(); cdTimer = setInterval(tick, 1000);

  /* ---------- venues + calendar ---------- */
  const mapSearch = v => v.mapsUrl || ("https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(v.mapQuery));
  const mapDirections = v => (v.mapsUrl && /dir\//.test(v.mapsUrl)) ? v.mapsUrl : ("https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(v.mapQuery || v.address));
  const venueBox = $("#venueList");
  C.venues.forEach(v => {
    const card = el("article", "venue paper reveal");
    card.appendChild(el("p", "venue-label", v.label));
    if (v.name) card.appendChild(el("h3", "venue-name", v.name)); else card.appendChild(el("h3", "venue-name", v.label + " venue"));
    if (v.subName) card.appendChild(el("p", "venue-sub", v.subName));
    if (v.address) card.appendChild(el("p", "venue-addr", v.address));
    if (v.mapQuery || v.mapsUrl) {
      const row = el("div", "btn-row btn-row-start");
      const a1 = el("a", "btn btn-sm", "Open in Google Maps"); a1.href = mapSearch(v); a1.target = "_blank"; a1.rel = "noopener";
      const a2 = el("a", "btn btn-sm btn-ghost-dark", "Get directions"); a2.href = mapDirections(v); a2.target = "_blank"; a2.rel = "noopener";
      row.append(a1, a2); card.appendChild(row);
    } else {
      card.appendChild(el("p", "venue-soon", "Venue details coming soon."));
    }
    venueBox.appendChild(card);
  });
  const mainVenue = C.venues.find(v => v.address || v.mapQuery) || null;
  const venueText = mainVenue ? (mainVenue.name ? mainVenue.name + ", " : "") + (mainVenue.address || mainVenue.mapQuery) : "";
  const startD = new Date(target), endD = new Date(target + (C.event.durationHours || 4) * 3600000);
  const stamp = d => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const recep = C.venues.find(v => v.key === "reception");
  const calDesc = "Join us as we celebrate our union in marriage." + (recep && recep.name ? " Reception: " + recep.name + ", " + recep.address + "." : "") + " " + C.couple.hashtag + " " + C.site.url;
  $("#calGoogle").href = "https://calendar.google.com/calendar/render?action=TEMPLATE" +
    "&text=" + encodeURIComponent(C.event.calendarTitle) +
    "&dates=" + stamp(startD) + "/" + stamp(endD) +
    "&details=" + encodeURIComponent(calDesc) +
    (venueText ? "&location=" + encodeURIComponent(venueText) : "");
  const icsEsc = s => String(s).replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
  const fold = line => { const out = []; while (line.length > 74) { out.push(line.slice(0, 74)); line = " " + line.slice(74); } out.push(line); return out.join("\r\n"); };
  $("#calIcs").addEventListener("click", () => {
    const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//" + short() + "//Wedding//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
      "BEGIN:VEVENT", "UID:" + stamp(startD) + "-" + digits(C.couple.hashtag) + "@wedding-invitation",
      "DTSTAMP:" + stamp(new Date()), "DTSTART:" + stamp(startD), "DTEND:" + stamp(endD),
      "SUMMARY:" + icsEsc(C.event.calendarTitle)];
    if (venueText) lines.push("LOCATION:" + icsEsc(venueText));
    lines.push("DESCRIPTION:" + icsEsc(calDesc), "END:VEVENT", "END:VCALENDAR");
    const blob = new Blob([lines.map(fold).join("\r\n") + "\r\n"], { type: "text/calendar;charset=utf-8" });
    const a = el("a"); a.href = URL.createObjectURL(blob);
    a.download = (C.couple.bride.display + "-and-" + C.couple.groom.display + "-Wedding").replace(/[^A-Za-z0-9-]+/g, "-") + ".ics";
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    showToast("Calendar file downloaded");
  });

  /* ---------- Father of the Day ---------- */
  if (C.father && C.father.names) $("#father").hidden = false;

  /* ---------- story ---------- */
  const tl = $("#timeline");
  C.story.moments.forEach(m => {
    const li = el("li", "moment reveal");
    const fig = el("div", "moment-photo"); const im = el("img");
    im.src = m.img.src; im.width = m.img.w; im.height = m.img.h; im.alt = m.img.alt; im.loading = "lazy"; im.decoding = "async";
    fig.appendChild(im);
    const body = el("div", "moment-body");
    body.append(el("p", "moment-label", m.label), el("h3", "moment-title", m.title), el("p", "moment-text", m.text));
    li.append(fig, body); tl.appendChild(li);
  });

  /* ---------- gallery + lightbox ---------- */
  const gal = $("#gallery"), lb = $("#lightbox"), lbImg = $("#lbImg"), lbCap = $("#lbCap"), lbCount = $("#lbCount");
  let lbIdx = 0, lbOpener = null;
  C.gallery.forEach((g, i) => {
    const b = el("button", "g-item reveal"); b.type = "button"; b.setAttribute("aria-label", "Open photo " + (i + 1) + ": " + g.alt);
    const im = el("img"); im.src = g.src.replace(/\.webp$/, "-sm.webp"); im.alt = g.alt; im.loading = "lazy"; im.decoding = "async";
    const small = g.w >= g.h ? { w: 560, h: Math.round(560 * g.h / g.w) } : { w: 560, h: Math.round(560 * g.h / g.w) };
    im.width = small.w; im.height = small.h;
    b.appendChild(im); b.addEventListener("click", () => openLb(i, b)); gal.appendChild(b);
  });
  function showLb(i) {
    const n = C.gallery.length; lbIdx = (i + n) % n; const g = C.gallery[lbIdx];
    lbImg.src = g.src; lbImg.alt = g.alt; lbCap.textContent = g.alt; lbCount.textContent = (lbIdx + 1) + " / " + n;
  }
  function openLb(i, opener) {
    lbOpener = opener || document.activeElement; showLb(i); lb.hidden = false;
    html.classList.add("lb-open"); mainEl.setAttribute("inert", ""); $("#lbClose").focus();
  }
  function closeLb() {
    lb.hidden = true; html.classList.remove("lb-open"); mainEl.removeAttribute("inert");
    if (lbOpener) { try { lbOpener.focus({ preventScroll: true }); } catch (e) { /* ignore */ } }
  }
  $("#lbClose").addEventListener("click", closeLb);
  $("#lbPrev").addEventListener("click", () => showLb(lbIdx - 1));
  $("#lbNext").addEventListener("click", () => showLb(lbIdx + 1));
  lb.addEventListener("click", e => { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", e => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLb();
    else if (e.key === "ArrowLeft") showLb(lbIdx - 1);
    else if (e.key === "ArrowRight") showLb(lbIdx + 1);
    else if (e.key === "Tab") {
      const f = $$("button", lb), first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      else if (!lb.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
    }
  });
  let lbX = null;
  lb.addEventListener("pointerdown", e => { lbX = e.clientX; });
  lb.addEventListener("pointerup", e => {
    if (lbX == null) return; const dx = e.clientX - lbX; lbX = null;
    if (Math.abs(dx) > 50) showLb(lbIdx + (dx < 0 ? 1 : -1));
  });
  lb.addEventListener("pointercancel", () => { lbX = null; });

  /* ---------- toast lines ---------- */
  const tBox = $("#toastLines");
  C.toast.forEach((t, i) => tBox.appendChild(el("p", "toast-line reveal" + (i === C.toast.length - 1 ? " last" : ""), t)));

  /* ---------- gifts ---------- */
  if (C.gifts.accountNumber) $("#bankCard").hidden = false;
  $("#copyAcct").addEventListener("click", () => {
    const txt = String(C.gifts.accountNumber);
    const fallback = () => {
      const ta = el("textarea"); ta.value = txt; ta.setAttribute("readonly", ""); ta.style.cssText = "position:fixed;opacity:0;top:0;left:0";
      document.body.appendChild(ta); ta.select(); let ok = false; try { ok = document.execCommand("copy"); } catch (e) { /* ignore */ } ta.remove();
      showToast(ok ? "Account number copied" : "Press and hold the number to copy it");
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(() => showToast("Account number copied"), fallback);
    else fallback();
  });

  /* ---------- FAQ ---------- */
  const faqBox = $("#faqList");
  const phoneLink = n => "tel:+" + digits(n).replace(/^0/, "234");
  function faqAnswer(item, pad) {
    if (item.a) pad.appendChild(el("p", null, item.a));
    if (item.swatches) {
      const ul = el("ul", "swatches swatches-sm");
      C.colours.forEach(c => { const li = el("li"); const d = el("span", "sw" + (c.accent ? " metal" : "")); d.style.setProperty("--sw", c.hex); d.setAttribute("role", "img"); d.setAttribute("aria-label", c.name); li.append(d, el("span", "sw-name", c.name)); ul.appendChild(li); });
      pad.appendChild(ul);
    }
    if (item.contact) {
      const who = C.contact.name || "our coordinator";
      pad.appendChild(el("p", null, "Please reach out to " + who + ":"));
      const row = el("p", "faq-links");
      (C.contact.numbers && C.contact.numbers.length ? C.contact.numbers : [C.contact.callNumber].filter(Boolean)).forEach(n => { const a = el("a", null, "Call " + n); a.href = phoneLink(n); row.appendChild(a); });
      if (C.contact.whatsappNumber && digits(C.contact.whatsappNumber) !== digits(C.contact.callNumber).replace(/^0/, "234")) {
        const a = el("a", null, "WhatsApp +" + digits(C.contact.whatsappNumber)); a.href = "https://wa.me/" + digits(C.contact.whatsappNumber); a.target = "_blank"; a.rel = "noopener"; row.appendChild(a);
      }
      pad.appendChild(row);
    }
    if (item.extra) pad.appendChild(el("p", null, item.extra));
    if (item.link) { const a = el("a", "btn btn-sm btn-wa", item.link.label); a.href = item.link.href; a.target = "_blank"; a.rel = "noopener"; pad.appendChild(a); }
  }
  let faqN = 0;
  C.faq.forEach(item => {
    if (item.contact && !C.contact.callNumber && !C.contact.whatsappNumber) return;
    faqN++;
    const wrapEl = el("div", "faq-item");
    const h = el("h3"); const btn = el("button", "faq-q"); btn.type = "button";
    btn.id = "faq-q" + faqN; btn.setAttribute("aria-expanded", "false"); btn.setAttribute("aria-controls", "faq-a" + faqN);
    btn.append(el("span", null, item.q), el("i")); h.appendChild(btn);
    const ans = el("div", "faq-a"); ans.id = "faq-a" + faqN; ans.setAttribute("role", "region"); ans.setAttribute("aria-labelledby", btn.id);
    const inner = el("div", "faq-a-in"), pad = el("div", "faq-a-pad"); faqAnswer(item, pad); inner.appendChild(pad); ans.appendChild(inner);
    btn.addEventListener("click", () => {
      const open = btn.getAttribute("aria-expanded") === "true";
      $$(".faq-item", faqBox).forEach(i => { i.classList.remove("open"); $(".faq-q", i).setAttribute("aria-expanded", "false"); });
      if (!open) { wrapEl.classList.add("open"); btn.setAttribute("aria-expanded", "true"); }
    });
    wrapEl.append(h, ans); faqBox.appendChild(wrapEl);
  });

  /* ---------- vendors ---------- */
  const vRows = C.vendors.slice(); if (C.developer && C.developer.name) vRows.push(C.developer);
  if (vRows.length) {
    $("#vendors").hidden = false;
    const ul = $("#vendorList");
    vRows.forEach(v => { const li = el("li", "reveal"); li.append(el("span", "v-role", v.role), el("span", "v-name", v.name)); ul.appendChild(li); });
  }

  /* ---------- share ---------- */
  $("#shareWa").href = "https://wa.me/?text=" + encodeURIComponent(C.share.message + " " + C.site.url);

  /* ---------- RSVP + QR pass ---------- */
  const form = $("#rsvpForm"), done = $("#rsvpDone");
  const guestsSel = $("#rsGuests");
  for (let i = 1; i <= C.rsvp.maxGuests; i++) { const o = el("option", null, i === 1 ? "1 guest (just me)" : i + " guests"); o.value = i; guestsSel.appendChild(o); }
  if (guest && !$("#rsName").value) $("#rsName").value = guest;

  const waNum = digits(C.contact.whatsappNumber), callNum = C.contact.callNumber;
  if (waNum) { const a = $("#rsWhatsapp"); a.hidden = false; }
  (C.contact.numbers && C.contact.numbers.length ? C.contact.numbers : (callNum ? [callNum] : [])).forEach((n, i, all) => {
    const a = el("a", "btn btn-ghost-dark", all.length > 1 ? "Call " + n : "Call to RSVP"); a.href = phoneLink(n); $("#rsCalls").appendChild(a);
  });
  function waLink() {
    const name = $("#rsName").value.trim() || guest || "[my name]";
    const att = (form.attending.value === "No") ? "regretfully decline" : "joyfully accept";
    const n = form.attending.value === "No" ? "" : " I will be coming with " + guestsSel.value + " guest(s) in total.";
    const msg = "Hello! This is " + name + ". I " + att + " the invitation to " + short() + "'s wedding on " + C.event.dateText + "." + n;
    return "https://wa.me/" + waNum + "?text=" + encodeURIComponent(msg);
  }
  $("#rsWhatsapp").addEventListener("click", function () { this.href = waLink(); });

  const attRadios = $$('input[name="attending"]', form), guestsField = $("#guestsField");
  attRadios.forEach(r => r.addEventListener("change", () => { guestsField.hidden = form.attending.value === "No"; }));

  function setErr(id, msg) {
    const p = $("#" + id + "-err"); p.textContent = msg || "";
    const inp = $("#" + id) || null;
    if (inp) inp.setAttribute("aria-invalid", msg ? "true" : "false");
    return !msg;
  }
  function validate() {
    let ok = true, first = null;
    const mark = (cond, id, msg, focusEl) => { if (!setErr(id, cond ? "" : msg)) { ok = false; if (!first) first = focusEl || $("#" + id); } };
    mark($("#rsName").value.trim().length >= 2, "rsName", "Please enter your full name.");
    const dg = digits($("#rsPhone").value);
    mark(dg.length >= 7 && dg.length <= 15, "rsPhone", "Please enter a valid phone number.");
    const att = form.attending.value;
    $("#rsAtt-err").textContent = att ? "" : "Please choose one option.";
    if (!att) { ok = false; if (!first) first = attRadios[0]; }
    if (att === "Yes") mark(+guestsSel.value >= 1, "rsGuests", "Please choose how many guests.");
    if (first) first.focus();
    return ok;
  }

  const ALPHA = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  function makeCode() {
    let s = "";
    try { const a = new Uint32Array(10); crypto.getRandomValues(a); a.forEach(v => { s += ALPHA[v % ALPHA.length]; }); }
    catch (e) { for (let i = 0; i < 10; i++) s += ALPHA[Math.floor(Math.random() * ALPHA.length)]; }
    return C.rsvp.codePrefix + "-" + s;
  }
  function verifyUrl(code) {
    const base = C.rsvp.verifyUrl || C.rsvp.endpoint;
    return base + (base.indexOf("?") > -1 ? "&" : "?") + "c=" + encodeURIComponent(code);
  }
  function paintPass(p) {
    const canvas = $("#qrCanvas");
    const qr = QR.encode(verifyUrl(p.code), "M");
    QR.draw(canvas, qr, 600, 4, "#2a0a20", "#ffffff");
    canvas.style.width = canvas.style.height = "";
    $("#passName").textContent = p.name;
    $("#passMeta").textContent = "Admits " + p.guests + (p.guests === 1 ? " guest" : " guests") + " \u00B7 " + C.event.dateText;
    $("#passCode").textContent = p.code;
    $("#passBox").hidden = false;
  }
  function showDone(p) {
    form.hidden = true; $("#rsvpAlt").hidden = true; $("#savedPass").hidden = true; done.hidden = false;
    if (p.attending === "Yes") {
      $("#doneTitle").textContent = "You are on the list, " + p.name.split(/\s+/)[0] + "!";
      $("#doneText").textContent = "Thank you for your reply. We cannot wait to celebrate with you.";
      paintPass(p);
    } else {
      $("#doneTitle").textContent = "Thank you for letting us know";
      $("#doneText").textContent = "We will miss you, and we are grateful for your love and prayers.";
      $("#passBox").hidden = true;
    }
    done.classList.remove("pop"); void done.offsetWidth; done.classList.add("pop");
    done.focus({ preventScroll: true }); done.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
  }
  function savePassImage() {
    const p = JSON.parse(store.get("pass") || "null"); if (!p) return;
    const W = 900, H = 1240, cv = el("canvas"); cv.width = W; cv.height = H; const x = cv.getContext("2d");
    const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, "#7a1253"); g.addColorStop(1, "#3a0829");
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    x.strokeStyle = "#d9a3a0"; x.lineWidth = 3; x.strokeRect(28, 28, W - 56, H - 56); x.lineWidth = 1; x.strokeRect(40, 40, W - 80, H - 80);
    x.textAlign = "center"; x.fillStyle = "#f6d9d0";
    x.font = "500 30px Cinzel, Georgia, serif"; x.fillText("YOU ARE INVITED", W / 2, 130);
    x.font = "96px 'Great Vibes', cursive, Georgia"; x.fillStyle = "#e8b8b0"; x.fillText(short(), W / 2, 260);
    x.fillStyle = "#f6d9d0"; x.font = "500 28px Cinzel, Georgia, serif"; x.fillText(C.event.dateText.toUpperCase(), W / 2, 330);
    x.font = "italic 26px 'Cormorant Garamond', Georgia, serif"; x.fillText(C.couple.hashtag + "  \u00B7  " + C.event.timeText, W / 2, 372);
    const qc = el("canvas"); QR.draw(qc, QR.encode(verifyUrl(p.code), "M"), 640, 4, "#2a0a20", "#ffffff");
    const qs = 640, qx = (W - qs) / 2, qy = 420;
    x.fillStyle = "#fff"; x.fillRect(qx - 22, qy - 22, qs + 44, qs + 44); x.imageSmoothingEnabled = false; x.drawImage(qc, qx, qy, qs, qs);
    x.imageSmoothingEnabled = true; x.fillStyle = "#fff";
    x.font = "600 44px Cinzel, Georgia, serif"; x.fillText(p.name.toUpperCase().slice(0, 28), W / 2, 1145);
    x.font = "26px Montserrat, Arial, sans-serif"; x.fillStyle = "#f6d9d0"; x.fillText("Admits " + p.guests + (p.guests === 1 ? " guest" : " guests") + "   |   " + p.code, W / 2, 1195);
    cv.toBlob(b => {
      const a = el("a"); a.href = URL.createObjectURL(b); a.download = "GT2026-entry-pass-" + p.code + ".png";
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); showToast("Pass saved to your device");
    }, "image/png");
  }
  $("#passSave").addEventListener("click", savePassImage);
  $("#rsAgain").addEventListener("click", () => {
    done.hidden = true; form.hidden = false; $("#rsvpAlt").hidden = false; $("#rsSubmit").disabled = false; $("#rsSubmit").textContent = "Send my RSVP";
    if (store.get("pass")) $("#savedPass").hidden = false;
    $("#rsName").focus();
  });
  const saved = (() => { try { return JSON.parse(store.get("pass") || "null"); } catch (e) { return null; } })();
  if (saved && saved.code) {
    $("#savedPass").hidden = false;
    $("#viewSavedPass").addEventListener("click", () => showDone(saved));
  }

  form.addEventListener("submit", async e => {
    e.preventDefault();
    const msgBox = $("#rsFormMsg"); msgBox.textContent = ""; msgBox.classList.remove("bad");
    if (form.website.value) { return; }                 // honeypot: bots only
    if (!validate()) return;
    const att = form.attending.value;
    const p = {
      name: $("#rsName").value.trim(), phone: $("#rsPhone").value.trim(), attending: att,
      guests: att === "Yes" ? +guestsSel.value : 0, message: $("#rsMsg").value.trim(),
      code: att === "Yes" ? makeCode() : "", submittedAt: new Date().toISOString()
    };
    if (!C.rsvp.endpoint) {
      msgBox.classList.add("bad");
      msgBox.textContent = "Online replies are not switched on yet. Please use the WhatsApp or Call button below to RSVP.";
      return;
    }
    const btn = $("#rsSubmit"); btn.disabled = true; btn.textContent = "Sending\u2026";
    try {
      await fetch(C.rsvp.endpoint, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(p) });
      if (att === "Yes") store.set("pass", JSON.stringify(p)); else store.del("pass");
      showDone(p);
    } catch (err) {
      btn.disabled = false; btn.textContent = "Send my RSVP";
      msgBox.classList.add("bad");
      msgBox.textContent = "We could not send your reply. Please check your connection and try again" + (waNum || callNum ? ", or use the buttons below." : ".");
    }
  });

  /* ---------- scroll reveal ---------- */
  const reveals = $$(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) reveals.forEach(r => r.classList.add("in"));
  else {
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(r => io.observe(r));
  }
})();
