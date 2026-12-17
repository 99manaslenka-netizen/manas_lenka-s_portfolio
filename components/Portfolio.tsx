"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, AtSign, BriefcaseBusiness, Check, Code2, Download, Github, Linkedin, MapPin, Menu, Moon, Sun, X, Layers3, Database, Workflow, Sparkles, GraduationCap, Send, Terminal, ExternalLink, Bot, Brain, Network, Server, Zap, HardDrive, GitBranch, KeyRound, Activity, Share2, ShieldCheck, ScanFace, ScanText } from "lucide-react";
import { profile, skillGroups, responsibilities, projects, education, genAI, beyondCode, azure, aws } from "@/lib/data";
import { useTheme } from "./ThemeProvider";
import ChatBot from "./ChatBot";

const fade = { hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: .55 } } };
const nav = [["About", "#about"], ["Expertise", "#expertise"], ["Experience", "#experience"], ["Projects", "#projects"], ["Generative AI", "#genai"], ["Contact", "#contact"]];

export default function Portfolio() {
  const { theme, toggle } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); window.setTimeout(() => setCopied(false), 1800); }
    catch { window.location.href = `mailto:${profile.email}`; }
  };
  return (
    <main>
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Manas Ranjan Lenka home"><span className="brand-mark">ML</span><span>MANAS LENKA<span className="brand-dot">.</span></span></a>
        <nav className={`nav-links ${menuOpen ? "nav-open" : ""}`} aria-label="Main navigation">
          {nav.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
          <a className="nav-mobile-cta" href="#contact" onClick={() => setMenuOpen(false)}>Let&apos;s talk <ArrowUpRight size={15}/></a>
        </nav>
        <div className="header-actions">
          <button className="icon-button" onClick={toggle} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>{theme === "dark" ? <Sun size={17}/> : <Moon size={17}/>}</button>
          <a className="button button-small header-cta" href="#contact">Let&apos;s talk <ArrowUpRight size={15}/></a>
          <button className="icon-button menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X size={19}/> : <Menu size={19}/>}</button>
        </div>
      </header>

      <section className="hero section-wrap" id="top">
        <motion.div className="hero-copy" initial="hidden" animate="visible" variants={fade}>
          <div className="eyebrow"><span className="status-dot"/> AVAILABLE FOR THE RIGHT OPPORTUNITY</div>
          <p className="hero-kicker">FULL STACK SOFTWARE DEVELOPER <span>·</span> .NET & ENTERPRISE SYSTEMS</p>
          <h1>Engineering <span className="gradient-text">reliable</span><br/>digital experiences.</h1>
          <p className="hero-intro">{profile.intro}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
            <a className="button button-quiet" href={profile.resume} download>Download resume <Download size={16}/></a>
          </div>
          <div className="hero-meta"><span><MapPin size={14}/>{profile.location}</span><span><BriefcaseBusiness size={14}/>{profile.experience} years experience</span></div>
        </motion.div>
        <motion.div className="hero-visual" initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .7, delay: .15 }}>
          <div className="orbit orbit-a"/><div className="orbit orbit-b"/>
          <div className="profile-orb"><span>ML</span><small>BUILD · SHIP · IMPROVE</small></div>
          <div className="float-card float-top"><Code2 size={16}/><span><b>Full Stack</b><small>Product-minded engineering</small></span></div>
          <div className="float-card float-bottom"><Layers3 size={16}/><span><b>Enterprise systems</b><small>Scalable application delivery</small></span></div>
          <div className="visual-caption">A practical approach to software engineering</div>
        </motion.div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={14}/></a>
      </section>

      <section className="trust-strip"><div className="trust-inner"><span>WORKING ACROSS THE STACK</span>{[".NET", "SQL SERVER", "MICROSERVICES", "DOCKER", "CI/CD", "GENERATIVE AI", "AZURE", "AWS"].map(x => <b key={x}>{x}</b>)}</div></section>

      <section className="section section-wrap" id="about">
        <div className="section-heading"><p className="eyebrow">01 / ABOUT</p><h2>Thoughtful engineering.<br/><span className="muted">Practical outcomes.</span></h2></div>
        <div className="about-grid">
          <div className="about-lead"><p>I&apos;m {profile.name}, a software developer focused on building, improving, and supporting business-critical applications.</p><p>My work spans backend services, web interfaces, databases, integrations, and the delivery practices that help software move reliably through environments and into production.</p><p>I enjoy collaborating with teams, solving real-world problems, and exploring how emerging technologies like Generative AI can improve the way we build software.</p></div>
          <div className="principles">
            <article><span>01</span><div><b>Build for maintainability</b><p>Readable code, reusable components, and solutions that can evolve.</p></div></article>
            <article><span>02</span><div><b>Think end to end</b><p>Consider the API, data, user experience, deployment, and operations.</p></div></article>
            <article><span>03</span><div><b>Keep learning</b><p>Stay curious about better tools, patterns, and emerging technology.</p></div></article>
          </div>
        </div>
      </section>

      <section className="section section-wrap" id="expertise">
        <div className="section-heading"><p className="eyebrow">02 / EXPERTISE</p><h2>The tools behind<br/><span className="muted">the work.</span></h2><p className="heading-note">A broad working toolkit across application development, data, delivery, and modern technology.</p></div>
        <div className="skill-grid">{skillGroups.map((group, i) => <motion.article className="skill-card card-glow" key={group.title} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .2 }} variants={fade}><div className="skill-card-top"><span className="skill-icon">{[<Code2 key="a"/>,<Layers3 key="b"/>,<Database key="c"/>,<Workflow key="d"/>,<Check key="e"/>,<Sparkles key="f"/>][i]}</span><span className="skill-index">0{i+1}</span></div><h3>{group.title}</h3><div className="tag-list">{group.items.map(item => <span className="tag" key={item}>{item}</span>)}</div></motion.article>)}</div>
      </section>

      <section className="section section-wrap" id="experience">
        <div className="section-heading"><p className="eyebrow">03 / EXPERIENCE</p><h2>From implementation<br/><span className="muted">to production.</span></h2></div>
        <div className="experience-card card-glow">
          <div className="experience-top"><div><span className="current-label"><span className="status-dot"/> CURRENT ROLE</span><h3>Full Stack Senior Software Developer</h3><p className="company">Enoviq Technology <span>·</span> MBP, Mahape, Navi Mumbai</p></div><div className="date-pill">JUL 2022 — PRESENT</div></div>
          <div className="experience-rule"/>
          <p className="experience-summary">Developing and supporting enterprise applications with a focus on full-stack delivery, scalable services, database solutions, and dependable releases.</p>
          <ul className="responsibility-list">{responsibilities.map((item, i) => <li key={i}><span className="bullet-check"><Check size={12}/></span>{item}</li>)}</ul>
        </div>
      </section>

      <section className="section section-wrap" id="projects">
        <div className="section-heading"><p className="eyebrow">04 / SELECTED WORK</p><h2>Solving problems<br/><span className="muted">that matter.</span></h2><p className="heading-note">Representative work based on my professional experience. Client and system details are kept at a high level.</p></div>
        <div className="project-list">{projects.map((project, i) => <motion.article className="project-card card-glow" key={project.title} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .15 }} variants={fade}><div className="project-number">0{i+1}</div><div className="project-main"><p className="project-type">{project.type}</p><h3>{project.title}</h3><p className="project-description">{project.description}</p><div className="project-details"><div><b>CONTRIBUTIONS</b><ul>{project.contributions.map(x => <li key={x}>{x}</li>)}</ul></div>{project.clients && <div><b>CLIENTS REFERENCED IN RESUME</b><ul>{project.clients.map(x => <li key={x}>{x}</li>)}</ul></div>}</div><div className="tag-list">{project.technologies.map(x => <span className="tag" key={x}>{x}</span>)}</div></div><div className="project-symbol"><Layers3 size={29}/><span>CASE STUDY</span></div></motion.article>)}</div>
      </section>

      <section className="section section-wrap" id="approach">
        <div className="section-heading"><p className="eyebrow">05 / ENGINEERING APPROACH</p><h2>Connecting the pieces<br/><span className="muted">of delivery.</span></h2></div>
        <div className="architecture">
          {["Web & mobile UI", "ASP.NET Core APIs", "Microservices", "SQL Server · RabbitMQ", "Docker · CI/CD · ArgoCD", "Monitoring · Grafana"].map((item, i) => <div className="architecture-step card-glow" key={item}><span>0{i+1}</span><b>{item}</b>{i !== 5 && <div className="architecture-line"/>}</div>)}
          <p className="architecture-note">A conceptual view of technologies represented in my experience — not a diagram of a specific client system.</p>
        </div>
      </section>

      <section className="section section-wrap genai-section" id="genai">
        <div className="section-heading"><p className="eyebrow">06 / GENERATIVE AI</p><h2>Engineering with<br/><span className="gradient-text">Generative AI.</span></h2><p className="heading-note">{genAI.tagline}</p></div>
        <p className="genai-intro">{genAI.intro}</p>
        <div className="genai-grid">
          {genAI.focusAreas.map((area, i) => (
            <motion.article className="genai-card card-glow" key={area.title} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .2 }} variants={fade}>
              <span className="genai-icon">{[<Terminal key="a" size={19}/>,<Bot key="b" size={19}/>,<Network key="c" size={19}/>,<Brain key="d" size={19}/>][i]}</span>
              <h3>{area.title}</h3>
              <p>{area.description}</p>
              <div className="tag-list">{area.tags.map(tag => <span className="tag genai-tag" key={tag}>{tag}</span>)}</div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="section section-wrap genai-section" id="azure">
        <div className="section-heading"><p className="eyebrow">07 / MICROSOFT AZURE</p><h2>Delivering on<br/><span className="gradient-text">Microsoft Azure.</span></h2><p className="heading-note">{azure.tagline}</p></div>
        <p className="genai-intro">{azure.intro}</p>
        <div className="genai-grid">
          {azure.services.map((service, i) => (
            <motion.article className="genai-card card-glow" key={service.title} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .2 }} variants={fade}>
              <span className="genai-icon">{[<Server key="a" size={19}/>, <Zap key="b" size={19}/>, <Database key="c" size={19}/>, <HardDrive key="d" size={19}/>, <GitBranch key="e" size={19}/>, <KeyRound key="f" size={19}/>, <Activity key="g" size={19}/>, <Share2 key="h" size={19}/>][i]}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <div className="tag-list">{service.tags.map(tag => <span className="tag genai-tag" key={tag}>{tag}</span>)}</div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="section section-wrap genai-section" id="aws">
        <div className="section-heading"><p className="eyebrow">08 / AMAZON WEB SERVICES</p><h2>Scaling with<br/><span className="gradient-text">AWS.</span></h2><p className="heading-note">{aws.tagline}</p></div>
        <p className="genai-intro">{aws.intro}</p>
        <p className="subsection-label">CORE CLOUD SERVICES</p>
        <div className="genai-grid">
          {aws.core.map((service, i) => (
            <motion.article className="genai-card card-glow" key={service.title} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .2 }} variants={fade}>
              <span className="genai-icon">{[<Server key="a" size={19}/>, <Zap key="b" size={19}/>, <HardDrive key="c" size={19}/>, <Database key="d" size={19}/>, <Activity key="e" size={19}/>, <ShieldCheck key="f" size={19}/>, <Share2 key="g" size={19}/>, <GitBranch key="h" size={19}/>][i]}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <div className="tag-list">{service.tags.map(tag => <span className="tag genai-tag" key={tag}>{tag}</span>)}</div>
            </motion.article>
          ))}
        </div>
        <p className="subsection-label subsection-label-spaced">{aws.intelligence.label}</p>
        <div className="genai-grid">
          {aws.intelligence.items.map((item, i) => (
            <motion.article className="genai-card card-glow" key={item.title} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .2 }} variants={fade}>
              <span className="genai-icon">{[<ScanFace key="a" size={19}/>, <ScanText key="b" size={19}/>, <HardDrive key="c" size={19}/>, <Code2 key="d" size={19}/>][i]}</span>
              {item.subtitle && <p className="project-type">{item.subtitle}</p>}
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <div className="tag-list">{item.tags.map(tag => <span className="tag genai-tag" key={tag}>{tag}</span>)}</div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="section section-wrap" id="education">
        <div className="section-heading"><p className="eyebrow">09 / EDUCATION</p><h2>Academic<br/><span className="muted">foundation.</span></h2><p className="heading-note">{education.summary}</p></div>
        <div className="education-card card-glow">
          <GraduationCap size={23}/>
          <div>
            <h3>{education.degree}</h3>
            <p>{education.institution}</p>
            <span>{education.period}</span>
            <div className="tag-list">{education.highlights.map(h => <span className="tag" key={h}>{h}</span>)}</div>
          </div>
        </div>
      </section>

      <section className="section section-wrap" id="beyond">
        <div className="section-heading"><p className="eyebrow">10 / BEYOND THE CODE</p><h2>Curiosity that<br/><span className="muted">keeps me moving.</span></h2><p className="heading-note">{beyondCode.intro}</p></div>
        <div className="beyond-grid">
          {beyondCode.items.map((item, i) => (
            <motion.article className="learning-card card-glow" key={item.title} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .2 }} variants={fade}>
              {[<Sparkles key="a" size={21}/>, <Terminal key="b" size={21}/>, <Github key="c" size={21}/>][i]}
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <div className="tag-list">{item.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="contact-section" id="contact"><div className="section-wrap contact-inner"><p className="eyebrow">11 / CONTACT</p><h2>Have a meaningful<br/><span className="gradient-text">problem to solve?</span></h2><p className="contact-copy">I&apos;d be glad to connect about software engineering opportunities, collaboration, or interesting technical challenges.</p><div className="contact-actions"><a className="button button-primary" href={`mailto:${profile.email}?subject=Professional%20opportunity`}>Start a conversation <ArrowUpRight size={17}/></a><button className="button button-quiet" onClick={copyEmail}>{copied ? "Email copied" : "Copy email"} {copied ? <Check size={16}/> : <AtSign size={16}/>}</button></div><div className="social-links"><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn <ExternalLink size={12}/></a><a href={`mailto:${profile.email}`}><AtSign size={16}/> Email</a></div></div></section>
      <footer className="footer section-wrap"><a className="brand" href="#top"><span className="brand-mark">ML</span><span>MANAS LENKA<span className="brand-dot">.</span></span></a><span>Designed with intention. Built with code.</span><span>© {new Date().getFullYear()} Manas Ranjan Lenka</span></footer>
      <ChatBot />
    </main>
  );
}
