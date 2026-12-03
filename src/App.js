import React, { useState } from "react";
import { Bio, skills, projects, experiences, education } from "./data/constants";
import "./App.css";

const Icon = ({ children }) => <span className="icon" aria-hidden="true">{children}</span>;

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightMode, setLightMode] = useState(false);
  const [filter, setFilter] = useState("all");

  const categories = ["all", ...new Set(projects.map((project) => project.category).filter(Boolean))];
  const visibleProjects = filter === "all" ? projects : projects.filter((project) => project.category === filter);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className={`site-shell ${lightMode ? "light-mode" : ""}`}>
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">P.</span><span>Parth Patel</span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen}>☰</button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Main navigation">
          {["About", "Skills", "Experience", "Projects", "Education", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>
          ))}
        </nav>
        <div className="top-actions">
          <button className="theme-toggle" onClick={() => setLightMode(!lightMode)} aria-label="Toggle color theme">{lightMode ? "☾" : "☀"}</button>
          <a className="nav-cta" href={Bio.github} target="_blank" rel="noreferrer">GitHub <span>↗</span></a>
        </div>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> AVAILABLE FOR OPPORTUNITIES</div>
            <p className="hero-kicker">Hello, I'm</p>
            <h1>Parth Patel<span className="accent">.</span></h1>
            <h2>Building thoughtful <span className="gradient-text">digital experiences.</span></h2>
            <p className="hero-description">{Bio.description}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <span>↗</span></a>
              <a className="button button-quiet" href={Bio.resume} target="_blank" rel="noreferrer"><span>↓</span> View résumé</a>
            </div>
            <div className="social-row">
              <a href={Bio.github} target="_blank" rel="noreferrer">GitHub ↗</a>
              <a href={Bio.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
              <a href={Bio.insta} target="_blank" rel="noreferrer">Instagram ↗</a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
            <div className="portrait-frame"><img src={require("./images/profile.jpeg")} alt="Portrait of Parth Patel" /></div>
            <div className="floating-card"><span className="floating-icon">✳</span><div><strong>Curious by nature</strong><small>Developer mindset</small></div></div>
            <div className="hero-index">01 <span>—</span> PORTFOLIO</div>
          </div>
          <a className="scroll-cue" href="#about"><span /> Scroll to explore</a>
        </section>

        <section className="section-wrap section-block" id="about">
          <div className="section-heading"><p className="eyebrow">A LITTLE INTRODUCTION</p><h2>About <span className="gradient-text">me</span></h2></div>
          <div className="about-grid">
            <p className="about-lead">I’m a developer who enjoys turning ideas into useful, well-crafted products.</p>
            <div className="about-detail"><p>{Bio.description}</p><p>My background spans frontend development, backend fundamentals and database-driven applications. I enjoy learning new tools, solving practical problems and collaborating on work that makes a difference.</p><a className="text-link" href={Bio.linkedin} target="_blank" rel="noreferrer">Let's connect <span>↗</span></a></div>
          </div>
          <div className="stat-strip"><div><strong>01</strong><span>Curiosity first</span></div><div><strong>∞</strong><span>Always learning</span></div><div><strong>✦</strong><span>Detail oriented</span></div></div>
        </section>

        <section className="section-wrap section-block" id="skills">
          <div className="section-heading"><p className="eyebrow">WHAT I WORK WITH</p><h2>Skills & <span className="gradient-text">tools</span></h2><p className="section-subtitle">Technologies I use to design, build and ship applications.</p></div>
          <div className="skills-grid">{skills.map((group) => <article className="skill-card" key={group.title}><div className="skill-card-top"><span className="skill-symbol">⌘</span><h3>{group.title}</h3></div><div className="skill-tags">{group.skills.map((skill) => <span className="skill-tag" key={skill.name}>{skill.image && <img src={skill.image} alt="" loading="lazy" />} {skill.name}</span>)}</div></article>)}</div>
        </section>

        <section className="section-wrap section-block" id="experience">
          <div className="section-heading"><p className="eyebrow">WHERE I'VE GROWN</p><h2>Experience<span className="accent">.</span></h2></div>
          <div className="timeline">{experiences.map((item) => <article className="timeline-item" key={item.id}><div className="timeline-marker" /><div className="timeline-content"><div className="timeline-meta"><span>{item.date}</span><span className="pill">Experience</span></div><h3>{item.role}</h3><h4>{item.company}</h4><p>{item.desc}</p><div className="inline-tags">{item.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></div></article>)}</div>
        </section>

        <section className="section-wrap section-block" id="projects">
          <div className="section-heading"><p className="eyebrow">SELECTED WORK</p><h2>Featured <span className="gradient-text">projects</span></h2><p className="section-subtitle">A selection of projects I've worked on and the problems they solve.</p></div>
          <div className="project-filters">{categories.map((category) => <button key={category} className={filter === category ? "filter-chip active" : "filter-chip"} onClick={() => setFilter(category)}>{category === "all" ? "All work" : category}</button>)}</div>
          <div className="projects-grid">{visibleProjects.map((project, index) => <article className="project-card" key={project.id}><div className="project-art"><span className="project-number">0{index + 1}</span><span className="project-art-symbol">{["◈", "▧", "⌘", "✳"][index % 4]}</span><span className="project-category">{project.category || "Project"}</span></div><div className="project-body"><p className="project-date">{project.date}</p><h3>{project.title}</h3><p className="project-description">{project.description}</p><div className="inline-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><div className="project-links">{project.github ? <a href={project.github} target="_blank" rel="noreferrer">Source code ↗</a> : <span className="muted-link">Project details</span>}{project.webapp && <a href={project.webapp} target="_blank" rel="noreferrer">Live demo ↗</a>}</div></div></article>)}</div>
        </section>

        <section className="section-wrap section-block" id="education">
          <div className="section-heading"><p className="eyebrow">THE FOUNDATION</p><h2>Education<span className="accent">.</span></h2></div>
          <div className="education-grid">{education.map((item) => <article className="education-card" key={item.id}><div className="education-top"><span className="education-icon">✧</span><span>{item.date}</span></div><h3>{item.school}</h3><h4>{item.degree}</h4><p>{item.desc}</p><div className="grade">{item.grade}</div></article>)}</div>
        </section>

        <section className="contact-section" id="contact"><div className="section-wrap contact-inner"><p className="eyebrow">HAVE A PROJECT IN MIND?</p><h2>Let's make something<br /><span className="gradient-text">meaningful together.</span></h2><p>I'm always open to interesting conversations, opportunities and collaborations.</p><div className="hero-actions"><a className="button button-primary" href={Bio.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn ↗</a><a className="button button-quiet" href={Bio.github} target="_blank" rel="noreferrer">Explore GitHub ↗</a></div></div></section>
      </main>

      <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">P.</span><span>Parth Patel</span></a><span>Designed with curiosity. © {new Date().getFullYear()} Parth Patel</span><a href="#home">Back to top ↑</a></footer>
    </div>
  );
}

export default App;
