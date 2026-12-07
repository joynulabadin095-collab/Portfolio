import React, { useState } from "react";
import {
  ArrowRight, ArrowUpRight, Menu, X, Home, UserRound, Code2, Layers3,
  Mail, Send, Folder, Smartphone, Gamepad2, Github,
  CheckCircle2, Sparkles, ExternalLink
} from "lucide-react";

const GITHUB = "https://github.com/joynulabadin095-collab";
const EMAIL = "joynulabadin095@gmail.com";
const PLAY = "https://play.google.com/store/apps/dev?id=6514104034641015497";

const projects = [
  {
    title: "BuyNow Ecosystem",
    description: "A local-commerce platform for Bangladesh: Customer, Partner and Rider apps live on Google Play, an internal Admin app, and a Node.js backend with Firebase on Render. Down payments, live order tracking, one-time delivery codes and Bangladesh Post parcel jobs.",
    tags: ["Kotlin", "Jetpack Compose", "Node.js", "Firebase", "Render"],
    apps: [
      { name: "BuyNow", url: "https://play.google.com/store/apps/details?id=com.buynow.app" },
      { name: "Partner", url: "https://play.google.com/store/apps/details?id=com.buynow.vendor" },
      { name: "Rider", url: "https://play.google.com/store/apps/details?id=com.buynow.rider" }
    ],
    type: "Marketplace platform",
    visual: "dashboard",
    url: "https://play.google.com/store/apps/details?id=com.buynow.app"
  },
  {
    title: "EduManage",
    description: "A multi-institution education management app with a backend-managed sign-in system: Argon2id passwords, short-lived JWT access tokens and rotating refresh sessions.",
    tags: ["Argon2id", "JWT", "Backend API", "Multi-institution"],
    type: "Education platform",
    visual: "dashboard",
    url: `${GITHUB}/EduManage`
  },
  {
    title: "Brinidibay",
    description: "A map-based community website where people add and find food spots with a + button. Spots reset automatically every day at 12:00 AM Bangladesh time.",
    tags: ["Node.js", "Express", "Vanilla JS", "Firebase"],
    type: "Community map",
    visual: "testtrack",
    label: "LIVE SPOTS",
    url: `${GITHUB}/Brinidibay`
  },
  {
    title: "Wild Frontier",
    description: "An Android-first 3D survival game set on Kestrel Island, now built in Godot after migrating from Unity.",
    tags: ["Godot", "Android", "3D"],
    type: "3D survival game",
    visual: "world",
    url: `${GITHUB}/WildFrontier`
  },
  {
    title: "Wooden Balance",
    description: "An Android block-tower game, built phase by phase from a documented prompt checklist.",
    tags: ["Android", "Game dev"],
    type: "Android game",
    visual: "world",
    url: `${GITHUB}/Block-tower`
  },
  {
    title: "Mystic Maze 3D",
    description: "A 3D game project (also called Block City Rush) that I contribute to as a collaborator.",
    tags: ["3D", "Game dev", "Collaboration"],
    type: "3D game",
    visual: "world",
    url: "https://github.com/shapon7k/mystic-maze-3d"
  }
];

const skills = ["Kotlin", "Jetpack Compose", "Node.js", "Express", "Firebase & Firestore", "Push Notifications", "REST APIs", "Argon2id & JWT Auth", "Render", "GitHub Actions", "Godot", "AI-assisted Development"];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("Home");
  const nav = [
    ["Home", "#home", Home], ["About", "#about", UserRound],
    ["Projects", "#projects", Layers3], ["Skills", "#skills", Code2], ["Contact", "#contact", Mail]
  ];
  const closeMenu = (label) => { setActive(label); setMenuOpen(false); };

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="topbar glass">
        <a className="brand" href="#home" onClick={() => closeMenu("Home")} aria-label="Joynul home">
          <span className="brand-mark">J</span>
          <span className="brand-copy"><strong>Joynul</strong><small>Android & Backend Developer</small></span>
        </a>
        <button className="menu-toggle icon-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {nav.map(([label, href, Icon]) => (
            <a key={label} className={active === label ? "nav-link active" : "nav-link"} href={href} onClick={() => closeMenu(label)}>
              <Icon size={16} /><span>{label}</span>
            </a>
          ))}
        </nav>
        <a className="button button-primary top-cta" href="#contact"><Send size={16} /> Let’s Talk <ArrowRight size={17} /></a>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability"><span className="pulse" /> ANDROID & BACKEND DEVELOPER · BANGLADESH</div>
            <p className="eyebrow">HELLO, I'M JOYNUL</p>
            <h1>Building Secure Backends<br />for <span>Mobile Apps.</span></h1>
            <p className="hero-description">I’m a developer at Joynul’s Software Labs. I build backend systems for mobile apps, native Android apps in Kotlin and Jetpack Compose, and the Node.js and Firebase backends behind them, for local commerce in Bangladesh.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects"><span className="play">▶</span> View My Work <ArrowRight size={17} /></a>
              <a className="button button-outline" href={`mailto:${EMAIL}`}><Mail size={18} /> Contact Me</a>
            </div>
            <div className="hero-socials">
              <span>FIND ME ON</span>
              <a href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18}/></a>
              <a href={PLAY} target="_blank" rel="noreferrer" aria-label="Google Play"><Smartphone size={18}/></a>
              <a href={`mailto:${EMAIL}`} aria-label="Email"><Mail size={18}/></a>
            </div>
          </div>
          <div className="hero-art" aria-label="Abstract developer illustration">
            <div className="orbit orbit-a" /><div className="orbit orbit-b" />
            <div className="code-card glass">
              <div className="window-dots"><i/><i/><i/></div>
              <code><span>const</span> developer = {"{"}<br/>&nbsp; name: <b>"Joynul"</b>,<br/>&nbsp; focus: <b>"mobile finance backends"</b><br/>{"};"}</code>
            </div>
            <div className="tech-float react-float"><span className="react-symbol">◆</span><b>Express</b></div>
            <div className="tech-float js-float"><span className="js-symbol">FB</span><b>Firebase</b></div>
            <div className="tech-float node-float"><span className="node-symbol">⬡</span><b>Node.js</b></div>
            <div className="developer-figure">
              <div className="figure-glow" />
              <div className="hair" />
              <div className="head"><div className="glasses"><i/><i/></div><div className="eye eye-left"/><div className="eye eye-right"/><div className="nose"/><div className="beard"/><div className="smile"/></div>
              <div className="neck"/>
              <div className="hoodie"><div className="hoodie-seam"/><div className="hoodie-logo">&lt;/&gt;</div><div className="arm arm-left"/><div className="arm arm-right"/></div>
            </div>
            <div className="spark spark-one">✦</div><div className="spark spark-two">✧</div><div className="spark spark-three">✦</div>
          </div>
        </section>

        <section className="stats glass section-wrap" id="about">
          <div className="stat"><Smartphone/><div><strong>3</strong><span>Apps Live on Google Play</span></div></div>
          <div className="stat"><Folder/><div><strong>{projects.length}</strong><span>Featured Projects</span></div></div>
          <div className="stat"><Gamepad2/><div><strong>3</strong><span>Game Projects</span></div></div>
        </section>

        <section className="section-wrap projects-section" id="projects">
          <div className="section-heading"><span/><div><p className="eyebrow">SELECTED WORK</p><h2>Featured <em>Projects</em></h2><p>Marketplace, education, community and game projects I have built.</p></div><span/></div>
          <div className="project-grid">
            {projects.map((project, i) => (
              <article className="project-card glass" key={project.title}>
                <a className={`project-visual ${project.visual}`} href={project.url} target="_blank" rel="noreferrer" aria-label={`Open ${project.title}`}>
                  {project.visual === "testtrack" && <div className="map-art"><div className="map-road road-one"/><div className="map-road road-two"/><div className="map-pin">●</div><div className="map-label">{project.label}</div></div>}
                  {project.visual === "world" && <div className="world-art"><div className="sun"/><div className="mountain m-one"/><div className="mountain m-two"/><div className="tree t-one"/><div className="tree t-two"/><div className="road"/><div className="car">▰</div></div>}
                  {project.visual === "dashboard" && <div className="dash-art"><div className="dash-sidebar"/><div className="dash-content"><div className="dash-title"/> <div className="bars">{[28,48,37,70,55,88,64,100,76].map((h,j)=><i style={{height:`${h}%`}} key={j}/>)}</div><div className="dash-bottom"><i/><i/><i/></div></div></div>}
                </a>
                <div className="project-meta"><span>{project.type}</span><span>0{i + 1} / 0{projects.length}</span></div>
                <div className="project-title-row"><h3>{project.title}</h3><a href={project.url} target="_blank" rel="noreferrer" aria-label={`View ${project.title}`}><ArrowUpRight size={21}/></a></div>
                <p>{project.description}</p>
                <div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                {project.apps && <div className="app-links">{project.apps.map(app => <a key={app.name} href={app.url} target="_blank" rel="noreferrer"><Smartphone size={13}/> {app.name} on Google Play</a>)}</div>}
              </article>
            ))}
          </div>
        </section>

        <section className="section-wrap skills-section" id="skills">
          <div className="skills-intro"><p className="eyebrow">MY TOOLKIT</p><h2>Skills & <em>Technologies</em></h2><p>Tools I use to build secure, reliable backends and the apps around them.</p></div>
          <div className="skills-panel glass">{skills.map((skill, i) => <div className="skill-chip" key={skill}><span className="skill-index">0{i+1}</span>{skill}<CheckCircle2 size={15}/></div>)}</div>
        </section>

        <section className="contact-panel glass section-wrap" id="contact">
          <div className="contact-orb"/>
          <div><p className="eyebrow">HAVE A PROJECT IN MIND?</p><h2>Let’s build something<br/><em>amazing together.</em></h2><p>Have an idea, a question, or just want to say hello? Email is best: {EMAIL}.</p></div>
          <a className="button button-primary" href={`mailto:${EMAIL}`}><Mail size={18}/> Get In Touch <ArrowRight size={17}/></a>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="footer-brand" href="#home"><span className="brand-mark">J</span><span>Designed & built by <b>Joynul</b></span></a>
        <span className="copyright">© {new Date().getFullYear()} · All rights reserved</span>
        <div className="footer-links"><a href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a><a href={PLAY} target="_blank" rel="noreferrer" aria-label="Google Play"><Smartphone/></a><a href={`mailto:${EMAIL}`} aria-label="Email"><Mail/></a></div>
      </footer>
    </div>
  );
}

export default App;