/* ---------------------------------------------------------------
   alex chen · portfolio
   Edit PROJECTS / EXPERIENCE / MEMES below to update the site.
   Projects float in the order listed (similar ones sit near
   each other). Each project's two `visuals` float as one
   tight cluster above its name; the
   overlay shows all of them. A visual is either a real image
   { img, ar } or a drawn card { svg } from ART below.
---------------------------------------------------------------- */

const SETS = {
  personal:  { label: "personal",  c: "var(--blue)",   l: "var(--blue-l)" },
  research:  { label: "research",  c: "var(--sage)",   l: "var(--sage-l)" },
  hackathon: { label: "hackathon", c: "var(--pink)",   l: "var(--pink-l)" },
  apps:      { label: "app",       c: "var(--yellow)", l: "var(--yellow-l)" },
};

const IMG = "assets/img/";

const PROJECTS = [
  {
    id: "ai-trader", name: "AI Trader", sets: ["personal"],
    when: "Personal project · Jul 2026 – present",
    blurb: "Can a neural network find tiny, predictable wobbles in the stock market? I replicated a deep-learning statistical arbitrage paper to find out, then let it trade (fake) money every day.",
    bullets: [
      "CNN + Transformer trained on PCA factor residuals of ~500 S&P 500 stocks, optimizing Sharpe ratio directly",
      "Out-of-sample Sharpe of 2.8 (2002–2026) before costs",
      "Building trading costs into the objective took after-cost Sharpe from −3.8 to 0.75 and cut daily turnover from 110% to 9%",
      "Runs automatically every day on Alpaca paper trading",
    ],
    tags: ["PyTorch", "Transformers", "quant"],
    links: [["GitHub", "https://github.com/awxsomes/AI-Trader"]],
    visuals: [
      { img: "trader-cumret.webp", ar: 760 / 428, alt: "Cumulative returns: CNN+Transformer vs. baseline models, 2003–2026" },
      { img: "trader-net.webp", ar: 760 / 494, alt: "Growth of $1 net of trading costs for cost-trained models" },
    ],
  },
  {
    id: "cat-detector", name: "Cat Image Detector", sets: ["personal"],
    when: "Personal project · Jul 2026 – present",
    blurb: "Make a face at your webcam and the matching cat meme pops up. Extremely important research.",
    bullets: [
      "0.94 accuracy and 0.93 macro-F1 over six expression + gesture classes, on held-out recordings of me (10 repeated splits, 4,672 frames)",
      "PyTorch MLP on 117 features from MediaPipe face blendshapes and hand landmarks",
      "Sliding-window voting and a minimum-hold gate keep the live predictions from flickering",
    ],
    tags: ["PyTorch", "MediaPipe", "computer vision"],
    links: [
      ["Watch the demo", "https://www.youtube.com/watch?v=2jbFuosY0do"],
      ["GitHub", "https://github.com/awxsomes/Cat-Image-Detector"],
    ],
    visuals: [
      { img: "cat-demo.webp", ar: 480 / 270, alt: "Demo: webcam on the left, matching cat on the right" },
      { img: "cat-shocked.webp", ar: 335 / 597, alt: "Shocked cat (the 'surprised' class)" },
    ],
  },
  {
    id: "urf", name: "Unbiased Random Forest", sets: ["research"],
    when: "Research · University of Maryland · 2025 – present",
    blurb: "Regression models quietly shrink their predictions toward the average. My constrained random forest fixes that, and it became my first first-author paper.",
    bullets: [
      "Closed-form out-of-bag correction to fitted leaf values",
      "Test calibration slope went from 0.21–0.34 to 0.87–0.90 on two real biological-age datasets",
      "First author, IEEE BigData 2026",
    ],
    tags: ["random forests", "calibration", "Python"],
    links: [["GitHub", "https://github.com/awxsomes/Unbiased-Random-Forests"]],
    visuals: [{ svg: "calib" }, { svg: "tree" }],
  },
  {
    id: "tga", name: "TGA", sets: ["research"],
    when: "Research · Johns Hopkins APL · Jun 2024 – Jun 2025",
    blurb: "A genetic algorithm that fits outgassing kinetics for NASA's Dragonfly mission to Titan.",
    bullets: [
      "Multi-stage GA jointly fits all three Arrhenius parameters to TGA/QCM data",
      "22.4× more accurate parameter extraction than sequential fitting",
      "Vectorized + parallelized the solver: 590 s → 300 s, then another 2× faster",
      "Presented at AIAA YPSE 2025",
    ],
    tags: ["MATLAB", "genetic algorithms", "NASA"],
    links: [["GitHub", "https://github.com/awxsomes/TGA_GA"]],
    visuals: [{ svg: "titan" }, { svg: "mass" }],
  },
  {
    id: "skin", name: "Skin Analysis", sets: ["hackathon"],
    when: "Bitcamp · Apr 2026",
    blurb: "An acne classifier that runs entirely in your browser, so your selfies never leave your phone.",
    bullets: [
      "14 MB ONNX model running client-side with ONNX Runtime Web (WebAssembly), no server or database",
      "GPU → CPU MediaPipe fallback, code splitting, and preloading for low-end devices",
      "Majority vote over 20 predictions across seven guided poses, with head-angle and low-light checks",
    ],
    tags: ["ONNX", "React", "MediaPipe"],
    links: [
      ["Try it", "https://kcyle.github.io/skin-analysis-app/"],
      ["GitHub", "https://github.com/Kcyle/skin-analysis-app"],
    ],
    visuals: [
      { img: "skin-home.jpg", ar: 1410 / 1154, alt: "Skin Analysis: 'Know your skin.' with upload, camera and live scan" },
      { svg: "pose", ar: 3 / 4 },
    ],
  },
  {
    id: "immigrai", name: "ImmigrAI", sets: ["hackathon", "apps"],
    when: "AISB Hackathon · Nov 2026",
    blurb: "An “Angie's List” of AI tools for immigrant-owned small businesses. Describe what you need in any language and get affordable tools with verified ratings.",
    bullets: [
      "Next.js / TypeScript app deployed on Vercel, translated into multiple languages",
      "LLM web-research pipeline only accepts a rating, price, or language if the cited page actually says so",
      "Verified a 56-tool catalog and caught reviews of similarly named products",
    ],
    tags: ["Next.js", "TypeScript", "LLMs"],
    links: [
      ["Live site", "https://immigri-ai.vercel.app"],
      ["GitHub", "https://github.com/awxsomes/ImmigrAI"],
    ],
    visuals: [
      { img: "immigrai-home.webp", ar: 900 / 492, alt: "ImmigrAI home: 'Find the right AI tool for your business.'" },
      { svg: "tools56" },
    ],
  },
  {
    id: "oars", name: "OARS", sets: ["apps"],
    when: "UMD App Dev Club · Sep 2026 – present",
    blurb: "A UMD App Dev Club project for the Agroecology Lab: a mapping app where the lab draws land parcels on a map and tracks goals and practices for each one.",
    bullets: [
      "Interactive Leaflet map that saves parcel boundaries as PostGIS polygons",
      "Turned the lab's ERD into the schema for parcels, goals, and practices on AWS RDS",
      "FastAPI REST endpoints connecting the React frontend to the database",
    ],
    tags: ["UMD App Dev Club", "FastAPI", "PostGIS", "React", "AWS"],
    links: [["Repo", "https://git.appdevclub.com/rparikh6/Agroecology-Lab-OARS-Project"]],
    visuals: [{ svg: "club" }, { svg: "api" }],
  },
  {
    id: "new-app", name: "A new app!", sets: ["apps"], wip: true,
    when: "App · in progress",
    blurb: "An app I'm building right now. More soon!",
    bullets: [],
    tags: [],
    links: [],
    visuals: [{ svg: "wipPhone", ar: 3 / 4 }, { svg: "soon" }],
  },
];

const EXPERIENCE = [
  {
    org: "UMD App Dev Club · Agroecology Lab project",
    role: "Backend Engineer",
    date: "Sep 2026 – present",
    logo: "adc.svg", fill: true,
    bullets: [
      "Building an interactive Leaflet map that saves land-parcel boundaries as PostGIS polygons in a shared AWS RDS PostgreSQL database",
      "Developing FastAPI REST endpoints connecting the React frontend to the database",
    ],
  },
  {
    org: "University of Maryland",
    role: "Research Intern · neural networks",
    date: "Jun 2025 – present",
    logo: "umd.png",
    bullets: [
      "Constrained neural network in NumPy/CuPy with hand-written, CUDA-accelerated backprop: test RMSE down 47% (3.90 → 2.05), beating XGBoost and random forest",
      "Calibration slope from 0.40 to 0.97 across 100 seeded replications via augmented-Lagrangian dual ascent",
      "Constrained random forest with a closed-form out-of-bag leaf correction (IEEE BigData 2026)",
    ],
  },
  {
    org: "Johns Hopkins University Applied Physics Laboratory",
    role: "Research Intern",
    date: "Jun 2024 – Jun 2025",
    logo: "apl.png",
    bullets: [
      "Multi-stage genetic algorithm in MATLAB fitting Arrhenius kinetics to outgassing data for NASA's Dragonfly mission: 22.4× more accurate",
      "Cut solver runtime from 590 s to 300 s, plus another 2× speedup, by vectorizing and parallelizing",
    ],
  },
  {
    org: "Hack the Colosseum",
    role: "Co-Organizer, Outreach Lead & ML Workshop Lead",
    date: "Jul 2024 – Oct 2025",
    logo: "htc.png", fill: true,
    bullets: [],
  },
];

/* [file, width, height, caption] */
const MEMES = [
  ["01.webp", 560, 548, "with twin"],
  ["02.webp", 560, 612, "fine ignore me then"],
  ["03.webp", 560, 512, "i need a break"],
  ["04.webp", 560, 622, "goobie snoobert"],
  ["05.webp", 560, 685, ":D"],
  ["06.webp", 560, 775, "am i swag"],
  ["07.webp", 560, 450, "YIPPEE & WAHOO"],
  ["08.webp", 225, 225, "我emo了"],
  ["09.webp", 560, 452, "?"],
  ["10.webp", 560, 380, "the chicken brothers"],
  ["11.webp", 208, 242, "???"],
  ["12.webp", 560, 556, "..."],
  ["13.webp", 560, 396, "mi mi mi"],
  ["14.webp", 560, 729, ":D (again)"],
  ["15.webp", 560, 427, "sometimes i think"],
];

/* ---------------- drawn cards (viewBox 160×120 unless noted) ---------------- */
const F = `font-family="Inter, ui-sans-serif, system-ui, 'Segoe UI', sans-serif"`;
const ART = {
  calib: `<svg viewBox="0 0 160 120"><rect width="160" height="120" fill="#fbfaf6"/>
    <text x="12" y="16" ${F} font-size="8" fill="#5d5a53">predicted vs. actual</text>
    <path d="M20 104H150M20 104V22" stroke="#c9c3b6"/>
    <path d="M20 104L140 26" stroke="#aaa" stroke-dasharray="3 3"/>
    ${[[30,96],[38,92],[47,84],[55,82],[62,74],[71,72],[80,64],[86,60],[95,55],[104,48],[112,44],[121,38],[130,33],[136,28]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2" fill="#5f93b8" opacity=".55"/>`).join("")}
    <path d="M20 80L140 56" stroke="#c9789a" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M20 104L140 26" stroke="#2f6fe0" stroke-width="2.5" stroke-linecap="round"/>
    <text x="98" y="74" ${F} font-size="8" fill="#b0567c">before 0.21</text>
    <text x="66" y="44" ${F} font-size="8" fill="#2f6fe0">after 1.00</text></svg>`,
  tree: `<svg viewBox="0 0 160 120"><rect width="160" height="120" fill="#eef5f0"/>
    <path d="M80 26L44 58M80 26L116 58M44 58L26 92M44 58L62 92M116 58L98 92M116 58L134 92" stroke="#6f9a87" stroke-width="2"/>
    <circle cx="80" cy="24" r="9" fill="#6f9a87"/><circle cx="44" cy="58" r="7" fill="#8fb5a3"/><circle cx="116" cy="58" r="7" fill="#8fb5a3"/>
    ${[26,62,98,134].map(x=>`<rect x="${x-9}" y="86" width="18" height="12" rx="3" fill="#fff" stroke="#6f9a87"/><text x="${x}" y="108" ${F} font-size="7" text-anchor="middle" fill="#2f6fe0">+δ</text>`).join("")}
    <text x="80" y="10" ${F} font-size="7.5" text-anchor="middle" fill="#4b6e5f">out-of-bag leaf correction</text></svg>`,
  titan: `<svg viewBox="0 0 160 120"><defs><radialGradient id="tg" cx=".4" cy=".35"><stop offset="0" stop-color="#f3c37a"/><stop offset="1" stop-color="#b8692a"/></radialGradient></defs>
    <rect width="160" height="120" fill="#1c1a2b"/>
    ${[[14,14],[40,30],[150,12],[130,40],[20,90],[60,12],[150,100],[100,20]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r=".9" fill="#fff" opacity=".8"/>`).join("")}
    <circle cx="104" cy="78" r="44" fill="#f3c37a" opacity=".18"/><circle cx="104" cy="78" r="36" fill="url(#tg)"/>
    <g transform="translate(42 46) rotate(-8)" stroke="#e8e6f0" stroke-width="1.6" fill="none"><rect x="-10" y="-4" width="20" height="8" rx="2" fill="#e8e6f0"/>
    <path d="M-10 -4L-18 -10M10 -4L18 -10M-10 4L-18 10M10 4L18 10"/><path d="M-24 -10H-12M12 -10H24M-24 10H-12M12 10H24" stroke-width="1.2"/></g>
    <text x="10" y="112" ${F} font-size="8" fill="#e8e6f0">Dragonfly → Titan</text></svg>`,
  /* two panels: mass loss on top, its derivative dm/dt below (shared temperature axis) */
  mass: (() => {
    const sig = (x) => 1 / (1 + Math.exp(-(x - 85) / 9));
    const m = (x) => 14 + 36 * sig(x);                                  /* top panel, y 14–50 */
    const d = (x) => 106 - 34 * 4 * sig(x) * (1 - sig(x));               /* bottom panel peak, y 72–106 */
    const line = (f) => Array.from({ length: 60 }, (_, i) => { const x = 22 + i * 2.1; return (i ? "L" : "M") + x.toFixed(1) + " " + f(x).toFixed(1); }).join("");
    const dots = (f, amp) => Array.from({ length: 16 }, (_, i) => { const x = 24 + i * 8; return `<circle cx="${x}" cy="${(f(x) + ((i * 37) % 7 - 3) * amp).toFixed(1)}" r="1.8" fill="#5d5a53" opacity=".5"/>`; }).join("");
    return `<svg viewBox="0 0 160 120"><rect width="160" height="120" fill="#fbfaf6"/>
    <path d="M20 54H150M20 54V8M20 110H150M20 110V64" stroke="#c9c3b6"/>
    <text x="24" y="12" ${F} font-size="7" fill="#5d5a53">mass</text>
    <text x="24" y="70" ${F} font-size="7" fill="#5d5a53">dm/dt</text>
    ${dots(m, 0.7)}<path d="${line(m)}" stroke="#c9789a" stroke-width="2.2" fill="none"/>
    ${dots(d, 0.7)}<path d="${line(d)}" stroke="#2f6fe0" stroke-width="2.2" fill="none"/>
    <text x="108" y="30" ${F} font-size="7" fill="#b0567c">GA fit</text>
    <text x="104" y="86" ${F} font-size="7" fill="#2f6fe0">residual ↓22×</text>
    <text x="150" y="118" ${F} font-size="6" text-anchor="end" fill="#8d897f">temperature →</text></svg>`;
  })(),
  pose: `<svg viewBox="0 0 120 160"><rect width="120" height="160" fill="#f7f3ea"/>
    <rect x="22" y="8" width="76" height="144" rx="12" fill="#fff" stroke="#1d1c1a" stroke-width="2"/>
    <ellipse cx="60" cy="68" rx="22" ry="30" fill="none" stroke="#d9b44a" stroke-width="2" stroke-dasharray="4 3"/>
    <path d="M48 58q4-3 8 0M64 58q4-3 8 0M54 80q6 4 12 0" stroke="#bbb" stroke-width="1.6" fill="none"/>
    ${Array.from({length:7},(_,i)=>`<circle cx="${42+i*6}" cy="112" r="2.2" fill="${i<3?"#d9b44a":"#ddd"}"/>`).join("")}
    <text x="60" y="128" ${F} font-size="6.5" text-anchor="middle" fill="#5d5a53">turn left a little</text></svg>`,
  tools56: `<svg viewBox="0 0 160 120"><rect width="160" height="120" fill="#fff"/>
    <text x="16" y="50" font-family="Newsreader, serif" font-size="38" fill="#1d1c1a">56</text>
    <text x="16" y="66" ${F} font-size="8.5" fill="#5d5a53">AI tools, every claim</text>
    <text x="16" y="78" ${F} font-size="8.5" fill="#5d5a53">checked against its source</text>
    ${[0,1,2].map(i=>`<rect x="16" y="${88+i*0}" width="0" height="0"/>`).join("")}
    ${["rating","price","languages"].map((t,i)=>`<g transform="translate(${16+i*46} 90)"><rect width="42" height="16" rx="8" fill="#d5e6dc"/><text x="21" y="11" ${F} font-size="7" text-anchor="middle" fill="#3f5e51">✓ ${t}</text></g>`).join("")}</svg>`,
  api: `<svg viewBox="0 0 160 120"><rect width="160" height="120" fill="#1e1f24"/>
    ${[["POST","/parcels","#7ee0a1"],["GET","/parcels/{id}","#7fb2ff"],["GET","/goals","#7fb2ff"],["PUT","/practices/{id}","#f6c96b"],["DELETE","/parcels/{id}","#ff8f8f"]].map(([m,p,c],i)=>`<text x="12" y="${24+i*18}" font-family="ui-monospace, Consolas, monospace" font-size="8.5" fill="${c}">${m}</text><text x="52" y="${24+i*18}" font-family="ui-monospace, Consolas, monospace" font-size="8.5" fill="#e6e6e6">${p.replace(/[{}]/g,m=>m==="{"?"&#123;":"&#125;")}</text>`).join("")}
    <text x="12" y="112" font-family="ui-monospace, Consolas, monospace" font-size="7" fill="#777"># FastAPI · PostGIS</text></svg>`,
  club: `<svg viewBox="0 0 160 120"><rect width="160" height="120" fill="#dbe7fd"/>
    <image href="assets/logos/adc.svg" x="14" y="36" width="44" height="44"/>
    <text x="64" y="63" ${F} font-size="12.5" font-weight="600" fill="#1f2a44">App Dev Club</text>
    <text x="80" y="106" ${F} font-size="8" text-anchor="middle" fill="#3d4c6e">UMD · Agroecology Lab</text></svg>`,
  wipPhone: `<svg viewBox="0 0 120 160"><rect width="120" height="160" fill="#f7f3ea"/>
    <rect x="22" y="8" width="76" height="144" rx="12" fill="#fff" stroke="#1d1c1a" stroke-width="2"/>
    ${[[32,26,40],[32,38,56],[32,58,56],[32,70,44],[32,90,56],[32,102,30]].map(([x,y,w])=>`<rect x="${x}" y="${y}" width="${w}" height="7" rx="3.5" fill="#ebe7de"/>`).join("")}
    <g transform="translate(60 126) rotate(-8)"><rect x="-50" y="-9" width="100" height="18" fill="#d9b44a"/>
    ${Array.from({length:9},(_,i)=>`<path d="M${-50+i*12} 9l8-18h6l-8 18z" fill="#1d1c1a" opacity=".85"/>`).join("")}
    <rect x="-30" y="-6" width="60" height="12" fill="#f6e7ae"/><text x="0" y="3" ${F} font-size="7" font-weight="600" text-anchor="middle" fill="#1d1c1a">IN PROGRESS</text></g></svg>`,
  soon: `<svg viewBox="0 0 160 120"><rect width="160" height="120" fill="#f6e7ae"/>
    <text x="80" y="58" font-family="Kalam, cursive" font-size="28" font-weight="700" text-anchor="middle" fill="#1d1c1a">coming soon</text>
    <text x="80" y="84" font-family="Kalam, cursive" font-size="22" text-anchor="middle" fill="#5d5a53">(i promise) :)</text></svg>`,
};

/* ---------------- helpers ---------------- */
const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* deterministic "random" so piles look the same every visit */
const rand = (seed) => { const x = Math.sin(seed * 999.7) * 43758.5453; return x - Math.floor(x); };

/* ---------------- photos ----------------
   Data lives in photos.json. tools/build_photos.py makes the web sizes and
   writes photos.data.js (window.PHOTOS), which is what the site reads. */
const PHOTOS = (window.PHOTOS || []).map((ph) => ({ ...ph, feature: ph.feature || [] }));
const PHOTO_DIR = "assets/photos/";
const photoSrcset = (ph) => ph.sizes.map((w) => `${PHOTO_DIR}${ph.id}-${w}.webp ${w}w`).join(", ");
function photoImg(ph, sizes, lazy = true) {
  return `<span class="ph photo" style="--ar:${ph.w}/${ph.h};--c:${ph.color}"><img src="${PHOTO_DIR}${ph.id}-${ph.sizes[0]}.webp" srcset="${photoSrcset(ph)}" sizes="${sizes}" width="${ph.w}" height="${ph.h}" alt="${esc(ph.alt)}"${lazy ? ' loading="lazy"' : ""} decoding="async" /></span>`;
}
const photoMeta = (ph) => [ph.date, ph.place].filter(Boolean).map(esc).join(" · ");

function arOf(v) { return v.ar || (v.svg && ART[v.svg].includes('viewBox="0 0 120 160"') ? 3 / 4 : 4 / 3); }

/* an image wrapped in a shimmering skeleton that fades in on load */
function visualHTML(v, cls = "media") {
  const ar = arOf(v);
  if (v.svg) return `<div class="${cls}" style="--ar:${ar}">${ART[v.svg]}</div>`;
  return `<div class="${cls} ph" style="--ar:${ar}"><img src="${IMG + v.img}" alt="${esc(v.alt || "")}" loading="lazy" decoding="async" /></div>`;
}

/* mark skeletons as loaded once their image arrives (works for cached images too) */
function hydrateSkeletons(root) {
  root.querySelectorAll(".ph img").forEach((img) => {
    const done = () => img.parentElement.classList.add("loaded");
    if (img.complete && img.naturalWidth) done();
    else { img.addEventListener("load", done, { once: true }); img.addEventListener("error", done, { once: true }); }
  });
}

/* ---------------- project piles ---------------- */
/* two-image layouts: [left%, top%, width%] for the back and front image.
   Tall (portrait) images ignore top/width and fill the cluster's height instead. */
const SLOTS = [
  [[0, 0, 62], [40, 26, 58]],
  [[38, 0, 62], [0, 24, 58]],
  [[2, 4, 60], [42, 20, 56]],
];
const STACK_AR = 300 / 200; /* keep in sync with .pile-stack aspect-ratio */
/* ---- the canvas: the note sits in the middle as the "hidden layer", research +
   personal projects feed in from one side (inputs) and the things I built come
   out the other (outputs). Wires follow anything you drag. ---- */
const canvas = $("#canvas");
const world = $("#world");
const wires = $("#wires");
const note = $("#note");
const piles = {};
const INPUTS = ["urf", "tga", "ai-trader", "cat-detector"];
const OUTPUTS = ["immigrai", "skin", "oars", "new-app"];
let pileHeld = false; /* a touch-held pile pauses canvas panning */

PROJECTS.forEach((p, i) => {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "pile";
  b.setAttribute("aria-label", `${p.name}: press enter to open, arrow keys to move`);

  const slots = SLOTS[i % SLOTS.length];
  const bits = p.visuals.slice(0, 2).map((v, k) => {
    let [l, t, w] = slots[k];
    const ar = arOf(v);
    if (ar < 1) { t = 0; w = Math.min(w, ar * 96 / STACK_AR); if (l + w > 100) l = 100 - w; }
    const seed = i * 7 + k;
    return `<div class="bit" style="left:${l}%;top:${t}%;width:${w.toFixed(1)}%;z-index:${k + 1};` +
      `--r:${((rand(seed + 61) - 0.5) * 10).toFixed(1)}deg;--d:${(-rand(seed + 71) * 7).toFixed(2)}s;` +
      `--dur:${(5.5 + rand(seed + 81) * 3.5).toFixed(2)}s;--amp:${(-4 - rand(seed + 91) * 5).toFixed(1)}px">${visualHTML(v)}</div>`;
  }).join("");

  b.innerHTML = `<div class="pile-stack" aria-hidden="true">${bits}</div>
    <span class="pile-name"><span class="fig-n" aria-hidden="true">fig. ${i + 1}</span>${esc(p.name)}${p.wip ? ' <span class="wip">wip</span>' : ""}</span>`;
  makeDraggable(b, world, () => openProject(p.id), { holdOnTouch: true, onMove: drawWires });
  world.appendChild(b);
  piles[p.id] = b;
});
makeDraggable(note, world, null, { holdOnTouch: true, onMove: drawWires });

/* a snapshot taped to the corner of the note (photos.json → feature: "projects") */
const snapPhoto = PHOTOS.find((ph) => ph.feature.includes("projects"));
const snap = snapPhoto ? document.createElement("button") : null;
if (snap) {
  snap.type = "button";
  snap.className = "snap";
  snap.setAttribute("aria-label", `photo: ${snapPhoto.caption || snapPhoto.alt}. press enter to enlarge`);
  snap.innerHTML = `<span class="tape" aria-hidden="true"></span>${photoImg(snapPhoto, "160px")}<span class="snap-cap" aria-hidden="true">${esc(snapPhoto.caption)}</span>`;
  makeDraggable(snap, world, () => openPhoto(PHOTOS.indexOf(snapPhoto)), { holdOnTouch: true });
  world.appendChild(snap);
}
hydrateSkeletons(document);

/* ---- wires ---- */
const SVGNS = "http://www.w3.org/2000/svg";
const edges = [];
function addEdge(from, to, i) {
  const base = document.createElementNS(SVGNS, "path"); base.setAttribute("class", "wire");
  const flow = document.createElementNS(SVGNS, "path"); flow.setAttribute("class", "flow");
  flow.style.animationDelay = (-rand(i + 101) * 1.8).toFixed(2) + "s";
  const n1 = document.createElementNS(SVGNS, "circle"); n1.setAttribute("class", "neuron"); n1.setAttribute("r", "5");
  const n2 = document.createElementNS(SVGNS, "circle"); n2.setAttribute("class", "neuron"); n2.setAttribute("r", "4");
  wires.append(base, flow, n1, n2);
  edges.push({ from, to, i, base, flow, n1, n2 });
}
INPUTS.forEach((id, i) => addEdge(piles[id], note, i));
OUTPUTS.forEach((id, i) => addEdge(note, piles[id], i));

let vertical = false; /* narrow screens: inputs above the note, outputs below */
const VIEW_TOP = 44, VIEW_BOTTOM = 64; /* hint bar + folder tabs overlap the canvas */
function box(el) { return { x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight }; }
function drawWires() {
  edges.forEach(({ from, to, i, base, flow, n1, n2 }) => {
    const a = box(from), b = box(to);
    const spread = (i - 1.5) * (vertical ? 46 : 34); /* fan the wires along the note's edge */
    let x1, y1, x2, y2, d;
    if (!vertical) {
      /* attach on whichever side faces the other node, so moved piles still wire up sensibly */
      const ltr = a.x + a.w / 2 < b.x + b.w / 2;
      x1 = ltr ? a.x + a.w : a.x; y1 = from === note ? a.y + a.h / 2 + spread : a.y + a.h * 0.42;
      x2 = ltr ? b.x : b.x + b.w; y2 = to === note ? b.y + b.h / 2 + spread : b.y + b.h * 0.42;
      const c = Math.max(60, Math.abs(x2 - x1) * 0.5) * (ltr ? 1 : -1);
      d = `M${x1} ${y1} C${x1 + c} ${y1} ${x2 - c} ${y2} ${x2} ${y2}`;
    } else {
      const ttb = a.y + a.h / 2 < b.y + b.h / 2;
      x1 = a.x + a.w / 2 + (from === note ? spread : 0); y1 = ttb ? a.y + a.h : a.y;
      x2 = b.x + b.w / 2 + (to === note ? spread : 0); y2 = ttb ? b.y : b.y + b.h;
      const c = Math.max(40, Math.abs(y2 - y1) * 0.5) * (ttb ? 1 : -1);
      d = `M${x1} ${y1} C${x1} ${y1 + c} ${x2} ${y2 - c} ${x2} ${y2}`;
    }
    base.setAttribute("d", d); flow.setAttribute("d", d);
    n1.setAttribute("cx", x1); n1.setAttribute("cy", y1);
    n2.setAttribute("cx", x2); n2.setAttribute("cy", y2);
  });
}

/* ---- layout ---- */
let worldW = 0, worldH = 0, laidOutFor = "";
function layoutWorld(force = false) {
  const vw = canvas.clientWidth;
  if (!vw) return;
  const key = vw < 900 ? "v" + vw : "h";
  if (!force && key === laidOutFor) return;
  laidOutFor = key;
  vertical = vw < 900;
  note.classList.toggle("compact", vertical);

  const vh = canvas.clientHeight;
  const visH = vh - VIEW_TOP - VIEW_BOTTOM; /* the part not covered by the hint bar and tabs */
  const p0 = piles[INPUTS[0]];
  const pw = p0.offsetWidth, ph = p0.offsetHeight;
  const nw = note.offsetWidth, nh = note.offsetHeight;
  const put = (el, x, y) => { el.style.left = x + "px"; el.style.top = y + "px"; el.style.zIndex = ""; };
  const lIn = $("#lbl-in"), lHid = $("#lbl-hidden"), lOut = $("#lbl-out");

  if (!vertical) {
    /* wide enough gaps for the wires, narrow enough that both columns are in the first view */
    const gapX = Math.max(70, Math.min(170, (vw - 40 - 2 * pw - nw) / 2)), vgap = 22, pad = 140;
    const colH = 4 * ph + 3 * vgap;
    worldW = 2 * pw + 2 * gapX + nw + 2 * pad;
    worldH = Math.max(colH, nh) + 2 * pad;
    const cx = worldW / 2, cy = worldH / 2;
    put(note, cx - nw / 2, cy - nh / 2);
    if (snap) { snap.classList.remove("small"); put(snap, cx + nw / 2 - 110, cy + nh / 2 - 95); }
    const top = cy - colH / 2;
    INPUTS.forEach((id, i) => {
      const bow = Math.abs(i - 1.5) * 26; /* slight curve, like a hand-drawn layer */
      put(piles[id], pad - bow + 26 + (rand(i + 41) - 0.5) * 16, top + i * (ph + vgap));
    });
    OUTPUTS.forEach((id, i) => {
      const bow = Math.abs(i - 1.5) * 26;
      put(piles[id], worldW - pad - pw + bow - 26 + (rand(i + 51) - 0.5) * 16, top + i * (ph + vgap));
    });
    const ly = top - 56;
    Object.assign(lIn.style, { left: pad + pw / 2 + "px", top: ly + "px" });
    Object.assign(lHid.style, { left: cx + "px", top: cy - nh / 2 - 56 + "px" });
    Object.assign(lOut.style, { left: worldW - pad - pw / 2 + "px", top: ly + "px" });
  } else {
    /* size the gaps so the first row above and below the note fit on screen */
    const gx = 14, gy = 18, padTop = 120, padBot = 120;
    const gapY = Math.max(34, Math.min(110, (visH - nh - 2 * ph) / 2));
    worldW = Math.max(vw, 2 * pw + 3 * gx);
    const cx = worldW / 2;
    const gridH = 2 * ph + gy;
    const colX = [cx - pw - gx / 2, cx + gx / 2];
    INPUTS.forEach((id, i) => put(piles[id], colX[i % 2], padTop + Math.floor(i / 2) * (ph + gy)));
    const noteY = padTop + gridH + gapY;
    put(note, cx - nw / 2, noteY);
    if (snap) { snap.classList.add("small"); put(snap, cx + nw / 2 - 52, noteY - 52); }
    const outY = noteY + nh + gapY;
    OUTPUTS.forEach((id, i) => put(piles[id], colX[i % 2], outY + Math.floor(i / 2) * (ph + gy)));
    worldH = outY + gridH + padBot;
    Object.assign(lIn.style, { left: cx + "px", top: padTop - 44 + "px" });
    Object.assign(lHid.style, { left: cx + "px", top: noteY - gapY / 2 - 11 + "px" });
    Object.assign(lOut.style, { left: cx + "px", top: noteY + nh + gapY / 2 - 11 + "px" });
  }
  world.style.width = worldW + "px"; world.style.height = worldH + "px";
  wires.setAttribute("width", worldW); wires.setAttribute("height", worldH);
  drawWires();
  recenter(false);
}

/* ---- panning ---- */
let px = 0, py = 0;
function setPan(x, y, glide = false) {
  const vw = canvas.clientWidth, vh = canvas.clientHeight, slack = 160;
  px = worldW <= vw ? (vw - worldW) / 2 : Math.min(slack, Math.max(vw - worldW - slack, x));
  py = worldH <= vh ? (vh - worldH) / 2 : Math.min(slack, Math.max(vh - worldH - slack, y));
  world.style.setProperty("--px", px + "px");
  world.style.setProperty("--py", py + "px");
  /* the graph paper is the canvas's coordinate system, so it pans along */
  if (!canvas.closest(".page").hidden) window.grid?.setOffset(px, py, glide);
}
function recenter(glide = true) {
  const vw = canvas.clientWidth, vh = canvas.clientHeight, n = box(note);
  const visH = vh - VIEW_TOP - VIEW_BOTTOM;
  const targetY = n.h > visH ? VIEW_TOP + 30 - n.y : VIEW_TOP + visH / 2 - (n.y + n.h / 2);
  canvas.classList.toggle("glide", glide && !reduced);
  setPan(vw / 2 - (n.x + n.w / 2), targetY, glide && !reduced);
  if (glide) setTimeout(() => canvas.classList.remove("glide"), 650);
}

let pan = null;
canvas.addEventListener("pointerdown", (e) => {
  if (e.button !== 0) return;
  pan = { id: e.pointerId, sx: e.clientX, sy: e.clientY, ox: px, oy: py, moved: false };
});
canvas.addEventListener("pointermove", (e) => {
  if (!pan || e.pointerId !== pan.id) return;
  if (pileHeld) { pan.sx = e.clientX; pan.sy = e.clientY; pan.ox = px; pan.oy = py; return; }
  const dx = e.clientX - pan.sx, dy = e.clientY - pan.sy;
  if (!pan.moved) {
    if (Math.hypot(dx, dy) < 5) return;
    pan.moved = true;
    try { canvas.setPointerCapture(e.pointerId); } catch {} /* capture only once it's a real drag, so link clicks still work */
    canvas.classList.add("panning");
  }
  setPan(pan.ox + dx, pan.oy + dy);
});
const endPan = () => { pan = null; canvas.classList.remove("panning"); };
canvas.addEventListener("pointerup", endPan);
canvas.addEventListener("pointercancel", endPan);
canvas.addEventListener("wheel", (e) => {
  e.preventDefault();
  setPan(px - e.deltaX, py - e.deltaY);
}, { passive: false });
/* a little readout of where you are, with the note as the origin (y points up, like a proper plot) */
const coords = $("#coords");
const fmt = (v) => (v < 0 ? "−" : "") + String(Math.abs(Math.round(v)));
canvas.addEventListener("pointermove", (e) => {
  if (e.pointerType !== "mouse") return;
  const n = box(note);
  coords.textContent = `(x, y) = (${fmt(e.clientX - px - n.x - n.w / 2)}, ${fmt(-(e.clientY - py - n.y - n.h / 2))})`;
});
canvas.addEventListener("pointerleave", () => { coords.textContent = ""; });
canvas.addEventListener("keydown", (e) => {
  if (e.target !== canvas) return;
  const d = { ArrowLeft: [80, 0], ArrowRight: [-80, 0], ArrowUp: [0, 80], ArrowDown: [0, -80] }[e.key];
  if (d) { e.preventDefault(); setPan(px + d[0], py + d[1]); }
  if (e.key === "Home") { e.preventDefault(); recenter(); }
});

$("#recenter").addEventListener("click", () => recenter());
$("#tidy").addEventListener("click", () => { layoutWorld(true); recenter(); });
if (matchMedia("(pointer: coarse)").matches) $("#drag-hint").textContent = "hold to move · tap to open";
addEventListener("resize", () => { if (!canvas.closest(".page").hidden) { layoutWorld(); setPan(px, py); } });
if (document.fonts) document.fonts.ready.then(() => { if (!canvas.closest(".page").hidden) layoutWorld(true); });

/* ---------------- overlay ---------------- */
const overlay = $("#overlay");
const panel = $(".overlay-panel", overlay);
const body = $("#overlay-body");
let lastFocus = null;

function openOverlay(html, mode = "") {
  if (overlay.hidden) lastFocus = document.activeElement;
  panel.className = "overlay-panel" + (mode ? " " + mode : "");
  body.innerHTML = html;
  overlay.hidden = false;
  document.body.style.overflow = "hidden";
  hydrateSkeletons(body);
  panel.scrollTop = 0;
  panel.focus();
}
function closeOverlay() {
  overlay.hidden = true;
  document.body.style.overflow = "";
  if (lastFocus) lastFocus.focus();
}
overlay.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) closeOverlay(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !overlay.hidden) closeOverlay(); });

function openProject(id) {
  const p = PROJECTS.find((x) => x.id === id);
  const tags = p.sets.map((s) => `<li class="tag" style="--c-l:${SETS[s].l}">${SETS[s].label}</li>`)
    .concat(p.wip ? ['<li class="tag" style="--c-l:var(--yellow-l)">in progress</li>'] : [])
    .concat(p.tags.map((t) => `<li class="tag">${esc(t)}</li>`)).join("");
  openOverlay(`
    <h2 class="p-title" id="overlay-title">${esc(p.name)}</h2>
    <p class="p-when">${esc(p.when)}</p>
    <div class="gallery">${p.visuals.map((v) => visualHTML(v, "g-item")).join("")}</div>
    <p class="p-blurb">${esc(p.blurb)}</p>
    ${p.bullets.length ? `<ul class="p-bullets">${p.bullets.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
    <ul class="tags">${tags}</ul>
    ${p.links.length ? `<div class="p-links">${p.links.map(([t, u], i) => `<a class="btn${i ? " ghost" : ""}" href="${esc(u)}" target="_blank" rel="noopener">${esc(t)} ↗</a>`).join("")}</div>` : ""}
  `);
}

function openMeme(i) {
  const [f, w, h, cap] = MEMES[i];
  openOverlay(`
    <div class="meme-big-wrap ph" style="aspect-ratio:${w}/${h};width:min(560px, calc(100vw - 72px), calc(70vh * ${(w / h).toFixed(3)}))"><img class="meme-big" src="assets/memes/${f}" alt="meme: ${esc(cap)}" /></div>
    <p class="meme-cap" id="overlay-title">${esc(cap)}</p>`, "meme-mode");
}

/* photo lightbox: arrow keys or the buttons flip through the plates */
let photoAt = -1;
function openPhoto(i) {
  if (!PHOTOS.length) return;
  photoAt = (i + PHOTOS.length) % PHOTOS.length;
  const ph = PHOTOS[photoAt], meta = photoMeta(ph);
  const n = (k) => String(k + 1).padStart(2, "0");
  openOverlay(`
    <figure class="lightbox" style="--ar:${ph.w}/${ph.h}">
      ${photoImg(ph, `min(92vw, calc(76vh * ${(ph.w / ph.h).toFixed(3)}))`, false)}
      <figcaption>
        <span class="fig-n">pl. ${n(photoAt)}</span>
        <span class="lb-cap" id="overlay-title">${esc(ph.caption || "untitled")}</span>
        ${meta ? `<span class="lb-meta">${meta}</span>` : ""}
        <span class="lb-nav">
          <button type="button" class="lb-btn" data-photo-step="-1" aria-label="previous photo">←</button>
          <span class="lb-count">${n(photoAt)} / ${n(PHOTOS.length - 1)}</span>
          <button type="button" class="lb-btn" data-photo-step="1" aria-label="next photo">→</button>
        </span>
      </figcaption>
    </figure>`, "photo-mode");
}
overlay.addEventListener("click", (e) => {
  const b = e.target.closest("[data-photo-step]");
  if (b) { openPhoto(photoAt + Number(b.dataset.photoStep)); $(`[data-photo-step="${b.dataset.photoStep}"]`, overlay)?.focus(); }
});
document.addEventListener("keydown", (e) => {
  if (overlay.hidden || !panel.classList.contains("photo-mode")) return;
  if (e.key === "ArrowLeft") { e.preventDefault(); openPhoto(photoAt - 1); }
  if (e.key === "ArrowRight") { e.preventDefault(); openPhoto(photoAt + 1); }
});

/* buttons on the wip pages that open a project's notes */
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-open-project]");
  if (b) openProject(b.dataset.openProject);
});

/* ---------------- experience ---------------- */
$("#exp-rows").innerHTML = EXPERIENCE.map((e) => `
  <li class="row">
    <span class="logo${e.fill ? " fill" : ""}"><img src="assets/logos/${e.logo}" alt="" width="38" height="38" /></span>
    <div class="row-main">
      <span class="row-title">${esc(e.org)}</span>
      <span class="row-sub">${esc(e.role)}</span>
      ${e.bullets.length ? `<details><summary>more</summary><ul>${e.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul></details>` : ""}
    </div>
    <span class="row-date">${esc(e.date)}</span>
  </li>`).join("");

/* ---------------- draggable things (projects, notes, memes) ----------------
   opts.holdOnTouch: on touchscreens, a quick swipe scrolls the page and a
   short press-and-hold picks the item up, so big draggables don't trap scrolling. */
let z = 10;
const HOLD_MS = 260;
function makeDraggable(el, board, onTap, opts = {}) {
  let sx, sy, ox, oy, moved = false, down = false;
  el.addEventListener("pointerdown", (e) => {
    const ctl = e.target.closest("a, button");
    if (ctl && ctl !== el) return; // let links be links
    if (opts.holdOnTouch && e.pointerType === "touch") return; // handled by the touch path below
    e.stopPropagation(); // don't pan the canvas underneath
    down = true; moved = false;
    el.setPointerCapture(e.pointerId);
    el.style.zIndex = ++z;
    sx = e.clientX; sy = e.clientY; ox = el.offsetLeft; oy = el.offsetTop;
  });

  if (opts.holdOnTouch) {
    let timer = null, held = false, tmoved = false, tx, ty, tox, toy;
    el.addEventListener("touchstart", (e) => {
      if (e.touches.length > 1) return;
      const t = e.touches[0];
      held = false; tmoved = false;
      tx = t.clientX; ty = t.clientY; tox = el.offsetLeft; toy = el.offsetTop;
      timer = setTimeout(() => {
        held = true; pileHeld = true;
        el.style.zIndex = ++z;
        el.classList.add("dragging");
        if (navigator.vibrate) navigator.vibrate(8);
      }, HOLD_MS);
    }, { passive: true });
    el.addEventListener("touchmove", (e) => {
      const t = e.touches[0];
      const dist = Math.hypot(t.clientX - tx, t.clientY - ty);
      if (!held) { if (dist > 8) { clearTimeout(timer); tmoved = true; } return; } // a swipe: let the page scroll
      e.preventDefault();
      place(el, board, tox + t.clientX - tx, toy + t.clientY - ty);
      opts.onMove?.();
    }, { passive: false });
    const tend = (e) => {
      clearTimeout(timer);
      const wasHeld = held;
      held = false; pileHeld = false;
      el.classList.remove("dragging");
      if (wasHeld) { e.preventDefault(); return; } // dropped: no tap
      if (!tmoved && e.type === "touchend" && onTap) { e.preventDefault(); onTap(); }
    };
    el.addEventListener("touchend", tend);
    el.addEventListener("touchcancel", tend);
    el.addEventListener("contextmenu", (e) => e.preventDefault()); // long-press shouldn't open a menu
  }

  el.addEventListener("pointermove", (e) => {
    if (!down) return;
    if (!moved && Math.hypot(e.clientX - sx, e.clientY - sy) < 5) return;
    moved = true;
    el.classList.add("dragging");
    place(el, board, ox + e.clientX - sx, oy + e.clientY - sy);
    opts.onMove?.();
  });
  const end = () => {
    if (!down) return;
    down = false;
    el.classList.remove("dragging");
    if (!moved && onTap) onTap();
  };
  el.addEventListener("pointerup", end);
  el.addEventListener("pointercancel", () => { down = false; el.classList.remove("dragging"); });
  el.addEventListener("keydown", (e) => {
    if ((e.key === "Enter" || e.key === " ") && onTap && e.target === el) { e.preventDefault(); onTap(); return; }
    const step = e.shiftKey ? 40 : 12;
    const d = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
    if (!d) return;
    e.preventDefault();
    el.style.zIndex = ++z;
    place(el, board, el.offsetLeft + d[0], el.offsetTop + d[1]);
    opts.onMove?.();
  });
}
function place(el, board, x, y) {
  const maxX = board.clientWidth - el.offsetWidth;
  const maxY = board.clientHeight - el.offsetHeight;
  el.style.left = Math.max(0, Math.min(maxX, x)) + "px";
  el.style.top = Math.max(0, Math.min(maxY, y)) + "px";
}

/* contact notes (plus a photo pinned among them: photos.json → feature: "connect") */
const board = $("#board");
board.querySelectorAll(".sticky").forEach((n) => makeDraggable(n, board));
PHOTOS.filter((ph) => ph.feature.includes("connect")).slice(0, 1).forEach((ph) => {
  const el = document.createElement("div");
  el.className = "sticky sticky-photo";
  el.tabIndex = 0;
  el.setAttribute("role", "button");
  el.setAttribute("aria-label", `photo: ${ph.caption || ph.alt}. press enter to enlarge`);
  el.style.cssText = "--x:10%;--y:50%;--r:3deg";
  el.innerHTML = `<span class="tape" aria-hidden="true"></span>${photoImg(ph, "220px")}<span class="cap">${esc(ph.caption)}</span>`;
  makeDraggable(el, board, () => openPhoto(PHOTOS.indexOf(ph)));
  board.appendChild(el);
});
function tidyBoard() {
  if (board.clientWidth >= 560) return;
  const colW = board.clientWidth / 2;
  board.querySelectorAll(".sticky").forEach((note, i) => {
    place(note, board, (i % 2) * colW + (colW - note.offsetWidth) / 2, 18 + Math.floor(i / 2) * 235);
  });
}
$("#shuffle").addEventListener("click", () => {
  board.querySelectorAll(".sticky").forEach((note) => {
    note.style.setProperty("--r", (Math.random() * 10 - 5).toFixed(1) + "deg");
    place(note, board, Math.random() * (board.clientWidth - note.offsetWidth), Math.random() * (board.clientHeight - note.offsetHeight));
  });
});

/* meme wall */
const memeBoard = $("#meme-board");
MEMES.forEach(([f, w, h, cap], i) => {
  const el = document.createElement("div");
  el.className = "polaroid-m";
  el.tabIndex = 0;
  el.setAttribute("role", "button");
  el.setAttribute("aria-label", `meme: ${cap}. press enter to enlarge`);
  el.style.setProperty("--r", ((rand(i + 11) - 0.5) * 12).toFixed(1) + "deg");
  el.innerHTML = `<span class="pin" aria-hidden="true"></span>
    <div class="ph" style="--ar:${w}/${h}"><img src="assets/memes/${f}" alt="" loading="lazy" decoding="async" /></div>
    <span class="cap">${esc(cap)}</span>`;
  makeDraggable(el, memeBoard, () => openMeme(i));
  memeBoard.appendChild(el);
});
hydrateSkeletons(memeBoard);

let memeW = 0;
function layoutMemes() {
  const W = memeBoard.clientWidth;
  if (!W || W === memeW) return;
  memeW = W;
  const pw = W < 560 ? 138 : 176;
  memeBoard.style.setProperty("--w", pw + "px");
  const cols = Math.max(2, Math.floor(W / (pw + 30)));
  const cellW = W / cols;
  const colH = Array(cols).fill(22);
  [...memeBoard.children].forEach((el, i) => {
    const [, w, h] = MEMES[i];
    const ph = (pw - 16) * (h / w) + 38;
    const col = colH.indexOf(Math.min(...colH));
    const x = col * cellW + (cellW - pw) / 2 + (rand(i + 21) - 0.5) * 24;
    const y = colH[col] + (rand(i + 31) - 0.5) * 16;
    el.style.left = Math.max(4, Math.min(W - pw - 4, x)) + "px";
    el.style.top = Math.max(8, y) + "px";
    colH[col] += ph + 14;
  });
  memeBoard.style.height = Math.max(...colH) + 30 + "px";
}
addEventListener("resize", () => { if (!memeBoard.closest(".page").hidden) layoutMemes(); });

/* ---------------- photography: a scrapbook you can pan around ---------------- */
const pad2 = (k) => String(k).padStart(2, "0");

/* a reusable pannable canvas (the project map has its own, older copy of this) */
function makePannable(view, layer) {
  const st = { x: 0, y: 0, w: 0, h: 0 };
  function set(x, y, glide = false) {
    const vw = view.clientWidth, vh = view.clientHeight, slack = 160;
    st.x = st.w <= vw ? (vw - st.w) / 2 : Math.min(slack, Math.max(vw - st.w - slack, x));
    st.y = st.h <= vh ? (vh - st.h) / 2 : Math.min(slack, Math.max(vh - st.h - slack, y));
    if (glide && !reduced) { view.classList.add("glide"); setTimeout(() => view.classList.remove("glide"), 650); }
    layer.style.setProperty("--px", st.x + "px");
    layer.style.setProperty("--py", st.y + "px");
    if (!view.closest(".page").hidden) window.grid?.setOffset(st.x, st.y, glide && !reduced);
  }
  let drag = null;
  view.addEventListener("pointerdown", (e) => { if (e.button === 0) drag = { id: e.pointerId, sx: e.clientX, sy: e.clientY, ox: st.x, oy: st.y, moved: false }; });
  view.addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    if (pileHeld) { Object.assign(drag, { sx: e.clientX, sy: e.clientY, ox: st.x, oy: st.y }); return; }
    const dx = e.clientX - drag.sx, dy = e.clientY - drag.sy;
    if (!drag.moved) {
      if (Math.hypot(dx, dy) < 5) return;
      drag.moved = true;
      try { view.setPointerCapture(e.pointerId); } catch {}
      view.classList.add("panning");
    }
    set(drag.ox + dx, drag.oy + dy);
  });
  const end = () => { drag = null; view.classList.remove("panning"); };
  view.addEventListener("pointerup", end);
  view.addEventListener("pointercancel", end);
  view.addEventListener("wheel", (e) => { e.preventDefault(); set(st.x - e.deltaX, st.y - e.deltaY); }, { passive: false });
  view.addEventListener("keydown", (e) => {
    if (e.target !== view) return;
    const d = { ArrowLeft: [80, 0], ArrowRight: [-80, 0], ArrowUp: [0, 80], ArrowDown: [0, -80] }[e.key];
    if (d) { e.preventDefault(); set(st.x + d[0], st.y + d[1]); }
  });
  return { st, set };
}

const book = $("#book"), bookWorld = $("#book-world"), bookTitle = $("#book-title");
const bookPan = makePannable(book, bookWorld);
const TAPES = ["#ecdeaa", "#f3c9c0", "#c9daf0", "#cfe3c4", "#e2d3f0"];
const scraps = PHOTOS.map((ph, i) => {
  const el = document.createElement("button");
  el.type = "button";
  el.className = "scrap" + (rand(i + 301) < 0.3 ? " corners" : "");
  el.setAttribute("aria-label", `photo ${i + 1}: ${ph.caption || ph.alt}. press enter to look closer, arrow keys to move`);
  el.style.setProperty("--r", ((rand(i + 201) - 0.5) * 11).toFixed(1) + "deg");
  el.style.setProperty("--tape", TAPES[i % TAPES.length]);
  el.style.setProperty("--tr", ((rand(i + 211) - 0.5) * 14).toFixed(1) + "deg");
  const meta = photoMeta(ph);
  el.innerHTML = `<span class="tape" aria-hidden="true"></span>${photoImg(ph, `${Math.round(Math.min(1.6, ph.w / ph.h) * 260)}px`)}
    <span class="scrap-cap" aria-hidden="true">${esc(ph.caption)}${meta ? `<small>${meta}</small>` : ""}</span>`;
  makeDraggable(el, bookWorld, () => openPhoto(i), { holdOnTouch: true });
  bookWorld.appendChild(el);
  return el;
});
$("#plate-count").textContent = `${PHOTOS.length} photograph${PHOTOS.length === 1 ? "" : "s"}`;

let bookFor = "";
function layoutBook(force = false) {
  const vw = book.clientWidth;
  if (!vw) return;
  const small = vw < 700, key = small ? "s" : "l";
  if (!force && key === bookFor) return;
  bookFor = key;
  const cols = small ? 3 : 5;
  const cellW = small ? 205 : 350, cellH = small ? 225 : 340;
  const padX = small ? 50 : 140, top = small ? 210 : 270;
  const rows = Math.ceil(scraps.length / cols);
  bookPan.st.w = cols * cellW + 2 * padX;
  bookPan.st.h = top + rows * cellH + 150;
  bookWorld.style.width = bookPan.st.w + "px";
  bookWorld.style.height = bookPan.st.h + "px";
  bookTitle.style.left = bookPan.st.w / 2 + "px";
  bookTitle.style.top = (small ? 70 : 90) + "px";
  scraps.forEach((el, i) => {
    const ph = PHOTOS[i], ar = ph.w / ph.h;
    const base = ar >= 1 ? (small ? 150 : 255) : (small ? 105 : 180);
    const w = base * (0.9 + rand(i + 221) * 0.25);
    const h = w / ar + (small ? 40 : 52);
    const col = i % cols, row = Math.floor(i / cols);
    const x = padX + col * cellW + (cellW - w) / 2 + (rand(i + 231) - 0.5) * cellW * 0.26;
    const y = top + row * cellH + (cellH - h) / 2 + (rand(i + 241) - 0.5) * cellH * 0.2;
    el.style.width = w.toFixed(0) + "px";
    el.style.left = x.toFixed(0) + "px";
    el.style.top = y.toFixed(0) + "px";
    el.style.zIndex = "";
  });
}
function recenterBook(glide = true) { bookPan.set((book.clientWidth - bookPan.st.w) / 2, 0, glide); }
$("#book-recenter").addEventListener("click", () => recenterBook());
$("#book-tidy").addEventListener("click", () => { layoutBook(true); recenterBook(); });
if (matchMedia("(pointer: coarse)").matches) $(".book-hint").textContent = "hold to move · tap to look closer";
addEventListener("resize", () => { if (!book.closest(".page").hidden) { layoutBook(); bookPan.set(bookPan.st.x, bookPan.st.y); } });

/* the same photo can show up as a margin figure elsewhere (feature: "experience") */
document.querySelectorAll("[data-photo-slot]").forEach((slot) => {
  const ph = PHOTOS.find((x) => x.feature.includes(slot.dataset.photoSlot));
  if (!ph) return;
  slot.innerHTML = `<figure class="margin-fig"><button type="button" class="plate-btn" aria-label="open photo: ${esc(ph.caption || ph.alt)}">${photoImg(ph, "180px")}</button>
    <figcaption>${esc(ph.caption)}</figcaption></figure>`;
  $("button", slot).addEventListener("click", () => openPhoto(PHOTOS.indexOf(ph)));
});
hydrateSkeletons(document);

/* ---------------- wip pages: caution tape everywhere ---------------- */
/* [top %, angle, which side it unrolls from] */
const TAPE_RUNS = [[7, -3, 0], [15, 5, 1], [74, -8, 0], [81, 4, 1], [88, -2, 0], [79, 13, 1], [93, -11, 0]];
document.querySelectorAll(".tapes").forEach((box) => {
  box.innerHTML = TAPE_RUNS.map(([t, a, side], i) =>
    `<div class="ctape${side ? " from-right" : ""}" style="--t:${t}%;--a:${a}deg;--d:${(0.08 + i * 0.07).toFixed(2)}s">` +
    `<span>${"<b>under construction</b>".repeat(14)}</span></div>`).join("");
});

/* ---------------- lamp: pull the chain for dark mode ---------------- */
const lamp = $("#lamp");
const root = document.documentElement;
function syncLamp() {
  const dark = root.dataset.theme === "dark";
  lamp.setAttribute("aria-pressed", String(dark));
  lamp.setAttribute("aria-label", `lamp chain: switch to ${dark ? "light" : "dark"} mode`);
  $('meta[name="theme-color"]')?.setAttribute("content", dark ? "#16151a" : "#f2eee3");
}
function toggleTheme() {
  const dark = root.dataset.theme !== "dark";
  const apply = () => {
    root.dataset.theme = dark ? "dark" : "light";
    try { localStorage.setItem("theme", root.dataset.theme); } catch {}
    syncLamp();
    window.grid?.refresh();
  };
  if (!document.startViewTransition || reduced) return apply();
  /* the new theme spreads out from the lamp like light (or dark) filling the room */
  const k = lamp.querySelector(".lamp-knob").getBoundingClientRect();
  const x = k.left + k.width / 2, y = k.top + k.height / 2;
  const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  root.classList.add("theming");
  const t = document.startViewTransition(apply);
  t.ready.then(() => root.animate(
    { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
    { duration: 700, easing: "cubic-bezier(.4, 0, .2, 1)", pseudoElement: "::view-transition-new(root)" })).catch(() => {});
  t.finished.finally(() => root.classList.remove("theming"));
}
syncLamp();

/* drag the knob down and let go (or just click / press enter) */
let tug = null;
lamp.addEventListener("pointerdown", (e) => {
  if (e.button !== 0) return;
  tug = { y: e.clientY, id: e.pointerId, pull: 0 };
  lamp.setPointerCapture(e.pointerId);
  lamp.classList.add("held");
});
lamp.addEventListener("pointermove", (e) => {
  if (!tug || e.pointerId !== tug.id) return;
  tug.pull = Math.max(0, Math.min(70, e.clientY - tug.y));
  lamp.style.setProperty("--pull", tug.pull * 0.85 + "px"); /* a little resistance */
});
const letGo = (e) => {
  if (!tug) return;
  const pulled = tug.pull;
  tug = null;
  lamp.classList.remove("held");
  lamp.style.setProperty("--pull", "0px");
  if (e.type === "pointercancel") return;
  if (pulled > 22 || pulled < 4) { /* a real pull, or a plain click */
    lamp.classList.remove("swing"); void lamp.offsetWidth; lamp.classList.add("swing");
    if (pulled < 4) { lamp.classList.add("tug"); setTimeout(() => lamp.classList.remove("tug"), 220); }
    toggleTheme();
  }
};
lamp.addEventListener("pointerup", letGo);
lamp.addEventListener("pointercancel", letGo);
lamp.addEventListener("click", (e) => { if (e.detail === 0) toggleTheme(); }); /* keyboard */
lamp.addEventListener("animationend", () => lamp.classList.remove("swing"));

/* ---------------- routing ---------------- */
const PAGES = ["projects", "experience", "photography", "trading", "mirror", "connect", "secret"];
const PAGE_NAMES = { mirror: "catmeme mirror" };
const FIXED_PAGES = ["projects", "photography", "trading"]; /* full-screen, no page scroll */

function route() {
  const name = location.hash.replace(/^#\/?/, "") || "projects";
  const page = PAGES.includes(name) ? name : "projects";
  const label = PAGE_NAMES[page] || page;
  document.querySelectorAll(".page").forEach((el) => (el.hidden = el.dataset.page !== page));
  document.querySelectorAll(".tab").forEach((t) => {
    if (t.dataset.tab === page) {
      t.setAttribute("aria-current", "page");
      const track = $("#tabs-track"); /* keep the active tab visible on narrow screens */
      track.scrollTo({ left: t.offsetLeft - (track.clientWidth - t.offsetWidth) / 2, behavior: reduced ? "auto" : "smooth" });
    } else t.removeAttribute("aria-current");
  });
  $("#runhead-page").textContent = `p. ${pad2(PAGES.indexOf(page) + 1)} · ${label}`;
  document.title = page === "projects" ? "alex chen · cs, linguistics & applied math @ umd" : `${label} · alex chen`;
  if (!overlay.hidden) closeOverlay();
  window.scrollTo({ top: 0, behavior: "instant" });
  document.body.classList.toggle("on-canvas", FIXED_PAGES.includes(page));
  document.body.dataset.page = page;
  if (page === "projects") { layoutWorld(); window.grid?.setOffset(px, py); }
  else if (page === "photography") {
    const first = !bookFor;
    layoutBook();
    if (first) recenterBook(false); else bookPan.set(bookPan.st.x, bookPan.st.y);
  } else window.grid?.setOffset(0, 0);
  if (page === "connect") requestAnimationFrame(tidyBoard);
  if (page === "secret") requestAnimationFrame(layoutMemes);
}

/* ---- the rift ----------------------------------------------------------------
   switching pages folds the old one shut and tears the new one open:
     1. collapse  the old page is eaten from both sides into a thin, winding fissure
     2. split     the last sliver crumbles away
     3. tear      the new page rips open from one point and spreads outward
   the masks are clip-paths on the view-transition snapshots, built as staircases
   on a pixel grid. a canvas on top sheds square "dust" off every moving edge.
   no View Transitions support, or reduced motion: pages just switch. */
const RIFT = { collapse: 430, split: 80, tear: 490 };
RIFT.total = RIFT.collapse + RIFT.split + RIFT.tear;

/* tiny seeded noise: hash → smooth value noise → fbm */
const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
function vnoise(x, seed) {
  const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f);
  return hash(i + seed * 57) * (1 - u) + hash(i + 1 + seed * 57) * u;
}
const fbm = (x, seed) => vnoise(x, seed) * 0.55 + vnoise(x * 2.3, seed + 3) * 0.3 + vnoise(x * 5.1, seed + 7) * 0.15;
const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

const riftFx = document.createElement("canvas");
riftFx.className = "rift-fx";
riftFx.setAttribute("aria-hidden", "true");
document.body.appendChild(riftFx);
const fxc = riftFx.getContext("2d");

/* the notebook's own colours: ivory paper, graphite ink, faded blue rules, a little rust */
const DUST = {
  light: [["#f4efe3", 30], ["#e3dac6", 16], ["#4a463f", 22], ["#7e8db3", 18], ["#b5573c", 9], ["#c9bfa8", 5]],
  dark: [["#2a2730", 26], ["#ebe5d9", 16], ["#8b8478", 18], ["#7f93c9", 22], ["#c9694e", 10], ["#4a4552", 8]],
};

let riftRun = null; /* the transition in flight, so a new click can cut it short */

function runRift() {
  const W = innerWidth, H = innerHeight;
  const dpr = Math.min(2, devicePixelRatio || 1);
  const CELL = W < 600 ? 8 : 12;          /* mask step */
  const PX = CELL / 2;                    /* dust grid */
  const rows = Math.ceil(H / CELL) + 1;
  const seed = Math.floor(Math.random() * 1000);

  riftFx.width = Math.round(W * dpr); riftFx.height = Math.round(H * dpr);
  fxc.setTransform(dpr, 0, 0, dpr, 0, 0);

  /* the fissure: a centre line that winds down the page, plus per-row timing */
  const cx = [], half = [], dL = [], dR = [], tL = [], tR = [];
  const y0 = H * (0.25 + hash(seed) * 0.5); /* where the tear starts */
  for (let i = 0; i < rows; i++) {
    const v = i / rows;
    cx[i] = W * (0.5 + (fbm(v * 2.4, seed) - 0.5) * 0.3 + (vnoise(v * 9, seed + 11) - 0.5) * 0.04);
    half[i] = Math.round(vnoise(v * 14, seed + 13) * 1.4) * CELL * 0.5;
    dL[i] = fbm(v * 3, seed + 21) * 0.36 + hash(i + seed * 3) * 0.06;
    dR[i] = fbm(v * 3, seed + 41) * 0.36 + hash(i + seed * 5) * 0.06;
    const from = (Math.abs(i * CELL - y0) / H) * 0.2; /* the tear spreads up and down from y0, unevenly on each side */
    tL[i] = from + fbm(v * 2.5, seed + 61) * 0.26 + hash(i + seed * 7) * 0.04;
    tR[i] = from + fbm(v * 2.5, seed + 91) * 0.26 + hash(i + seed * 9) * 0.04;
  }
  const snapD = (x) => Math.floor(x / CELL) * CELL, snapU = (x) => Math.ceil(x / CELL) * CELL;

  /* a staircase polygon from per-row left/right edges */
  function poly(L, R) {
    const left = [], right = [];
    for (let i = 0; i < rows; i++) {
      let l = L[i], r = R[i];
      if (r <= l) l = r = cx[i];
      const a = i * CELL, b = a + CELL;
      left.push(`${l}px ${a}px,${l}px ${b}px`);
      right.push(`${r}px ${b}px,${r}px ${a}px`);
    }
    return `polygon(${left.join(",")},${right.reverse().join(",")})`;
  }

  /* dust */
  const palette = DUST[root.dataset.theme === "dark" ? "dark" : "light"];
  const bag = palette.flatMap(([c, w], k) => Array(w).fill(k));
  const parts = palette.map(() => []);
  let count = 0;
  function shed(x, y, dir, speed, life) {
    if (count > 900) return;
    const k = bag[(Math.random() * bag.length) | 0];
    parts[k].push({
      x, y, vx: dir * speed * (0.4 + Math.random()), vy: (Math.random() - 0.5) * 50,
      age: -Math.random() * 90, life: life * (0.6 + Math.random() * 0.8), /* staggered start */
      s: Math.random() < 0.18 ? PX * 2 : PX, a: 0.35 + Math.random() * 0.55, pull: dir,
    });
    count++;
  }
  function stepDust(dt, phase) {
    fxc.clearRect(0, 0, W, H);
    for (let k = 0; k < parts.length; k++) {
      const list = parts[k];
      if (!list.length) continue;
      fxc.fillStyle = palette[k][0];
      for (let j = list.length - 1; j >= 0; j--) {
        const p = list[j];
        p.age += dt;
        if (p.age >= p.life) { list[j] = list[list.length - 1]; list.pop(); count--; continue; }
        if (p.age > 0) {
          /* while collapsing, dust is sucked toward the fissure; while tearing, flung away from it */
          if (phase === 0) p.vx += p.pull * 900 * (dt / 1000);
          p.x += p.vx * (dt / 1000); p.y += p.vy * (dt / 1000);
          p.vy *= 0.98;
        }
        const f = p.age <= 0 ? 1 : 1 - p.age / p.life;
        fxc.globalAlpha = p.a * f * f;
        fxc.fillRect(Math.round(p.x / PX) * PX, Math.round(p.y / PX) * PX, p.s, p.s);
      }
    }
    fxc.globalAlpha = 1;
  }

  const FULL = "inset(0 0 0 0)", NONE = "inset(50% 50% 50% 50%)";
  const opts = (name) => ({ duration: RIFT.total + 40, fill: "forwards", pseudoElement: `::view-transition-${name}(root)` });
  const oldA = root.animate([{ clipPath: FULL }, { clipPath: FULL }], opts("old"));
  const newA = root.animate([{ clipPath: NONE }, { clipPath: NONE }], opts("new"));
  const setClip = (a, v) => a.effect.setKeyframes([{ clipPath: v }, { clipPath: v }]);

  const L = new Array(rows), R = new Array(rows), pL = new Array(rows).fill(0), pR = new Array(rows).fill(W);
  const start = performance.now();
  let last = start, split = false, raf = 0;
  const run = { stop() { cancelAnimationFrame(raf); fxc.clearRect(0, 0, W, H); } };

  function frame(now) {
    const el = now - start, dt = Math.min(48, now - last);
    last = now;
    const fray = Math.floor(el / 45); /* edges crumble a little differently every few frames */
    let phase;

    if (el < RIFT.collapse) {
      phase = 0;
      const a = el / RIFT.collapse;
      for (let i = 0; i < rows; i++) {
        const el_ = easeInOut(clamp01((a - dL[i]) / 0.58)), er = easeInOut(clamp01((a - dR[i]) / 0.58));
        let l = snapD(-CELL + (cx[i] - half[i] + CELL) * el_);
        let r = snapU(W + CELL - (W + CELL - cx[i] - half[i]) * er);
        if (el_ > 0 && el_ < 1 && hash(i * 7 + fray + seed) < 0.3) l += CELL;
        if (er > 0 && er < 1 && hash(i * 11 + fray + seed) < 0.3) r -= CELL;
        L[i] = l; R[i] = r;
        const y = i * CELL;
        for (let x = pL[i]; x < l; x += CELL) if (Math.random() < 0.55) shed(x, y + Math.random() * CELL, 1, 90, 420);
        for (let x = pR[i]; x > r; x -= CELL) if (Math.random() < 0.55) shed(x, y + Math.random() * CELL, -1, 90, 420);
        pL[i] = Math.max(pL[i], l); pR[i] = Math.min(pR[i], r);
      }
      setClip(oldA, poly(L, R));
    } else if (el < RIFT.collapse + RIFT.split) {
      phase = 1;
      if (!split) {
        split = true;
        /* the sliver that's left crumbles all at once */
        for (let i = 0; i < rows; i++) for (let n = 0; n < 2; n++) shed(cx[i] + (Math.random() - 0.5) * CELL * 2, i * CELL + Math.random() * CELL, Math.random() < 0.5 ? -1 : 1, 60, 380);
      }
      const s = (el - RIFT.collapse) / RIFT.split;
      for (let i = 0; i < rows; i++) {
        const gone = hash(i * 13 + seed) < s;
        L[i] = gone ? cx[i] : snapD(cx[i] - half[i]); R[i] = gone ? cx[i] : snapU(cx[i] + half[i]);
      }
      setClip(oldA, poly(L, R));
    } else {
      phase = 2;
      if (pL[0] !== -1) { setClip(oldA, NONE); pL.fill(-1); for (let i = 0; i < rows; i++) { L[i] = R[i] = cx[i]; } }
      const b = Math.min(1, (el - RIFT.collapse - RIFT.split) / RIFT.tear);
      if (b >= 1) setClip(newA, FULL);
      else {
        for (let i = 0; i < rows; i++) {
          const ql = easeInOut(clamp01((b - tL[i]) / 0.56)), qr = easeInOut(clamp01((b - tR[i]) / 0.56));
          let l = snapD(cx[i] - (cx[i] + CELL * 2) * ql), r = snapU(cx[i] + (W - cx[i] + CELL * 2) * qr);
          if (ql > 0 && ql < 1 && hash(i * 17 + fray + seed) < 0.3) l -= CELL;
          if (qr > 0 && qr < 1 && hash(i * 19 + fray + seed) < 0.3) r += CELL;
          const y = i * CELL;
          if (l < L[i]) for (let x = L[i]; x > l; x -= CELL * 2) if (Math.random() < 0.45) shed(x, y + Math.random() * CELL, -1, 140, 360);
          if (r > R[i]) for (let x = R[i]; x < r; x += CELL * 2) if (Math.random() < 0.45) shed(x, y + Math.random() * CELL, 1, 140, 360);
          L[i] = Math.min(L[i], l); R[i] = Math.max(R[i], r);
        }
        setClip(newA, poly(L, R));
      }
    }
    stepDust(dt, phase);
    if (el < RIFT.total + 20 || count) raf = requestAnimationFrame(frame);
    else fxc.clearRect(0, 0, W, H);
  }
  raf = requestAnimationFrame(frame);
  frame(start); /* draw the first frame now, so the new page never flashes in */
  return run;
}

/* while the rift plays, Chrome sends clicks to <html> instead of what's under the
   pointer, so the tabs would go dead for a second; route those clicks by hand */
document.addEventListener("click", (e) => {
  if (!riftRun || e.target !== root) return;
  const tab = [...document.querySelectorAll(".tab")].find((t) => {
    const r = t.getBoundingClientRect();
    return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
  });
  if (tab) location.hash = tab.getAttribute("href");
});
window.addEventListener("hashchange", () => {
  if (riftRun) { riftRun.t.skipTransition(); riftRun.fx?.stop(); riftRun = null; }
  if (!document.startViewTransition || reduced || root.classList.contains("theming")) return route();
  root.classList.add("rifting");
  const t = document.startViewTransition(route);
  const me = (riftRun = { t, fx: null });
  t.ready.then(() => { if (riftRun === me) me.fx = runRift(); }).catch(() => {});
  t.finished.finally(() => {
    if (riftRun === me) { riftRun = null; me.fx?.stop(); }
    if (!riftRun) root.classList.remove("rifting");
  });
});
route();

/* on normal pages the graph paper scrolls with the page, like a real sheet */
addEventListener("scroll", () => {
  if (!document.body.classList.contains("on-canvas")) window.grid?.setOffset(0, -window.scrollY);
}, { passive: true });

/* ---------------- small things ---------------- */
console.log("%chi! you found the lab notebook's margins.%c\ntry typing “meow” anywhere on the page, or pull the lamp chain.", "font: 16px Georgia, serif; color: #2a4bd7", "font: 12px monospace; color: #6b655b");

/* type "meow" (outside of a text field) for a random meme */
let typed = "";
document.addEventListener("keydown", (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey || e.key.length !== 1 || e.target.closest("input, textarea, [contenteditable]")) return;
  typed = (typed + e.key.toLowerCase()).slice(-4);
  if (typed === "meow") { typed = ""; openMeme(Math.floor(Math.random() * MEMES.length)); }
});
