import { useEffect, useState } from "react";
import {
  ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail,
  Menu, X, Code2, Layers3, BrainCircuit, TerminalSquare,
  ExternalLink, MapPin, GraduationCap, BriefcaseBusiness
} from "lucide-react";

const projects = [
  {
    number: "01",
    name: "Wild Alert",
    type: "AI · FULL-STACK",
    description: "A wildlife safety platform combining YOLOv8 video detection, real-time emergency alerts, an AI safety assistant and role-based dashboards.",
    stack: ["React", "Node.js", "MongoDB", "YOLOv8", "Socket.io", "Gemini"],
    repo: "https://github.com/abhinand-akr/Wild-Alert",
    featured: true,
  },
  {
    number: "02",
    name: "School Management System",
    type: "FREELANCE · FULL-STACK",
    description: "A multi-role school operations platform covering admissions, academics, attendance, fees, staff workflows and reporting across seven user portals.",
    stack: ["React", "Node.js", "Express", "MongoDB", "JWT", "Razorpay"],
    repo: "https://github.com/abhinand-akr/school-management-system",
    featured: true,
  },
  {
    number: "03",
    name: "The Cue Club Coventry",
    type: "WEB EXPERIENCE",
    description: "An immersive digital experience for Cue Club Coventry, with a strong visual identity and motion-led presentation.",
    stack: ["React", "JavaScript", "Web Design"],
    repo: "https://github.com/abhinand-akr/cue-club-coventry",
    demo: "https://cue-club-coventry-phi.vercel.app",
    video: "/Videos/cue-club.mp4",
  },
  {
    number: "04",
    name: "English Guru",
    type: "FULL-STACK · LEARNING PLATFORM",
    description: "A web platform built to support English classes with a focused, accessible learning experience.",
    stack: ["React", "Node.js", "Express", "MongoDB"],
    repo: "https://github.com/abhinand-akr/english-guru",
    demo: "https://english-guru-seven.vercel.app/",
    video: "/Videos/eng-guru.mp4",
  },
  {
    number: "05",
    name: "Object Detection & Tracking",
    type: "COMPUTER VISION",
    description: "A Windows-friendly vision application for image, video and webcam inference, combining object detection with multi-object tracking.",
    stack: ["Python", "YOLO", "YOLO-World", "Deep SORT", "OpenCV", "Streamlit"],
    repo: "https://github.com/abhinand-akr/Object_Detection_Tracking",
  },
  {
    number: "06",
    name: "AI English Learning Assistant",
    type: "AI APPLICATION",
    description: "An AI-powered learning assistant for English tutoring, grammar correction, conversation practice and generated exercises.",
    stack: ["React", "Node.js", "Express", "Gemini API"],
    repo: "https://github.com/abhinand-akr/ai-english-learning-assistant",
  },
  {
    number: "07",
    name: "FAQ Chatbot",
    type: "NLP · INFORMATION RETRIEVAL",
    description: "A knowledge-based FAQ assistant using NLTK preprocessing, TF-IDF features and cosine similarity to retrieve relevant stored answers.",
    stack: ["Python", "Flask", "NLTK", "TF-IDF", "React"],
    repo: "https://github.com/abhinand-akr/FAQ-chatbot",
  },
  {
    number: "08",
    name: "Language Translation Tool",
    type: "WEB APPLICATION",
    description: "A browser-based translation workspace with language selection, translation history, clipboard support and speech playback.",
    stack: ["React", "JavaScript", "MyMemory API", "Web Speech API"],
    repo: "https://github.com/abhinand-akr/Language_Translation_Tool",
  },
];

const skillGroups = [
  { icon: Code2, title: "Frontend", items: ["React", "JavaScript", "HTML5", "CSS3", "Responsive UI"] },
  { icon: Layers3, title: "Backend & data", items: ["Node.js", "Express.js", "MongoDB", "Python", "SQL", "REST APIs"] },
  { icon: BrainCircuit, title: "AI & computer vision", items: ["YOLO", "OpenCV", "NLP fundamentals", "TF-IDF", "Gemini API"] },
  { icon: TerminalSquare, title: "Tools & workflow", items: ["Git", "GitHub", "Postman", "Vite", "Streamlit"] },
];

function SectionLabel({ number, children }) {
  return <div className="section-label"><span>{number}</span><span>{children}</span></div>;
}

function ProjectCard({ project }) {
  return (
    <article className={`project-card ${project.featured ? "project-card-featured" : ""}`}>
      <div className="project-card-top">
        <span className="project-number">{project.number}</span>
        <span className="project-type">{project.type}</span>
        <ArrowUpRight size={19} strokeWidth={1.5} />
      </div>
      {project.video && (
        <a className="project-media" href={project.demo} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} live demo`}>
          <video src={project.video} autoPlay muted loop playsInline preload="metadata" />
          <span className="media-open">OPEN LIVE PROJECT <ArrowUpRight size={15} /></span>
        </a>
      )}
      <div className="project-card-content">
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <div className="project-tags">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
        <div className="project-actions">
          <a href={project.repo} target="_blank" rel="noreferrer">SOURCE CODE <ArrowUpRight size={15} /></a>
          {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">LIVE DEMO <ExternalLink size={14} /></a>}
        </div>
      </div>
    </article>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const nodes = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    nodes.forEach(node => observer.observe(node));

    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) setActiveSection(entry.target.id);
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    document.querySelectorAll("main section[id]").forEach(section => sectionObserver.observe(section));

    return () => {
      observer.disconnect();
      sectionObserver.disconnect();
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const navItems = [["About", "#about"], ["Expertise", "#expertise"], ["Work", "#work"], ["Contact", "#contact"]];

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Abhinand home">AK<span>.</span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close navigation" : "Open navigation"}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={menuOpen ? "main-nav nav-open" : "main-nav"} aria-label="Main navigation">
          {navItems.map(([label, href]) => <a key={href} href={href} onClick={closeMenu} className={activeSection === href.slice(1) ? "nav-active" : ""}>{label}</a>)}
          <a className="nav-resume" href="https://github.com/abhinand-akr" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability"><span className="availability-dot" /> OPEN TO SOFTWARE ENGINEERING OPPORTUNITIES</div>
            <p className="hero-kicker">HELLO, I'M ABHINAND K RAJEEVAN</p>
            <h1>Building useful<br />software with <span>clarity<span className="cyan-dot">.</span></span></h1>
            <p className="hero-summary">Software Engineer focused on AI and full-stack development. I build practical digital products, from responsive web applications to intelligent tools.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">Explore my work <ArrowUpRight size={17} /></a>
              <a className="button button-quiet" href="#contact">Get in touch <ArrowUpRight size={17} /></a>
            </div>
            <div className="hero-meta"><span><MapPin size={14} /> India</span><span><GraduationCap size={15} /> BSc Computer Science · 2025</span></div>
          </div>
          <div className="hero-aside" aria-hidden="true">
            <div className="hero-monogram">A<span>K</span></div>
            <div className="hero-aside-caption"><span>SOFTWARE</span><span>ENGINEERING</span><span>01 — 08</span></div>
          </div>
          <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDownRight size={16} /></a>
        </section>

        <section className="about section-wrap section-block" id="about">
          <SectionLabel number="01">ABOUT</SectionLabel>
          <div className="about-grid">
            <h2 className="reveal">Engineering thoughtful<br /><span>digital experiences.</span></h2>
            <div className="about-copy reveal">
              <p>I'm a Computer Science graduate who enjoys turning ideas into reliable, usable software. My work spans frontend interfaces, backend services and applied AI projects.</p>
              <p>I approach development with a focus on clear structure, maintainable code and solving real problems. I also take on freelance development work, collaborating on practical web products.</p>
              <a className="text-link" href="https://www.linkedin.com/in/abhinand-k-rajeevan/" target="_blank" rel="noreferrer">More about my work <ArrowUpRight size={15} /></a>
            </div>
          </div>
          <div className="facts-row reveal">
            <div><span>EDUCATION</span><strong>BSc Computer Science</strong><small>2025 graduate</small></div>
            <div><span>FOCUS AREAS</span><strong>AI & Full-Stack</strong><small>Web applications · applied AI</small></div>
            <div><span>EXPERIENCE</span><strong>Freelance Development</strong><small>Project-based work</small></div>
          </div>
        </section>

        <section className="expertise section-wrap section-block" id="expertise">
          <SectionLabel number="02">EXPERTISE</SectionLabel>
          <div className="section-heading-row reveal"><h2>Tools I use to<br /><span>make things work.</span></h2><p>A practical toolkit across product development, backend engineering and applied AI.</p></div>
          <div className="skills-grid">
            {skillGroups.map(({icon: Icon, title, items}, index) => (
              <article className="skill-card reveal" key={title}>
                <div className="skill-card-head"><span>0{index + 1}</span><Icon size={21} strokeWidth={1.5} /></div>
                <h3>{title}</h3>
                <div className="skill-items">{items.map(item => <span key={item}>{item}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="work section-wrap section-block" id="work">
          <SectionLabel number="03">SELECTED WORK</SectionLabel>
          <div className="section-heading-row reveal"><h2>Selected projects.<br /><span>Built to solve.</span></h2><p>A selection of full-stack applications, AI experiments and interactive web experiences.</p></div>
          <div className="projects-grid">{projects.map(project => <ProjectCard key={project.number} project={project} />)}</div>
        </section>

        <section className="contact section-wrap section-block" id="contact">
          <SectionLabel number="04">CONTACT</SectionLabel>
          <div className="contact-main reveal">
            <p className="contact-kicker">HAVE A PROJECT OR OPPORTUNITY?</p>
            <h2>Let's build<br /><span>something meaningful.</span></h2>
            <a className="button button-primary" href="https://www.linkedin.com/in/abhinand-k-rajeevan/" target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowUpRight size={17} /></a>
          </div>
          <div className="contact-links">
            <a href="https://github.com/abhinand-akr" target="_blank" rel="noreferrer"><Github size={17} /> GitHub <ArrowUpRight size={15} /></a>
            <a href="https://www.linkedin.com/in/abhinand-k-rajeevan/" target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn <ArrowUpRight size={15} /></a>
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a className="brand" href="#home">AK<span>.</span></a>
        <span>© {new Date().getFullYear()} ABHINAND K RAJEEVAN</span>
        <span>DESIGNED & BUILT WITH INTENTION.</span>
      </footer>
    </>
  );
}

export default App;
