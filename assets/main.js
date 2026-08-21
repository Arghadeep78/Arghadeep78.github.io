/* ============================================================
   Arghadeep Ghosh — portfolio interactions
   Content lives in DATA so it is easy to edit in one place.
   ============================================================ */

/* ---------- projects ----------
   To add a real screenshot: drop an image at the `image` path.
   If the file is missing, the card falls back to a placeholder.        */
const PROJECTS = [
  {
    title: "Collaborative Real-time Workspace",
    date: "Feb 2026",
    stack: "Node.js · WebSockets · Yjs · BullMQ · Redis",
    image: "assets/images/projects/collaborative-workspace.png",
    icon: "🧩",
    desc: "A horizontally scalable, real-time collaborative canvas where multiple people edit the same document without conflicts.",
    points: [
      "Built a custom <b>Yjs CRDT</b> WebSocket server for conflict-free multi-user editing and RBAC across <b>8 co-editing tools</b>.",
      "Buffered database writes with a BullMQ write-behind queue (30s flush, deduplication), <b>reducing writes by 90%</b>.",
      "Layered auth with HTTP &amp; WS RBAC, live permission revocation, JWT split-secret refresh, and Redis WS tickets."
    ],
    repo: "https://github.com/Arghadeep78/collaborative-realtime-workspace",
    demo: null
  },
  {
    title: "AI Technical Interviewer",
    date: "May 2026",
    stack: "LangGraph · FAISS · HuggingFace · Groq",
    image: "assets/images/projects/interv-ai.png",
    icon: "🤖",
    desc: "An AI-powered technical interview platform that adapts its questioning in real time and degrades gracefully under load.",
    points: [
      "Built an <b>8-node LangGraph</b> quad-agent StateGraph with HIL interrupt/resume and priority-based termination.",
      "Designed a dynamic <b>RAG pipeline</b> using FAISS and HuggingFace embeddings with web search, <b>cutting calls 80%</b>.",
      "Engineered a <b>3-tier Groq fallback chain</b> with multi-LLM inference, backoff, and token optimization."
    ],
    repo: "https://github.com/Arghadeep78/interv-ai",
    demo: null
  },
  {
    title: "Mini Redis Server",
    date: "Jan 2026",
    stack: "C++17 · TCP · Multithreading",
    image: "assets/images/projects/mini-redis.png",
    icon: "⚡",
    desc: "A Redis-compatible in-memory database written from scratch in C++17, speaking the real RESP protocol.",
    points: [
      "Developed a multithreaded TCP server with dedicated client threads, handling <b>1,000+ concurrent connections</b>.",
      "Sharded the keyspace into <b>16 mutex-guarded buckets</b>, reducing lock contention under concurrent workloads.",
      "Implemented <b>31 commands</b> across String, List and Hash datatypes with TTL-based expiration via lazy eviction."
    ],
    repo: "https://github.com/Arghadeep78/mini-redis-server",
    demo: null
  },
  {
    title: "ERP Login Extension",
    date: "Jul 2026",
    stack: "JavaScript · Chromium Extension APIs",
    image: "assets/images/projects/erp-extension.png",
    icon: "🔐",
    desc: "Secure one-click auto-login for the IIT Kharagpur ERP on Chromium browsers, with local credential management.",
    points: [
      "Automates the multi-step ERP login flow including security-question handling.",
      "Stores credentials locally with the extension storage API — nothing leaves the browser.",
      "Used daily by students on campus to skip a tedious login."
    ],
    repo: "https://github.com/Arghadeep78/erp-login-extension",
    demo: null
  },
  {
    title: "Retail Forecasting & the Aggregation Paradox",
    date: "Jul 2026",
    stack: "Python · Pandas · scikit-learn",
    image: "assets/images/projects/retail-forecasting.png",
    icon: "📈",
    desc: "An end-to-end forecasting pipeline exploring how aggregation level changes the accuracy story in retail demand data.",
    points: [
      "Built a reproducible pipeline from raw sales data through feature engineering to evaluation.",
      "Compared top-down and bottom-up forecasting hierarchies to surface the aggregation paradox.",
      "Documented findings as an analysis notebook with visual diagnostics."
    ],
    repo: "https://github.com/Arghadeep78/retail-forecasting-aggregation-paradox",
    demo: null
  },
  {
    title: "Time Series: XGBoost vs Prophet",
    date: "Oct 2025",
    stack: "Python · XGBoost · Prophet",
    image: "assets/images/projects/time-series.png",
    icon: "📊",
    desc: "A comparative study of gradient-boosted trees against additive models for time series forecasting.",
    points: [
      "Benchmarked XGBoost and Prophet on identical splits with consistent error metrics.",
      "Engineered lag, rolling-window, and calendar features for the tree-based model.",
      "Analysed where each approach wins — trend/seasonality versus non-linear feature interactions."
    ],
    repo: "https://github.com/Arghadeep78/time-series-xgboost-prophet",
    demo: null
  }
];

/* ---------- skills ---------- */
const SKILLS = [
  { group: "Languages",        items: ["C++", "C", "Python", "JavaScript", "TypeScript", "SQL"] },
  { group: "Backend & Frameworks", items: ["Node.js", "NestJS", "Express", "FastAPI", "React", "Prisma", "REST APIs"] },
  { group: "Infrastructure & Data", items: ["Redis", "PostgreSQL", "BullMQ", "AWS ECS", "Docker", "Prometheus", "Grafana", "WebSockets"] },
  { group: "AI / ML",          items: ["LangGraph", "LangChain", "FAISS", "HuggingFace", "Groq", "scikit-learn", "Pandas", "NumPy"] },
  { group: "Core CS",          items: ["Data Structures & Algorithms", "OOP", "DBMS", "Operating Systems", "Networking"] },
  { group: "Tools",            items: ["Git", "GitHub", "Postman", "Linux", "VS Code"] }
];

/* ---------- render helpers ---------- */
const esc = (s) => String(s).replace(/[&<>"']/g, (c) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const ICON_GH = '<svg viewBox="0 0 24 24"><path d="M12 .5A11.5 11.5 0 0 0 .5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.5 3.17-1.18 3.17-1.18.63 1.59.23 2.76.12 3.05.74.81 1.18 1.84 1.18 3.1 0 4.43-2.69 5.4-5.26 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5z"/></svg>';

function renderProjects() {
  const grid = document.getElementById("projGrid");
  if (!grid) return;

  grid.innerHTML = PROJECTS.map((p) => {
    const points = p.points.map((pt) => `<li>${pt}</li>`).join("");
    const demo = p.demo
      ? `<a href="${esc(p.demo)}" target="_blank" rel="noopener">Live demo ↗</a>`
      : "";
    return `
      <article class="card proj reveal">
        <div class="proj-thumb">
          <div class="thumb-fallback">
            <span class="tf-ico">${p.icon}</span>
          </div>
        </div>
        <div class="proj-body">
          <div class="proj-top">
            <h3>${esc(p.title)}</h3>
            <span class="proj-date">${esc(p.date)}</span>
          </div>
          <p class="proj-stack">${esc(p.stack)}</p>
          <p class="proj-desc">${esc(p.desc)}</p>
          <ul class="proj-points">${points}</ul>
          <div class="proj-links">
            <a href="${esc(p.repo)}" target="_blank" rel="noopener">${ICON_GH} Code</a>
            ${demo}
          </div>
        </div>
      </article>`;
  }).join("");


}

function renderSkills() {
  const grid = document.getElementById("skillsGrid");
  if (!grid) return;
  grid.innerHTML = SKILLS.map((s) => `
    <div class="card skill-card reveal">
      <h3>${esc(s.group)}</h3>
      <div class="skill-tags">${s.items.map((i) => `<span>${esc(i)}</span>`).join("")}</div>
    </div>`).join("");
}

/* ---------- scroll reveal ---------- */
function initReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("in"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (!entry.isIntersecting) return;
      // Slight stagger so grids cascade instead of popping in together.
      setTimeout(() => entry.target.classList.add("in"), i * 70);
      io.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -60px 0px" });
  els.forEach((el) => io.observe(el));
}

/* ---------- nav: shadow on scroll ---------- */
function initNav() {
  const nav = document.getElementById("nav");
  if (!nav) return;

  // Active page is marked server-side at build time, so this only handles
  // the scrolled state. Anchor links (if any) still get scroll-spy below.
  const links = [...document.querySelectorAll('.nav-links a[href^="#"]')];
  const sections = links
    .map((a) => {
      const h = a.getAttribute("href");
      // Guard: only "#id" forms are valid selectors here.
      return h && h.length > 1 ? document.getElementById(h.slice(1)) : null;
    })
    .filter(Boolean);

  const onScroll = () => {
    nav.classList.toggle("scrolled", window.scrollY > 20);
    if (!sections.length) return;
    const y = window.scrollY + 140;
    let current = sections[0];
    for (const s of sections) if (s.offsetTop <= y) current = s;
    links.forEach((a) =>
      a.classList.toggle("active", current && a.getAttribute("href") === "#" + current.id));
  };

  let ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { onScroll(); ticking = false; });
  }, { passive: true });
  onScroll();
}

/* ---------- mobile menu ---------- */
function initMenu() {
  const btn = document.getElementById("menuBtn");
  const menu = document.getElementById("mobileMenu");
  if (!btn || !menu) return;

  const close = ({ refocus = false } = {}) => {
    if (menu.hidden) return;
    menu.hidden = true;
    btn.classList.remove("open");
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-label", "Open menu");
    document.body.style.removeProperty("overflow");
    if (refocus) btn.focus();
  };
  btn.addEventListener("click", () => {
    const open = menu.hidden;
    menu.hidden = !open;
    btn.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", String(open));
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    // Stop the page scrolling behind the overlay while it is open.
    if (open) {
      document.body.style.overflow = "hidden";
      menu.querySelector("a")?.focus();
    } else {
      document.body.style.removeProperty("overflow");
    }
  });
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => close()));
  // Escape returns focus to the trigger, so keyboard users aren't stranded.
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") close({ refocus: true }); });
  // A resize past the desktop breakpoint would otherwise leave scroll locked.
  window.addEventListener("resize", () => { if (window.innerWidth > 1000) close(); }, { passive: true });
  document.addEventListener("click", (e) => {
    if (!menu.hidden && !menu.contains(e.target) && !btn.contains(e.target)) close();
  });
}

/* ---------- theme ---------- */
function initTheme() {
  const root = document.documentElement;
  const btn = document.getElementById("themeToggle");
  let stored = null;
  try { stored = localStorage.getItem("theme"); } catch (_) { /* storage blocked */ }

  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  root.setAttribute("data-theme", stored || (prefersDark ? "dark" : "light"));

  btn?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (_) { /* ignore */ }
  });
}

/* ---------- local clock (hero card) ---------- */
function initClock() {
  const el = document.getElementById("clock");
  if (!el) return;
  const tick = () => {
    // Always show Kharagpur time, whatever timezone the visitor is in.
    el.textContent = new Date().toLocaleTimeString("en-US", {
      hour: "numeric", minute: "2-digit", hour12: true, timeZone: "Asia/Kolkata"
    }).toLowerCase();
  };
  tick();
  setInterval(tick, 10000);
}

/* ---------- dotted globe (hero card) ----------
   Points are distributed on a sphere with a Fibonacci lattice, projected to
   2D each frame. Dots on the far side are dropped, and brightness falls off
   toward the limb so the sphere reads as lit from the upper left.            */
function initGlobe() {
  const canvas = document.getElementById("globe");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Dots inherit the hero's foreground token so they track the active theme.
  const dotColor = () =>
    getComputedStyle(canvas).getPropertyValue("--on-feature").trim() || "#fff";
  let ink = dotColor();
  const N = 1600;                 // lattice points
  const GOLDEN = Math.PI * (3 - Math.sqrt(5));

  // Precompute the unit-sphere lattice once.
  const pts = [];
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const th = GOLDEN * i;
    pts.push([Math.cos(th) * r, y, Math.sin(th) * r]);
  }

  let size = 0, dpr = 1;
  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    // clientWidth can read 0 before layout settles; fall back to the CSS size.
    size = canvas.clientWidth || canvas.offsetWidth || 440;
    canvas.width = canvas.height = Math.round(size * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener("resize", () => { resize(); draw(); }, { passive: true });

  // Tilt the axis slightly so the rotation reads as a globe, not a disc.
  const TILT = -0.42;
  const cosT = Math.cos(TILT), sinT = Math.sin(TILT);

  let phi = 0;
  const draw = () => {
    const R = size * 0.38;
    const cx = size * 0.5, cy = size * 0.5;
    ctx.clearRect(0, 0, size, size);

    const cosP = Math.cos(phi), sinP = Math.sin(phi);
    for (let i = 0; i < N; i++) {
      const [x0, y0, z0] = pts[i];
      // Spin about Y, then tilt about X.
      const x1 = x0 * cosP + z0 * sinP;
      const z1 = -x0 * sinP + z0 * cosP;
      const y2 = y0 * cosT - z1 * sinT;
      const z2 = y0 * sinT + z1 * cosT;
      if (z2 < 0) continue;                    // hidden hemisphere

      // Fade toward the limb, brightest near the centre-left light.
      const light = Math.max(0, z2 * 0.85 + (-x1) * 0.15);
      const a = 0.12 + light * 0.68;
      const rad = 0.7 + z2 * 0.9;
      ctx.globalAlpha = a;
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(cx + x1 * R, cy + y2 * R, rad, 0, 6.283185);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  };

  draw();
  // The theme toggle flips an attribute on <html>; repaint with the new ink.
  new MutationObserver(() => { ink = dotColor(); draw(); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  if (reduced) return;             // static globe when motion is reduced

  let raf = 0;
  const loop = () => { phi += 0.0016; draw(); raf = requestAnimationFrame(loop); };
  loop();

  // Stop burning frames when the tab is hidden.
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { cancelAnimationFrame(raf); raf = 0; }
    else if (!raf) loop();
  });
}

/* ---------- init ---------- */
document.addEventListener("DOMContentLoaded", () => {
  // Each step is independent; one failure shouldn't take down the others.
  const steps = [initTheme, renderProjects, renderSkills, initReveal, initNav, initMenu, initClock, initGlobe];
  for (const step of steps) {
    try { step(); } catch (err) { console.error(step.name + " failed:", err); }
  }
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});
