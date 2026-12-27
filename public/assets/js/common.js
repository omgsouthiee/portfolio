/* Shared helpers: config loading, header/footer, badges, stylized previews. */

const CATEGORY_COLORS = {
  web: "#2E5E4E", software: "#3B5A8A", ai: "#6B4A8A", saas: "#2F6B3F",
  healthcare: "#B0552F", research: "#4A4A48", entrepreneurship: "#B8914F",
  gaming: "#5A3B6B", edtech: "#2E7D8A"
};

const STATUS_CLASS = {
  "Completed": "completed",
  "In progress": "in-progress",
  "Planned": "planned",
  "Exploratory": "exploratory"
};

async function loadConfig() {
  let cfg = {};
  try {
    const r = await fetch("config.json", { cache: "no-store" });
    if (r.ok) cfg = await r.json();
  } catch (e) {}
  try {
    const r = await fetch("/api/config", { cache: "no-store" });
    if (r.ok) cfg = await r.json();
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
  return CATEGORY_COLORS[key] || "#2E5E4E";
}

/* Stylized, honest project preview — an abstract UI mockup, not a fake screenshot. */
function previewSVG(project) {
  const color = catColor((project.categories && project.categories[0]) || "research");
  const title = (project.title || "Project").toUpperCase();
  return `<svg viewBox="0 0 480 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustrative preview for ${title}">
    <rect width="480" height="300" fill="#FBF9F5"/>
    <rect x="0" y="0" width="480" height="34" fill="#FFFFFF" stroke="#00000018"/>
    <circle cx="20" cy="17" r="4" fill="#E2B7B0"/><circle cx="36" cy="17" r="4" fill="#E9D8A6"/><circle cx="52" cy="17" r="4" fill="#A7C9B8"/>
    <rect x="150" y="11" width="200" height="12" rx="6" fill="#0000000f"/>
    <rect x="24" y="58" width="150" height="14" rx="7" fill="${color}" opacity="0.85"/>
    <rect x="24" y="84" width="280" height="9" rx="4.5" fill="#00000014"/>
    <rect x="24" y="100" width="240" height="9" rx="4.5" fill="#00000010"/>
    <rect x="24" y="116" width="200" height="9" rx="4.5" fill="#0000000d"/>
    <rect x="24" y="150" width="200" height="120" rx="12" fill="#FFFFFF" stroke="#00000012"/>
    <rect x="244" y="150" width="212" height="56" rx="12" fill="#FFFFFF" stroke="#00000012"/>
    <rect x="244" y="214" width="212" height="56" rx="12" fill="${color}" opacity="0.10" stroke="${color}" stroke-opacity="0.3"/>
    <text x="244" y="248" font-family="monospace" font-size="11" fill="${color}" letter-spacing="1">${title}</text>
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
              ${gh ? gh + " " : ""}<a href="contact.html">Contact</a><a href="admin.html">Admin</a>
            </div></div>
        </div>
      </div>
      <div class="footer-meta">© ${year} ${esc(cfg.name || "Osagie Peter Uduebor")}. Independent multidisciplinary builder. All project statuses are stated honestly.</div>
    </div>`;
}

/* Reveal fallback for pages without the GSAP enhancement. When the motion
   layer is active it owns reveal timing, including dynamically filtered cards. */
function observeReveal() {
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

function setAccent(hex) {
  if (hex && /^#?[0-9a-fA-F]{3,6}$/.test(hex)) {
    if (hex[0] !== "#") hex = "#" + hex;
    document.documentElement.style.setProperty("--accent", hex);
  }
}
