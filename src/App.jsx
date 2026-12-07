import React, { useState } from "react";
import {
  ArrowRight, ArrowUpRight, Menu, X, Home, UserRound, Code2, Layers3,
  Mail, Send, Folder, GraduationCap, Cuboid, Github, Linkedin, Youtube,
  CheckCircle2, Sparkles, ExternalLink
} from "lucide-react";

const projects = [
  {
    title: "TestTrack",
    description: "A modern test tracking platform for managing app reviews.",
    tags: ["React", "Firebase", "Tailwind CSS"],
    type: "Product platform",
    visual: "testtrack",
    url: "https://github.com/almasumdev/testtrack"
  },
  {
    title: "Open World Explorer",
    description: "A GTA-style open world game concept with a stunning 3D environment.",
    tags: ["Three.js", "JavaScript", "Blender"],
    type: "3D experience",
    visual: "world",
    url: "https://github.com/"
  },
  {
    title: "Creative Dashboard",
    description: "A beautiful, responsive dashboard concept for modern developers.",
    tags: ["React", "Chart.js", "Tailwind CSS"],
    type: "Dashboard UI",
    visual: "dashboard",
    url: "https://github.com/"
  }
];

const skills = ["React", "JavaScript", "HTML & CSS", "Node.js", "Firebase", "Three.js", "Git & GitHub", "Responsive UI"];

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
        <a className="brand" href="#home" onClick={() => closeMenu("Home")} aria-label="Shapon Akando home">
          <span className="brand-mark">SA</span>
          <span className="brand-copy"><strong>Shapon Akando</strong><small>Full Stack Developer</small></span>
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
            <div className="availability"><span className="pulse" /> AVAILABLE FOR PROJECTS</div>
            <p className="eyebrow">HELLO, I'M SHAPON</p>
            <h1>Building Digital<br />Experiences <span>That Matter.</span></h1>
            <p className="hero-description">I’m a developer passionate about creating modern, meaningful digital products that look great and work beautifully.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects"><span className="play">▶</span> View My Work <ArrowRight size={17} /></a>
              <a className="button button-outline" href="mailto:hello@shapon.dev"><Mail size={18} /> Contact Me</a>
            </div>
            <div className="hero-socials">
              <span>FIND ME ON</span>
              <a href="https://github.com/" aria-label="GitHub"><Github size={18}/></a>
              <a href="https://www.linkedin.com/" aria-label="LinkedIn"><Linkedin size={18}/></a>
              <a href="https://www.youtube.com/" aria-label="YouTube"><Youtube size={18}/></a>
            </div>
          </div>
          <div className="hero-art" aria-label="Abstract developer illustration">
            <div className="orbit orbit-a" /><div className="orbit orbit-b" />
            <div className="code-card glass">
              <div className="window-dots"><i/><i/><i/></div>
              <code><span>const</span> developer = {"{"}<br/>&nbsp; passion: <b>"coding"</b>,<br/>&nbsp; goal: <b>"create impact"</b><br/>{"};"}</code>
            </div>
            <div className="tech-float react-float"><span className="react-symbol">⚛</span><b>React</b></div>
            <div className="tech-float js-float"><span className="js-symbol">JS</span><b>JavaScript</b></div>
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
          <div className="stat"><Folder/><div><strong>12+</strong><span>Projects</span></div></div>
          <div className="stat"><GraduationCap/><div><strong>3+</strong><span>Years Learning</span></div></div>
          <div className="stat"><Cuboid/><div><strong>10+</strong><span>Technologies</span></div></div>
        </section>

        <section className="section-wrap projects-section" id="projects">
          <div className="section-heading"><span/><div><p className="eyebrow">SELECTED WORK</p><h2>Featured <em>Projects</em></h2><p>Some recent work that showcases my skills and creativity.</p></div><span/></div>
          <div className="project-grid">
            {projects.map((project, i) => (
              <article className="project-card glass" key={project.title}>
                <a className={`project-visual ${project.visual}`} href={project.url} target="_blank" rel="noreferrer" aria-label={`Open ${project.title}`}>
                  {project.visual === "testtrack" && <div className="map-art"><div className="map-road road-one"/><div className="map-road road-two"/><div className="map-pin">●</div><div className="map-label">TEST TRACKING</div></div>}
                  {project.visual === "world" && <div className="world-art"><div className="sun"/><div className="mountain m-one"/><div className="mountain m-two"/><div className="tree t-one"/><div className="tree t-two"/><div className="road"/><div className="car">▰</div></div>}
                  {project.visual === "dashboard" && <div className="dash-art"><div className="dash-sidebar"/><div className="dash-content"><div className="dash-title"/> <div className="bars">{[28,48,37,70,55,88,64,100,76].map((h,j)=><i style={{height:`${h}%`}} key={j}/>)}</div><div className="dash-bottom"><i/><i/><i/></div></div></div>}
                </a>
                <div className="project-meta"><span>{project.type}</span><span>0{i + 1} / 03</span></div>
                <div className="project-title-row"><h3>{project.title}</h3><a href={project.url} target="_blank" rel="noreferrer" aria-label={`View ${project.title}`}><ArrowUpRight size={21}/></a></div>
                <p>{project.description}</p>
                <div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-wrap skills-section" id="skills">
          <div className="skills-intro"><p className="eyebrow">MY TOOLKIT</p><h2>Skills & <em>Technologies</em></h2><p>Tools I use to turn ideas into polished, reliable digital experiences.</p></div>
          <div className="skills-panel glass">{skills.map((skill, i) => <div className="skill-chip" key={skill}><span className="skill-index">0{i+1}</span>{skill}<CheckCircle2 size={15}/></div>)}</div>
        </section>

        <section className="contact-panel glass section-wrap" id="contact">
          <div className="contact-orb"/>
          <div><p className="eyebrow">HAVE A PROJECT IN MIND?</p><h2>Let’s build something<br/><em>amazing together.</em></h2><p>Have an idea, a question, or just want to say hello? My inbox is always open.</p></div>
          <a className="button button-primary" href="mailto:hello@shapon.dev"><Mail size={18}/> Get In Touch <ArrowRight size={17}/></a>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="footer-brand" href="#home"><span className="brand-mark">SA</span><span>Designed & built by <b>Shapon Akando</b></span></a>
        <span className="copyright">© {new Date().getFullYear()} · All rights reserved</span>
        <div className="footer-links"><a href="https://github.com/"><Github/></a><a href="https://www.linkedin.com/"><Linkedin/></a><a href="mailto:hello@shapon.dev"><Mail/></a></div>
      </footer>
    </div>
  );
}

export default App;