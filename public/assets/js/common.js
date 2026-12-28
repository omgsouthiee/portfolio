/* Shared helpers: config loading, header/footer, badges, stylized previews. */

const CATEGORY_COLORS = {
  web: "#000000", software: "#000000", ai: "#000000", saas: "#000000",
  healthcare: "#000000", research: "#000000", entrepreneurship: "#000000",
  gaming: "#000000", edtech: "#000000"
};

const STATUS_CLASS = {
  "Completed": "completed",
  "In progress": "in-progress",
  "Planned": "planned",
  "Exploratory": "exploratory"
};

async function loadConfig() {
  let cfg = {};
  window.__CONFIG_API_AVAILABLE = false;
  try {
    const r = await fetch("config.json", { cache: "no-store" });
    if (r.ok) cfg = await r.json();
  } catch (e) {}
  try {
    const r = await fetch("/api/config", { cache: "no-store" });
    if (r.ok) {
      const liveCfg = await r.json();
      if (liveCfg && typeof liveCfg === "object") {
        cfg = Object.assign({}, cfg, liveCfg);
        window.__CONFIG_API_AVAILABLE = true;
      }
    }
  } catch (e) {}
  // Local admin override (preview only)
  try {
    const ls = JSON.parse(localStorage.getItem("osagie-config") || "null");
    if (ls && typeof ls === "object") cfg = Object.assign({}, cfg, ls);
  } catch (e) {}
  return cfg;
}

function statusBadge(status) {
  const cls = STATUS_CLASS[status] || "";
  return `<span class="badge ${cls}">${status}</span>`;
}

function catLabel(key) {
  const c = (window.CATEGORIES || []).find(c => c.key === key);
  return c ? c.label : key;
}

function catColor(key) {
  return CATEGORY_COLORS[key] || "#000000";
}

/* Original abstract system-study artwork. This is deliberately not a
   screenshot or a claim about a real interface; it visualizes the project idea. */
function previewSVG(project) {
  const color = "#000000";
  const title = (project.title || "Project").toUpperCase();
  const shortTitle = title.length > 28 ? title.slice(0, 26) + "…" : title;
  const uid = String(project.slug || "project").replace(/[^a-zA-Z0-9_-]/g, "");
  return `<svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Abstract monochrome system-study artwork for ${esc(title)}">
    <defs>
      <pattern id="grid-${uid}" width="32" height="32" patternUnits="userSpaceOnUse">
        <path d="M32 0H0V32" fill="none" stroke="#000000" stroke-opacity="0.06" stroke-width="1"/>
      </pattern>
      <radialGradient id="glow-${uid}" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="${color}" stop-opacity="0.42"/>
        <stop offset="100%" stop-color="${color}" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="640" height="400" fill="#FFFFFF"/>
    <rect width="640" height="400" fill="url(#grid-${uid})"/>
    <circle cx="468" cy="196" r="190" fill="url(#glow-${uid})"/>
    <circle cx="468" cy="196" r="128" fill="none" stroke="${color}" stroke-opacity="0.72" stroke-width="1.2"/>
    <circle cx="468" cy="196" r="91" fill="none" stroke="#000000" stroke-opacity="0.2" stroke-width="1" stroke-dasharray="2 9"/>
    <circle cx="468" cy="196" r="48" fill="#FFFFFF" stroke="${color}" stroke-opacity="0.85" stroke-width="1.5"/>
    <path d="M38 312C142 312 142 112 246 112S350 312 454 312 558 112 622 112" fill="none" stroke="${color}" stroke-opacity="0.72" stroke-width="1.5"/>
    <path d="M38 338C142 338 142 138 246 138S350 338 454 338 558 138 622 138" fill="none" stroke="#000000" stroke-opacity="0.14" stroke-width="1"/>
    <circle cx="246" cy="112" r="5" fill="${color}"/>
    <circle cx="454" cy="312" r="5" fill="${color}"/>
    <circle cx="468" cy="196" r="6" fill="#000000"/>
    <rect x="32" y="30" width="8" height="8" fill="${color}"/>
    <text x="52" y="39" font-family="monospace" font-size="11" fill="#000000" letter-spacing="2">${esc(shortTitle)}</text>
    <text x="32" y="370" font-family="monospace" font-size="10" fill="#000000" fill-opacity="0.5" letter-spacing="2">CONCEPT / SYSTEM STUDY</text>
    <text x="608" y="370" text-anchor="end" font-family="monospace" font-size="10" fill="${color}" letter-spacing="2">PROJECT / ${esc(uid.toUpperCase())}</text>
  </svg>`;
}

function esc(s) {
  if (s == null) return "";
  return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function listHTML(arr) {
  if (!arr || !arr.length) return "";
  return "<ul class='clean'>" + arr.map(x => `<li>${esc(x)}</li>`).join("") + "</ul>";
}

function tagsHTML(arr) {
  if (!arr || !arr.length) return "";
  return arr.map(t => `<span class="tag">${esc(t)}</span>`).join(" ");
}

function linkList(links) {
  let out = "";
  if (links && links.repo) out += `<a class="v" href="${esc(links.repo)}" target="_blank" rel="noopener">Repository ↗</a> `;
  if (links && links.live) out += `<a class="v" href="${esc(links.live)}" target="_blank" rel="noopener">Live ↗</a>`;
  return out;
}

/* Header + footer injected from config */
function injectHeader(active) {
  const el = document.getElementById("site-header");
  if (!el) return;
  const wordmark = window.__CFG && window.__CFG.wordmark ? window.__CFG.wordmark : "OSAGIE UDUEBOR";
  const links = [
    ["home", "Home"], ["about", "About"], ["projects", "Projects"], ["web-development", "Web Dev"],
    ["research", "Research"], ["products", "Products"], ["skills", "Skills"], ["contact", "Contact"]
  ];
  el.innerHTML = `
    <div class="wrap nav">
      <div class="brand"><a href="index.html"><span class="dot"></span>${esc(wordmark)}</a></div>
      <button class="nav-toggle" aria-label="Menu" onclick="document.getElementById('navlinks').classList.toggle('open')">☰</button>
      <nav class="nav-links" id="navlinks">
        ${links.map(([k, label]) => `<a href="${k}.html" class="${active === k ? "active" : ""}">${label}</a>`).join("")}
      </nav>
    </div>`;
}

function injectFooter() {
  const el = document.getElementById("site-footer");
  if (!el) return;
  const cfg = window.__CFG || {};
  const year = new Date().getFullYear();
  const socials = cfg.socials || {};
  const gh = socials.github ? `<a href="${esc(socials.github)}" target="_blank" rel="noopener">GitHub</a>` : "";
  const x = socials.x ? `<a href="${esc(socials.x)}" target="_blank" rel="noopener">X</a>` : "";
  const telegram = socials.telegram ? `<a href="${esc(socials.telegram)}" target="_blank" rel="noopener">Telegram</a>` : "";
  const whatsapp = socials.whatsapp ? `<a href="${esc(socials.whatsapp)}" target="_blank" rel="noopener">WhatsApp</a>` : "";
  el.innerHTML = `
    <div class="wrap">
      <div class="footer-grid">
        <div>
          <div class="brand" style="margin-bottom:10px">${esc(cfg.wordmark || "OSAGIE UDUEBOR")}</div>
          <p class="muted" style="max-width:42ch">${esc(cfg.tagline || "Building digital products. Exploring technology. Turning ideas into systems.")}</p>
        </div>
        <div style="display:flex;gap:28px;flex-wrap:wrap">
          <div><div class="faint" style="font-family:var(--mono);font-size:.7rem;letter-spacing:.1em;text-transform:uppercase;margin-bottom:8px">Explore</div>
            <div style="display:flex;flex-direction:column;gap:6px">
              <a href="projects.html">Projects</a><a href="web-development.html">Web Development</a>
              <a href="research.html">Research</a><a href="scholarship-tracker.html">Scholarship Tracker</a>
            </div></div>
          <div><div class="faint" style="font-family:var(--mono);font-size:.7rem;letter-spacing:.1em;text-transform:uppercase;margin-bottom:8px">Connect</div>
            <div style="display:flex;flex-direction:column;gap:6px">
              ${gh ? gh + " " : ""}${x ? x + " " : ""}${telegram ? telegram + " " : ""}${whatsapp ? whatsapp + " " : ""}<a href="contact.html">Contact</a><a href="admin.html">Admin</a>
            </div></div>
        </div>
      </div>
      <div class="footer-meta">© ${year} ${esc(cfg.name || "Osagie Peter Uduebor")}. Independent multidisciplinary builder. All project statuses are stated honestly.</div>
    </div>`;
}

/* Reveal fallback for pages without the GSAP enhancement. When the motion
   layer is active it owns reveal timing, including dynamically filtered cards. */
function observeReveal() {
  if (window.ParticleSystem) window.ParticleSystem.refresh();
  if (window.SiteAnim && window.SiteAnim.active) {
    window.SiteAnim.refresh();
    return;
  }
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) { els.forEach(e => e.classList.add("in")); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.08 });
  els.forEach(e => io.observe(e));
}
