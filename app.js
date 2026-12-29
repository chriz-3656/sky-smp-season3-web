/* ==========================================================================
   SKY SMP — Season 3 Official Game Website (shared by index.html & commands.html)
   Edit SITE_CONFIG to swap IP, port, or add a future HTTPS status endpoint.
   ========================================================================== */

const SITE_CONFIG = {
  serverName: "SKY SMP",
  season: "Season 3",
  bedrockVersion: "1.26.70",
  discordUrl: "https://discord.gg/BvKnZB9xZj",
  serverReady: false, // Flip to true and enter your live host/port on launch day!
  connections: {
    public: {
      host: "Coming Soon",
      port: "Coming Soon",
      note: 'Server IP &amp; port drop on launch day &mdash; join Discord for early updates!'
    },
    lan: {
      host: "Coming Soon",
      port: "Coming Soon",
      note: 'LAN &amp; private testing details are shared directly inside Discord!'
    }
  }
};

// Crisp custom Minecraft-style pixel SVG icons (no mismatched OS emojis!)
const ITEM_SVGS = {
  helmet: `<svg viewBox="0 0 16 16" class="mc-slot-svg"><path d="M3 4h10v6h-2V7H5v3H3z" fill="#cbd5e1" stroke="#1e293b" stroke-width="1"/><rect x="5" y="4" width="6" height="2" fill="#f8fafc"/></svg>`,
  chest_iron: `<svg viewBox="0 0 16 16" class="mc-slot-svg"><path d="M2 3h4v2h4V3h4v4h-2v6H4V7H2z" fill="#cbd5e1" stroke="#1e293b" stroke-width="1"/><rect x="6" y="6" width="4" height="5" fill="#f1f5f9"/></svg>`,
  chest_chain: `<svg viewBox="0 0 16 16" class="mc-slot-svg"><path d="M2 3h4v2h4V3h4v4h-2v6H4V7H2z" fill="#64748b" stroke="#0f172a" stroke-width="1"/><path d="M5 6h2v2H5zm4 0h2v2H9zM7 9h2v2H7z" fill="#e2e8f0"/></svg>`,
  chest_diamond: `<svg viewBox="0 0 16 16" class="mc-slot-svg"><path d="M2 3h4v2h4V3h4v4h-2v6H4V7H2z" fill="#22d3ee" stroke="#083344" stroke-width="1"/><rect x="6" y="6" width="4" height="5" fill="#a5f3fc"/></svg>`,
  legs_iron: `<svg viewBox="0 0 16 16" class="mc-slot-svg"><path d="M3 2h10v12H9V8H7v6H3z" fill="#cbd5e1" stroke="#1e293b" stroke-width="1"/><rect x="4" y="3" width="8" height="2" fill="#f8fafc"/></svg>`,
  legs_chain: `<svg viewBox="0 0 16 16" class="mc-slot-svg"><path d="M3 2h10v12H9V8H7v6H3z" fill="#64748b" stroke="#0f172a" stroke-width="1"/><path d="M4 5h2v2H4zm6 0h2v2h-2zM4 10h2v2H4zm6 0h2v2h-2z" fill="#e2e8f0"/></svg>`,
  boots: `<svg viewBox="0 0 16 16" class="mc-slot-svg"><path d="M2 8h4v3h1v2H2zm8 0h4v5H9v-2h1z" fill="#cbd5e1" stroke="#1e293b" stroke-width="1"/></svg>`,
  sword_iron: `<svg viewBox="0 0 16 16" class="mc-slot-svg"><path d="M11 2h3v3l-7 7-2-2z" fill="#e2e8f0" stroke="#1e293b" stroke-width="1"/><path d="M4 9l3 3-1 1-1-1-2 2-1-1 2-2-1-1z" fill="#92400e" stroke="#431407" stroke-width="0.8"/></svg>`,
  sword_stone: `<svg viewBox="0 0 16 16" class="mc-slot-svg"><path d="M11 2h3v3l-7 7-2-2z" fill="#9ca3af" stroke="#1f2937" stroke-width="1"/><path d="M4 9l3 3-1 1-1-1-2 2-1-1 2-2-1-1z" fill="#92400e" stroke="#431407" stroke-width="0.8"/></svg>`,
  sword_diamond: `<svg viewBox="0 0 16 16" class="mc-slot-svg"><path d="M11 2h3v3l-7 7-2-2z" fill="#38bdf8" stroke="#082f49" stroke-width="1"/><path d="M12 3h1v2l-6 6" stroke="#e0f2fe" stroke-width="1" fill="none"/><path d="M4 9l3 3-1 1-1-1-2 2-1-1 2-2-1-1z" fill="#92400e" stroke="#431407" stroke-width="0.8"/></svg>`,
  bow: `<svg viewBox="0 0 16 16" class="mc-slot-svg"><path d="M4 2c7 0 10 3 10 10" fill="none" stroke="#92400e" stroke-width="2.5"/><path d="M4 2v10h10" fill="none" stroke="#e5e7eb" stroke-width="1"/><path d="M3 13L12 4" stroke="#f59e0b" stroke-width="1.2"/></svg>`,
  arrow: `<svg viewBox="0 0 16 16" class="mc-slot-svg"><path d="M3 13L12 4" stroke="#a16207" stroke-width="2"/><path d="M10 3h3v3l-1-1-2-2z" fill="#cbd5e1"/><path d="M2 11l3 3H2z" fill="#f8fafc"/></svg>`,
  shield: `<svg viewBox="0 0 16 16" class="mc-slot-svg"><rect x="3" y="2" width="10" height="12" rx="1" fill="#b45309" stroke="#331f10" stroke-width="1.2"/><rect x="4" y="3" width="8" height="10" fill="#d97706"/><rect x="7" y="5" width="2" height="5" fill="#cbd5e1"/><rect x="5" y="7" width="6" height="1.5" fill="#cbd5e1"/></svg>`,
  gapple: `<svg viewBox="0 0 16 16" class="mc-slot-svg"><rect x="7" y="2" width="2" height="2" fill="#78350f"/><path d="M4 5h8v6l-2 3H6l-2-3z" fill="#fbbf24" stroke="#78350f" stroke-width="1"/><rect x="5" y="6" width="2" height="3" fill="#fef08a"/></svg>`,
  beef: `<svg viewBox="0 0 16 16" class="mc-slot-svg"><path d="M3 5h10v6H3z" fill="#7c2d12" stroke="#331f10" stroke-width="1"/><rect x="4" y="6" width="8" height="4" fill="#9a3412"/><rect x="5" y="7" width="3" height="1.5" fill="#fb923c"/></svg>`,
  pearl: `<svg viewBox="0 0 16 16" class="mc-slot-svg"><circle cx="8" cy="8" r="5" fill="#0d9488" stroke="#042f2e" stroke-width="1.2"/><circle cx="7" cy="7" r="2.2" fill="#2dd4bf"/><rect x="5" y="5" width="1.5" height="1.5" fill="#ccfbf1"/></svg>`,
  speed: `<svg viewBox="0 0 16 16" class="mc-slot-svg"><path d="M6 2h4v2H9v2l4 3v5H3V9l4-3V4H6z" fill="#bae6fd" stroke="#0c4a6e" stroke-width="1"/><rect x="4" y="9" width="8" height="4" fill="#38bdf8"/></svg>`
};

const UI_SVGS = {
  sfxOn: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="square"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 010 7M19 5a9 9 0 010 14"/></svg>`,
  sfxOff: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="square"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M22 9l-6 6M16 9l6 6"/></svg>`,
  sun: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="4" fill="#fbbf24"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/></svg>`,
  moon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="#fde047" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>`,
  heartFull: `<svg width="20" height="20" viewBox="0 0 16 16"><path d="M2 4h3v1h2v1h2V5h2V4h3v4l-6 6-6-6z" fill="#ef4444" stroke="#331f10" stroke-width="1"/><rect x="3.5" y="5" width="2" height="2" fill="#fca5a5"/></svg>`,
  heartEmpty: `<svg width="20" height="20" viewBox="0 0 16 16"><path d="M2 4h3v1h2v1h2V5h2V4h3v4l-6 6-6-6z" fill="#7c2d12" fill-opacity="0.35" stroke="#331f10" stroke-width="1"/></svg>`
};

// Verified directly from PvpService.java (SkyRealmCore v2.18.0)
const KITS = {
  warrior: {
    name: "Warrior",
    desc: "Full iron armor, shield, sword & bow — the classic balanced fighter!",
    cmd: "/pvpkit warrior",
    stats: { Attack: 72, Defense: 75, Speed: 60, Heal: 68 },
    items: [
      { icon: "helmet", qty: "x1", name: "Iron Helmet" },
      { icon: "chest_iron", qty: "x1", name: "Iron Chestplate" },
      { icon: "legs_iron", qty: "x1", name: "Iron Leggings" },
      { icon: "boots", qty: "x1", name: "Iron Boots" },
      { icon: "sword_iron", qty: "x1", name: "Iron Sword" },
      { icon: "bow", qty: "x1", name: "Bow" },
      { icon: "arrow", qty: "x32", name: "Arrows" },
      { icon: "shield", qty: "x1", name: "Shield" },
      { icon: "gapple", qty: "x4", name: "Golden Apple" },
      { icon: "beef", qty: "x16", name: "Cooked Beef" }
    ]
  },
  archer: {
    name: "Archer",
    desc: "64 arrows & Speed I (10m) — kite enemies and rule from range!",
    cmd: "/pvpkit archer",
    stats: { Attack: 66, Defense: 58, Speed: 95, Heal: 55 },
    items: [
      { icon: "helmet", qty: "x1", name: "Iron Helmet" },
      { icon: "chest_chain", qty: "x1", name: "Chain Chest" },
      { icon: "legs_chain", qty: "x1", name: "Chain Legs" },
      { icon: "boots", qty: "x1", name: "Iron Boots" },
      { icon: "sword_stone", qty: "x1", name: "Stone Sword" },
      { icon: "bow", qty: "x1", name: "Bow" },
      { icon: "arrow", qty: "x64", name: "Arrows" },
      { icon: "shield", qty: "x1", name: "Shield" },
      { icon: "speed", qty: "10m", name: "Speed I" },
      { icon: "gapple", qty: "x3", name: "Golden Apple" },
      { icon: "beef", qty: "x16", name: "Cooked Beef" }
    ]
  },
  tank: {
    name: "Tank",
    desc: "Diamond chestplate, shield & 6 gapples — built like a walking fortress!",
    cmd: "/pvpkit tank",
    stats: { Attack: 52, Defense: 96, Speed: 48, Heal: 95 },
    items: [
      { icon: "helmet", qty: "x1", name: "Iron Helmet" },
      { icon: "chest_diamond", qty: "x1", name: "Diamond Chest" },
      { icon: "legs_iron", qty: "x1", name: "Iron Leggings" },
      { icon: "boots", qty: "x1", name: "Iron Boots" },
      { icon: "sword_stone", qty: "x1", name: "Stone Sword" },
      { icon: "shield", qty: "x1", name: "Shield" },
      { icon: "gapple", qty: "x6", name: "Golden Apple" },
      { icon: "beef", qty: "x16", name: "Cooked Beef" }
    ]
  },
  berserker: {
    name: "Berserker",
    desc: "Diamond Sword + Ender Pearl rush loadout — high risk, huge hits!",
    cmd: "/pvpkit berserker",
    stats: { Attack: 96, Defense: 58, Speed: 84, Heal: 78 },
    items: [
      { icon: "helmet", qty: "x1", name: "Iron Helmet" },
      { icon: "chest_chain", qty: "x1", name: "Chain Chest" },
      { icon: "legs_chain", qty: "x1", name: "Chain Legs" },
      { icon: "boots", qty: "x1", name: "Iron Boots" },
      { icon: "sword_diamond", qty: "x1", name: "Diamond Sword" },
      { icon: "pearl", qty: "x1", name: "Ender Pearl" },
      { icon: "gapple", qty: "x5", name: "Golden Apple" },
      { icon: "beef", qty: "x16", name: "Cooked Beef" }
    ]
  }
};

const COMMANDS = [
  { cmd: "/menu", cat: "navigation", desc: "Open the SKY SMP menu (or tap Nether Star!).", tag: "FREE", tagType: "free" },
  { cmd: "/hub", cat: "navigation", desc: "Zip back to the safe Lobby hub.", tag: "5s in Survival", tagType: "cost" },
  { cmd: "/server", cat: "navigation", desc: "Jump between Lobby, Survival & PvP.", tag: "UI Picker", tagType: "free" },
  { cmd: "/spawn", cat: "navigation", desc: "Teleport to this world's spawn.", tag: "FREE", tagType: "free" },
  { cmd: "/sb", cat: "navigation", desc: "Toggle the right-side scoreboard.", tag: "Toggle", tagType: "free" },
  { cmd: "/sethome", cat: "survival", desc: "Save a home (1st free, extra $150, max 3).", tag: "1st FREE", tagType: "free" },
  { cmd: "/home", cat: "survival", desc: "Teleport back to a saved home.", tag: "Max 3", tagType: "free" },
  { cmd: "/homes", cat: "survival", desc: "See all your saved Survival homes.", tag: "List", tagType: "free" },
  { cmd: "/delhome", cat: "survival", desc: "Delete one of your saved homes.", tag: "Manage", tagType: "free" },
  { cmd: "/tpa", cat: "survival", desc: "Ask to teleport to a friend.", tag: "$15", tagType: "cost" },
  { cmd: "/tpaccept", cat: "survival", desc: "Accept an incoming /tpa request.", tag: "Accept", tagType: "free" },
  { cmd: "/tpdeny", cat: "survival", desc: "Deny an incoming /tpa request.", tag: "Deny", tagType: "free" },
  { cmd: "/rtp", cat: "survival", desc: "Random safe spot in Survival.", tag: "$100 • 10m cd", tagType: "cost" },
  { cmd: "/claim", cat: "survival", desc: "Claim a 16x16 chunk (extra $200, max 8).", tag: "1st FREE", tagType: "free" },
  { cmd: "/claim trust", cat: "survival", desc: "Let friends build inside your claims.", tag: "Co-op", tagType: "free" },
  { cmd: "/unclaim", cat: "survival", desc: "Unclaim the chunk you're standing in.", tag: "Manage", tagType: "free" },
  { cmd: "/shop", cat: "economy", desc: "Open Buy/Sell shop (preview in Lobby).", tag: "Market", tagType: "free" },
  { cmd: "/sell", cat: "economy", desc: "Sell all sellable vanilla items at once.", tag: "Quick Cash", tagType: "free" },
  { cmd: "/daily", cat: "economy", desc: "Claim daily streak loot ($250-$450!).", tag: "+$250-450", tagType: "free" },
  { cmd: "/pvp", cat: "pvp", desc: "Drop into the auto-reset Kit PvP Arena.", tag: "+$50 / kill", tagType: "bounty" },
  { cmd: "/pvpkit", cat: "pvp", desc: "Open the 4-kit selector UI.", tag: "15s cd", tagType: "cost" },
  { cmd: "/stats", cat: "pvp", desc: "View kills, deaths & K/D ratio.", tag: "Stats", tagType: "free" },
  { cmd: "/rules", cat: "community", desc: "Open the server rules board.", tag: "Read Me", tagType: "free" },
  { cmd: "/report", cat: "community", desc: "Report a cheater directly to staff.", tag: "Staff", tagType: "bounty" }
];

const SECRET_COMMANDS = {
  herobrine: { cmd: "/summon herobrine", msg: "Removed Herobrine. Wait... why is there fog outside my window?" },
  gm1: { cmd: "/gamemode creative", msg: "Nice try! Pure Survival SMP — no creative cheats allowed." },
  creative: { cmd: "/gamemode creative", msg: "Nice try! Pure Survival SMP — no creative cheats allowed." },
  op: { cmd: "/op @s", msg: "Only chriz3656 holds the golden crown around here!" },
  diamond: { cmd: "/give @s diamond 64", msg: "Earn 'em in Survival or grab a Berserker sword in /pvp!" },
  secret: { cmd: "/secrets status", msg: "You found the forbidden page inside the Spellbook! Check the footer too." },
  "42": { cmd: "/answer universe", msg: "42 emeralds. Always 42 emeralds." }
};

const EASTER_EGGS = [
  { id: "konami", name: "Creative Party Mode", hint: "Enter the classic gamer code on your keyboard (Up Up Down Down Left Right Left Right B A)." },
  { id: "logo", name: "Drop-Item Logo", hint: "Tap the big SKY SMP logo 5 times quickly." },
  { id: "portal", name: "Portal Knocker", hint: "Knock 5 times on a LOCKED Nether or End gate." },
  { id: "spellbook", name: "Forbidden Command", hint: "Search a secret word (like 'herobrine' or 'gm1') on the Commands page." },
  { id: "owner", name: "All Hail chriz3656", hint: "Tap chriz3656's profile avatar 5 times (or type 'chriz')." },
  { id: "creeper", name: "Grass Trim Creeper", hint: "Spot the sneaky green face peeking out of the footer grass!" }
];

const LOOT_DROPS = [
  { text: "+$250 Daily Loot!", coins: 250, color: "#fbbf24" },
  { text: "1st Claim FREE!", coins: 200, color: "#4ade80" },
  { text: "+$50 PvP Bounty!", coins: 50, color: "#f87171" },
  { text: "Diamond Sword!", coins: 100, color: "#38bdf8" },
  { text: "Golden Apple!", coins: 75, color: "#fde047" },
  { text: "One-Player Sleep!", coins: 40, color: "#a3e635" },
  { text: "Ender Pearl!", coins: 60, color: "#c084fc" }
];

let activeMode = "public";
let activeCat = "all";
let sfxEnabled = false;
let audioCtx = null;
let toyCoins = 500;
let toyHitsLeft = 3;
let toastTimer = null;
let bannerTimer = null;

function getFoundEggs() {
  try {
    const raw = JSON.parse(localStorage.getItem("skysmp-eggs") || "[]");
    return new Set(Array.isArray(raw) ? raw : []);
  } catch { return new Set(); }
}

function updateSecretsUI() {
  const found = getFoundEggs();
  const btn = document.getElementById("secretsBtn");
  if (btn) btn.textContent = `Secrets: ${found.size}/${EASTER_EGGS.length}`;
  const list = document.getElementById("secretsList");
  if (list) {
    list.innerHTML = EASTER_EGGS.map((egg) => {
      const done = found.has(egg.id);
      return `<li class="${done ? "found" : ""}"><span>${done ? "&#9733; " : "&#9734; "}<strong>${done ? egg.name : "Locked Secret"}</strong> &mdash; ${egg.hint}</span></li>`;
    }).join("");
  }
}

function unlockEgg(id, message, colors = ["#fbbf24", "#fb923c", "#4ade80", "#ffffff"]) {
  const found = getFoundEggs();
  const isNew = !found.has(id);
  found.add(id);
  try { localStorage.setItem("skysmp-eggs", JSON.stringify([...found])); } catch {}
  updateSecretsUI();

  const banner = document.getElementById("eggBanner");
  if (banner) {
    banner.textContent = `${isNew ? "NEW EGG" : "EGG"} ${found.size}/${EASTER_EGGS.length}: ${message}`;
    banner.hidden = false;
    clearTimeout(bannerTimer);
    bannerTimer = setTimeout(() => { banner.hidden = true; }, 3200);
  }
  playFanfare();
  spawnSparks(window.innerWidth / 2, window.innerHeight * 0.28, colors, 22);
}

function playBeep(freq = 520, dur = 0.08, type = "square") {
  if (!sfxEnabled) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.4, audioCtx.currentTime + dur);
    gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + dur);
  } catch {}
}

function playFanfare() {
  if (!sfxEnabled) return;
  [523, 659, 784, 1046].forEach((hz, i) => setTimeout(() => playBeep(hz, 0.11, "triangle"), i * 75));
}

function playCreeperHiss() {
  if (!sfxEnabled) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const buf = audioCtx.createBuffer(1, audioCtx.sampleRate * 0.45, audioCtx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
    const src = audioCtx.createBufferSource();
    src.buffer = buf;
    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
    src.connect(gain);
    gain.connect(audioCtx.destination);
    src.start();
  } catch {}
}

function spawnSparks(x, y, colors = ["#fb923c", "#fde047", "#4ade80", "#38bdf8"], count = 12) {
  const layer = document.getElementById("particles");
  if (!layer) return;
  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    el.className = "spark";
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
    const dist = 36 + Math.random() * 72;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.style.background = colors[i % colors.length];
    el.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
    el.style.setProperty("--dy", `${Math.sin(angle) * dist - 20}px`);
    layer.appendChild(el);
    setTimeout(() => el.remove(), 680);
  }
}

function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, 2200);
}

async function copyText(text, label, event) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
  }
  playBeep(660, 0.09);
  if (event && event.clientX) spawnSparks(event.clientX, event.clientY, ["#fb923c", "#fde047", "#4ade80"], 10);
  showToast(`COPIED ${label}: ${text}`);
}

function renderConnection(mode) {
  const hostEl = document.getElementById("displayHost");
  if (!hostEl) return;
  activeMode = mode;
  const c = SITE_CONFIG.connections[mode];
  hostEl.textContent = c.host;
  document.getElementById("displayPort").textContent = c.port;
  document.getElementById("connectNote").innerHTML = c.note;
  document.querySelectorAll(".ip-tab").forEach((t) => {
    const act = t.dataset.mode === mode;
    t.classList.toggle("active", act);
    t.setAttribute("aria-selected", String(act));
  });
  const launchBtn = document.getElementById("launchMcBtn");
  if (launchBtn) {
    if (SITE_CONFIG.serverReady) {
      const pub = SITE_CONFIG.connections.public;
      launchBtn.href = `minecraft://?addExternalServer=${encodeURIComponent(SITE_CONFIG.serverName)}|${pub.host}:${pub.port}`;
      launchBtn.removeAttribute("target");
      launchBtn.textContent = "PLAY NOW";
    } else {
      launchBtn.href = SITE_CONFIG.discordUrl;
      launchBtn.target = "_blank";
      launchBtn.textContent = "LAUNCHING SOON";
    }
  }
}

function renderKit(id) {
  const panel = document.getElementById("kitPanel");
  if (!panel) return;
  const k = KITS[id] || KITS.warrior;
  const statsHtml = Object.entries(k.stats)
    .map(([lbl, val]) => `<div class="kstat"><span>${lbl}</span><div class="kbar"><div class="kbar-fill" style="width:${val}%"></div></div></div>`)
    .join("");
  const slotsHtml = k.items
    .map((it) => `
      <div class="mc-slot" title="${it.name} ${it.qty}">
        ${ITEM_SVGS[it.icon] || ""}
        <span class="mc-slot-qty">${it.qty}</span>
        <span class="mc-slot-name">${it.name}</span>
      </div>
    `)
    .join("");
  panel.innerHTML = `
    <div class="kit-layout">
      <div class="kit-meta">
        <span class="pixel-tag tag-orange">${k.name.toUpperCase()}</span>
        <h3>${k.name}</h3>
        <p>${k.desc}</p>
        <div class="kit-stats">${statsHtml}</div>
        <button class="voxel-btn btn-orange" type="button" id="copyKitCmd">COPY ${k.cmd}</button>
      </div>
      <div class="mc-slots">${slotsHtml}</div>
    </div>
  `;
  document.getElementById("copyKitCmd").addEventListener("click", (e) => copyText(k.cmd, "KIT", e));
}

function renderCommands() {
  const searchEl = document.getElementById("cmdSearch");
  const grid = document.getElementById("cmdGrid");
  if (!searchEl || !grid) return;

  const q = (searchEl.value || "").trim().toLowerCase();
  const clearBtn = document.getElementById("cmdClear");
  if (clearBtn) clearBtn.hidden = q.length === 0;

  // Secret keyword Easter egg!
  const secretSlot = document.getElementById("secretCmdSlot");
  if (secretSlot) {
    const egg = SECRET_COMMANDS[q];
    if (egg) {
      secretSlot.hidden = false;
      secretSlot.innerHTML = `<button class="secret-cmd-card" type="button"><code>${egg.cmd}</code><p>${egg.msg}</p></button>`;
      secretSlot.querySelector("button").addEventListener("click", (e) => copyText(egg.cmd, "SECRET", e));
      unlockEgg("spellbook", `Found ${egg.cmd}!`, ["#a855f7", "#fde047", "#38bdf8"]);
    } else {
      secretSlot.hidden = true;
      secretSlot.innerHTML = "";
    }
  }

  const list = COMMANDS.filter((c) => {
    const catOk = activeCat === "all" || c.cat === activeCat;
    const txtOk = !q || c.cmd.includes(q) || c.desc.toLowerCase().includes(q) || c.cat.includes(q);
    return catOk && txtOk;
  });

  const countEl = document.getElementById("cmdCount");
  if (countEl) countEl.textContent = `${list.length} COMMAND${list.length === 1 ? "" : "S"}`;

  grid.innerHTML = list.map((c) => `
    <button class="cmd-card" type="button" data-cmd="${c.cmd}">
      <div class="cmd-top"><code>${c.cmd}</code><span class="cmd-cat">${c.cat}</span></div>
      <p>${c.desc}</p>
      <div class="cmd-meta-row"><span class="cmd-tag ${c.tagType}">${c.tag}</span></div>
    </button>
  `).join("");
  document.getElementById("cmdEmpty").hidden = list.length > 0 || (secretSlot && !secretSlot.hidden);
  grid.querySelectorAll(".cmd-card").forEach((el) => {
    el.addEventListener("click", (e) => copyText(el.dataset.cmd, "CMD", e));
  });
}

function renderHearts(fullCount) {
  const hearts = document.getElementById("toyHearts");
  if (!hearts) return;
  hearts.innerHTML = UI_SVGS.heartFull.repeat(fullCount) + UI_SVGS.heartEmpty.repeat(3 - fullCount);
}

function initLuckyBlock() {
  const btn = document.getElementById("luckyBlock");
  const pop = document.getElementById("luckyPopup");
  const coins = document.getElementById("toyCoins");
  if (!btn || !pop || !coins) return;
  renderHearts(3);

  btn.addEventListener("click", () => {
    btn.classList.remove("hit");
    void btn.offsetWidth;
    btn.classList.add("hit");
    setTimeout(() => btn.classList.remove("hit"), 160);

    const rect = btn.getBoundingClientRect();
    toyHitsLeft--;
    if (toyHitsLeft <= 0) {
      const loot = LOOT_DROPS[Math.floor(Math.random() * LOOT_DROPS.length)];
      toyCoins += loot.coins;
      coins.textContent = `$${toyCoins}`;
      pop.textContent = loot.text;
      pop.style.background = loot.color;
      pop.classList.remove("show");
      void pop.offsetWidth;
      pop.classList.add("show");
      spawnSparks(rect.left + rect.width / 2, rect.top + rect.height / 2, [loot.color, "#ffffff", "#fb923c", "#fde047"], 16);
      playBeep(780, 0.14, "triangle");
      toyHitsLeft = 3;
    } else {
      spawnSparks(rect.left + rect.width / 2, rect.top + rect.height / 2, ["#fde047", "#f59e0b"], 6);
      playBeep(320 + (3 - toyHitsLeft) * 110, 0.06, "square");
    }
    renderHearts(toyHitsLeft);
  });
}

function initEasterEggs() {
  // 1. Konami code -> Creative Party Mode!
  const konami = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
  let kIdx = 0;
  let typed = "";

  document.addEventListener("keydown", (e) => {
    const target = e.target;
    const isInput = target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA");

    // Shortcut: "/" focuses search on commands.html
    if (e.key === "/" && !isInput) {
      const s = document.getElementById("cmdSearch");
      if (s) { e.preventDefault(); s.focus(); return; }
    }

    if (isInput) return;
    const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (key === konami[kIdx]) {
      kIdx++;
      if (kIdx === konami.length) {
        document.body.classList.toggle("party-mode");
        unlockEgg("konami", "CREATIVE PARTY MODE!", ["#ef4444", "#fbbf24", "#4ade80", "#38bdf8", "#a855f7"]);
        kIdx = 0;
      }
    } else {
      kIdx = key === konami[0] ? 1 : 0;
    }

    if (e.key.length === 1) {
      typed = (typed + key).slice(-10);
      if (typed.endsWith("chriz")) {
        const av = document.getElementById("chrizAvatarBtn");
        if (av) av.classList.add("crowned");
        unlockEgg("owner", "ALL HAIL CHRIZ3656!", ["#fbbf24", "#fde047", "#ffffff"]);
        typed = "";
      }
    }
  });

  // 2. Tap official SKY SMP logo 5 times
  const logo = document.querySelector(".official-logo");
  if (logo) {
    let logoClicks = 0;
    let logoReset = null;
    logo.style.cursor = "pointer";
    logo.addEventListener("click", (e) => {
      logoClicks++;
      clearTimeout(logoReset);
      logoReset = setTimeout(() => { logoClicks = 0; }, 1600);
      logo.classList.remove("spin-bounce");
      void logo.offsetWidth;
      logo.classList.add("spin-bounce");
      spawnSparks(e.clientX, e.clientY, ["#fd9301", "#fef08a", "#ffffff"], 6);
      playBeep(400 + logoClicks * 70, 0.06);
      if (logoClicks >= 5) {
        logoClicks = 0;
        const rib = document.querySelector(".logo-season-ribbon");
        if (rib) {
          const orig = rib.textContent;
          rib.textContent = "S3 • HI!";
          setTimeout(() => { rib.textContent = orig; }, 2400);
        }
        unlockEgg("logo", "DROP-ITEM LOGO!", ["#fd9301", "#fef08a", "#ffffff"]);
      }
    });
  }

  // 3. Knock on locked Nether / End portals 5 times
  document.querySelectorAll(".gate-wrap-locked").forEach((gate) => {
    let knocks = 0;
    let knockReset = null;
    gate.addEventListener("click", (e) => {
      knocks++;
      clearTimeout(knockReset);
      knockReset = setTimeout(() => { knocks = 0; }, 2000);
      gate.classList.remove("shake");
      void gate.offsetWidth;
      gate.classList.add("shake");
      playBeep(180 + knocks * 30, 0.07, "square");
      spawnSparks(e.clientX, e.clientY, ["#c084fc", "#38bdf8", "#f43f5e"], 5);
      if (knocks >= 5) {
        knocks = 0;
        showToast("SEALED! CHECK DISCORD FOR UNLOCK DAY.");
        unlockEgg("portal", "PORTAL KNOCKER!", ["#c084fc", "#38bdf8", "#4ade80"]);
      }
    });
  });

  // 5. Tap chriz3656's GitHub avatar 5 times
  const ownerBtn = document.getElementById("chrizAvatarBtn");
  if (ownerBtn) {
    let ownerClicks = 0;
    let ownerReset = null;
    ownerBtn.addEventListener("click", (e) => {
      ownerClicks++;
      clearTimeout(ownerReset);
      ownerReset = setTimeout(() => { ownerClicks = 0; }, 2000);
      playBeep(500 + ownerClicks * 60, 0.06);
      spawnSparks(e.clientX, e.clientY, ["#fbbf24", "#fde047"], 6);
      if (ownerClicks >= 5) {
        ownerClicks = 0;
        ownerBtn.classList.add("crowned");
        unlockEgg("owner", "ALL HAIL CHRIZ3656!", ["#fbbf24", "#fde047", "#ffffff"]);
      }
    });
  }

  // 6. Sneaky footer Creeper
  const creeper = document.getElementById("creeperEgg");
  const footer = document.querySelector(".site-footer");
  if (creeper && footer) {
    creeper.addEventListener("click", (e) => {
      playCreeperHiss();
      footer.classList.remove("boom");
      void footer.offsetWidth;
      footer.classList.add("boom");
      spawnSparks(e.clientX, e.clientY, ["#22c55e", "#4ade80", "#ffffff", "#1c1917"], 20);
      showToast("SSSS... BOOM! (No blocks harmed!)");
      unlockEgg("creeper", "SSSS... CREEPER!", ["#22c55e", "#4ade80", "#ffffff"]);
    });
  }

  // Secrets Tracker modal (<dialog>)
  const dlg = document.getElementById("secretsDialog");
  const openBtn = document.getElementById("secretsBtn");
  const closeBtn = document.getElementById("closeSecrets");
  if (dlg && openBtn && closeBtn) {
    openBtn.addEventListener("click", () => { updateSecretsUI(); if (dlg.showModal) dlg.showModal(); });
    closeBtn.addEventListener("click", () => dlg.close());
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  }
  updateSecretsUI();

  // Friendly DevTools console egg
  console.log(
    "%cSKY SMP • SEASON 3%c\nIP & Port: Coming Soon!\nPsst... try ↑↑↓↓←→←→BA, tap the footer Creeper, or search 'herobrine' on commands.html!",
    "background:#ff7f02;color:#fff;font-weight:bold;padding:4px 8px;border-radius:4px;",
    "color:#4ade80;font-weight:bold;"
  );
}

function initXpScroll() {
  const fill = document.getElementById("xpFill");
  const lvl = document.getElementById("xpLvl");
  if (!fill || !lvl) return;
  const update = () => {
    const doc = document.documentElement;
    const max = Math.max(1, doc.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(0, (window.scrollY / max) * 100));
    fill.style.width = `${Math.max(4, pct)}%`;
    lvl.textContent = `LVL ${Math.max(1, Math.min(30, Math.floor((pct / 100) * 30) + 1))}`;
  };
  window.addEventListener("scroll", update, { passive: true });
  update();
}

function initThemeAndSfx() {
  document.querySelector(".day-icon").innerHTML = UI_SVGS.sun;
  document.querySelector(".night-icon").innerHTML = UI_SVGS.moon;
  document.getElementById("sfxIcon").innerHTML = UI_SVGS.sfxOff;

  const saved = localStorage.getItem("skysmp-theme");
  document.documentElement.setAttribute("data-theme", saved === "light" ? "light" : "dark");
  document.getElementById("themeToggle").addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme");
    const next = cur === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("skysmp-theme", next);
    playBeep(next === "dark" ? 300 : 620, 0.08, "triangle");
  });

  const sfxBtn = document.getElementById("sfxToggle");
  const sfxIcon = document.getElementById("sfxIcon");
  sfxBtn.addEventListener("click", () => {
    sfxEnabled = !sfxEnabled;
    sfxIcon.innerHTML = sfxEnabled ? UI_SVGS.sfxOn : UI_SVGS.sfxOff;
    sfxBtn.title = `8-bit Sound FX: ${sfxEnabled ? "ON" : "OFF"}`;
    if (sfxEnabled) playBeep(587, 0.1, "square");
  });
}

function initReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach((e) => e.classList.add("in"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    });
  }, { threshold: 0.08 });
  els.forEach((e) => io.observe(e));
}

document.addEventListener("DOMContentLoaded", () => {
  initThemeAndSfx();
  initXpScroll();
  initReveal();
  initEasterEggs();

  // Home page features
  renderConnection("public");
  renderKit("warrior");
  initLuckyBlock();

  document.querySelectorAll(".ip-tab").forEach((t) => {
    t.addEventListener("click", () => { renderConnection(t.dataset.mode); playBeep(440, 0.05); });
  });

  const copyIpBtn = document.getElementById("copyIpBtn");
  if (copyIpBtn) {
    copyIpBtn.addEventListener("click", (e) => {
      if (!SITE_CONFIG.serverReady) {
        playBeep(440, 0.08, "triangle");
        spawnSparks(e.clientX, e.clientY, ["#fb923c", "#fde047", "#ffffff"], 8);
        showToast("COMING SOON! JOIN DISCORD FOR LAUNCH DAY.");
        return;
      }
      if (activeMode === "lan") {
        showToast("CHECK WI-FI IP IN START-SKY-SMP.BAT");
        return;
      }
      copyText(SITE_CONFIG.connections.public.host, "IP", e);
      e.currentTarget.textContent = "COPIED!";
      setTimeout(() => { e.currentTarget.textContent = "COPY IP"; }, 1400);
    });
  }

  const subCopyIp = document.getElementById("subCopyIp");
  if (subCopyIp) {
    subCopyIp.addEventListener("click", (e) => {
      if (!SITE_CONFIG.serverReady) {
        playBeep(440, 0.08, "triangle");
        spawnSparks(e.clientX, e.clientY, ["#fb923c", "#fde047", "#ffffff"], 8);
        showToast("COMING SOON! JOIN DISCORD FOR LAUNCH DAY.");
        return;
      }
      const c = SITE_CONFIG.connections.public;
      copyText(`${c.host}:${c.port}`, "IP", e);
    });
  }

  document.querySelectorAll(".cmd-chip").forEach((chip) => {
    chip.addEventListener("click", (e) => copyText(chip.dataset.cmd, "CMD", e));
  });

  // Generic copy buttons (Contact Card, About page, etc.)
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", (e) => copyText(btn.dataset.copy, btn.dataset.label || "TEXT", e));
  });

  // Store preview local hype votes (zero real payments!)
  const wishBtns = document.querySelectorAll(".wish-btn");
  if (wishBtns.length > 0) {
    const getWishes = () => {
      try {
        const arr = JSON.parse(localStorage.getItem("skysmp-wishes") || "[]");
        return new Set(Array.isArray(arr) ? arr : []);
      } catch { return new Set(); }
    };
    const syncWishes = () => {
      const wishes = getWishes();
      const total = document.getElementById("wishTotal");
      if (total) total.textContent = `${wishes.size} HYPE`;
      wishBtns.forEach((b) => {
        const voted = wishes.has(b.dataset.wish);
        b.classList.toggle("voted", voted);
        b.textContent = voted ? "Hyped!" : "Vote Hype";
        b.setAttribute("aria-pressed", String(voted));
      });
    };
    wishBtns.forEach((b) => {
      b.addEventListener("click", (e) => {
        const wishes = getWishes();
        const key = b.dataset.wish;
        if (wishes.has(key)) { wishes.delete(key); } else {
          wishes.add(key);
          spawnSparks(e.clientX, e.clientY, ["#4ade80", "#fde047", "#fb923c"], 10);
          playBeep(680, 0.09, "triangle");
          showToast("HYPE VOTE SAVED! (CHECKOUT COMING SOON)");
        }
        try { localStorage.setItem("skysmp-wishes", JSON.stringify([...wishes])); } catch {}
        syncWishes();
      });
    });
    syncWishes();
  }

  document.querySelectorAll(".kit-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".kit-tab").forEach((t) => {
        const act = t === tab;
        t.classList.toggle("active", act);
        t.setAttribute("aria-selected", String(act));
      });
      renderKit(tab.dataset.kit);
      playBeep(520, 0.06);
    });
  });

  // Commands page deep-link query params (?cat=pvp&q=kit)
  const cmdSearch = document.getElementById("cmdSearch");
  if (cmdSearch) {
    const params = new URLSearchParams(window.location.search);
    const paramCat = params.get("cat");
    const paramQ = params.get("q");
    if (paramCat && ["all", "navigation", "survival", "economy", "pvp", "community"].includes(paramCat)) {
      activeCat = paramCat;
      document.querySelectorAll(".filter-pill").forEach((p) => {
        const act = p.dataset.cat === activeCat;
        p.classList.toggle("active", act);
        p.setAttribute("aria-pressed", String(act));
      });
    }
    if (paramQ) cmdSearch.value = paramQ;
    renderCommands();

    document.querySelectorAll(".filter-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        activeCat = pill.dataset.cat;
        document.querySelectorAll(".filter-pill").forEach((p) => {
          const act = p === pill;
          p.classList.toggle("active", act);
          p.setAttribute("aria-pressed", String(act));
        });
        renderCommands();
        playBeep(480, 0.05);
      });
    });

    cmdSearch.addEventListener("input", renderCommands);
    const clearBtn = document.getElementById("cmdClear");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => { cmdSearch.value = ""; renderCommands(); cmdSearch.focus(); });
    }
  }

  // Mobile drawer
  const mt = document.getElementById("menuToggle");
  const dr = document.getElementById("mobileDrawer");
  mt.addEventListener("click", () => {
    const open = dr.hidden;
    dr.hidden = !open;
    mt.setAttribute("aria-expanded", String(open));
  });
  dr.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => { dr.hidden = true; mt.setAttribute("aria-expanded", "false"); }));
});
