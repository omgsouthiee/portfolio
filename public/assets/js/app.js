/* Page renderers. Each top-level page declares <body data-page="..."> and a
   <main id="content">. This file loads config, renders the page, and wires up
   any interactivity (filters, search). */

/* ---------- shared bits ---------- */
function statusLegend() {
  return `<div class="note" style="margin-top:18px">
    <b>Status legend:</b>
    <span class="badge completed">Completed</span> implemented &amp; verified ·
    <span class="badge in-progress">In progress</span> actively developed ·
    <span class="badge planned">Planned</span> defined, not built ·
    <span class="badge exploratory">Exploratory</span> researched, no build commitment.
  </div>`;
}

function projectCard(p) {
  return `<article class="card project-card reveal" data-project-card="${esc(p.slug)}" data-tilt style="--card-accent:${catColor(p.categories[0] || "research")}">
    <div class="preview particle-preview" data-project-open role="button" tabindex="0" aria-haspopup="dialog" aria-label="Expand particle detail for ${esc(p.title)}">
      <div class="particle-fallback">${previewSVG(p)}</div>
      <canvas class="project-particle-canvas" data-particle-bubble="${esc(p.slug)}" aria-hidden="true"></canvas>
      <span class="particle-preview-label">PARTICLE STUDY / EXPAND</span>
    </div>
    <div class="body">
      <div class="meta">${p.categories.map(catLabel).join(" · ")}</div>
      <h3>${esc(p.title)}</h3>
      <p class="muted" style="margin:6px 0 12px">${esc(p.summary)}</p>
      ${statusBadge(p.status)}
      <div class="stack" style="margin-top:12px">${tagsHTML(p.tags)}</div>
      <a class="case-link" href="project.html?slug=${encodeURIComponent(p.slug)}">Full case study ↗</a>
    </div>
  </article>`;
}

function getParam(name) {
  return new URLSearchParams(location.search).get(name);
}

/* ---------- HOME ---------- */
function renderHome(c, cfg) {
  const projects = window.PROJECTS || [];
  const featured = projects.filter(p => p.featured);
  const cats = window.CATEGORIES || [];
  const inProgress = projects.filter(p => p.status === "In progress").length;
  const handle = String(cfg.handle || "").trim().replace(/^@/, "");
  const xUrl = cfg.socials && cfg.socials.x ? cfg.socials.x : "";
  const telegramUrl = cfg.socials && cfg.socials.telegram ? cfg.socials.telegram : "";
  const whatsappUrl = cfg.socials && cfg.socials.whatsapp ? cfg.socials.whatsapp : "";
  const coverImage = cfg.coverImage || "";
  c.innerHTML = `
    <section class="hero home-hero x-profile-hero">
      <div class="wrap">
        <div class="x-profile-card reveal">
          <div class="x-profile-cover visual-frame${coverImage ? " has-cover-image" : ""}">
            ${coverImage ? `<img class="x-cover-image" src="${esc(coverImage)}" alt="" aria-hidden="true">` : ""}
            <canvas id="system-visual" data-particle-bubble="hero" role="img" aria-label="Animated black particle cover representing web, AI, SaaS, healthcare, research, and game development"></canvas>
            <div class="x-cover-label"><span>${coverImage ? "PROFILE COVER" : "LIVING SYSTEM MAP"}</span><span>${cats.length} DISCIPLINES</span></div>
          </div>
          <div class="x-profile-content">
            <div class="x-profile-topline">
              <img class="x-profile-avatar" src="${esc(cfg.profileImage || "assets/images/profile.svg")}" alt="${esc(cfg.name || "Osagie Peter Uduebor")} profile picture">
              <div class="x-profile-actions">
                <a class="btn btn-primary" href="projects.html">View work</a>
                <a class="btn" href="contact.html">Contact</a>
                ${xUrl ? `<a class="btn btn-ghost" href="${esc(xUrl)}" target="_blank" rel="noopener">X profile ↗</a>` : ""}
                ${telegramUrl ? `<a class="btn btn-ghost" href="${esc(telegramUrl)}" target="_blank" rel="noopener">Telegram ↗</a>` : ""}
                ${whatsappUrl ? `<a class="btn btn-ghost" href="${esc(whatsappUrl)}" target="_blank" rel="noopener">WhatsApp ↗</a>` : ""}
              </div>
            </div>
            <div class="x-profile-identity">
              <h1 class="x-profile-name">${esc(cfg.name || "Osagie Peter Uduebor")}</h1>
              <div class="x-profile-handle">${handle ? `@${esc(handle)}` : "Handle not set"}</div>
              <div class="x-profile-role">${esc(cfg.role || "Independent multidisciplinary builder")}</div>
              <p class="x-profile-bio">${esc(cfg.bioShort || "")}</p>
              <div class="x-profile-meta">
                ${cfg.location ? `<span>${esc(cfg.location)}</span>` : ""}
                ${cfg.email ? `<a href="mailto:${esc(cfg.email)}">${esc(cfg.email)}</a>` : ""}
              </div>
              <div class="x-profile-tagline">${esc(cfg.tagline || "Building digital products. Exploring technology. Turning ideas into systems.")}</div>
            </div>
            <div class="x-profile-stats" aria-label="Portfolio statistics">
              <span><b>${cats.length}</b> disciplines</span>
              <span><b>${projects.length}</b> projects</span>
              <span><b>${inProgress}</b> in progress</span>
            </div>
          </div>
        </div>
        <a class="scroll-cue" href="#selected-work">Scroll to explore</a>
      </div>
    </section>

    <div class="marquee" aria-label="Disciplines represented">
      <div class="marquee-track">
        ${[...cats, ...cats].map(cat => `<span>${esc(cat.label)}</span>`).join("")}
      </div>
    </div>

    <section class="stats-section" style="padding-top:0">
      <div class="wrap">
        <div class="stat-row reveal">
          <div class="stat"><div class="n" data-count="${cats.length}" data-number-flow><number-flow>${cats.length}</number-flow></div><div class="l">Disciplines represented</div></div>
          <div class="stat"><div class="n" data-count="${projects.length}" data-number-flow><number-flow>${projects.length}</number-flow></div><div class="l">Documented projects</div></div>
          <div class="stat"><div class="n" data-count="${inProgress}" data-number-flow><number-flow>${inProgress}</number-flow></div><div class="l">Actively in development</div></div>
          <div class="stat"><div class="n" data-count="1" data-number-flow><number-flow>1</number-flow></div><div class="l">Independent practice</div></div>
        </div>
      </div>
    </section>

    <section id="selected-work" class="work-showcase">
      <div class="wrap">
        <div class="section-head reveal">
          <div><div class="eyebrow">Selected work</div><h2>Flagship projects</h2></div>
          <a class="btn btn-ghost" href="projects.html">All projects</a>
        </div>
        <div class="grid grid-3">
          ${featured.map(projectCard).join("")}
        </div>
      </div>
    </section>

    <section class="scope-section" style="background:var(--surface-2);border-top:1px solid var(--line);border-bottom:1px solid var(--line)">
      <div class="wrap">
        <div class="section-head reveal">
          <div><div class="eyebrow">Scope</div><h2>Major areas of work</h2>
          <p>Built around one consistent philosophy: research before reinventing, solve actual problems, and develop systems that operate beyond a demonstration.</p></div>
        </div>
        <div class="discipline-list">
          ${cats.map((cat, index) => `<a class="discipline-row reveal" href="projects.html?cat=${encodeURIComponent(cat.key)}">
            <span class="discipline-number">${String(index + 1).padStart(2, "0")}</span>
            <span class="discipline-name">${esc(cat.label)}</span>
            <span class="discipline-count">${projects.filter(p => p.categories.includes(cat.key)).length} ${projects.filter(p => p.categories.includes(cat.key)).length === 1 ? "project" : "projects"}</span>
            <span class="discipline-arrow">↗</span>
          </a>`).join("")}
        </div>
        ${statusLegend()}
      </div>
    </section>

    <section class="home-cta">
      <div class="wrap reveal cta-inner">
        <div class="eyebrow">The next system</div>
        <h2>Have a system to build?</h2>
        <p>From functional websites to AI automation, SaaS, and research infrastructure — explore the work, then get in touch.</p>
        <div class="hero-actions">
          <a class="btn btn-accent" href="contact.html">Start a conversation →</a>
          <a class="btn" href="research.html">See the research</a>
        </div>
      </div>
    </section>`;
  revealResponsive();
}

function revealResponsive(){ /* placeholder for any post-render adjust */ }

/* ---------- ABOUT ---------- */
function renderAbout(c, cfg) {
  c.innerHTML = `
    <section class="hero" style="padding-bottom:30px">
      <div class="wrap reveal">
        <div class="eyebrow">About</div>
        <h1>Independent multidisciplinary builder</h1>
        <p class="lead">${esc(cfg.bioLong || cfg.bioShort || "")}</p>
      </div>
    </section>
    <section style="padding-top:10px">
      <div class="wrap grid grid-2">
        <div class="reveal">
          <h2>How I work</h2>
          <p class="muted">My approach is consistent across every discipline:</p>
          <ul class="clean">
            <li><b>Build useful things.</b> Output that solves a real problem, not a demonstration.</li>
            <li><b>Research before reinventing.</b> Discover what already exists, verify it, and reuse it.</li>
            <li><b>Solve actual problems.</b> Start from the constraint, not the trend.</li>
            <li><b>Develop systems that operate beyond a demo.</b> Architecture, auth, data, and operations matter.</li>
            <li><b>Work across disciplines.</b> Web, software, AI, SaaS, healthcare, commerce, games, and education intelligence.</li>
          </ul>
          <div class="callout" style="margin-top:18px">Nothing here is fabricated. Where a capability is proposed but not yet implemented, the project status says so.</div>
        </div>
        <div class="reveal">
          <h2>Disciplines</h2>
          <div class="grid grid-2" style="gap:12px">
            ${(window.CATEGORIES||[]).map(cat => `<div class="card" style="padding:18px"><h4 style="margin:0">${esc(cat.label)}</h4></div>`).join("")}
          </div>
        </div>
      </div>
    </section>

    <section style="background:var(--surface-2);border-top:1px solid var(--line);border-bottom:1px solid var(--line)">
      <div class="wrap reveal">
        <div class="eyebrow">Professional development & research</div>
        <h2>Beyond the product work</h2>
        <p class="muted">A multidisciplinary base that supports the build work above — without inventing employment history or academic achievements.</p>
        <div class="grid grid-2" style="margin-top:10px">
          <div class="card"><h3>Human resource management</h3><p class="muted">Recruitment, talent acquisition, HR administration, organizational behaviour, workforce development, business writing, research, and administrative systems.</p></div>
          <div class="card"><h3>Independent research</h3><p class="muted">Technology discovery, comparative evaluation, open-source intelligence, academic and business research, and product strategy.</p></div>
        </div>
      </div>
    </section>`;
}

/* ---------- PROJECTS (filterable directory) ---------- */
function renderProjects(c, cfg) {
  const projects = window.PROJECTS || [];
  const cats = window.CATEGORIES || [];
  const initialCat = getParam("cat");
  c.innerHTML = `
    <section class="hero" style="padding-bottom:20px">
      <div class="wrap reveal">
        <div class="eyebrow">Projects</div>
        <h1>Project directory</h1>
        <p class="lead">A searchable, filterable inventory across nine categories. Each case study states its real status.</p>
        <input id="ps" class="field" style="max-width:420px;margin-top:18px;padding:12px 14px;border:1px solid var(--line-strong);border-radius:10px;width:100%;font-size:1rem" placeholder="Search projects, tags, stacks…">
      </div>
    </section>
    <section style="padding-top:10px">
      <div class="wrap">
        <div class="filters" id="filters">
          <button class="chip active" data-cat="all">All</button>
          ${cats.map(cat => `<button class="chip" data-cat="${cat.key}">${esc(cat.label)}</button>`).join("")}
        </div>
        <div class="grid grid-3" id="grid">
          ${projects.map(projectCard).join("")}
        </div>
        ${statusLegend()}
      </div>
    </section>`;

  const grid = c.querySelector("#grid");
  const search = c.querySelector("#ps");
  let activeCat = initialCat && cats.find(x => x.key === initialCat) ? initialCat : "all";
  // reflect initial cat in chips
  c.querySelectorAll(".chip").forEach(ch => ch.classList.toggle("active", ch.dataset.cat === activeCat));

  function apply() {
    const q = (search.value || "").toLowerCase();
    grid.innerHTML = projects.filter(p => {
      const inCat = activeCat === "all" || p.categories.includes(activeCat);
      const hay = (p.title + " " + p.summary + " " + (p.tags||[]).join(" ") + " " + (p.stack||[]).join(" ")).toLowerCase();
      return inCat && (!q || hay.includes(q));
    }).map(projectCard).join("") || `<div class="empty" style="grid-column:1/-1">No projects match your filters.</div>`;
    observeReveal();
  }
  c.querySelectorAll(".chip").forEach(ch => ch.addEventListener("click", () => {
    activeCat = ch.dataset.cat;
    c.querySelectorAll(".chip").forEach(x => x.classList.toggle("active", x === ch));
    apply();
  }));
  search.addEventListener("input", apply);
  // Apply a category supplied in the URL as well as subsequent filter clicks.
  apply();
}

/* ---------- PROJECT DETAIL ---------- */
function renderProject(c, cfg) {
  const slug = getParam("slug");
  const p = (window.PROJECTS || []).find(x => x.slug === slug);
  if (!p) { c.innerHTML = `<section class="hero"><div class="wrap"><h1>Project not found</h1><p class="muted">Return to the <a href="projects.html" style="color:var(--accent)">project directory</a>.</p></div></section>`; return; }
  const links = linkList(p.links);
  c.innerHTML = `
    <section class="case-hero">
      <div class="wrap reveal">
        <a class="muted" href="projects.html" style="font-size:.9rem">← All projects</a>
        <div style="margin:14px 0 8px">${p.categories.map(catLabel).map(l => `<span class="tag">${esc(l)}</span>`).join(" ")} ${statusBadge(p.status)}</div>
        <h1>${esc(p.title)}</h1>
        <p class="lead">${esc(p.summary)}</p>
      </div>
    </section>
    <section style="padding-top:0">
      <div class="wrap case-grid">
        <div class="case-body reveal">
          ${p.problem ? `<h2>Problem</h2><p>${esc(p.problem)}</p>` : ""}
          ${p.vision ? `<h2>Vision</h2><p>${esc(p.vision)}</p>` : ""}
          ${p.research ? `<h2>Research</h2><p>${esc(p.research)}</p>` : ""}
          ${p.architecture ? `<h2>Architecture</h2><p>${esc(p.architecture)}</p>` : ""}
          ${p.features && p.features.length ? `<h2>Implemented &amp; planned features</h2>${listHTML(p.features)}` : ""}
          ${p.stack && p.stack.length ? `<h2>Technology stack</h2><div class="stack" style="display:flex;flex-wrap:wrap;gap:8px">${tagsHTML(p.stack)}</div>` : ""}
          ${p.challenges ? `<h2>Engineering challenges</h2><p>${esc(p.challenges)}</p>` : ""}
          ${p.results && p.results.length ? `<h2>Results &amp; milestones</h2>${listHTML(p.results)}` : ""}
          ${p.narrative ? `<h2>Narrative elements</h2>${listHTML(p.narrative)}` : ""}
          ${p.roadmap && p.roadmap.length ? `<h2>Roadmap</h2>${listHTML(p.roadmap)}` : ""}
          ${p.statusNote ? `<div class="note" style="margin-top:18px"><b>Status note:</b> ${esc(p.statusNote)}</div>` : ""}
          ${links ? `<div style="margin-top:20px">${links}</div>` : ""}
        </div>
        <aside class="case-aside reveal">
          <div class="card">
            <div class="preview" style="margin:-26px -26px 14px;border-radius:var(--radius-lg) var(--radius-lg) 0 0;border:0">${previewSVG(p)}</div>
            <div class="fact"><div class="k">Status</div><div class="v">${statusBadge(p.status)}</div></div>
            <div class="fact"><div class="k">Category</div><div class="v">${p.categories.map(catLabel).join(", ")}</div></div>
            ${p.year ? `<div class="fact"><div class="k">Period</div><div class="v">${esc(p.year)}</div></div>` : ""}
            ${p.tags && p.tags.length ? `<div class="fact"><div class="k">Tags</div><div class="v">${tagsHTML(p.tags)}</div></div>` : ""}
          </div>
          <a class="btn" href="projects.html" style="justify-content:center">← Back to directory</a>
        </aside>
      </div>
    </section>`;
}

/* ---------- WEB DEVELOPMENT ---------- */
function renderWebDev(c, cfg) {
  const web = (window.PROJECTS || []).filter(p => p.categories.includes("web"));
  const capabilities = [
    "Responsive website development", "Frontend architecture", "Backend development",
    "Database architecture", "Authentication & authorization", "API integration",
    "E-commerce systems", "Payment integration", "SaaS platforms", "Cloud infrastructure",
    "Deployment & hosting", "Security & session management", "Testing & debugging",
    "Performance optimization", "Administrative dashboards", "Content & inventory management"
  ];
  c.innerHTML = `
    <section class="hero" style="padding-bottom:20px">
      <div class="wrap reveal">
        <div class="eyebrow">Category A — Website & Full-Stack Development</div>
        <h1>Website & full-stack development</h1>
        <p class="lead">Presented as the ability to build functional digital products — not merely attractive landing pages. Storefronts, SaaS platforms, admin consoles, auth, payments, and deployment.</p>
      </div>
    </section>
    <section style="padding-top:10px">
      <div class="wrap grid grid-2">
        <div class="reveal">
          <h2>Capabilities demonstrated</h2>
          <div class="grid grid-2" style="gap:10px;margin-top:8px">
            ${capabilities.map(cap => `<div class="card" style="padding:14px 16px"><p style="margin:0;font-size:.95rem">${esc(cap)}</p></div>`).join("")}
          </div>
        </div>
        <div class="reveal">
          <h2>Selected web work</h2>
          <div class="grid" style="gap:18px">${web.map(projectCard).join("")}</div>
        </div>
      </div>
    </section>
    <section style="background:var(--surface-2);border-top:1px solid var(--line);border-bottom:1px solid var(--line)">
      <div class="wrap reveal">
        <div class="callout">Website development here means functional systems: server-rendered storefronts, authenticated accounts, inventory, reservations, payments, and an operations console the owner can run a business from. Research or proposed integrations are not represented as completed implementations.</div>
        <div style="margin-top:18px"><a class="btn" href="projects.html?cat=web">All web projects →</a></div>
        ${statusLegend()}
      </div>
    </section>`;
}

/* ---------- RESEARCH ---------- */
function renderResearch(c, cfg) {
  const med = window.MEDICAL_ATLAS || {};
  const atlas = window.ATLAS_RESEARCH || {};
  c.innerHTML = `
    <section class="hero" style="padding-bottom:20px">
      <div class="wrap reveal">
        <div class="eyebrow">Research & Intelligence</div>
        <h1>Research portfolio</h1>
        <p class="lead">Two substantial research initiatives: a medical knowledge-infrastructure map, and an open-source technology intelligence system. Research only — no clinical validation or certification is claimed.</p>
      </div>
    </section>
    <section style="padding-top:10px">
      <div class="wrap grid grid-2">
        <div class="reveal">
          <h2>MEDICAL ATLAS</h2>
          <p class="muted">${esc(med.intro || "")}</p>
          <h4 style="margin-top:18px">Specialty coverage</h4>
          ${listHTML((med.specialties||[]).map(s => `<b>${esc(s.name)}</b> — ${esc(s.detail)}`))}
          <h4 style="margin-top:18px">Open-source examples</h4>
          ${listHTML((med.openSource||[]).map(s => `<b>${esc(s.name)}</b> — ${esc(s.note)}`))}
          <h4 style="margin-top:18px">Objectives</h4>
          ${listHTML(med.objectives||[])}
        </div>
        <div class="reveal">
          <h2>ATLAS</h2>
          <p class="muted">${esc(atlas.intro || "")}</p>
          <h4 style="margin-top:18px">Methodology</h4>
          ${listHTML((atlas.methodology||[]).map(m => `<b>${esc(m.step)}</b> — ${esc(m.detail)}`))}
          <h4 style="margin-top:18px">Research domains</h4>
          <div class="stack" style="display:flex;flex-wrap:wrap;gap:8px">${tagsHTML(atlas.domains||[])}</div>
          <div class="note" style="margin-top:18px">${esc(atlas.note || "")}</div>
          <div style="margin-top:18px"><a class="btn" href="projects.html?cat=research">Related project entries →</a></div>
        </div>
      </div>
    </section>`;
}

/* ---------- PRODUCTS ---------- */
function renderProducts(c, cfg) {
  const slugs = ["merit", "syncral", "dusk-and-dew", "scholarship-tracker"];
  const items = slugs.map(s => (window.PROJECTS||[]).find(p => p.slug === s)).filter(Boolean);
  c.innerHTML = `
    <section class="hero" style="padding-bottom:20px">
      <div class="wrap reveal">
        <div class="eyebrow">Products & Ventures</div>
        <h1>Digital products</h1>
        <p class="lead">SaaS, automation platforms, commerce, and education intelligence — products designed to operate as real systems.</p>
      </div>
    </section>
    <section style="padding-top:10px">
      <div class="wrap grid grid-2">
        ${items.map(projectCard).join("")}
      </div>
      <div class="wrap" style="margin-top:24px">${statusLegend()}</div>
    </section>`;
}

/* ---------- SKILLS ---------- */
function renderSkills(c, cfg) {
  const groups = window.SKILLS || [];
  c.innerHTML = `
    <section class="hero" style="padding-bottom:20px">
      <div class="wrap reveal">
        <div class="eyebrow">Capabilities</div>
        <h1>Skills & capabilities</h1>
        <p class="lead">A structured view across disciplines. Levels are self-rated proficiency indicators for communication only.</p>
      </div>
    </section>
    <section style="padding-top:10px">
      <div class="wrap">
        ${groups.map(g => `
          <div class="skill-group reveal">
            <h4>${esc(g.group)}</h4>
            <div class="bars">
              ${g.items.map(it => `
                <div class="bar">
                  <div class="name">${esc(it.name)}</div>
                  <div class="track"><div class="fill" style="width:${it.level}%"></div></div>
                </div>`).join("")}
            </div>
          </div>`).join("")}
      </div>
    </section>`;
}

/* ---------- CONTACT ---------- */
function renderContact(c, cfg) {
  const socials = cfg.socials || {};
  c.innerHTML = `
    <section class="hero" style="padding-bottom:20px">
      <div class="wrap reveal" style="max-width:760px">
        <div class="eyebrow">Contact</div>
        <h1>Let's build something useful</h1>
        <p class="lead">Open to website & full-stack development, software and AI automation, SaaS, research infrastructure, and digital-commerce work.</p>
        <div style="margin:18px 0;display:flex;flex-wrap:wrap;gap:10px">
          ${cfg.email ? `<a class="btn btn-primary" href="mailto:${esc(cfg.email)}">${esc(cfg.email)}</a>` : ""}
          ${socials.github ? `<a class="btn" href="${esc(socials.github)}" target="_blank" rel="noopener">GitHub ↗</a>` : ""}
          ${socials.x ? `<a class="btn" href="${esc(socials.x)}" target="_blank" rel="noopener">X ↗</a>` : ""}
          ${socials.telegram ? `<a class="btn" href="${esc(socials.telegram)}" target="_blank" rel="noopener">Telegram ↗</a>` : ""}
          ${socials.whatsapp ? `<a class="btn" href="${esc(socials.whatsapp)}" target="_blank" rel="noopener">WhatsApp ↗</a>` : ""}
          ${socials.linkedin ? `<a class="btn" href="${esc(socials.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a>` : ""}
        </div>
        <form id="cf" class="card" style="margin-top:10px" onsubmit="return buildMail(event)">
          <div class="field"><label>Name</label><input required name="name" placeholder="Your name"></div>
          <div class="field"><label>Email</label><input required type="email" name="email" placeholder="you@email.com"></div>
          <div class="field"><label>Message</label><textarea required name="msg" placeholder="What would you like to build?"></textarea></div>
          <button class="btn btn-accent" type="submit">Open email draft</button>
          <span class="hint" style="margin-left:10px">This opens your email client — no data is stored.</span>
        </form>
      </div>
    </section>`;
}
function buildMail(e) {
  e.preventDefault();
  const f = e.target;
  const cfg = window.__CFG || {};
  const to = cfg.email || "osagieuduebor6@gmail.com";
  const subj = encodeURIComponent("Portfolio enquiry from " + f.name.value);
  const body = encodeURIComponent(`Name: ${f.name.value}\nEmail: ${f.email.value}\n\n${f.msg.value}`);
  location.href = `mailto:${to}?subject=${subj}&body=${body}`;
  return false;
}

/* ---------- SCHOLARSHIP TRACKER ---------- */
function renderScholarship(c, cfg) {
  const schema = window.SCHOLARSHIP_SCHEMA || [];
  const rows = window.SCHOLARSHIPS || [];
  const filters = window.SCHOLARSHIP_FILTERS || [];
  c.innerHTML = `
    <section class="hero" style="padding-bottom:20px">
      <div class="wrap reveal">
        <div class="eyebrow">Category D — International Scholarship Tracker</div>
        <h1>Scholarship intelligence & tracking</h1>
        <p class="lead">A dedicated product initiative to make international scholarship discovery and application research organized and accessible — treated as a separate product, not a personal page.</p>
      </div>
    </section>
    <section style="padding-top:10px">
      <div class="wrap grid grid-2">
        <div class="reveal">
          <h2>The problem</h2>
          <p class="muted">Opportunities are scattered across university sites, government portals, embassies, research institutions, foundations, and individual programme pages. Applicants struggle to verify legitimacy, compare eligibility, understand funding, and track deadlines.</p>
          <h2>Intended coverage</h2>
          ${listHTML(["Government-funded scholarships","University-funded scholarships","Fully funded postgraduate programmes","Undergraduate opportunities","Master's & doctoral programmes","Research fellowships","International exchange programmes","Country- and institution-specific funding"])}
          <h2>Proposed user capabilities</h2>
          ${listHTML(["Search & filter by country, level, discipline, funding type","Discover fully funded opportunities","Save & track deadlines","Organize application progress","Compare requirements","Access official sources"])}
        </div>
        <div class="reveal">
          <h2>Listing schema (18 fields)</h2>
          <div class="table-wrap"><table><thead><tr><th>#</th><th>Field</th></tr></thead><tbody>
            ${schema.map((s,i) => `<tr><td>${i+1}</td><td>${esc(s.label)}</td></tr>`).join("")}
          </tbody></table></div>
          <h2 style="margin-top:22px">Planned filters</h2>
          <div class="stack" style="display:flex;flex-wrap:wrap;gap:8px">${tagsHTML(filters)}</div>
          <div class="note" style="margin-top:18px">Advanced capabilities (deadline reminders, scholarship matching, eligibility comparison, new-opportunity alerts, duplicate detection, source verification, document tracking) are <b>proposed</b> until implemented and tested.</div>
        </div>
      </div>
    </section>
    <section style="background:var(--surface-2);border-top:1px solid var(--line);border-bottom:1px solid var(--line)">
      <div class="wrap reveal">
        <div class="eyebrow">Current data</div>
        <h2>Tracker preview</h2>
        <p class="muted">The schema is implemented; live, verified opportunities are not yet loaded. No scholarship, deadline, funding amount, or URL is invented below.</p>
        <div class="table-wrap" style="margin-top:14px"><table>
          <thead><tr>${schema.map(s => `<th>${esc(s.label)}</th>`).join("")}</tr></thead>
          <tbody>
            ${rows.map(r => `<tr>${schema.map(s => {
              const v = r[s.key];
              if (s.key === "link") return `<td>${v ? `<a href="${esc(v)}" target="_blank" rel="noopener">Official ↗</a>` : "—"}</td>`;
              if (s.key === "status") return `<td>${statusBadge(v)}</td>`;
              return `<td>${esc(v) || "—"}</td>`;
            }).join("")}</tr>`).join("")}
          </tbody>
        </table></div>
        <div class="note" style="margin-top:16px"><b>Data integrity:</b> expired opportunities will be labelled; statuses distinguish Open, Upcoming, Closed, Unverified, and Archived. Verify the actual implementation before describing it as a live tracker.</div>
        ${statusLegend()}
      </div>
    </section>`;
}

/* ---------- BOOT ---------- */
(async function () {
  const cfg = await loadConfig();
  window.__CFG = cfg;
  // The art direction is intentionally fixed to white with black text and motion graphics.
  const page = document.body.getAttribute("data-page");
  injectHeader(page);
  injectFooter();
  const content = document.getElementById("content");
  const renderers = {
    home: renderHome, about: renderAbout, projects: renderProjects, project: renderProject,
    "web-development": renderWebDev, research: renderResearch, products: renderProducts,
    skills: renderSkills, contact: renderContact, "scholarship-tracker": renderScholarship
  };
  (renderers[page] || renderHome)(content, cfg);
  if (window.ParticleSystem) window.ParticleSystem.init();
  if (window.SiteAnim) window.SiteAnim.init();
  else observeReveal();
})();
