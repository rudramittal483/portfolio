const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const capabilitiesData = {
  mlops: {
    num: "/ 01 / FOCUS",
    title: "MLOps & Production Serving",
    desc: "Packaging trained models into validated FastAPI endpoints inside multi-stage Docker containers with reproducible DVC data pipelines, MLflow experiment tracking, GitHub Actions CI/CD, and Evidently AI drift monitoring.",
    tags: ["FastAPI", "Pydantic v2", "Uvicorn", "MLflow", "DVC + DagsHub", "Docker", "GitHub Actions", "Evidently AI", "Render"],
  },
  ml: {
    num: "/ 02 / FOCUS",
    title: "Machine Learning & Predictive Modeling",
    desc: "Building and tuning supervised and unsupervised models—covering classification, clustering, feature engineering, cross-validation, and linear/Lasso regression.",
    tags: ["Python", "Scikit-learn", "XGBoost", "RandomForest", "Predictive Modelling", "Classification & Clustering", "Feature Engineering", "Linear & Lasso Regression"],
  },
  data: {
    num: "/ 03 / FOCUS",
    title: "Data Analytics & SQL Databases",
    desc: "Structuring relational datasets and delivering analytical diagnostics across SQL databases, Pandas/NumPy pipelines, statistical analysis, reusable Excel models, and Matplotlib/Seaborn visuals.",
    tags: ["SQL (PostgreSQL / MySQL / SQLite)", "Pandas", "NumPy", "Statistical Analysis", "Matplotlib / Seaborn", "Microsoft Excel"],
  },
  cicd: {
    num: "/ 04 / FOCUS",
    title: "AI, LLMs & MLOps Automation",
    desc: "Building LLM applications with Prompt Engineering, Claude API, Claude Code, and Amazon Bedrock alongside Constitutional AI principles, GHCR CI/CD, and Evidently AI drift monitoring.",
    tags: ["Claude API", "Claude Code", "Amazon Bedrock", "Prompt Engineering", "LLM Architecture", "Constitutional AI", "GitHub Actions", "Evidently AI"],
  },
  web: {
    num: "/ 05 / FOCUS",
    title: "Full-Stack Web, Languages & Tools",
    desc: "Delivering client-server web platforms in Agile/Scrum sprints backed by OOP architecture, version-controlled Jupyter/Git workflows, and multi-language computer science fundamentals.",
    tags: ["JavaScript", "Node.js", "SQLite", "HTML5 / CSS3", "Java", "C / C++", "Scala", "C#", "Git / GitHub", "Jupyter & VS Code", "Agile / Scrum & OOP"],
  },
};

const projectData = {
  churn: {
    eyebrow: "/ 01 / CASE STUDY · MLOPS",
    title: "End-to-End Customer Churn MLOps Pipeline",
    stack: "Python · XGBoost · Scikit-learn · MLflow · DVC + DagsHub · FastAPI · Pydantic v2 · Docker · GitHub Actions · Evidently AI · Render",
    body: `
      <p>Production-ready ML system predicting telecom customer churn and assigning actionable retention risk tiers (<code>Low</code>, <code>Medium</code>, <code>High</code>).</p>
      <h3>Benchmark Comparison (MLflow Tracked)</h3>
      <table class="modal-table">
        <thead>
          <tr><th>Model</th><th>ROC-AUC</th><th>PR-AUC</th><th>F1</th><th>Recall</th></tr>
        </thead>
        <tbody>
          <tr><td>Logistic Regression</td><td>0.8413</td><td>0.6326</td><td>0.6136</td><td>78.3%</td></tr>
          <tr><td><strong>XGBoost (Deployed)</strong></td><td><strong>0.8421</strong></td><td><strong>0.6547</strong></td><td><strong>0.6263</strong></td><td><strong>77.5%</strong></td></tr>
        </tbody>
      </table>
      <h3>Architecture &amp; Automation</h3>
      <ul>
        <li>Reproducible Telco dataset and model artifacts versioned with DVC + DagsHub remote and tracked in MLflow.</li>
        <li>Validated FastAPI + Pydantic v2 inference server packaged inside multi-stage Docker containers and published to GHCR via GitHub Actions CI/CD.</li>
        <li>Scheduled Evidently AI drift monitoring checking data and prediction drift automatically on Render.</li>
      </ul>
    `,
    links: [
      { label: "Live Swagger API", url: "https://churn-api-latest-ssz5.onrender.com/docs", primary: true },
      { label: "GitHub Repo", url: "https://github.com/rudramittal483/churn-mlops-pipeline", primary: false },
    ],
  },
  car: {
    eyebrow: "/ 02 / CASE STUDY · REGRESSION",
    title: "Machine Learning Car Price Predictor",
    stack: "Python · Pandas · Scikit-learn · Linear & Lasso Regression · Matplotlib",
    body: `
      <p>End-to-end supervised regression pipeline estimating vehicle resale valuations from condition and market specification attributes.</p>
      <h3>Key Highlights</h3>
      <ul>
        <li>Processed and analyzed <strong>301 vehicles</strong> across year, present price, kilometers driven, fuel type, seller type, and transmission.</li>
        <li>Encoded categorical attributes (Fuel Type, Seller Type, Transmission) and evaluated models on a <strong>90/10 train-test split</strong>.</li>
        <li>Achieved a peak test <strong>R² score of 0.870</strong> with Lasso Regression alongside Matplotlib diagnostic visualizations.</li>
      </ul>
    `,
    links: [
      { label: "GitHub Repo", url: "https://github.com/rudramittal483/Car-Price-Predictor", primary: true },
    ],
  },
  finance: {
    eyebrow: "/ 03 / CASE STUDY · FULL-STACK WEB",
    title: "Personal Finance Advisor Web Platform",
    stack: "JavaScript · Node.js · SQLite · HTML5 / CSS3 · Agile / Scrum",
    body: `
      <p>Comprehensive 6-block personal finance web platform built in a cross-functional university engineering team across two Agile sprints.</p>
      <h3>Contributions &amp; Architecture</h3>
      <ul>
        <li>Architected the <strong>Income</strong> and <strong>Intangible Assets</strong> modules using Node.js and SQLite with backend validation logic to guarantee clean financial inputs.</li>
        <li>Integrated visualization components surfacing personalized savings projection charts directly inside the user dashboard.</li>
        <li>Delivered project milestones cleanly across two Agile sprints with persistent SQLite storage.</li>
      </ul>
    `,
    links: [
      { label: "GitHub Repo", url: "https://github.com/HamzaBTW/Uni-Web-Application-Personal-Financial-Assistance-", primary: true },
    ],
  },
  portfolio: {
    eyebrow: "/ 04 / CASE STUDY · PERSONAL PROJECT",
    title: "ML & Data Science Portfolio Website",
    stack: "HTML5 · CSS3 · Vanilla JavaScript · Responsive Layout · Vercel",
    body: `
      <p>Designed and deployed a responsive editorial portfolio on Vercel (<code>portfolio-seven-gamma-67.vercel.app</code>) showcasing end-to-end ML, MLOps, and full-stack builds.</p>
      <h3>Key Features &amp; Engineering</h3>
      <ul>
        <li>Interactive project case-study modals with model benchmark tables and direct links to live Swagger API endpoints and GitHub repositories.</li>
        <li>Interactive Curriculum Vitae (CV) viewer with print-to-PDF styling synchronized directly with the latest 1-page resume.</li>
        <li>Interactive capabilities switcher, discipline rail, filterable project grid, and verifiable AI credential links.</li>
      </ul>
    `,
    links: [
      { label: "Live Portfolio", url: "https://portfolio-seven-gamma-67.vercel.app", primary: true },
      { label: "GitHub Repo", url: "https://github.com/rudramittal483/portfolio", primary: false },
    ],
  },
};

/* =========================================================
   MOBILE DRAWER MENU
   ========================================================= */

function openMobileMenu() {
  const drawer = document.getElementById("mobile-drawer");
  drawer.classList.add("is-open");
  drawer.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeMobileMenu() {
  const drawer = document.getElementById("mobile-drawer");
  drawer.classList.remove("is-open");
  drawer.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

/* =========================================================
   HERO DISCIPLINE RAIL (/ 05 / -> / 01 /)
   ========================================================= */

function initDisciplineRail() {
  const items = Array.from(document.querySelectorAll("#discipline-rail .discipline-rail__item"));
  const techCaption = document.getElementById("hero-active-tech");
  if (!items.length || !techCaption) return;

  let current = items.findIndex((el) => el.classList.contains("is-active"));
  if (current < 0) current = 2;
  let userPaused = false;

  const activate = (idx) => {
    items.forEach((item, i) => item.classList.toggle("is-active", i === idx));
    techCaption.textContent = items[idx].dataset.tag || "";
    current = idx;
  };

  items.forEach((item, idx) => {
    item.addEventListener("mouseenter", () => {
      userPaused = true;
      activate(idx);
    });
    item.addEventListener("click", () => {
      userPaused = true;
      activate(idx);
    });
  });

  if (!prefersReducedMotion) {
    setInterval(() => {
      if (userPaused) return;
      const next = (current - 1 + items.length) % items.length;
      activate(next);
    }, 4200);
  }
}

/* =========================================================
   SCROLL PROGRESS, FLOATING NAV, PARALLAX & MARQUEE VELOCITY
   ========================================================= */

function initScrollEffects() {
  const progressBar = document.getElementById("scroll-progress-bar");
  const floatingNav = document.getElementById("floating-nav");
  const hero = document.getElementById("home");
  const parallaxImg = document.getElementById("hero-parallax-img");
  const marqueeTrack = document.getElementById("hero-marquee-track");
  const navLinks = Array.from(document.querySelectorAll("[data-nav]"));
  const sections = ["home", "about", "experience", "projects", "credentials", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  let lastScrollY = window.scrollY;
  let velocityBoost = 0;
  let marqueeOffset = 0;

  const updateScroll = () => {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;
    if (progressBar) progressBar.style.width = `${pct.toFixed(2)}%`;

    if (floatingNav && hero) {
      const showFloat = scrollY > hero.offsetHeight * 0.72;
      floatingNav.classList.toggle("is-visible", showFloat);
    }

    if (parallaxImg && hero && !prefersReducedMotion) {
      const limit = hero.offsetHeight;
      if (scrollY <= limit) {
        const shift = scrollY * 0.1;
        parallaxImg.style.setProperty("--parallax-y", `${shift.toFixed(1)}px`);
      }
    }

    const delta = Math.abs(scrollY - lastScrollY);
    velocityBoost = Math.min(4.5, velocityBoost + delta * 0.045);
    lastScrollY = scrollY;

    // Scroll-spy active section
    let activeId = "home";
    for (const sec of sections) {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.4) {
        activeId = sec.id;
      }
    }
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.dataset.nav === activeId);
    });
  };

  window.addEventListener("scroll", updateScroll, { passive: true });
  updateScroll();

  if (marqueeTrack && !prefersReducedMotion) {
    const stepMarquee = () => {
      const halfWidth = marqueeTrack.scrollWidth / 2;
      if (halfWidth > 0) {
        const speed = 0.65 + velocityBoost;
        marqueeOffset = (marqueeOffset + speed) % halfWidth;
        marqueeTrack.style.transform = `translate3d(${-marqueeOffset.toFixed(2)}px, 0, 0)`;
      }
      velocityBoost *= 0.92;
      requestAnimationFrame(stepMarquee);
    };
    requestAnimationFrame(stepMarquee);
  }
}

/* =========================================================
   INTERSECTION OBSERVER REVEALS & METRIC COUNTERS
   ========================================================= */

function animateCounter(el) {
  const target = parseFloat(el.dataset.count);
  const decimals = parseInt(el.dataset.decimals || "0", 10);
  const suffix = el.dataset.suffix || "";
  if (Number.isNaN(target) || prefersReducedMotion) {
    el.textContent = target.toFixed(decimals) + suffix;
    return;
  }

  const duration = 1100;
  const start = performance.now();

  const tick = (now) => {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    const value = target * eased;
    el.textContent = value.toFixed(decimals) + suffix;
    if (t < 1) {
      requestAnimationFrame(tick);
    } else {
      el.textContent = target.toFixed(decimals) + suffix;
    }
  };

  requestAnimationFrame(tick);
}

function initScrollReveals() {
  const revealEls = document.querySelectorAll("[data-reveal]");
  const counterEls = document.querySelectorAll("[data-count]");

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
  );

  revealEls.forEach((el) => revealObserver.observe(el));

  const countObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.35 }
  );

  counterEls.forEach((el) => countObserver.observe(el));
}

/* =========================================================
   CAPABILITIES SWITCHER & PROJECT FILTERS
   ========================================================= */

function initCapabilities() {
  const rows = Array.from(document.querySelectorAll("#capabilities-list .cap-row"));
  const numEl = document.getElementById("cap-panel-num");
  const titleEl = document.getElementById("cap-panel-title");
  const descEl = document.getElementById("cap-panel-desc");
  const tagsEl = document.getElementById("cap-panel-tags");
  if (!rows.length || !numEl || !titleEl || !descEl || !tagsEl) return;

  const selectCap = (key) => {
    const data = capabilitiesData[key];
    if (!data) return;
    rows.forEach((row) => row.classList.toggle("is-active", row.dataset.cap === key));
    numEl.textContent = data.num;
    titleEl.textContent = data.title;
    descEl.textContent = data.desc;
    tagsEl.innerHTML = data.tags.map((tag) => `<span>${tag}</span>`).join("");
  };

  rows.forEach((row) => {
    row.addEventListener("click", () => selectCap(row.dataset.cap));
    row.addEventListener("mouseenter", () => selectCap(row.dataset.cap));
  });
}

function initProjectFilters() {
  const tabs = Array.from(document.querySelectorAll(".filter-tab"));
  const cards = Array.from(document.querySelectorAll("#projects-grid .project-card"));
  const carCard = document.querySelector('#projects-grid .project-card[data-category="ml"]:not(.project-card--featured)');
  const portfolioCard = document.getElementById("project-portfolio-card");
  if (!tabs.length || !cards.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.dataset.filter;
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      cards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !match);
      });
      if (carCard) carCard.classList.toggle("project-card--wide", filter === "ml");
      if (portfolioCard) portfolioCard.classList.toggle("project-card--wide", filter === "all");
    });
  });
}

/* =========================================================
   MODALS & COPY EMAIL
   ========================================================= */

function openCvModal() {
  document.getElementById("cv-modal").classList.add("active");
  document.body.classList.add("modal-open");
}

function openProjectModal(key) {
  const data = projectData[key];
  if (!data) return;

  document.getElementById("project-modal-eyebrow").textContent = data.eyebrow;
  document.getElementById("project-modal-title").textContent = data.title;
  document.getElementById("project-modal-stack").textContent = data.stack;
  document.getElementById("project-modal-body").innerHTML = data.body;

  const arrowSvg = `<svg viewBox="0 0 16 19" xmlns="http://www.w3.org/2000/svg"><path d="M7 18C7 18.5523 7.44772 19 8 19C8.55228 19 9 18.5523 9 18H7ZM8.70711 0.292893C8.31658 -0.0976311 7.68342 -0.0976311 7.29289 0.292893L0.928932 6.65685C0.538408 7.04738 0.538408 7.68054 0.928932 8.07107C1.31946 8.46159 1.95262 8.46159 2.34315 8.07107L8 2.41421L13.6569 8.07107C14.0474 8.46159 14.6805 8.46159 15.0711 8.07107C15.4616 7.68054 15.4616 7.04738 15.0711 6.65685L8.70711 0.292893ZM9 18L9 1H7L7 18H9Z" fill="currentColor"></path></svg>`;
  const actionsEl = document.getElementById("project-modal-actions");
  const linksHtml = data.links
    .map((link) => {
      if (link.primary) {
        return `
          <a href="${link.url}" target="_blank" rel="noopener" class="pill-cta pill-cta--liquid pill-cta--dark">
            <span>${link.label}</span>
            <span class="pill-cta__circle pill-cta__circle--orange" aria-hidden="true">${arrowSvg}</span>
          </a>
        `;
      }
      return `
        <a href="${link.url}" target="_blank" rel="noopener" class="pill-cta pill-cta--liquid pill-cta--outline">
          <span>${link.label}</span>
          <span class="pill-cta__circle" aria-hidden="true">${arrowSvg}</span>
        </a>
      `;
    })
    .join("");

  actionsEl.innerHTML = `${linksHtml}<button class="outline-pill" onclick="closeModal('project-modal')">Close</button>`;
  document.getElementById("project-modal").classList.add("active");
  document.body.classList.add("modal-open");
}

function closeModal(id) {
  document.getElementById(id).classList.remove("active");
  document.body.classList.remove("modal-open");
}

function closeModalOnBackdrop(event, id) {
  if (event.target.id === id) {
    closeModal(id);
  }
}

async function copyEmail() {
  const btn = document.getElementById("copy-email-btn");
  const email = "rudralinkedin67@gmail.com";
  try {
    await navigator.clipboard.writeText(email);
    if (btn) {
      btn.textContent = "Copied!";
      setTimeout(() => {
        btn.textContent = "Copy Email";
      }, 2000);
    }
  } catch {
    window.location.href = `mailto:${email}`;
  }
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal("cv-modal");
    closeModal("project-modal");
    closeMobileMenu();
  }
});

document.addEventListener("DOMContentLoaded", () => {
  initDisciplineRail();
  initScrollEffects();
  initScrollReveals();
  initCapabilities();
  initProjectFilters();
});
