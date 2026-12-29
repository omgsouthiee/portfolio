import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router-dom";
import HomePage from "./pages/HomePage";
import ProjectsPage from "./pages/ProjectsPage";
import { AboutPage, AdminPage, ContactPage, NotFound, ProjectDetailPage, ResearchPage, ScholarshipsPage, SkillsPage } from "./pages/ContentPages";
import { usePortfolioConfig } from "./ConfigContext";
import { easeOut } from "./motion";

const navigation = [
  { to: "/", label: "Home", end: true },
  { to: "/projects", label: "Projects" },
  { to: "/about", label: "About" },
  { to: "/research", label: "Research" },
  { to: "/skills", label: "Skills" },
  { to: "/contact", label: "Contact" },
];

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, [pathname]);
  return null;
}

function Header() {
  const { config } = usePortfolioConfig();
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const reducedMotion = useReducedMotion();
  useEffect(() => { setOpen(false); }, [location.pathname]);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="wordmark" to="/"><span className="wordmark-dot" aria-hidden="true" />{config.wordmark}</Link>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navigation.map((item) => <NavLink key={item.to} to={item.to} end={item.end} className={({ isActive }) => isActive ? "active" : ""}>{item.label}</NavLink>)}
        </nav>
        <button type="button" className="menu-toggle" aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen((value) => !value)}>{open ? "Close" : "Menu"}<span aria-hidden="true">{open ? "×" : "☰"}</span></button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav id="mobile-navigation" className="mobile-nav container" aria-label="Mobile navigation" initial={reducedMotion ? false : { opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: reducedMotion ? 0 : 0.3, ease: easeOut }}>
            {navigation.map((item) => <NavLink key={item.to} to={item.to} end={item.end}>{item.label}<span aria-hidden="true">↗</span></NavLink>)}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function Footer() {
  const { config } = usePortfolioConfig();
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div><Link className="wordmark" to="/"><span className="wordmark-dot" aria-hidden="true" />{config.wordmark}</Link><p>{config.tagline}</p></div>
        <div className="footer-links"><span className="eyebrow">Explore</span><Link to="/projects">Projects</Link><Link to="/research">Research</Link><Link to="/contact">Contact</Link></div>
        <div className="footer-links"><span className="eyebrow">Elsewhere</span>{config.socials.x && <a href={config.socials.x} target="_blank" rel="noreferrer">X / Twitter</a>}{config.socials.telegram && <a href={config.socials.telegram} target="_blank" rel="noreferrer">Telegram</a>}<a href={`mailto:${config.email}`}>Email</a></div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} {config.name}</span><span>White space. Black ink. Built systems.</span></div>
    </footer>
  );
}

export default function App() {
  const location = useLocation();
  const reducedMotion = useReducedMotion();
  return (
    <div className="app-shell">
      <ScrollToTop />
      <Header />
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={location.pathname} className="route-transition" initial={reducedMotion ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reducedMotion ? 0 : 0.35, ease: easeOut }}>
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/web-development" element={<ProjectsPage key="web" initialCategory="web" eyebrow="Project index / web" title="Web & full-stack." intro="Website, platform, and full-stack systems from the existing project inventory." />} />
            <Route path="/products" element={<ProjectsPage key="products" initialCategory="saas" eyebrow="Project index / products" title="SaaS & digital products." intro="Product architecture, privacy-conscious platforms, and digital commerce studies." />} />
            <Route path="/project/:slug" element={<ProjectDetailPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/research" element={<ResearchPage />} />
            <Route path="/skills" element={<SkillsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/scholarship-tracker" element={<ScholarshipsPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
      <Footer />
    </div>
  );
}
