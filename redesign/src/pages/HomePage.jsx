import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import LiquidGlass from "liquid-glass-react";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "../components/affectui/Button";
import { Marquee } from "../components/magicui/Marquee";
import ParticleField from "../components/ParticleField";
import NumberFlowNumber from "../components/NumberFlowNumber";
import ProjectCard from "../components/ProjectCard";
import ProjectModalHost from "../components/ProjectModal";
import { MotionDisclosure, OrbitMark } from "../components/OriginalPrimitives";
import { usePortfolioConfig } from "../ConfigContext";
import { data } from "../data";
import { easeOut } from "../motion";

export default function HomePage() {
  const { config } = usePortfolioConfig();
  const navigate = useNavigate();
  const reducedMotion = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState(null);
  const inProgress = data.projects.filter((project) => project.status === "In progress").length;
  const featured = data.projects.filter((project) => project.featured).slice(0, 3);
  const profileSrc = config.profileImage?.startsWith("/") ? config.profileImage : `/${config.profileImage || "assets/images/profile.svg"}`;
  const socialLinks = [
    { label: "X", href: config.socials.x },
    { label: "Telegram", href: config.socials.telegram },
    { label: "WhatsApp", href: config.socials.whatsapp },
    { label: "Email", href: config.socials.email },
  ].filter((link) => link.href);
  const stats = [
    { value: data.categories.length, label: "Disciplines represented" },
    { value: data.projects.length, label: "Documented projects" },
    { value: inProgress, label: "Actively in development" },
    { value: 1, label: "Independent practice" },
  ];

  return (
    <main className="home-page">
      <section className="hero-section">
        <ParticleField className="hero-particles" />
        <div className="container hero-grid">
          <motion.div
            className="hero-copy"
            initial={reducedMotion ? false : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.7, ease: easeOut }}
          >
            <span className="eyebrow">Independent practice / {config.location}</span>
            <h1>Ideas, built into <em>systems.</em></h1>
            <p className="hero-intro">{config.tagline}</p>
            <p className="hero-bio">{config.bioShort}</p>
            <div className="hero-actions">
              <Button variant="primary" size="lg" onClick={() => navigate("/projects")} iconRight={<span aria-hidden="true">↗</span>}>
                Explore the work
              </Button>
              <Button variant="secondary" size="lg" onClick={() => navigate("/contact")}>
                Start a conversation
              </Button>
            </div>
            <div className="hero-meta">
              <span>{config.handle ? `@${config.handle.replace(/^@/, "")}` : "Independent builder"}</span>
              <span>{config.role.split(" · ")[0]}</span>
            </div>
          </motion.div>

          <motion.div
            className="hero-visual"
            initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: reducedMotion ? 0 : 0.85, delay: reducedMotion ? 0 : 0.12, ease: easeOut }}
          >
            <OrbitMark>
              <img src={profileSrc} alt="Osagie Peter Uduebor" />
            </OrbitMark>
            <div className="profile-glass-wrap">
            <LiquidGlass
              className="profile-glass"
              overLight
              displacementScale={18}
              blurAmount={0.035}
              saturation={100}
              aberrationIntensity={0}
              elasticity={0.12}
              cornerRadius={26}
              padding="0"
              style={{ background: "rgba(255,255,255,0.78)", color: "#000" }}
            >
              <div className="profile-glass-inner">
                <div className="profile-glass-heading">
                  <span className="eyebrow">Living system map</span>
                  <span className="status-pill">Independent</span>
                </div>
                <h2>{config.name}</h2>
                <p>{config.role}</p>
                <div className="profile-location">{config.location}</div>
                <div className="profile-socials">
                  {socialLinks.map((link) => <a key={link.label} href={link.href} target={link.label === "Email" ? undefined : "_blank"} rel="noreferrer">{link.label} <span aria-hidden="true">↗</span></a>)}
                </div>
              </div>
            </LiquidGlass>
            </div>
          </motion.div>
        </div>
        <div className="container hero-footnote">
          <span className="scroll-cue"><span aria-hidden="true">↓</span> Scroll to explore</span>
          <span>Research · Design · Development</span>
        </div>
      </section>

      <section className="stats-band" aria-label="Portfolio statistics">
        <div className="container stats-grid">
          {stats.map((stat) => (
            <div className="stat" key={stat.label}>
              <div className="stat-number"><NumberFlowNumber value={stat.value} label={stat.label} /></div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      <div className="ticker" aria-label="Disciplines">
        <Marquee pauseOnHover repeat={2}>
          {data.categories.map((category) => (
            <span className="ticker-item" key={category.key}>{category.label}<span aria-hidden="true">✳</span></span>
          ))}
        </Marquee>
      </div>

      <section className="section container">
        <div className="section-heading">
          <div><span className="eyebrow">Selected systems</span><h2>Work with a point of view.</h2></div>
          <Link className="text-link" to="/projects">View all projects <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="project-grid featured-grid">
          {featured.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} onOpen={setSelectedProject} />)}
        </div>
      </section>

      <section className="section container practice-section">
        <div className="section-heading">
          <div><span className="eyebrow">How I work</span><h2>Evidence before embellishment.</h2></div>
          <p>Research, architecture, and implementation move together.</p>
        </div>
        <div className="disclosure-list">
          <MotionDisclosure title="Research before reinvention" eyebrow="01 / Discover" defaultOpen>
            <p>{config.bioLong}</p>
          </MotionDisclosure>
          <MotionDisclosure title="Systems beyond a demo" eyebrow="02 / Build">
            <p>Every project study separates implemented capabilities from research, proposed architecture, and future roadmap items.</p>
          </MotionDisclosure>
          <MotionDisclosure title="Open-source intelligence" eyebrow="03 / Evaluate">
            <p>{data.atlasResearch.intro}</p>
          </MotionDisclosure>
        </div>
      </section>

      <section className="container closing-cta">
        <span className="eyebrow">Start a conversation</span>
        <h2>Bring me the problem,<br />not just the brief.</h2>
        <Link className="button-link" to="/contact">Get in touch <span aria-hidden="true">↗</span></Link>
      </section>
      <ProjectModalHost project={selectedProject} onClose={() => setSelectedProject(null)} />
    </main>
  );
}
