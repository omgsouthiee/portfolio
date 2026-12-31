import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import TileArt from "../components/TileArt";
import Stage from "../components/Stage";
import { usePortfolioConfig } from "../ConfigContext";
import { data } from "../data";

const picks = [
  ["dusk-and-dew", ["Storefront", "Inventory", "Customer accounts", "Founder Console"]],
  ["merit", ["Customer feedback", "Reviews", "Privacy first", "In pilot"]],
  ["syncral", ["AI-assisted content", "Publishing", "Automation"]]
];

const logos = { "dusk-and-dew": "assets/images/dusk-mark.png", merit: "assets/images/merit-logo.jpg", syncral: "assets/images/syncral-mark.png" };

function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

export default function HomePage() {
  const { config } = usePortfolioConfig();
  const reduced = useReducedMotion();
  const line = useRef(null);
  const { scrollYProgress } = useScroll({ target: line, offset: ["start 0.9", "start 0.3"] });
  const words = `I’m ${config.name.split(" ")[0]}. I design and build digital products.`.split(" ");
  const src = (value) => `/${value.replace(/^\//, "")}`;
  const work = picks.map(([slug, tags]) => ({ ...data.projects.find((p) => p.slug === slug), tags }));
  const slides = [{ title: "Built to be used.", text: `${config.name}, designing and building digital products in ${config.location}.` }, ...work.filter((p) => p.slug !== "syncral").map((p) => ({ title: p.title, text: p.summary, logo: logos[p.slug] && src(logos[p.slug]) })), { title: "Web development", text: "Websites and full-stack apps, from the first screen to deployment." }];

  return (
    <main>
      <Stage slides={slides} reduced={reduced} />
      <section className="intro container">
        <img src={src(config.profileImage || "assets/images/avatar.jpg")} alt={config.name} />
        <h2 ref={line}>{words.map((word, i) => reduced ? `${word} ` : <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>{word}</Word>)}</h2>
      </section>
      <section className="container works">
        <h2>Projects &amp; Work.</h2>
        {work.map((p) => (
          <article key={p.slug}>
            {logos[p.slug] && <img className="product-logo" src={src(logos[p.slug])} alt="" />}
            <h3><Link to={`/project/${p.slug}`}>{p.title}</Link></h3>
            <p>{p.summary}</p>
            <div className="rail">{p.tags.map((tag, i) => <figure key={tag} className={`shot shot-${i % 3}`}><TileArt name={tag} /><figcaption>{tag}</figcaption></figure>)}</div>
          </article>
        ))}
        <p><Link to="/projects">All {data.projects.length} projects</Link></p>
      </section>
      <img className="band" src={src(config.coverImage || "assets/images/banner.jpg")} alt="Title card reading The Stringer" />
      <section className="container closing">
        <h2>Have something to build?</h2>
        <Link to="/contact">Contact me</Link>
      </section>
    </main>
  );
}
