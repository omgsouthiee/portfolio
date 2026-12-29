import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { MotionDisclosure } from "../components/OriginalPrimitives";
import ProjectModalHost from "../components/ProjectModal";
import { usePortfolioConfig } from "../ConfigContext";
import { data } from "../data";
import { easeOut } from "../motion";

function PageHeader({ eyebrow, title, intro, children }) {
  const reducedMotion = useReducedMotion();
  return (
    <section className="page-hero container">
      <motion.div initial={reducedMotion ? false : { opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reducedMotion ? 0 : 0.55, ease: easeOut }}>
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        {intro && <p>{intro}</p>}
      </motion.div>
      {children}
    </section>
  );
}

function profileSource(path) {
  if (!path) return "/assets/images/profile.svg";
  return path.startsWith("/") || path.startsWith("data:") ? path : `/${path}`;
}

export function AboutPage() {
  const { config } = usePortfolioConfig();
  return (
    <main className="page">
      <PageHeader eyebrow="About / practice" title="Research before reinvention." intro={config.bioShort} />
      <section className="container about-grid">
        <div className="about-portrait">
          <img src={profileSource(config.profileImage)} alt={config.name} />
          <span className="eyebrow">{config.location}</span>
          <h2>{config.name}</h2>
          <p>{config.role}</p>
        </div>
        <div className="about-copy">
          <p className="lead">{config.bioLong}</p>
          <div className="disclosure-list">
            <MotionDisclosure title="A multidisciplinary practice" eyebrow="01 / Scope" defaultOpen>
              <p>Web development, software and AI automation, SaaS and digital products, open-source research, healthcare knowledge infrastructure, entrepreneurship, game development, and education intelligence.</p>
            </MotionDisclosure>
            <MotionDisclosure title="A clear distinction between evidence and proposal" eyebrow="02 / Method">
              <p>Project studies label implemented capabilities separately from research, proposed architecture, and roadmap items. No client, revenue, qualification, or outcome claims are inferred.</p>
            </MotionDisclosure>
            <MotionDisclosure title="Building systems that operate" eyebrow="03 / Outcome">
              <p>The focus is on dependable architecture, usable interfaces, and systems that can continue beyond a demonstration.</p>
            </MotionDisclosure>
          </div>
        </div>
      </section>
    </main>
  );
}

export function ResearchPage() {
  const reducedMotion = useReducedMotion();
  const { medicalAtlas, atlasResearch } = data;
  return (
    <main className="page">
      <PageHeader eyebrow="Research / intelligence" title="Maps, not noise." intro={atlasResearch.intro} />
      <section className="container research-grid">
        <article className="research-feature">
          <span className="eyebrow">Medical Atlas</span>
          <h2>Healthcare knowledge infrastructure.</h2>
          <p>{medicalAtlas.intro}</p>
          <div className="research-columns">
            <div><span className="eyebrow">Specialties mapped</span><ul>{medicalAtlas.specialties.map((item) => <li key={item.name}><strong>{item.name}</strong><span>{item.detail}</span></li>)}</ul></div>
            <div><span className="eyebrow">Open-source index</span><ul>{medicalAtlas.openSource.map((item) => <li key={item.name}><strong>{item.name}</strong><span>{item.note}</span></li>)}</ul></div>
          </div>
          <p className="fine-print">Research only — not clinical guidance or certification.</p>
        </article>
        <article className="research-feature">
          <span className="eyebrow">ATLAS / method</span>
          <h2>A repeatable research pipeline.</h2>
          <motion.ol className="method-list" initial={reducedMotion ? false : "hidden"} whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={{ visible: { transition: { staggerChildren: reducedMotion ? 0 : 0.08 } } }}>
            {atlasResearch.methodology.map((item, index) => (
              <motion.li key={item.step} variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: reducedMotion ? 0 : 0.4, ease: easeOut }}>
                <span>{String(index + 1).padStart(2, "0")}</span><div><strong>{item.step}</strong><p>{item.detail}</p></div>
              </motion.li>
            ))}
          </motion.ol>
          <div className="tag-row">{atlasResearch.domains.map((domain) => <span className="tag" key={domain}>{domain}</span>)}</div>
          <p className="fine-print">{atlasResearch.note}</p>
        </article>
      </section>
    </main>
  );
}

export function SkillsPage() {
  const reducedMotion = useReducedMotion();
  return (
    <main className="page">
      <PageHeader eyebrow="Capabilities / self-assessed" title="A broad building practice." intro="Self-rated proficiency indicators are retained from the portfolio inventory for communication, not presented as certified outcomes." />
      <section className="container skills-grid">
        {data.skills.map((group, groupIndex) => (
          <article className="skill-group" key={group.group}>
            <div className="skill-group-heading"><span className="eyebrow">{String(groupIndex + 1).padStart(2, "0")}</span><h2>{group.group}</h2></div>
            <div className="skill-list">
              {group.items.map((item) => (
                <div className="skill-item" key={item.name}>
                  <div><span>{item.name}</span><span>{item.level}%</span></div>
                  <div className="skill-track"><motion.div className="skill-fill" initial={reducedMotion ? { width: `${item.level}%` } : { width: 0 }} whileInView={{ width: `${item.level}%` }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: reducedMotion ? 0 : 0.65, ease: easeOut }} /></div>
                </div>
              ))}
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}

export function ContactPage() {
  const { config } = usePortfolioConfig();
  const links = [
    { label: "Email", value: config.email, href: `mailto:${config.email}` },
    { label: "X", value: config.handle ? `@${config.handle.replace(/^@/, "")}` : config.socials.x, href: config.socials.x },
    { label: "Telegram", value: config.socials.telegram.replace(/^https?:\/\//, ""), href: config.socials.telegram },
    { label: "WhatsApp", value: "Open a conversation", href: config.socials.whatsapp },
  ].filter((link) => link.href);
  return (
    <main className="page">
      <PageHeader eyebrow="Contact / start here" title="Bring the problem." intro={config.tagline} />
      <section className="container contact-grid">
        <div className="contact-copy"><span className="eyebrow">Location</span><h2>{config.location}</h2><p>{config.bioShort}</p></div>
        <div className="contact-links">
          {links.map((link) => <a key={labelSafe(link.label)} href={link.href} target={link.label === "Email" ? undefined : "_blank"} rel="noreferrer"><span className="eyebrow">{link.label}</span><strong>{link.value}</strong><span aria-hidden="true">↗</span></a>)}
        </div>
      </section>
    </main>
  );
}

function labelSafe(value) { return value.toLowerCase().replace(/[^a-z0-9]+/g, "-"); }

export function ScholarshipsPage() {
  return (
    <main className="page">
      <PageHeader eyebrow="Education / intelligence" title="Scholarship tracker." intro="A structured workspace for discovering, comparing, and tracking international opportunities. Existing entries are kept explicit about verification status." />
      <section className="container scholarships-content">
        <div className="notice"><strong>Illustrative data notice</strong><p>The current inventory contains an example opportunity, not a verified real scholarship. No opportunities are invented here.</p></div>
        <div className="scholarship-list">
          {data.scholarships.map((item) => (
            <article className="scholarship-card" key={item.name}>
              <div className="project-card-top"><span className="eyebrow">{item.demo ? "Example / unverified" : item.status}</span><span className="status-pill">{item.status}</span></div>
              <h2>{item.name}</h2><p>{item.funder} · {item.country} · {item.level}</p>
              <dl><div><dt>Discipline</dt><dd>{item.discipline}</dd></div><div><dt>Coverage</dt><dd>{item.coverage}</dd></div><div><dt>Closes</dt><dd>{item.closes}</dd></div><div><dt>Source</dt><dd>{item.source}</dd></div></dl>
              {item.link && <a className="text-link" href={item.link} target="_blank" rel="noreferrer">Official source ↗</a>}
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

function Field({ label, field, form, setForm, textarea = false }) {
  return <label className="form-field"><span>{label}</span>{textarea ? <textarea rows={4} value={form[field] || ""} onChange={(event) => setForm((current) => ({ ...current, [field]: event.target.value }))} /> : <input value={form[field] || ""} onChange={(event) => setForm((current) => ({ ...current, [field]: event.target.value }))} />}</label>;
}

function SocialField({ label, field, form, setForm }) {
  return <label className="form-field"><span>{label}</span><input value={form.socials?.[field] || ""} onChange={(event) => setForm((current) => ({ ...current, socials: { ...current.socials, [field]: event.target.value } }))} /></label>;
}

function imageInput(label, field, form, setForm) {
  return <label className="form-field file-field"><span>{label}</span><input type="file" accept="image/*" onChange={(event) => { const file = event.target.files?.[0]; if (!file) return; const reader = new FileReader(); reader.onload = () => setForm((current) => ({ ...current, [field]: reader.result })); reader.readAsDataURL(file); }} /><small>Saved locally as a data URL.</small></label>;
}

export function AdminPage() {
  const { config, updateConfig } = usePortfolioConfig();
  const [form, setForm] = useState(() => ({ ...config, socials: { ...config.socials } }));
  const [saved, setSaved] = useState(false);
  useEffect(() => { setForm({ ...config, socials: { ...config.socials } }); }, [config]);
  const save = (event) => { event.preventDefault(); updateConfig(form); setSaved(true); };
  return (
    <main className="page">
      <PageHeader eyebrow="Admin / local preview" title="Edit your identity." intro="This redesign saves profile edits in this browser without a token. The legacy Netlify admin remains available for live persistence." />
      <section className="container admin-layout">
        <form className="admin-form" onSubmit={save}>
          <div className="form-grid">
            <Field label="Full name" field="name" form={form} setForm={setForm} />
            <Field label="X handle" field="handle" form={form} setForm={setForm} />
            <Field label="Wordmark" field="wordmark" form={form} setForm={setForm} />
            <Field label="Location" field="location" form={form} setForm={setForm} />
            <Field label="Role / positioning" field="role" form={form} setForm={setForm} />
            <Field label="Email" field="email" form={form} setForm={setForm} />
            <Field label="Tagline" field="tagline" form={form} setForm={setForm} />
            <Field label="Short bio" field="bioShort" form={form} setForm={setForm} textarea />
            <Field label="Long bio" field="bioLong" form={form} setForm={setForm} textarea />
          </div>
          <div className="form-grid">
            <SocialField label="X URL" field="x" form={form} setForm={setForm} />
            <SocialField label="Telegram URL" field="telegram" form={form} setForm={setForm} />
            <SocialField label="WhatsApp URL" field="whatsapp" form={form} setForm={setForm} />
            <SocialField label="Email URL" field="email" form={form} setForm={setForm} />
          </div>
          <div className="form-grid">
            {imageInput("Profile image", "profileImage", form, setForm)}
            {imageInput("Banner / cover image", "coverImage", form, setForm)}
          </div>
          <div className="admin-actions"><button className="button-link" type="submit">Save local changes</button>{saved && <span role="status">Saved in this browser.</span>}<a className="text-link" href="/admin.html">Open legacy admin</a></div>
        </form>
        <aside className="admin-preview"><span className="eyebrow">Preview</span><img src={profileSource(form.profileImage)} alt="Profile preview" />{form.coverImage && <img className="cover-preview" src={profileSource(form.coverImage)} alt="Banner preview" />}<h2>{form.name}</h2><p>{form.role}</p></aside>
      </section>
    </main>
  );
}

export function ProjectDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const project = data.projects.find((item) => item.slug === slug);
  if (!project) return <NotFound />;
  return <main className="page"><PageHeader eyebrow="Project / detail" title={project.title} intro={project.summary}><Link className="text-link" to="/projects">← Back to projects</Link></PageHeader><ProjectModalHost project={project} onClose={() => navigate("/projects")} /></main>;
}

export function NotFound() {
  return <main className="page"><PageHeader eyebrow="404" title="This page is not in the system." intro="Return to the project index or the opening profile."><Link className="button-link" to="/">Return home ↗</Link></PageHeader></main>;
}
