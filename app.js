/* Portfolio — working template (v2)
   - Cards render from PROJECTS
   - Filters (all / website / game)
   - Modal preview
   - Scroll-spy
   - Mobile menu
*/

const PROFILE = {
  name: "Keith Shaw",
  github: "https://github.com/keithshaw",
  email: "ShawKeith@icloud.com",
highlights: [
  "Product-focused full-stack engineering",
  "React + Node APIs + data flows",
  "Performance, accessibility, and UX polish",
  "CI/CD + cloud deployments • remote-ready"
],
skillsCloud: [
  "TypeScript", "React", "Next.js",
  "Node.js", "Express",
  "PostgreSQL", "MySQL",
  "REST APIs", "GraphQL",
  "Docker", "CI/CD",
  "AWS", "Cloudflare",
  "GitHub Actions",
  "Testing (Jest/Playwright)",
  "Performance", "Accessibility"
]
};

// Update deployUrl/repoUrl with your real URLs.
// image: "./assets/relicfoundry.png" etc
const PROJECTS = [
  // Websites
  {
    key: "centralcoast",
    type: "website",
    title: "Central Coast Keeper",
    subtitle: "Service site • lead-gen",
    description: "Performance-first marketing site with reusable sections, clear CTAs, and a simple content workflow for fast iteration.",
    tech: ["HTML", "CSS", "JavaScript", "SEO", "Cloudflare Pages"],
    deployUrl: "https://centralcoastkeeper.com/",
    repoUrl: 'https://github.com/keithshaw/central-coast-keeper',
    image: './assets/ccpk.png'
  },
  {
    key: "invitations",
    type: "website",
    title: "Invitations Demo",
    subtitle: "Landing page • visual system",
    description: "Mobile-first landing experience with a cohesive design system, conversion-oriented layout, and clean responsive components.",
    tech: ["HTML", "CSS", "JavaScript", "Responsive UI", "A11Y"],
    deployUrl: "https://keithshaw.dev/demos/invitations-demo/index.html", 
    repoUrl: null,
    image: './assets/inv.png'
  },
  {
    key: "shorttermrental",
    type: "website",
    title: "Short-Term Rental Demo",
    subtitle: "Services page • trust signals",
    description: "Services landing page with structured sections, trust-building content blocks, and lead capture designed for clarity and speed.",
    tech: ["HTML", "CSS", "JavaScript", "Forms", "Responsive UI"],
    deployUrl: "https://keithshaw.dev/demos/short-term-rental-demo/",
    repoUrl: null,
    image: './assets/str.png'
  },
  {
    key: "realestate",
    type: "website",
    title: "Real Estate Demo",
    subtitle: "Information architecture • scalable",
    description: "Clear information architecture built for future expansion, with fast navigation, readable layout, and maintainable structure.",
    tech: ["HTML", "CSS", "JavaScript", "SEO", "Performance"],
    deployUrl: "https://keithshaw.dev/demos/real-estate-demo/",
    repoUrl: null,
    image: './assets/re.png'
  },

  // Games
  {
    key: "relicfoundry",
    type: "game",
    title: "Relic Foundry",
    subtitle: "Browser incremental / roguelite",
    description: "Systems-heavy incremental roguelite built around forging, progression loops, inventory UX, and long-run meta progression.",
    tech: ["JavaScript", "HTML/CSS", "Game Systems", "UI Architecture", "Local Save"],
    deployUrl: "https://peppy-brigadeiros-9426dc.netlify.app/",
    repoUrl: null,
    image: './assets/rf.png'
  },
  {
    key: "leaf",
    type: "game",
    title: "Leaf",
    subtitle: "Small web game prototype",
    description: "Compact prototype focused on feel and iteration speed, with responsive UI and clean interaction patterns.",
    tech: ["JavaScript", "Canvas/DOM", "Responsive UI"],
    deployUrl: "https://sprightly-hotteok-1152db.netlify.app/",
    repoUrl: 'https://github.com/keithshaw/Bonsai',
    image: './assets/le.png'
  }
];


// ---------- DOM helpers ----------
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function safeUrl(url) {
  if (!url || typeof url !== "string") return null;
  try { return new URL(url).toString(); } catch { return null; }
}

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") node.className = v;
    else if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2), v);
    else if (v === false || v == null) continue;
    else node.setAttribute(k, String(v));
  }
  for (const c of children) node.append(c);
  return node;
}

// ---------- State ----------
let currentFilter = "all";

// ---------- Render projects ----------
function renderProjects() {
  const grid = $("#projectGrid");
  if (!grid) return;

  grid.innerHTML = "";

  const filtered = PROJECTS.filter(p => (currentFilter === "all") ? true : p.type === currentFilter);

  if (!filtered.length) {
    grid.append(el("div", { class: "muted" }, [document.createTextNode("No projects in this filter yet.")]));
    return;
  }

  for (const p of filtered) {
    const live = safeUrl(p.deployUrl);
    const repo = safeUrl(p.repoUrl);

    const imgWrap = el("div", { class: "card-img" }, []);
    if (p.image) {
      imgWrap.append(el("img", { src: p.image, alt: `${p.title} preview`, loading: "lazy" }));
    } else {
      imgWrap.append(el("div", { class: "card-img-label" }, [document.createTextNode("Preview")]));
    }

    const badge = el("span", { class: "badge" }, [
      document.createTextNode(p.type === "game" ? "Game" : "Website")
    ]);

    const top = el("div", { class: "card-top" }, [
      el("div", { class: "card-title" }, [document.createTextNode(p.title)]),
      badge
    ]);

    const sub = p.subtitle
      ? el("div", { class: "card-sub" }, [document.createTextNode(p.subtitle)])
      : null;

    const desc = el("div", { class: "card-desc" }, [
      document.createTextNode(p.description || "")
    ]);

    const tech = el("div", { class: "tech" }, (p.tech || []).map(t =>
      el("span", {}, [document.createTextNode(t)])
    ));

    const actions = el("div", { class: "card-actions" }, [
      el("a", {
        class: "btn btn-sm",
        href: live || "#",
        target: live ? "_blank" : null,
        rel: live ? "noreferrer" : null,
        "aria-disabled": live ? "false" : "true",
        onclick: (e) => { if (!live) e.preventDefault(); }
      }, [document.createTextNode("Open")]),

      el("button", {
        class: "btn btn-ghost btn-sm",
        type: "button",
        onclick: () => openModal(p)
      }, [document.createTextNode("Preview")]),

      repo
        ? el("a", { class: "btn btn-ghost btn-sm", href: repo, target: "_blank", rel: "noreferrer" }, [document.createTextNode("Repo")])
        : el("span", {}, [])
    ]);

    const bodyKids = [top];
    if (sub) bodyKids.push(sub);
    bodyKids.push(desc, tech, actions);

    const body = el("div", { class: "card-body" }, bodyKids);

    const card = el("article", { class: "card", tabindex: "0" }, [imgWrap, body]);

    // Click card to open live, but don't hijack button/link clicks
    const openLive = () => { if (live) window.open(live, "_blank", "noopener,noreferrer"); };
    card.addEventListener("click", (e) => {
      const t = e.target?.tagName?.toLowerCase?.() || "";
      if (t === "a" || t === "button") return;
      openLive();
    });
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter") openLive();
    });

    grid.append(card);
  }
}

function setFilter(filter) {
  currentFilter = filter;
  $$(".filters .pill").forEach(b => b.classList.toggle("pill-active", b.dataset.filter === filter));
  renderProjects();
}

// ---------- Modal ----------
const modal = $("#modal");
const modalTitle = $("#modalTitle");
const modalSub = $("#modalSub");
const modalImgWrap = $("#modalImgWrap");
const modalLinks = $("#modalLinks");
const modalTech = $("#modalTech");
const modalDesc = $("#modalDesc");

function openModal(p) {
  modalTitle.textContent = p.title;
  modalSub.textContent = p.subtitle || "";
  modalDesc.textContent = p.description || "";

  modalImgWrap.innerHTML = "";
  if (p.image) {
    modalImgWrap.append(el("img", { src: p.image, alt: `${p.title} preview` }));
  }

  modalLinks.innerHTML = "";
  const live = safeUrl(p.deployUrl);
  const repo = safeUrl(p.repoUrl);

  if (live) {
    modalLinks.append(el("a", { class: "btn", href: live, target: "_blank", rel: "noreferrer" }, [
      document.createTextNode("Open live site")
    ]));
  } else {
    modalLinks.append(el("span", { class: "muted" }, [document.createTextNode("Add deployUrl to enable live link.")]));
  }

  if (repo) {
    modalLinks.append(el("a", { class: "btn btn-ghost", href: repo, target: "_blank", rel: "noreferrer" }, [
      document.createTextNode("View repo")
    ]));
  }

  modalTech.innerHTML = "";
  (p.tech || []).forEach(t => modalTech.append(el("span", {}, [document.createTextNode(t)])));

  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

$("#modalClose")?.addEventListener("click", closeModal);
modal?.addEventListener("click", (e) => {
  const close = e.target?.getAttribute?.("data-close");
  if (close) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal?.classList?.contains("show")) closeModal();
});

// ---------- Scroll spy ----------
function setupScrollSpy() {
  const links = $$(".nav .nav-link");
  const sections = links.map(a => $(a.getAttribute("href"))).filter(Boolean);

  const obs = new IntersectionObserver((entries) => {
    const visible = entries.filter(en => en.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];
    if (!visible) return;
    const id = "#" + visible.target.id;
    links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === id));
  }, { threshold: [0.2, 0.35, 0.5] });

  sections.forEach(s => obs.observe(s));
}

// ---------- Mobile menu ----------
function setupMobileMenu() {
  const btn = $("#menuBtn");
  const menu = $("#mobileMenu");
  if (!btn || !menu) return;

  const toggle = () => {
    const open = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", open ? "false" : "true");
    menu.hidden = open;
  };

  btn.addEventListener("click", toggle);
  $$("#mobileMenu a.nav-link").forEach(a => a.addEventListener("click", () => {
    btn.setAttribute("aria-expanded", "false");
    menu.hidden = true;
  }));
}

// ---------- Init ----------
function initProfile() {
  $("#btnGithub").href = PROFILE.github;
  $("#btnGithubMobile").href = PROFILE.github;
  $("#btnGithub2").href = PROFILE.github;
  $("#heroGithub").href = PROFILE.github;

  const mailto = `mailto:${PROFILE.email}`;
  $("#btnEmail").href = mailto;
  $("#btnEmailMobile").href = mailto;
  $("#btnEmail2").href = mailto;
  $("#heroEmail").href = mailto;
  $("#contactEmail").href = mailto;
  $("#contactEmail").textContent = PROFILE.email;

  // hero chips
  const chipWrap = $("#heroChips");
  chipWrap.innerHTML = "";
  PROFILE.highlights.forEach(h =>
    chipWrap.append(el("span", { class: "chip" }, [document.createTextNode(h)]))
  );

  // skills cloud
  const skills = $("#skillsCloud");
  skills.innerHTML = "";
  PROFILE.skillsCloud.forEach(s =>
    skills.append(el("span", { class: "chip" }, [document.createTextNode(s)]))
  );

  $("#year").textContent = String(new Date().getFullYear());
}

function initFilters() {
  $$(".filters .pill").forEach(btn => btn.addEventListener("click", () => setFilter(btn.dataset.filter)));
}

initProfile();
initFilters();
renderProjects();
setupScrollSpy();
setupMobileMenu();
