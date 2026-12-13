const PROFILE = {
  email: "aravkataria2009@gmail.com",          
  linkedin: "https://www.linkedin.com/in/arav-kataria-59512b423/", 
  github: "https://github.com/Aravkataria",
  scholar: "https://scholar.google.com/citations?user=YB6aRRAAAAAJ&hl=en",
};

const PROJECTS = [
  {
    id: "vajra",
    name: "VAJRA",
    description:
      "Evidence-driven autonomous cyber-reasoning and software repair system with a 3-tier independent AI model architecture, multithreaded Rust core engine, and a 7-stage formal SMT verification matrix.",
    tags: ["Rust", "Python", "Rayon", "SMT Solver", "Cybersecurity", "AI Reasoning"],
    url: "https://github.com/Aravkataria/VAJRA",
    demo: "https://Aravkataria.github.io/VAJRA/",
    status: "open-source",
    statusLabel: "Open Source / Research",
    siteVisitors: "1,200+",
    featured: true,

    what:
      "VAJRA is an evidence-driven cyber-reasoning and software-repair platform that automates the complete vulnerability remediation lifecycle: static AST analysis, risk scoring, causal intent retrieval, minimal patch synthesis, and independent formal verification.",

    why:
      "Built on the core thesis that an AI model should never grade its own homework. Specialized analyzers produce concrete evidence, reasoning models synthesize minimal patches, and an independent formal SMT solver rigorously proves correctness before any patch is committed.",

    how: [
      "Discovery: Static AST + multithreaded Rust (Rayon) scanner",
      "Confirmation: Tier-1 Security Analyst Model",
      "Risk Score & Blast Radius prioritization engine",
      "Retrieval: Causal intent & learned memory (.vajra/knowledge_graph.json)",
      "Patch Synthesis: Deterministic Fast Path vs Tier-2 Reasoning Model",
      "Verification: Tier-3 Adversarial 7-Stage Proof Matrix + SMT solver",
      "Execution: Atomic patch application + cryptographic repair assurance record",
    ],

    contribution: [
      "Architected the 3-tier independent AI cyber-reasoning engine",
      "Built the native multithreaded Rust core engine (vajra-core) using Rayon",
      "Designed the 7-stage formal verification matrix with SMT constraint solving",
      "Implemented the universal multi-language Code Property Graph (CPG) engine",
      "Developed both the 100% serverless web client and native desktop application",
      "Created the patch minimality and cyclomatic delta evaluator",
    ],

    results:
      "Delivered a production-ready cyber reasoning system supporting macOS, Windows, and Linux with a 100% test pass rate across 46 unit test suites, sub-second vulnerability confirmation, and formally verifiable cryptographic assurance records.",
  },
  {
    id: "arch-ai-tex",
    name: "Arch-Ai-Tex",
    description:
      "AI-powered floor-plan generation system combining GAN-based image generation, Random Forest layout optimization, semantic segmentation, and real-time physical-room measurement through Arduino + ESP32 sensors.",
    tags: ["Python", "PyTorch", "GAN", "Random Forest", "ESP32"],
    url: "https://github.com/Aravkataria/Arch-Ai-Tex",
    demo: "https://aravkataria.github.io/Arch-Ai-Tex/",
    status: "open-source",
    statusLabel: "Open Source",
    siteVisitors: "500+",

    what:
      "Arch-Ai-Tex explores an end-to-end pipeline for automatically generating and analyzing architectural floor plans. The system combines a GAN for floor-plan generation, a Random Forest-based layout optimizer with heuristic constraints, and a segmentation pipeline for identifying walls and structural regions. It also includes a real-time measurement system that uses Arduino Mega and ESP32-connected sensors to capture physical room dimensions.",

    why:
      "Built to investigate how generative AI can be combined with classical machine learning, computer vision, geometric constraints, and physical sensor data to solve a real-world spatial design problem.",

    how: [
      "User-defined area, room count, and plot constraints",
      "GAN — floor-plan image generation",
      "Random Forest + heuristic optimization — room layout",
      "Segmentation model — structural / wall regions",
      "Arduino Mega + ESP32 — physical measurements",
      "Ultrasonic, PIR, and IR sensors",
      "Streamlit — interactive interface",
    ],

    contribution: [
      "Designed and implemented the multi-model floor-plan generation pipeline",
      "Trained and integrated the GAN-based floor-plan generator",
      "Built the Random Forest-based room-layout optimization system",
      "Added heuristic constraints for more structured layouts",
      "Implemented the floor-plan segmentation workflow",
      "Built the Arduino Mega + ESP32 sensor integration",
      "Integrated ultrasonic, PIR, and IR measurements into the workflow",
      "Built the Streamlit interface for interacting with the models",
    ],

    results:
      "The system generates 256×256 floor-plan outputs, provides an optimized layout-generation mode, and supports real-time physical-room measurement through connected sensors. The project demonstrates an end-to-end combination of generative AI, classical ML, computer vision, and embedded hardware.",
  },

  {
    id: "lumidesk",
    name: "LumiDesk",
    description:
      "A physical desktop media display built with ESP32 and OLED that reads Windows' system-wide media sessions instead of relying on a streaming-service API. Supports music information, synced lyrics, progress, notifications, weather, time, volume control, and a standalone desktop launcher.",
    tags: ["ESP32", "C++", "Python", "FastAPI", "Windows API"],
    url: "https://github.com/Aravkataria/LumiDesk",
    status: "open-source",
    statusLabel: "Open Source",
    siteVisitors: "200+",

    what:
      "LumiDesk turns an ESP32 and OLED into a dedicated physical display for whatever is playing on a Windows computer. It reads Windows' Global System Media Transport Controls, allowing it to work across Spotify, YouTube, browser tabs, and other applications that expose playback information to Windows. A local FastAPI backend handles media data, lyrics, weather, and communication with the ESP32.",

    why:
      "Built to create a service-independent physical now-playing display without depending on Spotify OAuth, client IDs, rate limits, or any single streaming platform. The project also explores embedded UI design, local networking, Windows APIs, and modular firmware architecture.",

    how: [
      "Windows Global System Media Transport Controls",
      "Python media-session service",
      "FastAPI local backend",
      "LRCLIB synced lyrics",
      "Local Wi-Fi communication",
      "ESP32 firmware",
      "1.3″ SH1106 128×64 OLED",
      "Desktop launcher / system tray application",
      "API-key authentication",
    ],

    contribution: [
      "Built the Windows media-session integration",
      "Developed the FastAPI backend and media-service layer",
      "Implemented synced lyric fetching, parsing, caching, and playback synchronization",
      "Designed the modular ESP32 firmware architecture",
      "Implemented DisplayManager, ScreenManager, AnimationManager, MarqueeManager, NotificationManager, ClockManager, WeatherManager, and IdleManager",
      "Implemented animated progress tracking and marquee scrolling",
      "Built the idle clock + weather interface",
      "Added track-change notifications",
      "Implemented physical system-volume control",
      "Built the LumiDesk desktop launcher with backend startup, configuration, system-tray controls, logging, and packaging",
      "Added API-key authentication between the ESP32 and backend",
    ],

    results:
      "Provides a near-real-time physical media display that works across Windows media applications without service-specific OAuth. The system combines an ESP32 embedded interface, Windows media APIs, a local FastAPI backend, synced lyrics, weather, notifications, volume control, and a standalone desktop launcher.",
  },

  {
    id: "pyramid-compression",
    name: "Pyramid compression",
    description:
      "Image-compression system implemented from the underlying pixel operations using recursive pyramid downsampling, nearest-neighbor or bilinear reconstruction, and PSNR-based quality analysis. Includes both a Python CLI and a fully client-side browser implementation.",
    tags: ["Python", "NumPy", "Pillow", "JavaScript", "Image Processing"],
    url: "https://github.com/Aravkataria/pyramid-compression",
    demo: "https://aravkataria.github.io/pyramid-compression/",
    status: "open-source",
    statusLabel: "Open Source",
    siteVisitors: "350+",

    what:
      "Pyramid Compress explores image compression by repeatedly reducing image resolution through pixel-block averaging and storing the resulting pyramid representation. The compressed representation can then be reconstructed using nearest-neighbor or bilinear interpolation. The project provides both a Python command-line implementation and a browser implementation using JavaScript and Canvas.",

    why:
      "Built to understand image compression at the algorithmic level rather than hiding the process behind an existing codec. The project makes the relationship between compression level, reconstruction method, and visual quality measurable through PSNR.",

    how: [
      "Input image",
      "Recursive pyramid downsampling",
      "Progressive resolution reduction",
      "Compressed pyramid representation",
      "Metadata sidecar for reconstruction",
      "Nearest-neighbor reconstruction",
      "Bilinear reconstruction",
      "PSNR quality analysis",
    ],

    contribution: [
      "Implemented the recursive pyramid-compression algorithm",
      "Built the Python compression and decompression pipeline",
      "Implemented nearest-neighbor reconstruction",
      "Implemented bilinear reconstruction",
      "Added metadata required to reconstruct compressed images",
      "Implemented PSNR-based quality measurement",
      "Built the browser implementation using vanilla JavaScript and Canvas",
      "Created the drag-and-drop web interface",
      "Added client-side compression/decompression and live quality comparison",
      "Designed the system so image data remains local to the user's device",
    ],

    results:
      "Provides a complete compression → reconstruction → quality-analysis pipeline. The Python implementation runs locally, while the browser implementation performs processing entirely client-side with no image uploads. PSNR measurements expose the quality trade-off at different compression levels.",
  },

  {
    id: "gan-loss-landscape",
    featured: false,
    name: "GAN Loss Landscape",
    description:
      "Research tool for visualizing the optimization geometry of a trained GAN by perturbing its parameters along random directions and measuring Generator loss across a configurable parameter-space grid.",
    tags: ["Python", "PyTorch", "Matplotlib", "Deep Learning", "Research"],
    url: "https://github.com/Aravkataria/GAN-loss-landscape-visualization",
    status: "research",
    statusLabel: "Research",
    siteVisitors: "100+",

    what:
      "GAN Loss Landscape probes the parameter space around a trained GAN to visualize how Generator loss changes under controlled perturbations. Two random directions are sampled through the Generator's parameter space, and loss is evaluated across a two-dimensional grid to reconstruct the local optimization landscape.",

    why:
      "Built to study the geometry of GAN optimization rather than looking only at scalar training-loss curves. Visualizing the surrounding parameter space makes the shape, sharpness, flatness, and sensitivity of learned regions directly observable.",

    how: [
      "Pretrained Generator + Discriminator",
      "Two random parameter-space directions",
      "Controlled Generator parameter perturbations",
      "Generator-loss evaluation across a 2D grid",
      "Configurable GRID_STEPS resolution",
      "1D loss-landscape slices",
      "2D contour / heatmap visualization",
      "3D loss-surface visualization",
      "PLY mesh export",
      "Loss + success-rate comparison",
    ],

    contribution: [
      "Implemented parameter-space perturbation along two random directions",
      "Built the loss-evaluation pipeline across a configurable parameter grid",
      "Added adjustable GRID_STEPS for coarse-to-fine landscape analysis",
      "Implemented 2D topographic and heatmap visualizations",
      "Implemented 3D loss-surface visualization",
      "Added 3D PLY mesh generation for external visualization",
      "Implemented 1D parameter-direction slices",
      "Added dual-axis loss and success-rate analysis",
      "Built a workflow for comparing low- and high-resolution landscapes",
    ],

    results:
      "Produces 1D, 2D, and 3D representations of a trained GAN's local optimization landscape, including contour maps, heatmaps, 3D surfaces, and exportable PLY meshes. Higher GRID_STEPS values reveal finer landscape structure at increased computational cost.",
  },
];

const SKILLS = [
  "Python", "JavaScript", "C++", "HTML / CSS",
  "FastAPI", "Streamlit", "PyTorch", "sklearn", "NumPy", "Pillow", "Streamlit",
  "Arduino / ESP32", "Embedded Systems", "Git & GitHub", "IOT", 
];

/* =====================================================================
   Below this line: rendering + background animation.
   No need to edit unless you want to change behavior.
   ===================================================================== */

const RENDERED_PROJECT_FIELDS = new Set([
  "id", "name", "description", "tags", "url", "demo", "docs",
  "status", "statusLabel", "siteVisitors", "featured",
  "what", "why", "how", "contribution", "results",
]);

function validateProjectData() {
  PROJECTS.forEach((p) => {
    Object.keys(p).forEach((key) => {
      if (!RENDERED_PROJECT_FIELDS.has(key)) {
        console.warn(
          `[portfolio] PROJECTS["${p.id}"].${key} is set but nothing renders it. ` +
          `Wire it into renderProjects()/renderProjectDetail() and add "${key}" to RENDERED_PROJECT_FIELDS, ` +
          `or remove it — otherwise it'll just sit in the data doing nothing.`
        );
      }
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  // Each step runs independently — if one throws, it's logged to the
  // console but every other feature (projects, skills, background,
  // nav) still initializes instead of the whole page going dark.
  safeRun("wireProfileLinks", wireProfileLinks);
  safeRun("renderProjects", renderProjects);
  safeRun("renderSkills", renderSkills);
  safeRun("setYear", setYear);
  safeRun("setupDockScrollSpy", setupDockScrollSpy);
  safeRun("setupMessageForm", setupMessageForm);
  safeRun("setupThemeToggle", setupThemeToggle);
  safeRun("setupProjectDetail", setupProjectDetail);
  safeRun("validateProjectData", validateProjectData);

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion) {
    safeRun("initBackground", initBackground);
  }
});

function initBackground() {
  const canvas = document.getElementById("paintCanvas");
  if (!canvas) return;

  let usedFluidSim = false;
  try {
    usedFluidSim = setupFluidBackground(canvas);
  } catch (err) {
    console.error("[portfolio] WebGL fluid background failed, falling back to canvas:", err);
    usedFluidSim = false;
  }

  if (!usedFluidSim) {
    setupPaintCanvas(canvas);
  }
}

function safeRun(label, fn) {
  try {
    fn();
  } catch (err) {
    console.error(`[portfolio] ${label} failed:`, err);
  }
}

function wireProfileLinks() {
  const linkedinEls = [document.getElementById("linkedinLink"), document.getElementById("contactLinkedin")];
  linkedinEls.forEach((el) => {
    if (!el) return;
    el.href = PROFILE.linkedin;
  });

  const emailEls = [document.getElementById("emailLink"), document.getElementById("contactEmail")];
  emailEls.forEach((el) => {
    if (!el) return;
    el.href = `mailto:${PROFILE.email}`;
  });
  const emailValue = document.querySelector("#contactEmail .contact-card-value");
  if (emailValue) emailValue.textContent = PROFILE.email;

  const linkedinValue = document.querySelector("#contactLinkedin .contact-card-value");
  if (linkedinValue) {
    linkedinValue.textContent = PROFILE.linkedin.replace(/^https?:\/\//, "");
  }

  const githubEls = [document.getElementById("ctaGithub")];
  githubEls.forEach((el) => {
    if (!el) return;
    el.href = PROFILE.github;
  });

  const scholarEls = [
    document.getElementById("scholarLink"),
    document.getElementById("contactScholar"),
    document.getElementById("researchScholarBtn"),
  ];
  scholarEls.forEach((el) => {
    if (!el || !PROFILE.scholar) return;
    el.href = PROFILE.scholar;
  });
}

function renderProjects() {
  const allGrid = document.getElementById("allProjectsGrid");
  const homeGrid = document.getElementById("projectGrid");
  const grid = allGrid || homeGrid;

  if (!grid) return;

  const isDedicatedProjectsPage = !!allGrid;
  const isHome = !isDedicatedProjectsPage;

  // On homepage: show only featured major projects.
  // On projects page: show all projects.
  const listToRender = isHome
    ? PROJECTS.filter((p) => p.featured !== false)
    : PROJECTS;

  const basePath = isHome ? "projects/" : "";

  grid.innerHTML = listToRender.map(
    (p) => `
    <article class="project-card" data-project-id="${p.id}" tabindex="0" role="link" aria-label="View case study for ${escapeHtml(p.name)}" style="cursor: pointer;">
      <div class="project-card-top">
        <h3>${escapeHtml(p.name)}</h3>
        <a class="project-card-link" href="${p.url}" target="_blank" rel="noopener" aria-label="Open ${escapeHtml(p.name)} on GitHub" data-pd-stop>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M7 17L17 7M17 7H9M17 7V15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </a>
      </div>
      <p>${escapeHtml(p.description)}</p>
      <div class="project-card-meta">
        <div class="project-card-meta-info">
          <span class="project-status" data-status="${p.status}">
            <span class="project-status-dot"></span>${escapeHtml(p.statusLabel)}
          </span>
          ${p.siteVisitors ? `<span class="project-visitors">${escapeHtml(p.siteVisitors)} visitors</span>` : ""}
        </div>
        ${
          p.demo
            ? `<a class="project-demo-btn" href="${p.demo}" target="_blank" rel="noopener" aria-label="Open live demo of ${escapeHtml(p.name)}" data-pd-stop>
                Try Demo
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none"><path d="M7 17L17 7M17 7H9M17 7V15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
              </a>`
            : ""
        }
      </div>
      <div class="project-tags">
        ${p.tags.map((t) => `<span>${escapeHtml(t)}</span>`).join("")}
      </div>
      <div class="project-card-actions">
        <a class="project-cs-link" href="${basePath}${p.id}.html" data-pd-stop>
          Read full case study &rarr;
        </a>
      </div>
    </article>
  `
  ).join("");
}

function renderSkills() {
  const cloud = document.getElementById("skillsCloud");
  if (!cloud) return;
  cloud.innerHTML = SKILLS.map((s) => `<span class="skill-pill">${escapeHtml(s)}</span>`).join("");
}

function setYear() {
  const el = document.getElementById("year");
  if (el) el.textContent = new Date().getFullYear();
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

/* ---------------------------------------------------------------------
   Project detail overlay
   Clicking a project card's body (not the GitHub icon or Try Demo
   button — those keep navigating directly) opens a full case-study
   view built from the PROJECTS data above. One overlay in the DOM,
   reused for every project; content is injected on open.
--------------------------------------------------------------------- */
function setupProjectDetail() {
  const grids = [
    document.getElementById("allProjectsGrid"),
    document.getElementById("projectGrid"),
    document.getElementById("researchGrid"),
  ].filter(Boolean);

  if (grids.length === 0) return;

  function navigateToCard(card) {
    if (!card) return;
    if (card.dataset.href) {
      window.location.href = card.dataset.href;
      return;
    }
    if (!card.dataset.projectId) return;
    const isHome = !document.getElementById("allProjectsGrid");
    const basePath = isHome ? "projects/" : "";
    window.location.href = basePath + card.dataset.projectId + ".html";
  }

  grids.forEach((grid) => {
    grid.addEventListener("click", (e) => {
      if (e.target.closest("[data-pd-stop]")) return;
      const card = e.target.closest(".project-card");
      if (!card) return;
      navigateToCard(card);
    });

    grid.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      if (e.target.closest("[data-pd-stop]")) return;
      const card = e.target.closest(".project-card");
      if (!card || e.target !== card) return;
      e.preventDefault();
      navigateToCard(card);
    });
  });
}

function setupMessageForm() {
  const form = document.getElementById("messageForm");
  if (!form) return;

  const status = document.getElementById("messageFormStatus");
  const submitBtn = document.getElementById("messageFormSubmit");
  const nameEl = document.getElementById("msgName");
  const emailEl = document.getElementById("msgEmail");
  const messageEl = document.getElementById("msgMessage");
  const honeyEl = form.querySelector('[name="_honey"]');

  function setStatus(text, state) {
    status.textContent = text;
    if (state) status.setAttribute("data-state", state);
    else status.removeAttribute("data-state");
  }

  function mailtoFallbackLink(name, email, message) {
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const name = nameEl.value.trim();
    const email = emailEl.value.trim();
    const message = messageEl.value.trim();

    // Honeypot: real visitors never fill this in. If it's filled,
    // pretend to succeed without actually sending anything.
    if (honeyEl && honeyEl.value) {
      form.reset();
      setStatus("Message sent — thanks!", "success");
      return;
    }

    submitBtn.disabled = true;
    const originalLabel = submitBtn.querySelector(".btn--send-label").textContent;
    submitBtn.querySelector(".btn--send-label").textContent = "Sending…";
    setStatus("");

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(PROFILE.email)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: `Portfolio message from ${name}`,
        }),
      });

      if (!res.ok) throw new Error(`FormSubmit responded ${res.status}`);

      form.reset();
      setStatus("Message sent — thanks, I'll get back to you.", "success");
    } catch (err) {
      console.error("[portfolio] message form send failed:", err);
      const fallback = mailtoFallbackLink(name, email, message);
      status.innerHTML =
        `Couldn't send automatically. ` +
        `<a href="${fallback}">Click here to email me directly</a> — your message is filled in.`;
      status.setAttribute("data-state", "error");
    } finally {
      submitBtn.disabled = false;
      submitBtn.querySelector(".btn--send-label").textContent = originalLabel;
    }
  });
}

/* ---------------------------------------------------------------------
   Scroll spy for the floating dock nav
--------------------------------------------------------------------- */
function setupDockScrollSpy() {
  const sections = document.querySelectorAll(".section");
  const dockItems = document.querySelectorAll(".dock-item");
  if (!sections.length || !dockItems.length) return;
  if (typeof IntersectionObserver === "undefined") return;

  const map = new Map();
  dockItems.forEach((item) => map.set(item.dataset.section, item));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const item = map.get(entry.target.id);
        if (!item) return;
        if (entry.isIntersecting) {
          dockItems.forEach((d) => d.classList.remove("is-active"));
          item.classList.add("is-active");
        }
      });
    },
    { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
  );

  sections.forEach((s) => observer.observe(s));
}

/* ---------------------------------------------------------------------
   Ink-in-water paint background
   Moving the mouse drops "ink" that blooms outward for ~1.2s then
   lingers and slowly fades over ~10s. Stop moving and everything
   already on screen finishes fading out on its own, back to white.
   The canvas itself is CSS-blurred + multiply-blended (see style.css)
   so overlapping drops mix like real pigment instead of stacking flat.
--------------------------------------------------------------------- */
/* ---------------------------------------------------------------------
   WebGL fluid simulation background
   A real Navier–Stokes fluid solver (advection, pressure projection,
   vorticity confinement) running on the GPU. Moving the mouse injects
   velocity + color ("dye") into the fluid; it naturally swirls, curls,
   and dissipates back to nothing on its own — no hand-timed fade logic
   needed, the physics does it. Dye is stored as "ink absorbed from
   white paper" (see the display shader) so it composites correctly
   against the page's white background without extra blend tricks.

   Returns true if it successfully took over the canvas, false if this
   browser/GPU can't support it — the caller falls back to the canvas
   2D version in that case.
--------------------------------------------------------------------- */
function setupFluidBackground(originalCanvas) {
  const glCanvas = document.createElement("canvas");
  glCanvas.className = "paint-canvas paint-canvas--gl";
  glCanvas.id = originalCanvas.id;
  glCanvas.setAttribute("aria-hidden", "true");

  const gl = glCanvas.getContext("webgl2", {
    alpha: true,
    antialias: false,
    depth: false,
    stencil: false,
    preserveDrawingBuffer: false,
  });
  if (!gl) return false;

  const floatExt = gl.getExtension("EXT_color_buffer_float");
  const halfFloatExt = !floatExt && gl.getExtension("EXT_color_buffer_half_float");
  if (!floatExt && !halfFloatExt) return false;
  const texType = floatExt ? gl.FLOAT : gl.HALF_FLOAT;
  const internalFormat = floatExt ? gl.RGBA32F : gl.RGBA16F; // must match texType or texImage2D is invalid
  const linearExt =
    gl.getExtension("OES_texture_float_linear") || gl.getExtension("OES_texture_half_float_linear");
  const filtering = linearExt ? gl.LINEAR : gl.NEAREST;

  // --- config -----------------------------------------------------------
  const SIM_RESOLUTION = 128;
  const DYE_RESOLUTION = 640;
  const DENSITY_DISSIPATION = 1.05; // dye fade rate — settles to white in a handful of seconds once idle
  const VELOCITY_DISSIPATION = 0.4; // how quickly motion itself settles
  const PRESSURE_DISSIPATION = 0.8;
  const PRESSURE_ITERATIONS = 20;
  const CURL = 22; // swirliness
  const SPLAT_RADIUS = 0.22;
  const SPLAT_FORCE = 4200;
  const MAX_ABSORPTION = 0.62; // tuned balance: vivid color blooms without washing out text
  const DYE_STRENGTH = 0.45; // balanced splat color density
  const MIN_SPLAT_INTERVAL_MS = 40; // floor on how often mouse movement can inject color, even moving fast

  const COLOR_HOLD_MS = 6000;
  const COLOR_TRANSITION_MS = 2200;
  const PALETTE = [
    [168 / 255, 138 / 255, 247 / 255], // violet
    [247 / 255, 150 / 255, 201 / 255], // pink
    [120 / 255, 224 / 255, 181 / 255], // green
    [140 / 255, 180 / 255, 247 / 255], // blue
    [250 / 255, 178 / 255, 130 / 255], // coral
  ];

  // --- shader helpers -----------------------------------------------------
  function compileShader(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      const info = gl.getShaderInfoLog(shader);
      gl.deleteShader(shader);
      throw new Error("Shader compile error: " + info);
    }
    return shader;
  }

  function createProgram(vsSource, fsSource) {
    const vs = compileShader(gl.VERTEX_SHADER, vsSource);
    const fs = compileShader(gl.FRAGMENT_SHADER, fsSource);
    const program = gl.createProgram();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      const info = gl.getProgramInfoLog(program);
      throw new Error("Program link error: " + info);
    }
    const uniforms = {};
    const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < count; i++) {
      const info = gl.getActiveUniform(program, i);
      uniforms[info.name] = gl.getUniformLocation(program, info.name);
    }
    return { program, uniforms };
  }

  const baseVertexShader = `#version 300 es
    precision highp float;
    layout(location = 0) in vec2 aPosition;
    out vec2 vUv;
    out vec2 vL;
    out vec2 vR;
    out vec2 vT;
    out vec2 vB;
    uniform vec2 texelSize;
    void main () {
      vUv = aPosition * 0.5 + 0.5;
      vL = vUv - vec2(texelSize.x, 0.0);
      vR = vUv + vec2(texelSize.x, 0.0);
      vT = vUv + vec2(0.0, texelSize.y);
      vB = vUv - vec2(0.0, texelSize.y);
      gl_Position = vec4(aPosition, 0.0, 1.0);
    }
  `;

  function frag(body) {
    return `#version 300 es
      precision highp float;
      precision highp sampler2D;
      in vec2 vUv;
      in vec2 vL;
      in vec2 vR;
      in vec2 vT;
      in vec2 vB;
      out vec4 fragColor;
      ${body}
    `;
  }

  const splatProgram = createProgram(
    baseVertexShader,
    frag(`
      uniform sampler2D uTarget;
      uniform float aspectRatio;
      uniform vec3 color;
      uniform vec2 point;
      uniform float radius;
      void main () {
        vec2 p = vUv - point;
        p.x *= aspectRatio;
        vec3 splat = exp(-dot(p, p) / radius) * color;
        vec3 base = texture(uTarget, vUv).xyz;
        fragColor = vec4(base + splat, 1.0);
      }
    `)
  );

  // Same as splatProgram, but hard-caps how much color/absorption can
  // accumulate. Used only for dye (never velocity) so fast or repeated
  // mouse movement can tint the background richly but can never push
  // it all the way to black and swallow the text sitting on top of it.
  const splatDyeProgram = createProgram(
    baseVertexShader,
    frag(`
      uniform sampler2D uTarget;
      uniform float aspectRatio;
      uniform vec3 color;
      uniform vec2 point;
      uniform float radius;
      uniform float maxAbsorption;
      void main () {
        vec2 p = vUv - point;
        p.x *= aspectRatio;
        vec3 splat = exp(-dot(p, p) / radius) * color;
        vec3 base = texture(uTarget, vUv).xyz;
        fragColor = vec4(clamp(base + splat, 0.0, maxAbsorption), 1.0);
      }
    `)
  );

  const advectionProgram = createProgram(
    baseVertexShader,
    frag(`
      uniform sampler2D uVelocity;
      uniform sampler2D uSource;
      uniform vec2 texelSize;
      uniform float dt;
      uniform float dissipation;
      void main () {
        vec2 coord = vUv - dt * texture(uVelocity, vUv).xy * texelSize;
        vec4 result = texture(uSource, coord);
        float decay = 1.0 + dissipation * dt;
        fragColor = result / decay;
      }
    `)
  );

  // Same as advectionProgram, but clamps the transported value. Applied
  // only to the dye field each frame so the cap enforced at splat time
  // holds over time too, not just at the instant of a splat.
  const advectionDyeProgram = createProgram(
    baseVertexShader,
    frag(`
      uniform sampler2D uVelocity;
      uniform sampler2D uSource;
      uniform vec2 texelSize;
      uniform float dt;
      uniform float dissipation;
      uniform float maxAbsorption;
      void main () {
        vec2 coord = vUv - dt * texture(uVelocity, vUv).xy * texelSize;
        vec4 result = texture(uSource, coord);
        float decay = 1.0 + dissipation * dt;
        fragColor = vec4(clamp((result / decay).rgb, 0.0, maxAbsorption), 1.0);
      }
    `)
  );

  const divergenceProgram = createProgram(
    baseVertexShader,
    frag(`
      uniform sampler2D uVelocity;
      void main () {
        float L = texture(uVelocity, vL).x;
        float R = texture(uVelocity, vR).x;
        float T = texture(uVelocity, vT).y;
        float B = texture(uVelocity, vB).y;
        vec2 C = texture(uVelocity, vUv).xy;
        if (vL.x < 0.0) { L = -C.x; }
        if (vR.x > 1.0) { R = -C.x; }
        if (vT.y > 1.0) { T = -C.y; }
        if (vB.y < 0.0) { B = -C.y; }
        float div = 0.5 * (R - L + T - B);
        fragColor = vec4(div, 0.0, 0.0, 1.0);
      }
    `)
  );

  const curlProgram = createProgram(
    baseVertexShader,
    frag(`
      uniform sampler2D uVelocity;
      void main () {
        float L = texture(uVelocity, vL).y;
        float R = texture(uVelocity, vR).y;
        float T = texture(uVelocity, vT).x;
        float B = texture(uVelocity, vB).x;
        float vorticity = R - L - T + B;
        fragColor = vec4(0.5 * vorticity, 0.0, 0.0, 1.0);
      }
    `)
  );

  const vorticityProgram = createProgram(
    baseVertexShader,
    frag(`
      uniform sampler2D uVelocity;
      uniform sampler2D uCurl;
      uniform float curl;
      uniform float dt;
      void main () {
        float L = texture(uCurl, vL).x;
        float R = texture(uCurl, vR).x;
        float T = texture(uCurl, vT).x;
        float B = texture(uCurl, vB).x;
        float C = texture(uCurl, vUv).x;
        vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
        force /= length(force) + 0.0001;
        force *= curl * C;
        force.y *= -1.0;
        vec2 vel = texture(uVelocity, vUv).xy;
        fragColor = vec4(vel + force * dt, 0.0, 1.0);
      }
    `)
  );

  const pressureProgram = createProgram(
    baseVertexShader,
    frag(`
      uniform sampler2D uPressure;
      uniform sampler2D uDivergence;
      void main () {
        float L = texture(uPressure, vL).x;
        float R = texture(uPressure, vR).x;
        float T = texture(uPressure, vT).x;
        float B = texture(uPressure, vB).x;
        float divergence = texture(uDivergence, vUv).x;
        float pressure = (L + R + B + T - divergence) * 0.25;
        fragColor = vec4(pressure, 0.0, 0.0, 1.0);
      }
    `)
  );

  const gradientSubtractProgram = createProgram(
    baseVertexShader,
    frag(`
      uniform sampler2D uPressure;
      uniform sampler2D uVelocity;
      void main () {
        float L = texture(uPressure, vL).x;
        float R = texture(uPressure, vR).x;
        float T = texture(uPressure, vT).x;
        float B = texture(uPressure, vB).x;
        vec2 velocity = texture(uVelocity, vUv).xy;
        velocity -= vec2(R - L, T - B);
        fragColor = vec4(velocity, 0.0, 1.0);
      }
    `)
  );

  const clearProgram = createProgram(
    baseVertexShader,
    frag(`
      uniform sampler2D uTexture;
      uniform float value;
      void main () {
        fragColor = value * texture(uTexture, vUv);
      }
    `)
  );

  // White-paper display: the "dye" texture stores light absorbed per
  // channel, so the visible color is simply what's left of white.
  const displayProgram = createProgram(
    baseVertexShader,
    frag(`
      uniform sampler2D uTexture;
      void main () {
        vec3 absorption = texture(uTexture, vUv).rgb;
        vec3 color = clamp(vec3(1.0) - absorption, 0.0, 1.0);
        fragColor = vec4(color, 1.0);
      }
    `)
  );

  // --- fullscreen quad -----------------------------------------------------
  const quadVAO = gl.createVertexArray();
  gl.bindVertexArray(quadVAO);
  const quadBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const elemBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, elemBuffer);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array([0, 1, 2, 2, 1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.bindVertexArray(null);

  function blit(target) {
    if (target == null) {
      gl.viewport(0, 0, glCanvas.width, glCanvas.height);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    } else {
      gl.viewport(0, 0, target.width, target.height);
      gl.bindFramebuffer(gl.FRAMEBUFFER, target.fbo);
    }
    gl.bindVertexArray(quadVAO);
    gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
  }

  // --- framebuffers -----------------------------------------------------
  function createFBO(w, h) {
    gl.activeTexture(gl.TEXTURE0);
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filtering);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filtering);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, internalFormat, w, h, 0, gl.RGBA, texType, null);

    const fbo = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
    const status = gl.checkFramebufferStatus(gl.FRAMEBUFFER);
    if (status !== gl.FRAMEBUFFER_COMPLETE) {
      throw new Error("Incomplete framebuffer: " + status);
    }
    gl.viewport(0, 0, w, h);
    gl.clear(gl.COLOR_BUFFER_BIT);

    return {
      texture,
      fbo,
      width: w,
      height: h,
      attach(id) {
        gl.activeTexture(gl.TEXTURE0 + id);
        gl.bindTexture(gl.TEXTURE_2D, texture);
        return id;
      },
    };
  }

  function createDoubleFBO(w, h) {
    let fbo1 = createFBO(w, h);
    let fbo2 = createFBO(w, h);
    return {
      width: w,
      height: h,
      get read() {
        return fbo1;
      },
      get write() {
        return fbo2;
      },
      swap() {
        const temp = fbo1;
        fbo1 = fbo2;
        fbo2 = temp;
      },
    };
  }

  function getResolution(resolution) {
    const aspect = glCanvas.width / glCanvas.height;
    const aspectInv = aspect < 1 ? 1 / aspect : aspect;
    const min = Math.round(resolution);
    const max = Math.round(resolution * aspectInv);
    return glCanvas.width > glCanvas.height ? { width: max, height: min } : { width: min, height: max };
  }

  let dye, velocity, divergenceFBO, curlFBO, pressure;

  function initFramebuffers() {
    const simRes = getResolution(SIM_RESOLUTION);
    const dyeRes = getResolution(DYE_RESOLUTION);
    dye = createDoubleFBO(dyeRes.width, dyeRes.height);
    velocity = createDoubleFBO(simRes.width, simRes.height);
    divergenceFBO = createFBO(simRes.width, simRes.height);
    curlFBO = createFBO(simRes.width, simRes.height);
    pressure = createDoubleFBO(simRes.width, simRes.height);
  }

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    const w = Math.round(window.innerWidth * dpr);
    const h = Math.round(window.innerHeight * dpr);
    if (glCanvas.width !== w || glCanvas.height !== h) {
      glCanvas.width = w;
      glCanvas.height = h;
      initFramebuffers();
    }
  }

  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  // --- color cycle (shared "one color in charge at a time" behavior) -----
  let colorOrder = shufflePalette();
  let colorCycleStart = performance.now();
  let colorCursor = 0;

  function shufflePalette() {
    const a = PALETTE.map((_, i) => i);
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function lerpColor(c1, c2, t) {
    return [c1[0] + (c2[0] - c1[0]) * t, c1[1] + (c2[1] - c1[1]) * t, c1[2] + (c2[2] - c1[2]) * t];
  }

  function currentDisplayColor(now) {
    const cycleLen = COLOR_HOLD_MS + COLOR_TRANSITION_MS;
    let elapsed = now - colorCycleStart;
    while (elapsed >= cycleLen) {
      colorCycleStart += cycleLen;
      colorCursor = (colorCursor + 1) % colorOrder.length;
      elapsed = now - colorCycleStart;
    }
    const from = PALETTE[colorOrder[colorCursor]];
    const to = PALETTE[colorOrder[(colorCursor + 1) % colorOrder.length]];
    if (elapsed <= COLOR_HOLD_MS) return from;
    return lerpColor(from, to, (elapsed - COLOR_HOLD_MS) / COLOR_TRANSITION_MS);
  }

  // --- splatting -----------------------------------------------------
  function splat(x, y, dx, dy, color) {
    gl.useProgram(splatProgram.program);
    gl.uniform1i(splatProgram.uniforms.uTarget, velocity.read.attach(0));
    gl.uniform1f(splatProgram.uniforms.aspectRatio, glCanvas.width / glCanvas.height);
    gl.uniform2f(splatProgram.uniforms.point, x, y);
    gl.uniform3f(splatProgram.uniforms.color, dx, dy, 0.0);
    gl.uniform1f(splatProgram.uniforms.radius, SPLAT_RADIUS / 100.0);
    blit(velocity.write);
    velocity.swap();

    // dye stores absorption = (white - color) * strength, so displaying
    // it as 1 - absorption later reproduces a tint of the intended
    // pastel color. Clamped so no amount of overlapping/fast movement
    // can push it toward black and swallow the text on top of it.
    gl.useProgram(splatDyeProgram.program);
    gl.uniform1i(splatDyeProgram.uniforms.uTarget, dye.read.attach(0));
    gl.uniform1f(splatDyeProgram.uniforms.aspectRatio, glCanvas.width / glCanvas.height);
    gl.uniform2f(splatDyeProgram.uniforms.point, x, y);
    gl.uniform3f(
      splatDyeProgram.uniforms.color,
      (1.0 - color[0]) * DYE_STRENGTH,
      (1.0 - color[1]) * DYE_STRENGTH,
      (1.0 - color[2]) * DYE_STRENGTH
    );
    gl.uniform1f(splatDyeProgram.uniforms.radius, SPLAT_RADIUS / 100.0);
    gl.uniform1f(splatDyeProgram.uniforms.maxAbsorption, MAX_ABSORPTION);
    blit(dye.write);
    dye.swap();
  }

  let pointer = { x: 0, y: 0, lastX: 0, lastY: 0, moved: false, down: false };
  let lastSplatAt = 0;

  function toSimCoords(clientX, clientY) {
    const rect = glCanvas.getBoundingClientRect();
    return {
      x: (clientX - rect.left) / rect.width,
      y: 1.0 - (clientY - rect.top) / rect.height,
    };
  }

  function onPointerMove(clientX, clientY) {
    const p = toSimCoords(clientX, clientY);
    if (!pointer.down) {
      pointer.lastX = p.x;
      pointer.lastY = p.y;
      pointer.down = true;
      return;
    }
    const dx = (p.x - pointer.lastX) * SPLAT_FORCE;
    const dy = (p.y - pointer.lastY) * SPLAT_FORCE;
    pointer.lastX = p.x;
    pointer.lastY = p.y;
    if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) return;

    // Throttle: without this, fast mouse movement fires a splat on
    // nearly every mousemove event (often 60-100+/sec), which piles up
    // color far faster than intended regardless of any single-splat cap.
    const now = performance.now();
    if (now - lastSplatAt < MIN_SPLAT_INTERVAL_MS) return;
    lastSplatAt = now;

    splat(p.x, p.y, dx, dy, currentDisplayColor(now));
  }

  window.addEventListener(
    "mousemove",
    (e) => onPointerMove(e.clientX, e.clientY),
    { passive: true }
  );
  window.addEventListener(
    "touchmove",
    (e) => {
      const t = e.touches[0];
      if (t) onPointerMove(t.clientX, t.clientY);
    },
    { passive: true }
  );
  window.addEventListener("mouseleave", () => {
    pointer.down = false;
  });

  // --- main loop -----------------------------------------------------
  let lastTime = performance.now();

  function step(dt) {
    gl.disable(gl.BLEND);

    gl.viewport(0, 0, velocity.width, velocity.height);

    gl.useProgram(curlProgram.program);
    gl.uniform2f(curlProgram.uniforms.texelSize, 1.0 / velocity.width, 1.0 / velocity.height);
    gl.uniform1i(curlProgram.uniforms.uVelocity, velocity.read.attach(0));
    blit(curlFBO);

    gl.useProgram(vorticityProgram.program);
    gl.uniform2f(vorticityProgram.uniforms.texelSize, 1.0 / velocity.width, 1.0 / velocity.height);
    gl.uniform1i(vorticityProgram.uniforms.uVelocity, velocity.read.attach(0));
    gl.uniform1i(vorticityProgram.uniforms.uCurl, curlFBO.attach(1));
    gl.uniform1f(vorticityProgram.uniforms.curl, CURL);
    gl.uniform1f(vorticityProgram.uniforms.dt, dt);
    blit(velocity.write);
    velocity.swap();

    gl.useProgram(divergenceProgram.program);
    gl.uniform2f(divergenceProgram.uniforms.texelSize, 1.0 / velocity.width, 1.0 / velocity.height);
    gl.uniform1i(divergenceProgram.uniforms.uVelocity, velocity.read.attach(0));
    blit(divergenceFBO);

    gl.useProgram(clearProgram.program);
    gl.uniform1i(clearProgram.uniforms.uTexture, pressure.read.attach(0));
    gl.uniform1f(clearProgram.uniforms.value, PRESSURE_DISSIPATION);
    blit(pressure.write);
    pressure.swap();

    gl.useProgram(pressureProgram.program);
    gl.uniform2f(pressureProgram.uniforms.texelSize, 1.0 / velocity.width, 1.0 / velocity.height);
    gl.uniform1i(pressureProgram.uniforms.uDivergence, divergenceFBO.attach(0));
    for (let i = 0; i < PRESSURE_ITERATIONS; i++) {
      gl.uniform1i(pressureProgram.uniforms.uPressure, pressure.read.attach(1));
      blit(pressure.write);
      pressure.swap();
    }

    gl.useProgram(gradientSubtractProgram.program);
    gl.uniform2f(gradientSubtractProgram.uniforms.texelSize, 1.0 / velocity.width, 1.0 / velocity.height);
    gl.uniform1i(gradientSubtractProgram.uniforms.uPressure, pressure.read.attach(0));
    gl.uniform1i(gradientSubtractProgram.uniforms.uVelocity, velocity.read.attach(1));
    blit(velocity.write);
    velocity.swap();

    gl.useProgram(advectionProgram.program);
    gl.uniform2f(advectionProgram.uniforms.texelSize, 1.0 / velocity.width, 1.0 / velocity.height);
    gl.uniform1i(advectionProgram.uniforms.uVelocity, velocity.read.attach(0));
    gl.uniform1i(advectionProgram.uniforms.uSource, velocity.read.attach(0));
    gl.uniform1f(advectionProgram.uniforms.dt, dt);
    gl.uniform1f(advectionProgram.uniforms.dissipation, VELOCITY_DISSIPATION);
    blit(velocity.write);
    velocity.swap();

    gl.viewport(0, 0, dye.width, dye.height);
    gl.useProgram(advectionDyeProgram.program);
    gl.uniform2f(advectionDyeProgram.uniforms.texelSize, 1.0 / velocity.width, 1.0 / velocity.height);
    gl.uniform1i(advectionDyeProgram.uniforms.uVelocity, velocity.read.attach(0));
    gl.uniform1i(advectionDyeProgram.uniforms.uSource, dye.read.attach(1));
    gl.uniform1f(advectionDyeProgram.uniforms.dt, dt);
    gl.uniform1f(advectionDyeProgram.uniforms.dissipation, DENSITY_DISSIPATION);
    gl.uniform1f(advectionDyeProgram.uniforms.maxAbsorption, MAX_ABSORPTION);
    blit(dye.write);
    dye.swap();
  }

  function render() {
    gl.useProgram(displayProgram.program);
    gl.uniform1i(displayProgram.uniforms.uTexture, dye.read.attach(0));
    blit(null);
  }

  function frame(now) {
    const dt = Math.min((now - lastTime) / 1000, 1 / 30);
    lastTime = now;
    step(dt);
    render();
    requestAnimationFrame(frame);
  }

  // Everything above ran without throwing, so this browser/GPU can
  // actually do it — commit to swapping the canvas into the page.
  originalCanvas.replaceWith(glCanvas);
  requestAnimationFrame(frame);
  return true;
}

/* ---------------------------------------------------------------------
   Theme toggle (light / dark)
   Only swaps CSS custom properties via the data-theme attribute — no
   other behavior on the page changes. Preference is saved so it
   sticks across visits; the inline snippet in <head> applies it
   before first paint to avoid a flash of the wrong theme.
--------------------------------------------------------------------- */
function setupThemeToggle() {
  const btn = document.getElementById("themeToggle");
  if (!btn) return;

  const root = document.documentElement;
  const CROSSFADE_MS = 850; // slightly longer than the 0.8s CSS transition so it never gets cut off

  function isDark() {
    return root.getAttribute("data-theme") === "dark";
  }

  function apply(dark) {
    if (dark) {
      root.setAttribute("data-theme", "dark");
    } else {
      root.removeAttribute("data-theme");
    }
    btn.setAttribute("aria-pressed", String(dark));
  }

  // Wraps a theme flip so every element crossfades smoothly for one
  // switch, then hands hover/interaction timing straight back to
  // each component's own (faster) transition — nothing else on the
  // page changes speed.
  function applyWithCrossfade(dark) {
    root.classList.add("theme-transitioning");
    apply(dark);
    window.setTimeout(() => {
      root.classList.remove("theme-transitioning");
    }, CROSSFADE_MS);
  }

  // Sync the button's a11y state with whatever the inline <head>
  // script already applied before this ran.
  apply(isDark());

  btn.addEventListener("click", () => {
    const dark = !isDark();
    applyWithCrossfade(dark); // always runs, so the toggle visibly works even if storage is blocked
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch (err) {
      console.error("[portfolio] couldn't save theme preference:", err);
    }
  });

  // If the person never explicitly chose on this site, keep following
  // the OS-level preference live.
  if (window.matchMedia) {
    window
      .matchMedia("(prefers-color-scheme: dark)")
      .addEventListener("change", (e) => {
        let explicit = null;
        try {
          explicit = localStorage.getItem("theme");
        } catch (err) {
          /* storage blocked — just follow the OS preference */
        }
        if (explicit) return; // explicit choice wins
        applyWithCrossfade(e.matches);
      });
  }
}

function setupPaintCanvas(canvasArg) {
  const canvas = canvasArg || document.getElementById("paintCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  const DROP_LIFETIME_MS = 10000; // total time a drop takes to fully vanish
  const SPREAD_MS = 1400; // time to reach full bloom radius
  const MIN_MOVE_DIST = 38; // px the pointer must travel before a new drop spawns
  const MIN_SPAWN_INTERVAL_MS = 130; // floor on how often drops can land, even if flicked fast
  const MAX_ACTIVE_DROPS = 55; // safety cap so a fast flick can't flood the canvas
  const BASE_ALPHA = 0.4; // visible, but still meant to tint rather than cover

  const COLOR_HOLD_MS = 6000; // how long a color stays in charge before shifting
  const COLOR_TRANSITION_MS = 2200; // how long the slow crossfade to the next color takes

  // Soft, not neon — but with enough saturation to actually read against white.
  const PALETTE = [
    [168, 138, 247],  // violet
    [247, 150, 201],  // pink
    [120, 224, 181],  // green
    [140, 180, 247],  // blue
    [250, 178, 130],  // coral
  ];

  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let drops = [];
  let lastX = null, lastY = null, lastSpawnAt = 0;

  // Persistent color cycle: every drop born "now" reads the same slowly
  // shifting color, instead of each drop rolling its own random one.
  let colorOrder = shuffle(PALETTE.map((_, i) => i));
  let colorCycleStart = performance.now();
  let colorCursor = 0;

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function lerpColor(c1, c2, t) {
    return [
      Math.round(c1[0] + (c2[0] - c1[0]) * t),
      Math.round(c1[1] + (c2[1] - c1[1]) * t),
      Math.round(c1[2] + (c2[2] - c1[2]) * t),
    ];
  }

  function currentColor(now) {
    const cycleLen = COLOR_HOLD_MS + COLOR_TRANSITION_MS;
    let elapsed = now - colorCycleStart;
    while (elapsed >= cycleLen) {
      colorCycleStart += cycleLen;
      colorCursor = (colorCursor + 1) % colorOrder.length;
      elapsed = now - colorCycleStart;
    }
    const from = PALETTE[colorOrder[colorCursor]];
    const to = PALETTE[colorOrder[(colorCursor + 1) % colorOrder.length]];
    if (elapsed <= COLOR_HOLD_MS) return from;
    const t = (elapsed - COLOR_HOLD_MS) / COLOR_TRANSITION_MS;
    return lerpColor(from, to, t);
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = "100vw";
    canvas.style.height = "100vh";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener("resize", resize);

  function spawnDrop(x, y) {
    if (drops.length >= MAX_ACTIVE_DROPS) drops.shift();
    const color = currentColor(performance.now());
    const maxRadius = Math.min(window.innerWidth, window.innerHeight) * (0.13 + Math.random() * 0.09);
    const blots = [1, 2].map(() => ({
      dx: (Math.random() - 0.5) * maxRadius * 0.22,
      dy: (Math.random() - 0.5) * maxRadius * 0.22,
      rRatio: 0.82 + Math.random() * 0.22,
    }));
    drops.push({ x, y, color, maxRadius, blots, birth: performance.now() });
  }

  function handleMove(x, y) {
    const now = performance.now();
    if (lastX === null) {
      spawnDrop(x, y);
      lastX = x; lastY = y; lastSpawnAt = now;
      return;
    }
    const dist = Math.hypot(x - lastX, y - lastY);
    if (dist >= MIN_MOVE_DIST && now - lastSpawnAt >= MIN_SPAWN_INTERVAL_MS) {
      spawnDrop(x, y);
      lastX = x; lastY = y; lastSpawnAt = now;
    }
  }

  window.addEventListener(
    "mousemove",
    (e) => handleMove(e.clientX, e.clientY),
    { passive: true }
  );
  window.addEventListener(
    "touchmove",
    (e) => {
      const t = e.touches[0];
      if (t) handleMove(t.clientX, t.clientY);
    },
    { passive: true }
  );

  function easeOutCubic(p) {
    return 1 - Math.pow(1 - p, 3);
  }

  function draw() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    const now = performance.now();

    drops = drops.filter((d) => now - d.birth < DROP_LIFETIME_MS);

    drops.forEach((d) => {
      const age = now - d.birth;
      const spreadP = easeOutCubic(Math.min(age / SPREAD_MS, 1));
      const radius = d.maxRadius * spreadP;
      const fadeP = Math.min(age / DROP_LIFETIME_MS, 1);
      const alpha = BASE_ALPHA * Math.pow(1 - fadeP, 1.6); // lingers, then fades slowly

      if (alpha <= 0.004 || radius <= 0) return;

      const [r, g, b] = d.color;
      d.blots.forEach((blot) => {
        const cx = d.x + blot.dx * spreadP;
        const cy = d.y + blot.dy * spreadP;
        const rad = Math.max(radius * blot.rRatio, 1);
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
        grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${alpha})`);
        grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
      });
    });

    requestAnimationFrame(draw);
  }

  requestAnimationFrame(draw);
}
