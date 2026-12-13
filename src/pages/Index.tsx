import { useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Braces, Code2, Github, Linkedin, Menu, ShieldCheck, Sparkles, Workflow, Zap, X } from "lucide-react";
import PortfolioAssistant from "@/components/PortfolioAssistant";
import "./Portfolio.css";

const projects = [
  { name: "MCP Hub", type: "Developer infrastructure", description: "A central MCP platform connecting AI assistants to developer tools, files, services and repeatable workflows.", tags: ["TypeScript", "Node.js", "MCP", "Automation"], href: "https://github.com/Stanley42442/MCP_HUB" },
  { name: "CyberWiki", type: "Cybersecurity learning platform", description: "A learning platform bringing cybersecurity education, knowledge resources and AI-assisted tutoring into one experience.", tags: ["React", "Supabase", "AI", "Cybersecurity"], href: "https://github.com/Stanley42442/cyberwiki-cybermentor-fusion" },
  { name: "TaxForge NG", type: "Fintech · Tax technology", description: "A Nigerian tax-focused product with a modern web experience, backend services and payment workflow integrations.", tags: ["React", "Supabase", "Payments"], href: "https://github.com/Stanley42442/taxforgeng" },
  { name: "Phoenix Bot", type: "Automation · Trading systems", description: "A modular bot project with attention to authentication, order safety and reliable recovery behaviour.", tags: ["Python", "Automation", "Socket.IO"], href: "https://github.com/Stanley42442/Phoenix-Bot" },
  { name: "Forex Strategy Lab", type: "Quantitative research", description: "A research environment for testing trading strategies with a focus on honest evaluation and hold-out metrics.", tags: ["Python", "Backtesting", "Data analysis"], href: "https://github.com/Stanley42442/Forex-Strategy-Lab" },
  { name: "POS Platform", type: "Business software", description: "Point-of-sale application work spanning backend services, dashboard experience and access-control considerations.", tags: ["Backend", "React", "Access control"], href: "https://github.com/Stanley42442/joes-pos" },
];
const capabilities = [
  { icon: Code2, title: "Full-stack development", text: "Building complete product experiences, from responsive interfaces to dependable APIs." },
  { icon: Braces, title: "Backend engineering", text: "Designing integrations, data flows, authentication and maintainable service logic." },
  { icon: Sparkles, title: "AI integration", text: "Connecting language models and intelligent workflows to useful, real-world products." },
  { icon: Workflow, title: "Automation & systems", text: "Reducing repetitive work with tools, pipelines and connected services." },
  { icon: ShieldCheck, title: "Security-minded thinking", text: "Applying practical security principles to the way applications are designed and built." },
  { icon: Zap, title: "Product problem-solving", text: "Turning ambiguous requirements into focused, testable improvements." },
];
const skills = ["TypeScript", "JavaScript", "React", "Node.js", "Python", "REST APIs", "Supabase", "PostgreSQL", "Git & GitHub", "Vercel", "AI integrations", "MCP", "Automation", "Web application security"];

const Index = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  return (
    <div className="portfolio-shell">
      <header className="portfolio-header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Benjamin Gillespie home"><span className="brand-mark">BG</span><span>Benjamin Gillespie<span className="brand-dot">.</span></span></a>
        <button className="mobile-menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>{menuOpen ? <X size={21} /> : <Menu size={21} />}</button>
        <nav className={menuOpen ? "main-nav nav-open" : "main-nav"} aria-label="Main navigation">
          <a href="#about" onClick={closeMenu}>About</a><a href="#work" onClick={closeMenu}>Projects</a><a href="#expertise" onClick={closeMenu}>Expertise</a><a href="#contact" onClick={closeMenu}>Contact</a>
          <a className="nav-cta" href="https://github.com/Stanley42442" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15} /></a>
        </nav>
      </header>
      <main>
        <section className="hero-section" id="home">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-content">
            <div className="eyebrow"><span className="status-pulse" /> SOFTWARE DEVELOPER · AI & AUTOMATION</div>
            <h1>I build software<br />that <span className="gradient-text">moves ideas forward.</span></h1>
            <p className="hero-copy">I'm Benjamin Gillespie — a software developer focused on backend engineering, AI-powered products and practical automation. I turn complex problems into useful, reliable software.</p>
            <div className="hero-actions"><a className="button-primary" href="#work">Explore my work <ArrowRight size={17} /></a><a className="button-quiet" href="#contact">Let's connect <ArrowUpRight size={16} /></a></div>
            <div className="hero-meta"><span><Code2 size={15} /> Building for the web</span><span><ShieldCheck size={15} /> Security-aware by design</span><span><Sparkles size={15} /> Curious about what's next</span></div>
          </div>
          <div className="hero-visual" aria-label="Abstract software development illustration">
            <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="visual-glow" />
            <div className="code-window">
              <div className="window-top"><div className="window-dots"><i /><i /><i /></div><span>building.ts</span><span>⌘</span></div>
              <div className="code-lines">
                <div><span className="line-no">01</span><span className="code-purple">const</span> <span className="code-blue">idea</span> = <span className="code-green">"problem"</span>;</div>
                <div><span className="line-no">02</span></div><div><span className="line-no">03</span><span className="code-purple">async function</span> <span className="code-blue">build</span>() {"{"}</div>
                <div><span className="line-no">04</span>&nbsp;&nbsp;<span className="code-purple">const</span> solution = <span className="code-yellow">await</span> create();</div>
                <div><span className="line-no">05</span>&nbsp;&nbsp;<span className="code-purple">return</span> solution.<span className="code-blue">ship</span>();</div>
                <div><span className="line-no">06</span>{"}"}</div><div><span className="line-no">07</span></div>
                <div><span className="line-no">08</span><span className="code-comment">// Make it useful. Make it reliable.</span></div>
                <div><span className="line-no">09</span><span className="code-green">✓</span> <span className="code-muted">Ready to build</span><span className="cursor-blink">_</span></div>
              </div>
              <div className="window-footer"><span><i /> SYSTEMS ONLINE</span><span>BUILD · TEST · IMPROVE</span></div>
            </div>
            <div className="floating-chip chip-ai"><Sparkles size={15} /> AI-powered</div><div className="floating-chip chip-safe"><ShieldCheck size={15} /> Built with care</div>
          </div>
          <a className="scroll-cue" href="#about"><ArrowDown size={15} /> SCROLL TO EXPLORE</a>
        </section>
        <section className="intro-strip"><p>Curiosity drives the work. <span>Engineering makes it real.</span></p><div className="strip-lines" aria-hidden="true"><i /><i /><i /><i /><i /></div></section>
        <section className="section about-section" id="about">
          <div className="section-kicker">01 / A LITTLE ABOUT ME</div>
          <div className="about-layout"><div><h2>Engineer by mindset.<br /><span className="muted-heading">Builder by nature.</span></h2></div><div className="about-copy">
            <p className="lead-copy">I enjoy working where software engineering, automation and emerging technology meet.</p>
            <p>My work spans web applications, backend systems, AI integrations and developer tooling. I care about more than getting something to run — I want to understand the problem, make sound technical decisions and deliver something people can depend on.</p>
            <p>I'm currently pursuing a B.Sc. in Cyber Security at the University of Port Harcourt, while building and improving real-world software projects.</p>
            <a className="text-link" href="https://www.linkedin.com/in/gillespie-benjamin-69243525b/" target="_blank" rel="noreferrer">More about my journey <ArrowUpRight size={15} /></a>
          </div></div>
          <div className="stats-row"><div><strong>06<span>+</span></strong><small>Projects explored</small></div><div><strong>03<span>+</span></strong><small>Core focus areas</small></div><div><strong>2027</strong><small>Expected graduation</small></div><div className="stat-note"><span className="status-pulse" /> Always learning. Always building.</div></div>
        </section>
        <section className="section work-section" id="work">
          <div className="section-heading"><div><div className="section-kicker">02 / SELECTED WORK</div><h2>Projects with a <span className="gradient-text">purpose.</span></h2></div><p>A selection of products and experiments I've worked on — each one a chance to solve a different kind of problem.</p></div>
          <div className="project-grid">{projects.map((project, index) => <a className="project-card" href={project.href} target="_blank" rel="noreferrer" key={project.name}>
            <div className="project-top"><span className="project-number">0{index + 1} / 06</span><span className="project-arrow"><ArrowUpRight size={18} /></span></div><div className="project-type">{project.type}</div><h3>{project.name}</h3><p>{project.description}</p><div className="tag-list">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><div className="project-link">View project <ArrowRight size={14} /></div>
          </a>)}</div>
          <div className="work-more"><Github size={17} /><span>More experiments and code on GitHub.</span><a href="https://github.com/Stanley42442" target="_blank" rel="noreferrer">Explore repositories <ArrowUpRight size={14} /></a></div>
        </section>
        <section className="section expertise-section" id="expertise">
          <div className="section-kicker">03 / WHAT I BRING</div>
          <div className="section-heading"><h2>Turning complexity<br /><span className="muted-heading">into clarity.</span></h2><p>I bring a practical, end-to-end approach to building software — with an eye on maintainability, security and the people using it.</p></div>
          <div className="capability-grid">{capabilities.map(({ icon: Icon, title, text }, index) => <article className="capability-card" key={title}><span className="capability-icon"><Icon size={20} /></span><span className="capability-index">0{index + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
          <div className="skills-panel"><div><span className="section-kicker">TOOLS & TECHNOLOGIES</span><p>Technologies I use to turn ideas into working products.</p></div><div className="skills-list">{skills.map(skill => <span key={skill}>{skill}</span>)}</div></div>
        </section>
        <section className="contact-section" id="contact"><div className="contact-orb" aria-hidden="true" /><div className="section-kicker">04 / HAVE SOMETHING IN MIND?</div><h2>Let's build something<br /><span className="gradient-text">worth using.</span></h2><p>Have a project, an opportunity or an interesting problem to solve? I'd be glad to hear from you.</p><div className="contact-actions"><a className="button-primary" href="https://www.linkedin.com/in/gillespie-benjamin-69243525b/" target="_blank" rel="noreferrer"><Linkedin size={17} /> Connect on LinkedIn <ArrowUpRight size={15} /></a><a className="button-outline" href="https://github.com/Stanley42442" target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a></div></section>
      </main>
      <footer className="portfolio-footer"><a className="brand" href="#home"><span className="brand-mark">BG</span><span>Benjamin Gillespie<span className="brand-dot">.</span></span></a><span>Designed with intent. Built with curiosity.</span><div><a href="https://github.com/Stanley42442" aria-label="GitHub" target="_blank" rel="noreferrer"><Github size={17} /></a><a href="https://www.linkedin.com/in/gillespie-benjamin-69243525b/" aria-label="LinkedIn" target="_blank" rel="noreferrer"><Linkedin size={17} /></a></div><small>© {new Date().getFullYear()} Benjamin Gillespie. All rights reserved.</small></footer>
      <PortfolioAssistant />
    </div>
  );
};
export default Index;
