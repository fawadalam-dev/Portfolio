import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  Code2,
  Download,
  Github,
  GraduationCap,
  Layers3,
  Linkedin,
  LoaderCircle,
  Menu,
  Moon,
  Send,
  Sun,
  X,
} from "lucide-react";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import { apiClient } from "./api.js";
import SectionHeading from "./components/SectionHeading.jsx";
import ProjectCard from "./components/ProjectCard.jsx";
import NotFound from "./pages/NotFound.jsx";
import { experience, profile, skillGroups } from "./data/profile.js";
import { featuredProjects } from "./data/projects.js";

const navigation = [
  ["About", "about"],
  ["Skills", "skills"],
  ["Projects", "projects"],
  ["Experience", "experience"],
  ["Education", "education"],
  ["Contact", "contact"],
];

const reveal = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

function Navigation({ theme, onThemeToggle }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setMenuOpen(false), [location]);

  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Fawad Alam home" onClick={() => setMenuOpen(false)}>
        <span className="brand-mark">f<span>.</span></span>
        <span className="brand-name">Fawad Alam<small>FULL-STACK DEVELOPER</small></span>
      </a>
      <nav className={`main-nav${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
        {navigation.map(([label, id]) => (
          <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>
        ))}
        <button className="theme-toggle mobile-theme" onClick={onThemeToggle} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>
          {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          <span>{theme === "dark" ? "Light mode" : "Dark mode"}</span>
        </button>
      </nav>
      <div className="header-actions">
        <button className="theme-toggle desktop-theme" onClick={onThemeToggle} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>
          {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
        </button>
        <a className="header-contact" href="#contact">Let’s talk <ArrowUpRight size={14} /></a>
        <button className="menu-toggle" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-label={menuOpen ? "Close navigation" : "Open navigation"}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
    </header>
  );
}

function DownloadResume({ className = "" }) {
  async function downloadResume() {
    const { jsPDF } = await import("jspdf");
    const pdf = new jsPDF();
    pdf.setFillColor(10, 13, 23);
    pdf.rect(0, 0, 210, 297, "F");
    pdf.setTextColor(239, 242, 250);
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(28);
    pdf.text(profile.name, 20, 32);
    pdf.setTextColor(148, 169, 255);
    pdf.setFontSize(12);
    pdf.setFont("helvetica", "normal");
    pdf.text("FULL-STACK WEB DEVELOPER", 20, 43);
    pdf.setDrawColor(53, 61, 82);
    pdf.line(20, 54, 190, 54);

    pdf.setTextColor(239, 242, 250);
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(14);
    pdf.text("PROFILE", 20, 68);
    pdf.setTextColor(183, 190, 207);
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(10);
    pdf.text(
      pdf.splitTextToSize(
        "Full-stack web developer focused on modern, responsive web applications and meaningful digital experiences.",
        165,
      ),
      20,
      77,
    );

    pdf.setTextColor(239, 242, 250);
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(14);
    pdf.text("TECHNOLOGIES", 20, 101);
    pdf.setTextColor(183, 190, 207);
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(10);
    pdf.text("HTML5, CSS3, JavaScript, React.js, Tailwind CSS, Bootstrap", 20, 110);
    pdf.text("Node.js, Express.js, REST APIs, MongoDB, MySQL", 20, 117);
    pdf.text("Git, GitHub, VS Code, Postman, Vercel", 20, 124);

    pdf.setTextColor(239, 242, 250);
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(14);
    pdf.text("SELECTED PROJECTS", 20, 145);
    const projectLines = [
      ["AgroMart Pakistan", "Agricultural marketplace project. Live demo: agromartpakistan.vercel.app"],
      ["MelodyStream", "Music streaming web application project."],
      ["TinyURL Clone", "URL shortening and link management project."],
    ];
    let y = 155;
    projectLines.forEach(([title, detail]) => {
      pdf.setTextColor(148, 169, 255);
      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(10);
      pdf.text(title, 20, y);
      pdf.setTextColor(183, 190, 207);
      pdf.setFont("helvetica", "normal");
      pdf.text(pdf.splitTextToSize(detail, 165), 20, y + 7);
      y += 22;
    });

    pdf.setTextColor(239, 242, 250);
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(14);
    pdf.text("EDUCATION & TRAINING", 20, 232);
    pdf.setTextColor(183, 190, 207);
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(10);
    pdf.text("BS Computer Science — University of Buner", 20, 242);
    pdf.text("Modern web development training — NextSkill, Lahore", 20, 249);

    pdf.setDrawColor(53, 61, 82);
    pdf.line(20, 265, 190, 265);
    pdf.setTextColor(183, 190, 207);
    pdf.setFontSize(9);
    pdf.textWithLink(profile.github, 20, 275, { url: profile.github });
    pdf.textWithLink(profile.linkedin, 20, 282, { url: profile.linkedin });
    pdf.save("Fawad-Alam-Resume.pdf");
  }

  return (
    <button className={`button button-outline${className ? ` ${className}` : ""}`} onClick={downloadResume}>
      <Download size={15} /> Download resume
    </button>
  );
}

function Hero() {
  const reduceMotion = useReducedMotion();
  return (
    <section className="hero section-wrap" id="home">
      <div className="hero-copy">
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
          <span className="hero-kicker"><span className="status-dot" /> WEB DEVELOPER <span className="kicker-divider">/</span> PAKISTAN</span>
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.08 }}>
          Hi, I’m Fawad<br />I build for <span className="gradient-text">what’s next.</span>
        </motion.h1>
        <motion.p className="hero-description" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.2 }}>
          Full-Stack Web Developer <span className="dot-separator">·</span> MERN Stack Developer
          <span className="hero-subdescription">I build modern, responsive web applications using React.js, Node.js, Express.js, and MongoDB. Passionate about meaningful digital experiences and solving real-world problems through technology.</span>
        </motion.p>
        <motion.div className="hero-buttons" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}>
          <a className="button button-primary" href="#projects">Explore my work <ArrowDownRight size={16} /></a>
          <a className="button button-quiet" href="#contact">Get in touch <ArrowUpRight size={15} /></a>
          <DownloadResume />
        </motion.div>
        <motion.div className="hero-socials" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }}>
          <span className="social-label">FIND ME ELSEWHERE</span>
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /> GitHub <ArrowUpRight size={12} /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={16} /> LinkedIn <ArrowUpRight size={12} /></a>
        </motion.div>
      </div>
      <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.18 }}>
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />
        <div className="hero-glow" />
        <div className="profile-placeholder" aria-label="Profile image placeholder">
          <span className="profile-initials">FA</span>
          <span className="profile-caption">BUILDING, LEARNING, ITERATING</span>
        </div>
        <motion.div className="float-chip chip-react" animate={reduceMotion ? {} : { y: [0, -7, 0] }} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}>
          <span className="chip-symbol">⚛</span><span>React.js<small>Frontend</small></span>
        </motion.div>
        <motion.div className="float-chip chip-node" animate={reduceMotion ? {} : { y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}>
          <span className="chip-symbol node-symbol">N</span><span>Node.js<small>Backend</small></span>
        </motion.div>
        <div className="visual-index"><span>01</span> / 03</div>
      </motion.div>
      <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
      <div className="hero-side-note">A LITTLE CODE. A LOT OF CURIOSITY.</div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="about-section section-wrap">
      <SectionHeading eyebrow="01 / A LITTLE ABOUT ME" title={<>Curious by nature.<br /><span className="muted-heading">Developer by choice.</span></>} />
      <div className="about-grid">
        <div className="about-lead">
          <p>I’m a full-stack web developer with a background in Computer Science and a genuine interest in how the web works—front to back.</p>
          <p>From shaping a clear interface to connecting it with APIs and data, I enjoy bringing the moving pieces together to make useful, thoughtful products.</p>
          <a className="inline-link" href="#projects">A few things I’ve built <ArrowRight size={15} /></a>
        </div>
        <div className="about-facts">
          <div className="fact-card">
            <span className="fact-icon"><GraduationCap size={18} /></span>
            <div><small>ACADEMIC BACKGROUND</small><strong>Computer Science</strong><span>University of Buner</span></div>
          </div>
          <div className="fact-card">
            <span className="fact-icon"><Layers3 size={18} /></span>
            <div><small>WHAT I ENJOY</small><strong>Full-stack development</strong><span>Interfaces, APIs & data</span></div>
          </div>
          <div className="fact-card">
            <span className="fact-icon"><Code2 size={18} /></span>
            <div><small>ALWAYS EXPLORING</small><strong>Modern web technologies</strong><span>Learning through building</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="skills-section section-wrap">
      <SectionHeading eyebrow="02 / MY TOOLKIT" title={<>Tools for the <span className="muted-heading">whole stack.</span></>} description="A practical set of technologies I work with to take an idea from interface to application." />
      <div className="skill-grid">
        {skillGroups.map((group, index) => (
          <motion.article className="skill-card" key={group.title} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} transition={{ delay: index * 0.08 }}>
            <div className="skill-card-head"><span>0{index + 1}</span><ArrowUpRight size={15} /></div>
            <h3>{group.title}</h3>
            <div className="skill-chips">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function Projects({ projects, apiStatus }) {
  return (
    <section id="projects" className="projects-section section-wrap">
      <div className="projects-intro">
        <SectionHeading eyebrow="03 / SELECTED WORK" title={<>A few things I’ve <span className="muted-heading">put together.</span></>} description="A selection of project work exploring useful ideas and real-world workflows." />
        <a className="inline-link desktop-project-link" href={profile.github} target="_blank" rel="noreferrer">More on GitHub <ArrowUpRight size={15} /></a>
      </div>
      {apiStatus === "error" && <p className="api-notice" role="status">Showing project details saved with the portfolio. The projects API is currently unavailable.</p>}
      <div className="project-grid">
        {projects.map((project) => <ProjectCard key={project.id} project={project} />)}
      </div>
      <a className="inline-link mobile-project-link" href={profile.github} target="_blank" rel="noreferrer">More on GitHub <ArrowUpRight size={15} /></a>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="experience-section section-wrap">
      <SectionHeading eyebrow="04 / LEARNING BY DOING" title={<>Experience, built <span className="muted-heading">one project at a time.</span></>} description="A snapshot of the hands-on learning and project work behind my growing toolkit." />
      <div className="timeline">
        {experience.map((item, index) => (
          <motion.article className="timeline-item" key={item.title} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}>
            <div className="timeline-marker"><span>{String(index + 1).padStart(2, "0")}</span></div>
            <div className="timeline-content">
              <div className="timeline-topline"><span>{item.label}</span><span>ONGOING LEARNING</span></div>
              <h3>{item.title}</h3>
              <strong>{item.organization}</strong>
              <p>{item.description}</p>
            </div>
            <BriefcaseBusiness className="timeline-icon" size={19} />
          </motion.article>
        ))}
      </div>
      <p className="experience-note">Project and training experience only. No employment history is claimed here.</p>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="education-section section-wrap">
      <div className="education-card">
        <div className="education-icon"><GraduationCap size={23} /></div>
        <div className="education-copy">
          <span className="eyebrow">05 / EDUCATION</span>
          <h2>Computer Science, <span className="muted-heading">with a practical edge.</span></h2>
          <p className="degree-name">Bachelor of Science in Computer Science</p>
          <p className="school-name">University of Buner</p>
          <div className="fyp-note"><span className="fyp-dot" /><span><small>FINAL YEAR PROJECT</small><strong>AgroMart Pakistan</strong></span><a href="#projects" aria-label="See AgroMart Pakistan in projects"><ArrowUpRight size={16} /></a></div>
        </div>
        <div className="education-decoration">BSc<span>.</span></div>
      </div>
    </section>
  );
}

function Contact() {
  const [formState, setFormState] = useState({ name: "", email: "", subject: "", message: "", website: "" });
  const [status, setStatus] = useState({ type: "idle", message: "" });

  function updateField(event) {
    setFormState((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function submitForm(event) {
    event.preventDefault();
    setStatus({ type: "loading", message: "" });
    try {
      await apiClient.post("/api/contact", formState);
      setStatus({ type: "success", message: "Thanks for reaching out. Your message has been sent." });
      setFormState({ name: "", email: "", subject: "", message: "", website: "" });
    } catch (error) {
      const message = error.response?.data?.message || "We couldn’t send your message. Please try again in a moment.";
      setStatus({ type: "error", message });
    }
  }

  return (
    <section id="contact" className="contact-section section-wrap">
      <div className="contact-copy">
        <SectionHeading eyebrow="06 / SAY HELLO" title={<>Have a good one<br /><span className="muted-heading">in mind?</span></>} description="Have a project, opportunity, or just want to talk about the web? I’d be glad to hear from you." />
        <div className="contact-socials">
          <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub <ArrowUpRight size={13} /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn <ArrowUpRight size={13} /></a>
        </div>
      </div>
      <form className="contact-form" onSubmit={submitForm}>
        <div className="form-row">
          <label>Full name<input name="name" value={formState.name} onChange={updateField} autoComplete="name" placeholder="Your name" minLength="2" maxLength="80" required /></label>
          <label>Email address<input name="email" type="email" value={formState.email} onChange={updateField} autoComplete="email" placeholder="you@example.com" maxLength="254" required /></label>
        </div>
        <label>Subject<input name="subject" value={formState.subject} onChange={updateField} placeholder="What’s this about?" minLength="3" maxLength="120" required /></label>
        <label>Message<textarea name="message" value={formState.message} onChange={updateField} placeholder="Tell me a little about it..." minLength="10" maxLength="3000" rows="4" required /></label>
        <div className="honeypot" aria-hidden="true"><label>Leave this field empty<input name="website" value={formState.website} onChange={updateField} tabIndex="-1" autoComplete="off" /></label></div>
        <div className="form-bottom">
          <span className={`form-status form-status-${status.type}`} role="status" aria-live="polite">{status.type === "success" && <Check size={14} />}{status.message}</span>
          <button className="button button-primary form-submit" type="submit" disabled={status.type === "loading"}>
            {status.type === "loading" ? <><LoaderCircle className="spin" size={15} /> Sending</> : <>Send message <Send size={14} /> </>}
          </button>
        </div>
      </form>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer section-wrap">
      <a className="brand footer-brand" href="#home" aria-label="Back to top"><span className="brand-mark">f<span>.</span></span><span className="brand-name">Fawad Alam<small>MADE WITH CURIOSITY</small></span></a>
      <span className="footer-copy">Designed & built with care <span>© {new Date().getFullYear()}</span></span>
      <a className="footer-top" href="#home">Back to top <ArrowUp size={14} /></a>
    </footer>
  );
}

function HomePage() {
  const [theme, setTheme] = useState(() => localStorage.getItem("portfolio-theme") || "dark");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [projects, setProjects] = useState(featuredProjects);
  const [apiStatus, setApiStatus] = useState("loading");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    let frame = 0;
    const updateProgress = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setScrollProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
      });
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();
    return () => {
      window.removeEventListener("scroll", updateProgress);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    let active = true;
    apiClient.get("/api/projects")
      .then(({ data }) => {
        if (active && Array.isArray(data.projects) && data.projects.length) {
          setProjects(data.projects);
          setApiStatus("ready");
        } else if (active) {
          setApiStatus("error");
        }
      })
      .catch(() => { if (active) setApiStatus("error"); });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    const sections = navigation.map(([, id]) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("section-seen");
      });
    }, { threshold: 0.08 });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => setTheme((current) => current === "dark" ? "light" : "dark");
  const scrollStyle = useMemo(() => ({ width: `${scrollProgress}%` }), [scrollProgress]);

  return (
    <div className="portfolio-page">
      <div className="scroll-progress" style={scrollStyle} aria-hidden="true" />
      <Navigation theme={theme} onThemeToggle={toggleTheme} />
      <main>
        <Hero />
        <div className="section-rule" />
        <About />
        <div className="section-rule" />
        <Skills />
        <div className="section-rule" />
        <Projects projects={projects} apiStatus={apiStatus} />
        <div className="section-rule" />
        <Experience />
        <div className="section-rule" />
        <Education />
        <div className="section-rule" />
        <Contact />
      </main>
      <Footer />
      <a className={`back-to-top${scrollProgress > 8 ? " is-visible" : ""}`} href="#home" aria-label="Back to top"><ArrowUp size={17} /></a>
    </div>
  );
}

export default function App() {
  const location = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [location.pathname]);

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  );
}
