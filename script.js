const GITHUB_USERNAME = "franseenalopez";
const EMAIL = "franseenalopez@gmail.com";

const PROJECT_META = {
  francs: {
    image: "assets/projects/francs.jpg",
    category: "PHP · WEB APPLICATION",
    description:
      "Full-stack PHP web application built with structured backend logic, dynamic data handling, and clean user workflows.",
  },
  mentorconnect: {
    image: "assets/projects/mentorconnect.jpg",
    category: "TYPESCRIPT · EDTECH PLATFORM",
    description:
      "Centralized college faculty-student mentorship and progress tracking platform for academic guidance and milestone reviews.",
  },
  "sudoku-solver": {
    image: "assets/projects/sudoku-solver.png",
    category: "JAVASCRIPT · ALGORITHM",
    description:
      "Interactive 9×9 Sudoku puzzle solver powered by backtracking search with instant validation and clean board visualization.",
  },
  "tic-tac-toe": {
    image: "assets/projects/tic-tac-toe.jpg",
    category: "JAVASCRIPT · INTERACTIVE GAME",
    description:
      "Responsive browser-based Tic Tac Toe game featuring turn tracking, win-state detection, and score management.",
  },
  tic_tac_toe: {
    image: "assets/projects/tic-tac-toe.jpg",
    category: "JAVASCRIPT · INTERACTIVE GAME",
    description:
      "Responsive browser-based Tic Tac Toe game featuring turn tracking, win-state detection, and score management.",
  },
};

const FALLBACK_PROJECTS = [
  {
    name: "FRANCS",
    language: "PHP",
    html_url: `https://github.com/${GITHUB_USERNAME}/FRANCS`,
  },
  {
    name: "MentorConnect",
    language: "TypeScript",
    html_url: `https://github.com/${GITHUB_USERNAME}/MentorConnect`,
  },
  {
    name: "sudoku-solver",
    language: "JavaScript",
    html_url: `https://github.com/${GITHUB_USERNAME}/sudoku-solver`,
  },
  {
    name: "Tic_Tac_Toe",
    language: "JavaScript",
    html_url: `https://github.com/${GITHUB_USERNAME}/Tic_Tac_Toe`,
  },
];

// Theme toggle
const root = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");
const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme) {
  root.setAttribute("data-theme", savedTheme);
}

themeToggle?.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  localStorage.setItem("portfolio-theme", next);
});

// Mobile menu
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const navLinks = document.getElementById("nav-links");

mobileMenuBtn?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    mobileMenuBtn?.setAttribute("aria-expanded", "false");
  });
});

// Copy email toast
const copyBtn = document.getElementById("copy-email-btn");
const toast = document.getElementById("toast");

copyBtn?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(EMAIL);
    toast?.classList.add("show");
    setTimeout(() => toast?.classList.remove("show"), 2400);
  } catch {
    window.location.href = `mailto:${EMAIL}`;
  }
});

// Footer year
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Scroll reveal
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

function getProjectMeta(repo) {
  const key = repo.name.toLowerCase().replace(/\s+/g, "-");
  const meta = PROJECT_META[key] || {};
  return {
    image: `https://opengraph.githubassets.com/1/${GITHUB_USERNAME}/${encodeURIComponent(repo.name)}`,
    fallbackImage: meta.image || "assets/projects/francs.jpg",
    category: meta.category || `${(repo.language || "SOFTWARE").toUpperCase()} · ACADEMIC PROJECT`,
    description:
      repo.description ||
      meta.description ||
      "Academic computer science & data analytics project.",
  };
}

const SUDOKU_SAMPLE = [
  5,3,"", "",7,"", "","",2,
  6,"",2, 1,9,5, "","",8,
  "",9,8, "","","", 5,6,"",
  8,"","", "",6,"", "","",3,
  4,"","", 8,"",3, "","",1,
  7,"","", "",2,"", "","",6,
  "",6,"", "","","", 2,8,"",
  "","", "", 4,1,9, "","",5,
  "","", "", "",8,"", "","",9,
];

function buildUiPreview(key, displayName) {
  if (key === "francs") {
    return `
      <div class="ui-preview ui-francs">
        <div class="ui-francs-nav">
          <span>FRANCS</span>
          <div class="ui-francs-links">
            <span>Shop</span><span>About</span><span>Cart</span>
          </div>
        </div>
        <div class="ui-francs-hero">
          <div>
            <h4>Modern E-Commerce Store</h4>
            <p>Laravel · Inertia · Tailwind CSS</p>
          </div>
          <div class="ui-francs-grid">
            <div class="ui-francs-item"><div class="ui-francs-swatch"></div><span>Catalog</span></div>
            <div class="ui-francs-item"><div class="ui-francs-swatch"></div><span>Cart</span></div>
            <div class="ui-francs-item"><div class="ui-francs-swatch"></div><span>Dashboard</span></div>
          </div>
        </div>
      </div>
    `;
  }

  if (key === "mentorconnect") {
    return `
      <div class="ui-preview ui-mentor">
        <div class="ui-mentor-side">
          <div class="ui-mentor-brand">MentorConnect</div>
          <div class="ui-mentor-nav-item active">Dashboard</div>
          <div class="ui-mentor-nav-item">Students</div>
          <div class="ui-mentor-nav-item">Meetings</div>
          <div class="ui-mentor-nav-item">Goals</div>
        </div>
        <div class="ui-mentor-main">
          <div class="ui-mentor-stats">
            <div class="ui-mentor-stat"><small>Students</small><strong>48</strong></div>
            <div class="ui-mentor-stat"><small>Meetings</small><strong>12</strong></div>
            <div class="ui-mentor-stat"><small>Goals</small><strong>92%</strong></div>
          </div>
          <div class="ui-mentor-panel">
            <div class="ui-mentor-panel-title">Mentorship Progress</div>
            <div class="ui-mentor-bars">
              <span style="height:55%"></span>
              <span style="height:78%"></span>
              <span style="height:64%"></span>
              <span style="height:90%"></span>
              <span style="height:72%"></span>
              <span style="height:95%"></span>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  if (key === "sudoku-solver") {
    const cells = SUDOKU_SAMPLE.map((v) => `<div class="ui-sudoku-cell">${v}</div>`).join("");
    return `
      <div class="ui-preview ui-sudoku">
        <div class="ui-sudoku-glass">
          <div class="ui-sudoku-head">
            <span>Sudoku</span>
            <span>00:42</span>
          </div>
          <div class="ui-sudoku-grid">${cells}</div>
          <div class="ui-sudoku-btns">
            <span>New Puzzle</span><span>Solve</span><span>Reset</span>
          </div>
        </div>
      </div>
    `;
  }

  if (key === "tic-tac-toe" || key === "tic_tac_toe") {
    const board = ["X", "O", "X", "", "X", "O", "O", "", "X"]
      .map((c) => `<div class="ui-ttt-cell ${c.toLowerCase()}">${c}</div>`)
      .join("");
    return `
      <div class="ui-preview ui-ttt">
        <div class="ui-ttt-card">
          <div class="ui-ttt-title">TIC TAC TOE</div>
          <div class="ui-ttt-scores">
            <span class="ui-ttt-score x">Player 1 (X): 2</span>
            <span class="ui-ttt-score o">Player 2 (O): 1</span>
          </div>
          <div class="ui-ttt-board">${board}</div>
        </div>
      </div>
    `;
  }

  return `
    <div class="ui-preview ui-francs">
      <div class="ui-francs-hero">
        <h4>${displayName}</h4>
        <p>GitHub Repository</p>
      </div>
    </div>
  `;
}

// Render projects in visual showcase card format
function renderProjects(projects) {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  grid.innerHTML = projects
    .map((repo) => {
      const key = repo.name.toLowerCase().replace(/\s+/g, "-");
      const meta = getProjectMeta(repo);
      const displayName = repo.name.replace(/[-_]/g, " ");
      return `
      <article class="project-card glass-card reveal visible">
        <div class="project-thumb-wrap">
          ${buildUiPreview(key, displayName)}
        </div>
        <div class="project-body">
          <div>
            <span class="project-category">${meta.category}</span>
            <h3 class="project-title">${displayName}</h3>
            <p class="project-desc">${meta.description}</p>
          </div>
          <a
            href="${repo.html_url}"
            target="_blank"
            rel="noopener noreferrer"
            class="project-link"
          >
            View Details →
          </a>
        </div>
      </article>
    `;
    })
    .join("");
}

async function loadGitHubProjects() {
  try {
    const res = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`
    );
    if (!res.ok) throw new Error("GitHub API unavailable");
    const repos = await res.json();
    const publicRepos = Array.isArray(repos)
      ? repos.filter((r) => !r.fork).slice(0, 6)
      : [];

    if (publicRepos.length > 0) {
      renderProjects(publicRepos);
    } else {
      renderProjects(FALLBACK_PROJECTS);
    }
  } catch {
    renderProjects(FALLBACK_PROJECTS);
  }
}

loadGitHubProjects();

// Scroll Velocity Marquee for Skills
function initScrollVelocity() {
  const marquees = Array.from(document.querySelectorAll(".velocity-marquee"));
  if (!marquees.length) return;

  const tracks = marquees.map((el) => {
    const track = el.querySelector(".velocity-track");
    const baseHTML = track.innerHTML;
    track.innerHTML = baseHTML + baseHTML + baseHTML;
    const baseDir = Number(el.dataset.direction) || -1;
    let offset = 0;
    let hovered = false;

    el.addEventListener("mouseenter", () => (hovered = true));
    el.addEventListener("mouseleave", () => (hovered = false));

    return { track, baseDir, offset, hovered: () => hovered };
  });

  let lastScrollY = window.scrollY;
  let scrollVelocity = 0;
  let smoothVelocity = 0;
  let lastTime = performance.now();

  window.addEventListener(
    "scroll",
    () => {
      const nowY = window.scrollY;
      const delta = nowY - lastScrollY;
      lastScrollY = nowY;
      scrollVelocity = Math.max(-45, Math.min(45, delta * 0.45));
    },
    { passive: true }
  );

  function tick(now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    smoothVelocity += (scrollVelocity - smoothVelocity) * 0.12;
    scrollVelocity *= 0.9;

    tracks.forEach((item) => {
      const halfWidth = item.track.scrollWidth / 3;
      if (!halfWidth) return;

      const baseSpeed = 55; // px/sec
      const speedMultiplier = item.hovered() ? 0.35 : 1;
      const velocityBoost = smoothVelocity * 16;
      const move = (item.baseDir * baseSpeed * speedMultiplier + item.baseDir * velocityBoost) * dt;

      item.offset += move;
      if (item.offset <= -halfWidth) item.offset += halfWidth;
      if (item.offset >= 0) item.offset -= halfWidth;

      item.track.style.transform = `translate3d(${item.offset}px, 0, 0)`;
    });

    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

initScrollVelocity();

// Pixel Transition Trait Cards (auto-animating + click to toggle)
function initPixelCards() {
  const cards = Array.from(document.querySelectorAll(".pixel-card"));
  if (!cards.length) return;

  const toggles = cards.map((card) => {
    const overlay = card.querySelector(".pixel-overlay");
    if (!overlay) return () => {};

    const total = 32; // 8x4 grid
    const cells = [];
    for (let i = 0; i < total; i++) {
      const cell = document.createElement("span");
      cell.className = "pixel-cell";
      overlay.appendChild(cell);
      cells.push(cell);
    }

    let animating = false;
    function trigger() {
      if (animating) return;
      animating = true;

      const order = [...cells].sort(() => Math.random() - 0.5);
      order.forEach((cell, idx) => {
        setTimeout(() => cell.classList.add("active"), idx * 10);
      });

      setTimeout(() => {
        const isRevealed = card.classList.toggle("revealed");
        card.setAttribute("aria-pressed", String(isRevealed));
      }, 220);

      setTimeout(() => {
        order.forEach((cell, idx) => {
          setTimeout(() => cell.classList.remove("active"), idx * 10);
        });
      }, 260);

      setTimeout(() => {
        animating = false;
      }, 620);
    }

    card.addEventListener("click", trigger);
    return trigger;
  });

  const grid = document.querySelector(".pixel-cards-grid");
  if (!grid) return;

  let isVisible = false;
  let hasPlayedInitial = false;

  const io = new IntersectionObserver(
    (entries) => {
      isVisible = entries.some((e) => e.isIntersecting);
      if (isVisible && !hasPlayedInitial) {
        hasPlayedInitial = true;
        toggles.forEach((fn, idx) => {
          setTimeout(fn, 250 + idx * 450);
        });
      }
    },
    { threshold: 0.25 }
  );
  io.observe(grid);

  setInterval(() => {
    if (!isVisible || grid.matches(":hover")) return;
    toggles.forEach((fn, idx) => {
      setTimeout(fn, idx * 350);
    });
  }, 5200);
}

initPixelCards();

// GradientText (ported from React Bits)
function initGradientText() {
  const root = document.getElementById("hero-gradient-text");
  if (!root) return;

  const heroCard = root.closest(".hero-card") || root;
  const TAU = Math.PI * 2;
  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

  const s = {
    colors: ["#0f2a3d", "#1c4959", "#138487", "#0f2a3d"],
    speed: 8,
    variant: "flow",
    angle: 90,
    scale: 3,
    followPointer: true,
  };

  const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
  const state = { time: 0, inside: false, visible: true, x: 0.5, y: 0.5, px: 0.5, py: 0.5, vx: 0, vy: 0, pull: 0 };
  let raf = 0;
  let last = 0;

  function paint() {
    const list = s.colors;
    const cycle = state.time / s.speed;
    const blobs = list.map((color, i) => {
      const spin = cycle * TAU;
      const rate = 0.55 + ((i * 0.618) % 1) * 0.5;
      let x = 50 + 44 * Math.sin(spin * rate + i * 2.1);
      let y = 50 + 40 * Math.sin(spin * (rate * 0.83 + 0.21) + i * 1.3);
      if (i === 0) {
        x += (state.px * 100 - x) * state.pull;
        y += (state.py * 100 - y) * state.pull;
      }
      return `radial-gradient(ellipse ${(22 + 12 * s.scale).toFixed(1)}% ${(60 + 30 * s.scale).toFixed(1)}% at ${x.toFixed(2)}% ${y.toFixed(2)}%, ${color} 0%, transparent 100%)`;
    });
    const image = `${blobs.join(", ")}, linear-gradient(${s.angle}deg, ${list.join(", ")})`;
    root.style.setProperty("--gt-gradient", image);
  }

  function tick(now) {
    raf = 0;
    const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
    last = now;
    if (!reduce) state.time += dt;

    const target = s.followPointer && state.inside ? 1 : 0;
    state.pull += (target - state.pull) * (1 - Math.exp(-dt * 6));
    const stiffness = 160;
    state.vx += ((state.x - state.px) * stiffness - state.vx * 2 * Math.sqrt(stiffness)) * dt;
    state.vy += ((state.y - state.py) * stiffness - state.vy * 2 * Math.sqrt(stiffness)) * dt;
    state.px += state.vx * dt;
    state.py += state.vy * dt;

    paint();
    if (state.visible && !reduce) raf = requestAnimationFrame(tick);
  }

  function wake() {
    if (raf) return;
    last = performance.now();
    raf = requestAnimationFrame(tick);
  }

  function locate(e) {
    const rect = root.getBoundingClientRect();
    state.x = clamp((e.clientX - rect.left) / (rect.width || 1), 0, 1);
    state.y = clamp((e.clientY - rect.top) / (rect.height || 1), 0, 1);
  }

  heroCard.addEventListener("pointerenter", (e) => {
    locate(e);
    if (!state.inside) {
      state.px = state.x;
      state.py = state.y;
    }
    state.inside = true;
    wake();
  });

  heroCard.addEventListener("pointermove", (e) => {
    locate(e);
    wake();
  });

  heroCard.addEventListener("pointerleave", () => {
    state.inside = false;
    wake();
  });

  new IntersectionObserver((entries) => {
    state.visible = entries.some((e) => e.isIntersecting);
    if (state.visible) wake();
  }).observe(root);

  paint();
  wake();
}

initGradientText();

// Hero Card Interactive Color Splashes
function initHeroSplash() {
  const canvas = document.getElementById("hero-splash-canvas");
  if (!canvas) return;
  const heroCard = canvas.closest(".hero-card");
  if (!heroCard) return;

  const ctx = canvas.getContext("2d");
  const palette = [
    [19, 132, 135],  // #138487 Teal
    [238, 185, 110], // #EEB96E Amber
    [28, 73, 89],    // #1C4959 Slate Teal
    [15, 42, 61],    // #0F2A3D Navy
  ];

  let w = 0;
  let h = 0;
  const drops = [];
  const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = heroCard.clientWidth;
    h = heroCard.clientHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function spawnSplash(x, y, burst = 1, big = false) {
    const color = palette[Math.floor(Math.random() * palette.length)];
    for (let i = 0; i < burst; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = (big ? 2.8 : 1.2) * (0.4 + Math.random() * 0.9);
      drops.push({
        x: x + (Math.random() - 0.5) * 18,
        y: y + (Math.random() - 0.5) * 18,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        r: (big ? 28 : 16) + Math.random() * (big ? 46 : 26),
        maxR: (big ? 140 : 88) + Math.random() * 65,
        alpha: big ? 0.34 : 0.24,
        decay: big ? 0.0045 : 0.0055,
        color,
      });
    }
    if (drops.length > 90) drops.splice(0, drops.length - 90);
  }

  let lastMove = 0;
  heroCard.addEventListener("pointermove", (e) => {
    if (reduceMotion) return;
    const now = performance.now();
    if (now - lastMove < 28) return;
    lastMove = now;
    const rect = heroCard.getBoundingClientRect();
    spawnSplash(e.clientX - rect.left, e.clientY - rect.top, 2, false);
  });

  heroCard.addEventListener("click", (e) => {
    if (reduceMotion) return;
    const rect = heroCard.getBoundingClientRect();
    spawnSplash(e.clientX - rect.left, e.clientY - rect.top, 6, true);
  });

  function render() {
    ctx.clearRect(0, 0, w, h);
    for (let i = drops.length - 1; i >= 0; i--) {
      const d = drops[i];
      d.x += d.vx;
      d.y += d.vy;
      d.vx *= 0.96;
      d.vy *= 0.96;
      d.r += (d.maxR - d.r) * 0.045;
      d.alpha -= d.decay;

      if (d.alpha <= 0.004) {
        drops.splice(i, 1);
        continue;
      }

      const grad = ctx.createRadialGradient(d.x, d.y, 0, d.x, d.y, d.r);
      const [r, g, b] = d.color;
      grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${d.alpha.toFixed(3)})`);
      grad.addColorStop(0.55, `rgba(${r}, ${g}, ${b}, ${(d.alpha * 0.45).toFixed(3)})`);
      grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(render);
  }

  new ResizeObserver(resize).observe(heroCard);
  resize();

  if (!reduceMotion) {
    setTimeout(() => spawnSplash(w * 0.25, h * 0.45, 4, true), 300);
    setTimeout(() => spawnSplash(w * 0.75, h * 0.55, 4, true), 650);
    setInterval(() => {
      if (document.visibilityState === "visible" && drops.length < 18) {
        spawnSplash(w * (0.15 + Math.random() * 0.7), h * (0.2 + Math.random() * 0.65), 2, true);
      }
    }, 2400);
  }

  requestAnimationFrame(render);
}

initHeroSplash();
