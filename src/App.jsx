import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { supabase } from "./lib/supabase";
import { brandIcons } from "./brandIcons";
import {
  ArrowUpRight,
  Camera,
  ChevronLeft,
  ChevronRight,
  Code2,
  Download,
  ExternalLink,
  GraduationCap,
  Mail,
  Menu,
  X,
  Moon,
  Sun,
  Send,
} from "lucide-react";

const navigation = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Tech Stack", "#skills"],
  ["Projects", "#project"],
  ["Cybersec & Networking", "#cybersecurity"],
  ["Achievements", "#achievements"],
  ["Credentials", "#certifications"],
  ["Contact", "#contact"],
];

const techCategories = ["Frontend", "Backend", "Database & ORM", "Tools & Deployment", "All"];

const techStack = [
  { name: "React", slug: "react", category: "Frontend", description: "Component-based interfaces and interactive dashboards for web applications." },
  { name: "Angular", slug: "angular", category: "Frontend", description: "Structured frontend development, forms, and API-connected interfaces." },
  { name: "JavaScript", slug: "javascript", category: "Frontend", description: "Application logic, browser interactions, and dynamic user interfaces." },
  { name: "HTML5", slug: "html5", category: "Frontend", description: "Semantic page structure and accessible web content." },
  { name: "CSS", slug: "css", category: "Frontend", description: "Responsive layouts, typography, and interface styling." },
  { name: "Bootstrap", slug: "bootstrap", category: "Frontend", description: "Responsive components and consistent interface layouts." },
  { name: "Laravel", slug: "laravel", category: "Backend", description: "Full-stack web systems, authentication, and business workflows." },
  { name: "PHP", slug: "php", category: "Backend", description: "Server-side application logic and database-driven web development." },
  { name: "Node.js", slug: "nodedotjs", category: "Backend", description: "JavaScript-based backend development and API services." },
  { name: "Express", slug: "express", category: "Backend", description: "RESTful routing, middleware, and backend integrations." },
  { name: "Python", slug: "python", category: "Backend", description: "Backend services and security-focused automation projects." },
  { name: "FastAPI", slug: "fastapi", category: "Backend", description: "REST APIs for security scanning and monitoring applications." },
  { name: "MySQL", slug: "mysql", category: "Database & ORM", description: "Relational data storage for database-driven applications." },
  { name: "PostgreSQL", slug: "postgresql", category: "Database & ORM", description: "Relational data modeling and structured application persistence." },
  { name: "Supabase", slug: "supabase", category: "Database & ORM", description: "Database services, authentication, and application integration." },
  { name: "Prisma", slug: "prisma", category: "Database & ORM", description: "Schema-based database access in Node.js applications." },
  { name: "SQLAlchemy", slug: "sqlalchemy", category: "Database & ORM", description: "Python database integration and persistent application data." },
  { name: "Git", slug: "git", category: "Tools & Deployment", description: "Source control, branches, and version management." },
  { name: "GitHub", slug: "github", category: "Tools & Deployment", description: "Repository management, collaboration, and project documentation." },
  { name: "Linux", slug: "linux", category: "Tools & Deployment", description: "Command-line development, networking, and security lab environments." },
  { name: "Vercel", slug: "vercel", category: "Tools & Deployment", description: "Deployment and hosting for frontend web projects." },
];

const engineeringFocus = ["SQL", "REST APIs", "RBAC", "JWT", "System Design", "Manual Testing"];
const securityFocus = ["Ethical Hacking", "Vulnerability Assessment", "Web Security", "Network Security", "Secure Coding"];

const projectScreenshots = [
  {
    src: "/projects/wr-plumbing/image.png",
    title: "Billing and Scheduling System",
    stack: "Laravel · PHP · MySQL",
    repo: "https://github.com/LOR-afk/wrplumb-laravel",
    alt: "WR Plumbing Admin Dashboard",
    description:
      "Centralized monitoring dashboard for client requests, quotations, job orders, support tickets, revenue, and inspector availability.",
  },
  {
    src: "/projects/random/asa-ka-go.png",
    title: "Asa Ka Go",
    stack: "React · Vite · Leaflet · OpenStreetMap",
    repo: "https://github.com/LOR-afk/asa-ka-go",
    alt: "Asa Ka Go route finder",
    description:
      "A location-based route finder that helps users search destinations, use their current location, and calculate the shortest route with distance and estimated travel time using OpenStreetMap and Leaflet.",
  },
  {
    src: "/projects/random/cyberwatch-ph.png",
    title: "CyberWatch PH",
    stack: "React · Vite · JavaScript",
    repo: "https://github.com/LOR-afk/cyberwatch-ph",
    alt: "CyberWatch PH phishing link analyzer",
    description:
      "A client-side phishing link analyzer that helps users inspect suspicious URLs for common phishing and scam indicators without directly opening the website.",
  },
  {
    src: "/projects/random/kape-ka.png",
    title: "Kape Ka",
    stack: "React · Vite · Leaflet · OpenStreetMap",
    repo: "https://github.com/LOR-afk/kape-ka",
    alt: "Kape Ka cafe finder map",
    description:
      "A location-based cafe finder for Cagayan de Oro that helps users discover nearby coffee shops, search by area, use their current location, and filter cafes by amenities such as Wi-Fi, outlets, air-conditioning, quiet spaces, and late operating hours.",
  },
 {
    src: "/projects/security/secretsentinel.png",
    title: "SecretSentinel",
    stack: "Python · FastAPI · React · MySQL · SQLAlchemy",
    repo: "https://github.com/LOR-afk/secretsentinel",
    alt: "SecretSentinel source code secret scanning dashboard",
    description:
      "A source code security scanner that analyzes uploaded project archives for potential hardcoded credentials and exposed secrets. It provides categorized findings, file locations, and persistent scan history to help developers identify security risks before deployment.",
  },
  {
    src: "/projects/security/rateshield.png",
    title: "RateShield",
    stack: "Python · FastAPI · React · MySQL · REST API",
    repo: "https://github.com/LOR-afk/rateshield",
    alt: "RateShield API abuse detection dashboard",
    description:
      "An API security monitoring system that detects excessive requests, repeated failed login attempts, and suspicious client activity. It features configurable rate-limiting policies, HTTP 429 responses, security event logging, and heuristic risk scoring.",
  },
  {
    src: "/projects/security/sentinel.png",
    title: "Sentinel",
    stack: "Python · FastAPI · React · MySQL · JWT · HMAC",
    repo: "https://github.com/LOR-afk/sentinel",
    alt: "Sentinel security operations dashboard",
    description:
      "A security event monitoring platform designed to collect authenticated application telemetry, detect suspicious authentication patterns, and manage security alerts. It includes signed event ingestion, administrator authentication, incident management, and a near-real-time dashboard.",
  },

];

const cybersecurityTools = [
  {
    name: "Kali Linux",
    slug: "kalilinux",
    category: "Penetration testing",
    use: "Security lab environment",
    status: "Hands-on",
    description:
      "Practicing command-line workflows, vulnerability assessment, and security testing in authorized lab environments.",
    skills: ["Linux CLI", "Security Labs", "Reconnaissance"],
  },
  {
    name: "Burp Suite",
    slug: "burpsuite",
    category: "Application security",
    use: "Web application security testing",
    status: "Learning",
    description:
      "Exploring web security through HTTP request inspection and proxy-based testing in controlled environments.",
    skills: ["HTTP Inspection", "Proxy Testing", "Web Security"],
  },
  {
    name: "Wireshark",
    slug: "wireshark",
    category: "Network security",
    use: "Packet capture and traffic analysis",
    status: "Hands-on",
    description:
      "Capturing and inspecting network traffic to understand protocols, requests, responses, and suspicious behavior.",
    skills: ["Packet Analysis", "Network Protocols", "Traffic Inspection"],
  },
  {
    name: "SQLmap",
    slug: "sqlmap",
    category: "Application security",
    use: "SQL injection testing",
    status: "Learning",
    description:
      "Learning how vulnerable parameters are identified and assessed through automated testing in authorized labs.",
    skills: ["Input Validation", "SQL Injection Awareness", "Vulnerability Assessment"],
  },
  {
    name: "PicoCTF",
    slug: "picoctf",
    category: "Security labs",
    use: "Capture-the-flag challenges",
    status: "Practice",
    description:
      "Solving controlled cybersecurity challenges covering web security, cryptography, forensics, and networking.",
    skills: ["Cryptography", "Forensics", "Security Problem-Solving"],
  },
  {
    name: "Nmap",
    slug: "nmap",
    category: "Network security",
    use: "Network discovery and inventory",
    status: "Learning",
    description: "Exploring network discovery, service identification, and asset inventory in authorized lab networks.",
    skills: ["Network Discovery", "Service Identification"],
  },
  {
    name: "Netcat",
    slug: "netcat",
    category: "Networking",
    use: "Connectivity and protocol testing",
    status: "Learning",
    description: "Practicing TCP and UDP connectivity checks and understanding how network services communicate in isolated labs.",
    skills: ["TCP/IP", "Connectivity Testing"],
  },
  {
    name: "Gobuster",
    slug: "gobuster",
    category: "Application security",
    use: "Web content discovery",
    status: "Learning",
    description: "Learning about web application surface discovery and the importance of securing exposed resources in controlled environments.",
    skills: ["Web Discovery", "Application Security"],
  },
  {
    name: "Hydra",
    slug: "hydra",
    category: "Authentication security",
    use: "Password resilience testing",
    status: "Learning",
    description: "Studying authentication resilience and how rate limits, strong credentials, and lockout policies protect authorized test services.",
    skills: ["Authentication", "Password Security"],
  },
  {
    name: "John the Ripper",
    slug: "johntheripper",
    category: "Password security",
    use: "Password hash auditing",
    status: "Learning",
    description: "Exploring password hash auditing with sample datasets and learning how secure password storage reduces credential risk.",
    skills: ["Hashing", "Credential Security"],
  },
  {
    name: "Metasploit",
    slug: "metasploit",
    category: "Penetration testing",
    use: "Vulnerability validation",
    status: "Learning",
    description: "Studying vulnerability validation, remediation, and penetration-testing methodology in deliberately vulnerable lab systems.",
    skills: ["Vulnerability Assessment", "Security Labs"],
  },
];


const achievements = [
  {
    title: "ASEAN StarQuest Capture-the-Flag (CTF)",
    shortTitle: "ASEAN StarQuest",
    issuer: "National Cyber Security Agency (NCSA), Thailand",
    date: "December 19, 2026",
    type: "Participation",
    preview: "/achievements/asean-ctf-2026.jpg",
    original: "/achievements/asean-ctf-2026.pdf",
    action: "View original PDF",
    note: "",
  },
  {
    title: "Tron Cup 2027 — Cyber Defense Exercise Qualifiers",
    shortTitle: "Tron Cup 2027",
    issuer: "Philippine Army · Office of the Assistant Chief of Staff for C4S, G6",
    date: "November 26–27, 2026",
    type: "Participation",
    preview: "/achievements/tron-cup-preview.webp",
    original: "/achievements/tron-cup-original.png",
    action: "View original photo",
    note: "AI-enhanced preview; original photograph available.",
  },
];

const certifications = [
  {
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    date: "2026",
    badge: "/certificates/intro-cybersecurity.png",
    description:
      "Foundational knowledge of cybersecurity concepts, online threats, privacy, and safe digital practices.",
    url: "https://www.credly.com/badges/e4c4f82d-4646-4823-8dd9-908a613387d7/public_url",
    linkLabel: "Verify credential",
  },
  {
    title: "Ethical Hacker",
    issuer: "Cisco",
    date: "October 21, 2026",
    badge: "https://images.credly.com/size/340x340/images/242902b5-f527-42ad-865e-977c9e1b5b58/image.png",
    description:
      "Hands-on training in ethical hacking, vulnerability assessment, penetration testing, security reporting, and mitigation strategies.",
    url: "https://www.credly.com/badges/d1a69a35-4a49-48da-a08d-b913c691ca22/public_url",
    linkLabel: "Verify credential",
  },
  {
    title: "Cyber Threat Management",
    issuer: "Cisco",
    date: "October 16, 2026",
    badge: "https://images.credly.com/size/340x340/images/5d5ac32b-d239-42b8-9665-8a921dc3ab47/image.png",
    description:
      "Training in cybersecurity governance, vulnerability assessment, risk management, security controls, and incident response.",
    url: "https://www.credly.com/badges/e6173bef-eea6-490b-b0c3-2a117737ec20/public_url",
    linkLabel: "Verify credential",
  },
  {
    title: "Network Support and Security",
    issuer: "Cisco",
    date: "August 9, 2026",
    badge: "/certificates/network-support-and-security.png",
    description:
      "Network support, troubleshooting, security concepts, and protecting networked systems.",
    url: "https://www.credly.com/badges/84635f67-9699-4480-8672-d5342cce74e8/public_url",
    linkLabel: "Verify credential",
  },
  {
    title: "Operating Systems Basics",
    issuer: "Cisco Networking Academy",
    date: "August 27, 2026",
    badge: "/certificates/operating-systems-basics.png",
    description:
      "Foundational knowledge of operating system concepts, file systems, processes, user accounts, security, and basic system administration.",
    url: "https://www.credly.com/badges/7e0aa8cf-e08b-48ea-a72c-97aec19c15e9/public_url",
    linkLabel: "View credential",
  },
  {
    title: "Prompt Like an Engineer",
    issuer: "Cisco Networking Academy",
    date: "2026",
    badge: "/certificates/prompt-like-an-engineer.png",
    description:
      "Demonstrates foundational skills in structuring effective AI prompts, refining instructions, and applying systematic prompting techniques to produce more accurate and useful AI-generated results.",
    url: "https://www.credly.com/badges/b07db848-e0b5-4027-a50d-be4b8cf4ad62/public_url",
    linkLabel: "Verify credential",
  },
  {
    title: "Understanding Threats and Attacks",
    issuer: "Department of Information and Communications Technology (DICT)",
    date: "August 31, 2026",
    badge: "/certificates/understanding-threats-attacks.png",
    description:
      "Completed a four-hour self-paced cybersecurity training program on Understanding Threats and Attacks, conducted by the DICT ICT Literacy and Competency Development Bureau through DICT Nueva Ecija via Cisco NetAcad.",
    url: "/certificates/understanding-threats-attacks.pdf",
    linkLabel: "View certificate",
  },
  {
    title: "Cyber Hygiene Training",
    issuer: "APAC Cybersecurity Fund · YGOAL",
    date: "September 28, 2025",
    badge: "/certificates/cyber-hygiene-training.png",
    description:
      "Certificate of Completion for actively participating in and completing the Cyber Hygiene Training under the APAC Cybersecurity Fund.",
    url: "/certificates/cyber-hygiene-training.pdf",
    linkLabel: "View certificate",
  },
  {
    title: "Artificial Intelligence in a Cybersecurity Perspective",
    issuer: "Certificate of Attendance",
    date: "July 3, 2026",
    badge: "/certificates/ai-cybersecurity-perspective.png",
    description:
      "Certificate confirming attendance in Artificial Intelligence in a Cybersecurity Perspective.",
    url: "/certificates/ai-cybersecurity-perspective.pdf",
    linkLabel: "View certificate",
  },
  
];

const contact = {
  email: "tamayo.lorelindell1@gmail.com",
  github: "https://github.com/LOR-afk",
  linkedin: "https://www.linkedin.com/in/lore-lindell-becoy-tamayo-931112340/",
};

const reveal = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.55 },
};

function LogoButton({ name, slug, selected, onSelect, fallback: Fallback = Code2 }) {
  const brand = brandIcons[slug];

  return (
    <button
      type="button"
      className={`tech-logo-tile${selected ? " is-selected" : ""}`}
      aria-pressed={selected}
      title={name}
      style={{
        "--logo-brand": brand?.color || "#64748b",
        "--logo-brand-dark": brand?.darkColor || "#c9d0da",
      }}
      onClick={onSelect}
    >
      <span className="tech-logo-mark" aria-hidden="true">
        {brand?.image ? (
          <img className={`tool-brand-image${slug === "picoctf" ? " is-round" : ""}`} src={brand.image} alt="" decoding="async" />
        ) : brand ? (
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d={brand.path} />
          </svg>
        ) : (
          <Fallback size={29} strokeWidth={1.6} />
        )}
      </span>
      <span className="tech-logo-name">{name}</span>
    </button>
  );
}

function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [cert, setCert] = useState(0);
  const [projectSlide, setProjectSlide] = useState(0);
  const [projectDirection, setProjectDirection] = useState(1);
  const [projectPaused, setProjectPaused] = useState(false);
  const [cyberTool, setCyberTool] = useState(0);
  const [activeAchievement, setActiveAchievement] = useState(0);
  const [techCategory, setTechCategory] = useState("Frontend");
  const [activeTech, setActiveTech] = useState("react");
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") return saved;
    return window.matchMedia?.("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  });
  const [mailStatus, setMailStatus] = useState("");
  const [ratingAverage, setRatingAverage] = useState(0);
  const [ratingTotal, setRatingTotal] = useState(0);
  const [ratingLoading, setRatingLoading] = useState(true);
  const [ratingSubmitting, setRatingSubmitting] = useState(false);
  const [ratingMessage, setRatingMessage] = useState("");
  const [selectedRating, setSelectedRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [hasRated, setHasRated] = useState(
    () => localStorage.getItem("lore-portfolio-rated") === "true",
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    const savedRating = Number(
      localStorage.getItem("lore-portfolio-rating-value") || 0,
    );
    if (savedRating >= 1 && savedRating <= 5) {
      setSelectedRating(savedRating);
    }
  }, []);

  useEffect(() => {
    if (projectPaused) return undefined;

    const timer = window.setInterval(() => {
      setProjectDirection(1);
      setProjectSlide(
        (currentSlide) => (currentSlide + 1) % projectScreenshots.length,
      );
    }, 8000);

    return () => window.clearInterval(timer);
  }, [projectPaused]);

  const loadPortfolioRatings = async () => {
    setRatingLoading(true);

    const { data, error } = await supabase
      .from("portfolio_ratings")
      .select("rating");

    if (error) {
      console.error("Unable to load portfolio ratings:", error);
      setRatingMessage("Ratings are temporarily unavailable.");
      setRatingLoading(false);
      return;
    }

    const ratings = data ?? [];
    const total = ratings.length;
    const sum = ratings.reduce(
      (accumulator, row) => accumulator + Number(row.rating || 0),
      0,
    );

    setRatingTotal(total);
    setRatingAverage(total > 0 ? sum / total : 0);
    setRatingLoading(false);
  };

  useEffect(() => {
    loadPortfolioRatings();
  }, []);

  const submitPortfolioRating = async (rating) => {
    if (ratingSubmitting || hasRated) {
      if (hasRated) {
        setRatingMessage("You already rated this portfolio on this browser.");
      }
      return;
    }

    setRatingSubmitting(true);
    setSelectedRating(rating);
    setRatingMessage("");

    const { error } = await supabase
      .from("portfolio_ratings")
      .insert({ rating });

    if (error) {
      console.error("Unable to submit portfolio rating:", error);
      setSelectedRating(0);
      setRatingMessage("I couldn't save your rating. Please try again.");
      setRatingSubmitting(false);
      return;
    }

    localStorage.setItem("lore-portfolio-rated", "true");
    localStorage.setItem("lore-portfolio-rating-value", String(rating));

    setHasRated(true);
    setRatingMessage("Thanks for rating my portfolio!");
    setRatingSubmitting(false);
    await loadPortfolioRatings();
  };

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === "light" ? "dark" : "light"));
  };

  const handleEmailSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") || "").trim();
    const senderEmail = String(formData.get("email") || "").trim();
    const subject = String(formData.get("subject") || "").trim();
    const message = String(formData.get("message") || "").trim();

    const emailSubject = subject || `Portfolio message from ${name}`;
    const emailBody = [
      `Name: ${name}`,
      `Email: ${senderEmail}`,
      "",
      message,
    ].join("\n");

    window.location.href =
      `mailto:${contact.email}` +
      `?subject=${encodeURIComponent(emailSubject)}` +
      `&body=${encodeURIComponent(emailBody)}`;

    setMailStatus("Your email app should open with the message ready to send.");
  };

  useEffect(() => {
    const ids = navigation.map(([, href]) => href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: [0.1, 0.25] },
    );
    ids
      .map((id) => document.getElementById(id))
      .filter(Boolean)
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const next = () => setCert((cert + 1) % certifications.length);
  const prev = () =>
    setCert((cert - 1 + certifications.length) % certifications.length);
  const nextProjectSlide = () => {
    setProjectDirection(1);
    setProjectSlide(
      (currentSlide) => (currentSlide + 1) % projectScreenshots.length,
    );
  };

  const prevProjectSlide = () => {
    setProjectDirection(-1);
    setProjectSlide(
      (currentSlide) =>
        (currentSlide - 1 + projectScreenshots.length) %
        projectScreenshots.length,
    );
  };

  const visibleTech = techCategory === "All"
    ? techStack
    : techStack.filter((tool) => tool.category === techCategory);
  const currentTech = techStack.find((tool) => tool.slug === activeTech) || techStack[0];
  const currentCyberTool = cybersecurityTools[cyberTool];
  const currentAchievement = achievements[activeAchievement];
  const nextAchievementIndex = (activeAchievement + 1) % achievements.length;
  const nextAchievement = achievements[nextAchievementIndex];

  const selectTechCategory = (category) => {
    setTechCategory(category);
    const items = category === "All"
      ? techStack
      : techStack.filter((tool) => tool.category === category);
    if (!items.some((tool) => tool.slug === activeTech)) {
      setActiveTech(items[0].slug);
    }
  };

  return (
    <main className="portfolio-shell">
      <button
        type="button"
        className="theme-icon-toggle"
        onClick={toggleTheme}
        aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
        title={theme === "light" ? "Dark mode" : "Light mode"}
      >
        {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
      </button>

      <aside className="sidebar">
        <div>
          <a href="#home" className="brand">
            Lore Tamayo
          </a>
          <p className="brand-subtitle">BSIT · Full-Stack · Cybersecurity</p>
          <nav className="sidebar-nav">
            {navigation.map(([label, href]) => (
              <a
                key={label}
                href={href}
                className={active === href.slice(1) ? "active" : ""}
              >
                <span className="nav-dot" />
                {label}
              </a>
            ))}
          </nav>
        </div>

        <div className="sidebar-bottom">
          <div className="availability">
            <span />
            Open to internships and opportunities
          </div>
          <p>For work, collaborations, or internship opportunities:</p>
          <a href={`mailto:${contact.email}`} className="sidebar-email">
            <Mail size={14} />
            {contact.email}
          </a>
        </div>
      </aside>

      <button
        className="mobile-menu-button"
        onClick={() => setMobileOpen(true)}
        aria-label="Open menu"
      >
        <Menu size={20} />
      </button>

      {mobileOpen && (
        <div className="mobile-overlay" onClick={() => setMobileOpen(false)}>
          <motion.div
            initial={{ x: -30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="mobile-nav"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mobile-head">
              <strong>Lore Tamayo</strong>
              <button onClick={() => setMobileOpen(false)}>
                <X size={20} />
              </button>
            </div>
            {navigation.map(([label, href]) => (
              <a key={label} href={href} onClick={() => setMobileOpen(false)}>
                {label}
              </a>
            ))}
          </motion.div>
        </div>
      )}

      <div className="content">
        <section id="home" className="hero-section">
          <div className="dot-field dot-field-top" />

          <div className="hero-grid">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65 }}
            >
              <div className="portrait-frame">
                <img
                  src="/profile/lore-profile.png"
                  alt="Lore Tamayo"
                  className="portrait-image"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                    e.currentTarget.nextElementSibling.style.display = "grid";
                  }}
                />
                <div className="portrait-placeholder">
                  <b>LT</b>
                  <small>add public/profile/lore-profile.png</small>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="hero-copy"
            >
              <p className="eyebrow">Hello, I&apos;m</p>
              <h1>Lore Lindell Tamayo</h1>
              <p className="hero-lead">
                I&apos;m a fourth-year BSIT student focused on full-stack web
                development and cybersecurity.
              </p>
              <p className="hero-body">
                I build practical web applications, learn through hands-on
                security labs, and care about systems that are useful, reliable,
                and secure.
              </p>

              <div className="hero-links">
                <a href={contact.github} target="_blank" rel="noreferrer">
                  github <ArrowUpRight size={13} />
                </a>
                <a href={contact.linkedin} target="_blank" rel="noreferrer">
                  linkedin <ArrowUpRight size={13} />
                </a>
                <a
                  href={`mailto:${contact.email}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  email <ArrowUpRight size={13} />
                </a>
                <a
                  href="/documents/Lore_Tamayo_Resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                >
                  résumé <ArrowUpRight size={13} />
                </a>
              </div>
            </motion.div>
          </div>

          <div className="stats-row">
            {[
              ["4th", "YEAR BSIT"],
              [String(techStack.length), "TECHNOLOGIES"],
              [String(certifications.length), "CREDENTIALS"],
              [String(projectScreenshots.length), "FEATURED PROJECTS"],
            ].map(([a, b]) => (
              <div className="stat" key={b}>
                <strong>{a}</strong>
                <span>{b}</span>
              </div>
            ))}
          </div>

          <div className="dot-field dot-field-bottom" />
        </section>

        <section id="about" className="editorial-section">
          <motion.div {...reveal} className="section-heading">
            <span>01</span>
            <h2>About</h2>
          </motion.div>

          <motion.div {...reveal} className="two-column-copy">
            <p className="large-copy">
              Building secure, reliable, and practical digital solutions.
            </p>
            <div className="body-copy">
              <p>
                I&apos;m a fourth-year BS Information Technology student at
                PHINMA Cagayan de Oro College, focused on full-stack development
                and cybersecurity.
              </p>
              <p>
                My experience includes developing web applications, REST APIs,
                database-driven systems, and security monitoring solutions.
                I&apos;m particularly interested in secure software development,
                vulnerability assessment, and system architecture.
              </p>
              <p>
                Outside technology, I enjoy photography, exploring new tools,
                and continuously expanding my technical skills through personal
                projects and hands-on learning.
              </p>
            </div>
          </motion.div>

          <div className="micro-grid">
            <article>
              <GraduationCap size={19} />
              <strong>PHINMA Cagayan de Oro College</strong>
              <span>Bachelor of Science in Information Technology</span>
            </article>
            <article>
              <Camera size={19} />
              <strong>Beyond Technology</strong>
              <span>Photography, exploration, and continuous learning</span>
            </article>
          </div>
        </section>

        <section id="skills" className="editorial-section">
          <motion.div {...reveal} className="section-heading">
            <span>02</span>
            <h2>Tech Stack</h2>
          </motion.div>

          <motion.div {...reveal} className="tech-stack-showcase">
            <div className="tech-category-tabs" role="group" aria-label="Technology categories">
              {techCategories.map((category) => (
                <button
                  type="button"
                  key={category}
                  aria-pressed={techCategory === category}
                  className={techCategory === category ? "is-selected" : ""}
                  onClick={() => selectTechCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="tech-logo-grid" role="group" aria-label={`${techCategory} technologies`}>
              {visibleTech.map((tool) => (
                <LogoButton
                  key={tool.slug}
                  name={tool.name}
                  slug={tool.slug}
                  selected={activeTech === tool.slug}
                  onSelect={() => setActiveTech(tool.slug)}
                />
              ))}
            </div>

            <div className="tech-selected-detail" aria-live="polite">
              <div>
                <span className="tech-detail-category">{currentTech.category}</span>
                <h3>{currentTech.name}</h3>
              </div>
              <p>{currentTech.description}</p>
            </div>

            <div className="engineering-focus">
              <span>Development practices</span>
              <div>{engineeringFocus.map((item) => <span key={item}>{item}</span>)}</div>
            </div>
          </motion.div>
        </section>

        <section
          id="project"
          className="editorial-section project-showcase-section"
        >
          <motion.div {...reveal} className="section-heading">
            <span>03</span>
            <h2>Featured Projects</h2>
          </motion.div>

          <motion.div {...reveal} className="project-showcase">
            <div
              className="project-showcase-visual"
              onMouseEnter={() => setProjectPaused(true)}
              onMouseLeave={() => setProjectPaused(false)}
            >
              <div
                className={`project-image-viewport ${
                  projectScreenshots[projectSlide].orientation === "portrait"
                    ? "portrait-project"
                    : ""
                }`}
              >
                {" "}
                <AnimatePresence initial={false}>
                  <motion.div
                    key={projectScreenshots[projectSlide].src}
                    className="project-showcase-screen"
                    initial={{
                      opacity: 0,
                      x: projectDirection > 0 ? 45 : -45,
                    }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{
                      opacity: 0,
                      x: projectDirection > 0 ? -45 : 45,
                    }}
                    transition={{
                      duration: 0.55,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.1}
                    onDragEnd={(_, info) => {
                      if (info.offset.x < -55 || info.velocity.x < -450) {
                        nextProjectSlide();
                      } else if (info.offset.x > 55 || info.velocity.x > 450) {
                        prevProjectSlide();
                      }
                    }}
                  >
                    <img
                      src={projectScreenshots[projectSlide].src}
                      alt={projectScreenshots[projectSlide].alt}
                      loading="lazy"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="project-showcase-copy">
              <span className="project-showcase-meta">
                {projectScreenshots[projectSlide].stack}
              </span>

              <div className="project-copy-viewport">
                <AnimatePresence initial={false}>
                  <motion.div
                    className="project-dynamic-copy"
                    key={`project-copy-${projectSlide}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{
                      duration: 0.42,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <h3>{projectScreenshots[projectSlide].title}</h3>
                    <p>{projectScreenshots[projectSlide].description}</p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="project-showcase-footer">
                <a
                  href={projectScreenshots[projectSlide].repo}
                  target="_blank"
                  rel="noreferrer"
                  className="project-showcase-link"
                >
                  {projectScreenshots[projectSlide].linkLabel ?? "View repository"} <ExternalLink size={13} />
                </a>

                <div
                  className="project-showcase-pagination"
                  aria-label="Project screenshots"
                >
                  {projectScreenshots.map((screenshot, index) => (
                    <button
                      type="button"
                      key={screenshot.src}
                      className={index === projectSlide ? "active" : ""}
                      onClick={() => {
                        if (index === projectSlide) return;
                        setProjectDirection(index > projectSlide ? 1 : -1);
                        setProjectSlide(index);
                      }}
                      aria-label={`Show ${screenshot.title}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        <section id="cybersecurity" className="editorial-section cyber-section">
          <motion.div {...reveal} className="section-heading">
            <span>04</span>
            <h2>Cybersec &amp; Networking</h2>
          </motion.div>

          <motion.div {...reveal} className="tech-stack-showcase security-tool-showcase">
            <div className="tech-logo-grid security-logo-grid" role="group" aria-label="Cybersecurity tools">
              {cybersecurityTools.map((tool, index) => (
                <LogoButton
                  key={tool.slug}
                  name={tool.name}
                  slug={tool.slug}
                  selected={cyberTool === index}
                  onSelect={() => setCyberTool(index)}
                />
              ))}
            </div>

            <div className="tech-selected-detail" aria-live="polite">
              <div>
                <span className="tech-detail-category">{currentCyberTool.category} · {currentCyberTool.status}</span>
                <h3>{currentCyberTool.name}</h3>
              </div>
              <p>{currentCyberTool.description}</p>
            </div>

            <div className="engineering-focus">
              <span>Security focus</span>
              <div>{securityFocus.map((item) => <span key={item}>{item}</span>)}</div>
            </div>
          </motion.div>

        </section>

        <section id="achievements" className="editorial-section achievement-section">
          <motion.div {...reveal} className="section-heading">
            <span>05</span>
            <h2>Achievements</h2>
          </motion.div>

          <motion.div {...reveal} className="achievement-deck">
            <div className="achievement-deck-visual">
              <div className="achievement-deck-stage">
                {achievements.length > 1 && (
                  <button
                    key={nextAchievement.title}
                    type="button"
                    className="achievement-deck-back"
                    aria-label={`Show ${nextAchievement.title}`}
                    onClick={() => setActiveAchievement(nextAchievementIndex)}
                  >
                    <img src={nextAchievement.preview} alt="" loading="lazy" decoding="async" />
                  </button>
                )}
                <a
                  key={currentAchievement.title}
                  className="achievement-deck-front"
                  href={currentAchievement.original}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open original certificate for ${currentAchievement.title}`}
                >
                  <img
                    src={currentAchievement.preview}
                    alt={`Participation certificate for ${currentAchievement.title}`}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="achievement-deck-expand" aria-hidden="true">
                    <ArrowUpRight size={17} />
                  </span>
                </a>
              </div>
            </div>

            <div className="achievement-deck-info">
              <div className="achievement-deck-meta">
                <span>{currentAchievement.type}</span>
                <span>{currentAchievement.date}</span>
              </div>
              <div key={currentAchievement.title} className="achievement-deck-copy" aria-live="polite">
                <h3>{currentAchievement.title}</h3>
                <p>{currentAchievement.issuer}</p>
                {currentAchievement.note && (
                  <p className="achievement-deck-note">{currentAchievement.note}</p>
                )}
                <a
                  className="achievement-deck-original"
                  href={currentAchievement.original}
                  target="_blank"
                  rel="noreferrer"
                >
                  {currentAchievement.action} <ArrowUpRight size={16} />
                </a>
              </div>
            </div>

            <div className="achievement-pagination" role="group" aria-label="Select achievement">
              {achievements.map((achievement, index) => (
                <button
                  key={achievement.title}
                  type="button"
                  onClick={() => setActiveAchievement(index)}
                  className={index === activeAchievement ? "active" : ""}
                  aria-pressed={index === activeAchievement}
                  aria-label={`Show ${achievement.title}`}
                  title={achievement.shortTitle}
                />
              ))}
            </div>
          </motion.div>
        </section>

        <section
          id="certifications"
          className="editorial-section credential-showcase"
        >
          <motion.div
            {...reveal}
            className="section-heading credential-heading"
          >
            <span>06</span>
            <h2>Credentials</h2>

            <div className="credential-top-action">
              <span>Verified certifications</span>
              <ArrowUpRight size={13} />
            </div>
          </motion.div>

          <div className="credential-stage">
            <div className="credential-dot-field" />

            {(() => {
              const previousIndex =
                (cert - 1 + certifications.length) % certifications.length;
              const nextIndex = (cert + 1) % certifications.length;

              const previousCertificate = certifications[previousIndex];
              const currentCertificate = certifications[cert];
              const nextCertificate = certifications[nextIndex];

              const renderCard = (certificate, index, position) => (
                <motion.article
                  key={`${position}-${certificate.title}-${cert}`}
                  initial={false}
                  animate={{
                    opacity: position === "center" ? 1 : 0.52,
                    scale: position === "center" ? 1 : 0.9,
                    x:
                      position === "left"
                        ? -250
                        : position === "right"
                          ? 250
                          : 0,
                    rotate:
                      position === "left" ? -8 : position === "right" ? 8 : 0,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 250,
                    damping: 25,
                  }}
                  drag={position === "center" ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.18}
                  onDragEnd={(_, info) => {
                    if (position !== "center") return;

                    const swipeDistance = 55;
                    const swipeVelocity = 450;

                    if (
                      info.offset.x < -swipeDistance ||
                      info.velocity.x < -swipeVelocity
                    ) {
                      next();
                    } else if (
                      info.offset.x > swipeDistance ||
                      info.velocity.x > swipeVelocity
                    ) {
                      prev();
                    }
                  }}
                  className={`credential-stack-card credential-${position}`}
                  onClick={() => {
                    if (position === "left") prev();
                    if (position === "right") next();
                  }}
                >
                  <div className="credential-card-topline">
                    <span>
                      {String(index + 1).padStart(2, "0")} — Credential
                    </span>
                    <span>{certificate.date}</span>
                  </div>

                  <div className="credential-card-body">
                    <div className="credential-mini-badge">
                      <img
                        src={certificate.badge}
                        alt={`${certificate.title} badge`}
                        loading="lazy"
                      />
                    </div>

                    <div>
                      <h3>{certificate.title}</h3>

                      <p className="credential-issuer">{certificate.issuer}</p>

                      <p className="credential-description">
                        {certificate.description}
                      </p>
                    </div>
                  </div>

                  <div className="credential-card-footer">
                    <a
                      href={certificate.url}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(event) => event.stopPropagation()}
                    >
                      {certificate.linkLabel}
                      <ArrowUpRight size={13} />
                    </a>
                  </div>
                </motion.article>
              );

              return (
                <>
                  {renderCard(previousCertificate, previousIndex, "left")}
                  {renderCard(currentCertificate, cert, "center")}
                  {renderCard(nextCertificate, nextIndex, "right")}
                </>
              );
            })()}

            <div className="credential-nav-buttons">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous certificate"
              >
                <ChevronLeft size={18} />
              </button>

              <button
                type="button"
                onClick={next}
                aria-label="Next certificate"
              >
                <ChevronRight size={18} />
              </button>
            </div>

            <div className="credential-pagination">
              {certifications.map((certificate, index) => (
                <button
                  key={certificate.title}
                  type="button"
                  onClick={() => setCert(index)}
                  className={index === cert ? "active" : ""}
                  aria-label={`Show ${certificate.title}`}
                />
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="editorial-section contact-section">
          <motion.div {...reveal} className="contact-layout">
            <div className="contact-intro">
              <p className="eyebrow">Let&apos;s connect</p>
              <h2>Have an opportunity, project, or collaboration in mind?</h2>
              <p className="contact-copy">
                Send me a message or reach me directly at
                <a href={`mailto:${contact.email}`}> {contact.email}</a>.
              </p>

              <div className="contact-actions">
                <a
                  href="/documents/Lore_Tamayo_Resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Download size={16} />
                  Download résumé
                </a>
                <a href={contact.github} target="_blank" rel="noreferrer">
                  GitHub
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleEmailSubmit}>
              <div className="contact-field-grid">
                <label>
                  <span>Name</span>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your name"
                    autoComplete="name"
                    required
                  />
                </label>

                <label>
                  <span>Email</span>
                  <input
                    type="email"
                    name="email"
                    placeholder="you@gmail.com"
                    autoComplete="email"
                    required
                  />
                </label>
              </div>

              <label>
                <span>Subject</span>
                <input
                  type="text"
                  name="subject"
                  placeholder="Project, internship, collaboration..."
                  required
                />
              </label>

              <label>
                <span>Message</span>
                <textarea
                  name="message"
                  rows="6"
                  placeholder="Write your message here..."
                  required
                />
              </label>

              <div className="contact-form-footer">
                <button type="submit" className="send-message-button">
                  Send message <Send size={14} />
                </button>

                {mailStatus && (
                  <p className="mail-status" role="status">
                    {mailStatus}
                  </p>
                )}
              </div>
            </form>
          </motion.div>
        </section>

        <section className="portfolio-rating-section">
          <motion.div {...reveal} className="portfolio-rating-card">
            <div className="portfolio-rating-copy">
              <p className="rating-kicker">Portfolio feedback</p>
              <h2>Enjoyed the experience?</h2>
              <p>
                Leave a quick rating. Your feedback helps me improve the
                experience and presentation of this portfolio.
              </p>
            </div>

            <div className="portfolio-rating-panel">
              <div
                className="rating-stars"
                onMouseLeave={() => setHoverRating(0)}
                aria-label="Rate this portfolio from 1 to 5 stars"
              >
                {[1, 2, 3, 4, 5].map((star) => {
                  const activeRating = hoverRating || selectedRating;
                  const isFilled = star <= activeRating;

                  return (
                    <button
                      key={star}
                      type="button"
                      className={isFilled ? "active" : ""}
                      onMouseEnter={() => !hasRated && setHoverRating(star)}
                      onFocus={() => !hasRated && setHoverRating(star)}
                      onBlur={() => setHoverRating(0)}
                      onClick={() => submitPortfolioRating(star)}
                      disabled={ratingSubmitting || hasRated}
                      aria-label={`${star} star${star > 1 ? "s" : ""}`}
                    >
                      ★
                    </button>
                  );
                })}
              </div>

              <div className="rating-summary">
                {ratingLoading ? (
                  <span>Loading ratings...</span>
                ) : ratingTotal > 0 ? (
                  <>
                    <strong>{ratingAverage.toFixed(1)}</strong>
                    <span>/ 5</span>
                    <small>
                      {ratingTotal} {ratingTotal === 1 ? "rating" : "ratings"}
                    </small>
                  </>
                ) : (
                  <small>Be the first to rate this portfolio.</small>
                )}
              </div>

              {ratingMessage && (
                <p className="rating-message" role="status">
                  {ratingMessage}
                </p>
              )}
            </div>
          </motion.div>
        </section>

        <footer>
          <span>© 2026 Lore Lindell Tamayo</span>
          <span>Built with React + Vite</span>
        </footer>
      </div>
    </main>
  );
}

export default App;
