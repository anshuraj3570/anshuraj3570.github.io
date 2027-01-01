/* ==========================================================================
   PORTFOLIO CONFIGURATION — EDIT YOUR LIVE LINKS HERE
   Replace "#" values with your real GitHub, LinkedIn, and repository URLs.
   ========================================================================== */
const PORTFOLIO_CONFIG = {
  name: "Anshu Raj",
  email: "anshuraj3570@gmail.com",
  phone: "+91-7461854374",
  links: {
    github: "https://github.com/anshuraj3570",
    linkedin: "", // e.g. "https://www.linkedin.com/in/your-profile"
  },
  projectRepos: {
    cardioai: "", // e.g. "https://github.com/anshuraj3570/cardioai"
    houseprice: "https://github.com/anshuraj3570/HomeValue-AI",
    fakenews: "https://github.com/anshuraj3570/Fake-News-Detection",
  },
};

/* ==========================================================================
   DATA: PROJECTS & INTERACTIVE ML WORKFLOW
   (All details sourced strictly from Anshu Raj's resume.)
   ========================================================================== */
const PROJECTS = {
  cardioai: {
    category: "01 · SUPERVISED CLASSIFICATION",
    title: "CardioAI — Heart Disease Prediction",
    summary:
      "A machine-learning classification project focused on predicting heart disease from health-related input data, following the end-to-end supervised-learning workflow in Python.",
    highlights: [
      "Built a machine-learning classification project focused on predicting heart disease from health-related input data.",
      "Applied the supervised-learning workflow, using scikit-learn for model development and evaluation.",
    ],
    pipeline: [
      { title: "01. Health Input Data", desc: "Structured clinical and health-related features prepared for supervised learning." },
      { title: "02. Preprocessing", desc: "Data cleaning, feature preparation, and train/test splitting prior to modeling." },
      { title: "03. Model Training", desc: "Supervised classification model development using Python and scikit-learn." },
      { title: "04. Evaluation", desc: "Evaluating classification behavior and prediction quality across test samples." },
    ],
    tags: ["Python", "Scikit-learn", "Classification", "Healthcare ML", "Model Evaluation"],
  },
  houseprice: {
    category: "02 · SUPERVISED REGRESSION",
    title: "House Price Prediction",
    summary:
      "A supervised regression project in Python to estimate house prices from structured tabular data, emphasizing clean data preparation, feature handling, and scikit-learn evaluation.",
    highlights: [
      "Developed a supervised regression project in Python to estimate house prices from structured data.",
      "Worked with data preparation and feature handling, and explored regression-model training and evaluation using scikit-learn.",
    ],
    pipeline: [
      { title: "01. Structured Data", desc: "Tabular housing attributes loaded and explored for patterns and distributions." },
      { title: "02. Feature Handling", desc: "Preparing and handling input features to improve regression readiness." },
      { title: "03. Regression Training", desc: "Training supervised regression models in Python with scikit-learn." },
      { title: "04. Evaluation", desc: "Assessing predicted price estimates against held-out target values." },
    ],
    tags: ["Python", "Scikit-learn", "Regression", "Data Preparation", "Feature Handling"],
  },
  fakenews: {
    category: "03 · NLP & TEXT CLASSIFICATION",
    title: "Fake News Detection",
    summary:
      "A text classification project designed to identify whether a news article is fake or real by combining natural language processing (NLP) with supervised machine learning in Python.",
    highlights: [
      "Built a text classification project to identify whether a news article is fake or real.",
      "Applied natural language processing (NLP) and supervised machine learning to news text using Python.",
    ],
    pipeline: [
      { title: "01. Raw News Text", desc: "Labeled news article text gathered for binary classification (real vs. fake)." },
      { title: "02. NLP Processing", desc: "Transforming unstructured text into structured representations suitable for ML." },
      { title: "03. Classifier Training", desc: "Applying supervised machine learning models in Python to learn text signals." },
      { title: "04. Prediction", desc: "Classifying unseen articles as fake or real and evaluating performance." },
    ],
    tags: ["Python", "NLP", "Text Classification", "Supervised ML"],
  },
};

const WORKFLOW_STAGES = [
  {
    title: "Data Collection & Understanding",
    desc: "Sourcing structured datasets or text corpora and defining the exact prediction problem before writing model code.",
    tools: ["SQL (MySQL)", "SQLite", "Excel", "Data Collection Techniques"],
  },
  {
    title: "Cleaning, Preprocessing & EDA",
    desc: "Inspecting distributions, handling missing or inconsistent values, preparing features, and visualizing relationships to understand the signal.",
    tools: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Statistics & Probability"],
  },
  {
    title: "Model Training & Experimentation",
    desc: "Applying supervised regression, classification, or NLP workflows in notebooks to train reproducible baseline and candidate models.",
    tools: ["Scikit-learn", "TensorFlow / Keras", "NLP", "Jupyter Notebook", "Google Colab"],
  },
  {
    title: "Evaluation & Interpretation",
    desc: "Checking model generalization on held-out data and communicating insights clearly through visual dashboards and charts.",
    tools: ["Scikit-learn Metrics", "Tableau", "Power BI", "Matplotlib"],
  },
  {
    title: "Packaging & Deployment",
    desc: "Wrapping trained Python models into lightweight interactive web apps and tracking versions cleanly with Git.",
    tools: ["Streamlit", "Flask", "Git / GitHub", "VS Code", "Conda"],
  },
];

/* ==========================================================================
   HELPERS: TOAST & CLIPBOARD
   ========================================================================== */
const toastEl = document.getElementById("toast");
let toastTimer = null;

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
}

async function copyText(text, label = "Text") {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    showToast(`${label} copied: ${text}`);
  } catch {
    showToast(`Could not copy — value: ${text}`);
  }
}

/* ==========================================================================
   THEME TOGGLE (DARK OBSIDIAN / LIGHT PAPER)
   ========================================================================== */
const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  localStorage.setItem("anshu-theme", theme);
}

const savedTheme = localStorage.getItem("anshu-theme");
if (savedTheme === "light" || savedTheme === "dark") {
  applyTheme(savedTheme);
}

themeToggle.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
  showToast(`Switched to ${next === "dark" ? "Dark Obsidian" : "Light Paper"} theme`);
});

/* ==========================================================================
   LIVE IST CLOCK
   ========================================================================== */
const clockEl = document.getElementById("istClock");
function updateClock() {
  try {
    const formatted = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    }).format(new Date());
    clockEl.textContent = `${formatted.toUpperCase()} IST`;
  } catch {
    clockEl.textContent = "IST";
  }
}
updateClock();
setInterval(updateClock, 1000);

/* ==========================================================================
   CURSOR AMBIENT GLOW & SCROLL PROGRESS
   ========================================================================== */
const cursorGlow = document.getElementById("cursorGlow");
const scrollProgress = document.getElementById("scrollProgress");

if (window.matchMedia("(pointer: fine)").matches) {
  document.addEventListener("mousemove", (e) => {
    cursorGlow.style.left = `${e.clientX}px`;
    cursorGlow.style.top = `${e.clientY}px`;
    cursorGlow.style.opacity = "1";
  }, { passive: true });
}

window.addEventListener("scroll", () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const pct = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  scrollProgress.style.width = `${Math.min(100, Math.max(0, pct))}%`;
}, { passive: true });

/* ==========================================================================
   MOBILE MENU & ACTIVE NAV LINK
   ========================================================================== */
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((a) => {
  a.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const sections = document.querySelectorAll("main section[id]");
const navAnchors = document.querySelectorAll(".nav-link");

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        navAnchors.forEach((a) => {
          a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
        });
      }
    });
  },
  { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
);
sections.forEach((sec) => navObserver.observe(sec));

/* ==========================================================================
   SCROLL REVEAL
   ========================================================================== */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
);
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

/* ==========================================================================
   CONFIGURED SOCIAL & REPO LINKS
   ========================================================================== */
document.querySelectorAll("[data-link]").forEach((el) => {
  const key = el.dataset.link;
  const url = PORTFOLIO_CONFIG.links[key];
  if (url) {
    el.setAttribute("href", url);
  } else {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      const label = key.charAt(0).toUpperCase() + key.slice(1);
      showToast(`Add your ${label} URL in script.js → PORTFOLIO_CONFIG.links.${key}`);
    });
  }
});

/* Copy buttons */
document.querySelectorAll("[data-copy]").forEach((btn) => {
  btn.addEventListener("click", () => {
    copyText(btn.dataset.copy, btn.dataset.copyLabel || "Value");
  });
});

/* ==========================================================================
   PROJECT FILTERING & CASE-STUDY MODAL
   ========================================================================== */
const projectFilterBtns = document.querySelectorAll("[data-project-filter]");
const projectCards = document.querySelectorAll(".project-card");

projectFilterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.projectFilter;
    projectFilterBtns.forEach((b) => {
      const active = b === btn;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });

    projectCards.forEach((card) => {
      const match = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !match);
    });
  });
});

const projectModal = document.getElementById("projectModal");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");
const modalClose = document.getElementById("modalClose");

function openProjectModal(projectId) {
  const data = PROJECTS[projectId];
  if (!data) return;

  modalCategory.textContent = data.category;
  modalTitle.textContent = data.title;

  const repoUrl = PORTFOLIO_CONFIG.projectRepos[projectId];
  const repoAction = repoUrl
    ? `<a href="${repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">View Source on GitHub ↗</a>`
    : `<button type="button" class="btn btn-subtle" id="modalRepoPlaceholder">Add GitHub Repo Link in script.js</button>`;

  modalBody.innerHTML = `
    <div>
      <h3 class="modal-section-title">OVERVIEW</h3>
      <p class="modal-desc">${data.summary}</p>
    </div>
    <div>
      <h3 class="modal-section-title">KEY HIGHLIGHTS</h3>
      <ul class="modal-list">
        ${data.highlights.map((h) => `<li>${h}</li>`).join("")}
      </ul>
    </div>
    <div>
      <h3 class="modal-section-title">WORKFLOW STAGES (CONCEPTUAL)</h3>
      <div class="modal-pipeline">
        ${data.pipeline.map((p) => `<div class="mp-step"><strong>${p.title}</strong><span>${p.desc}</span></div>`).join("")}
      </div>
    </div>
    <div>
      <h3 class="modal-section-title">STACK &amp; CONCEPTS</h3>
      <div class="tag-row">
        ${data.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
      </div>
    </div>
    <div class="modal-actions">
      ${repoAction}
      <button type="button" class="btn btn-ghost" id="modalCopyTitle">Copy Project Name</button>
    </div>
  `;

  projectModal.hidden = false;
  document.body.style.overflow = "hidden";
  modalClose.focus();

  const copyBtn = document.getElementById("modalCopyTitle");
  if (copyBtn) copyBtn.addEventListener("click", () => copyText(data.title, "Project title"));

  const placeholderBtn = document.getElementById("modalRepoPlaceholder");
  if (placeholderBtn) {
    placeholderBtn.addEventListener("click", () => {
      showToast(`Set PORTFOLIO_CONFIG.projectRepos.${projectId} in script.js`);
    });
  }
}

function closeProjectModal() {
  projectModal.hidden = true;
  document.body.style.overflow = "";
}

projectCards.forEach((card) => {
  card.addEventListener("click", () => openProjectModal(card.dataset.projectId));
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openProjectModal(card.dataset.projectId);
    }
  });
});

modalClose.addEventListener("click", closeProjectModal);
projectModal.addEventListener("click", (e) => {
  if (e.target === projectModal) closeProjectModal();
});

/* ==========================================================================
   INTERACTIVE ML WORKFLOW PANEL
   ========================================================================== */
const wfBtns = document.querySelectorAll(".wf-step");
const wfPanel = document.getElementById("workflowPanel");

function renderWorkflow(index) {
  const stage = WORKFLOW_STAGES[index];
  wfPanel.innerHTML = `
    <div>
      <h3 class="wf-panel-title">${stage.title}</h3>
      <p class="wf-panel-desc">${stage.desc}</p>
    </div>
    <div class="wf-panel-tools">
      ${stage.tools.map((t) => `<span class="tag">${t}</span>`).join("")}
    </div>
  `;
}

wfBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const idx = Number(btn.dataset.wf);
    wfBtns.forEach((b) => {
      const active = b === btn;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });
    renderWorkflow(idx);
  });
});
renderWorkflow(0);

/* ==========================================================================
   SKILLS FILTER
   ========================================================================== */
const skillFilterBtns = document.querySelectorAll("[data-skill-filter]");
const skillCards = document.querySelectorAll(".skill-card");

skillFilterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const group = btn.dataset.skillFilter;
    skillFilterBtns.forEach((b) => {
      const active = b === btn;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });

    skillCards.forEach((card) => {
      const match = group === "all" || card.dataset.skillGroup === group;
      card.classList.toggle("dimmed", !match);
    });
  });
});

/* ==========================================================================
   QUICK MESSAGE DRAFT (MAILTO)
   ========================================================================== */
const form = document.getElementById("quickMessageForm");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const name = String(data.get("senderName") || "").trim();
  const subject = String(data.get("subject") || "").trim();
  const message = String(data.get("message") || "").trim();

  if (!name || !subject || !message) {
    showToast("Please fill in your name, subject, and message.");
    return;
  }

  const body = `${message}\n\n— ${name}`;
  const mailtoUrl = `mailto:${PORTFOLIO_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.location.href = mailtoUrl;
  showToast("Opening email draft in your mail app...");
});

/* ==========================================================================
   COMMAND PALETTE (CTRL+K / CMD+K)
   ========================================================================== */
const cmdTrigger = document.getElementById("cmdTrigger");
const cmdPalette = document.getElementById("cmdPalette");
const cmdInput = document.getElementById("cmdInput");
const cmdList = document.getElementById("cmdList");

const COMMANDS = [
  { label: "Go to Overview", group: "NAVIGATE", action: () => location.hash = "#overview" },
  { label: "Go to Projects", group: "NAVIGATE", action: () => location.hash = "#work" },
  { label: "Go to Skills & Tooling", group: "NAVIGATE", action: () => location.hash = "#stack" },
  { label: "Go to Experience & Education", group: "NAVIGATE", action: () => location.hash = "#journey" },
  { label: "Go to Contact", group: "NAVIGATE", action: () => location.hash = "#contact" },
  { label: "Inspect CardioAI — Heart Disease Prediction", group: "PROJECT", action: () => openProjectModal("cardioai") },
  { label: "Inspect House Price Prediction", group: "PROJECT", action: () => openProjectModal("houseprice") },
  { label: "Inspect Fake News Detection", group: "PROJECT", action: () => openProjectModal("fakenews") },
  { label: "Copy Email (anshuraj3570@gmail.com)", group: "ACTION", action: () => copyText(PORTFOLIO_CONFIG.email, "Email") },
  { label: "Copy Phone (+91-7461854374)", group: "ACTION", action: () => copyText(PORTFOLIO_CONFIG.phone, "Phone number") },
  { label: "Copy Google Analytics Certificate ID", group: "ACTION", action: () => copyText("190493854", "Certificate ID") },
  { label: "Toggle Dark / Light Theme", group: "PREF", action: () => themeToggle.click() },
];

let selectedCmdIndex = 0;
let filteredCmds = [...COMMANDS];

function renderCommands(query = "") {
  const q = query.trim().toLowerCase();
  filteredCmds = COMMANDS.filter(
    (c) => c.label.toLowerCase().includes(q) || c.group.toLowerCase().includes(q)
  );
  selectedCmdIndex = 0;

  if (filteredCmds.length === 0) {
    cmdList.innerHTML = "";
    const empty = document.createElement("div");
    empty.className = "cmd-empty";
    empty.textContent = `No matches for "${query}"`;
    cmdList.appendChild(empty);
    return;
  }

  cmdList.innerHTML = filteredCmds
    .map(
      (c, i) => `
      <button type="button" class="cmd-item ${i === selectedCmdIndex ? "selected" : ""}" data-cmd-idx="${i}" role="option">
        <span>${c.label}</span>
        <span class="cmd-group">${c.group}</span>
      </button>`
    )
    .join("");

  cmdList.querySelectorAll(".cmd-item").forEach((item) => {
    item.addEventListener("click", () => {
      const idx = Number(item.dataset.cmdIdx);
      closeCmdPalette();
      filteredCmds[idx].action();
    });
  });
}

function openCmdPalette() {
  cmdPalette.hidden = false;
  document.body.style.overflow = "hidden";
  cmdInput.value = "";
  renderCommands("");
  setTimeout(() => cmdInput.focus(), 20);
}

function closeCmdPalette() {
  cmdPalette.hidden = true;
  if (projectModal.hidden) document.body.style.overflow = "";
}

cmdTrigger.addEventListener("click", openCmdPalette);
cmdPalette.addEventListener("click", (e) => {
  if (e.target === cmdPalette) closeCmdPalette();
});

cmdInput.addEventListener("input", () => renderCommands(cmdInput.value));
cmdInput.addEventListener("keydown", (e) => {
  const items = cmdList.querySelectorAll(".cmd-item");
  if (!items.length) return;

  if (e.key === "ArrowDown") {
    e.preventDefault();
    selectedCmdIndex = (selectedCmdIndex + 1) % items.length;
    items.forEach((el, i) => el.classList.toggle("selected", i === selectedCmdIndex));
    items[selectedCmdIndex].scrollIntoView({ block: "nearest" });
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    selectedCmdIndex = (selectedCmdIndex - 1 + items.length) % items.length;
    items.forEach((el, i) => el.classList.toggle("selected", i === selectedCmdIndex));
    items[selectedCmdIndex].scrollIntoView({ block: "nearest" });
  } else if (e.key === "Enter") {
    e.preventDefault();
    const target = filteredCmds[selectedCmdIndex];
    if (target) {
      closeCmdPalette();
      target.action();
    }
  }
});

document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    if (cmdPalette.hidden) {
      closeProjectModal();
      openCmdPalette();
    } else {
      closeCmdPalette();
    }
  } else if (e.key === "Escape") {
    if (!cmdPalette.hidden) closeCmdPalette();
    else if (!projectModal.hidden) closeProjectModal();
  }
});
