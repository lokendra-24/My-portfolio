import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Moon, Sun, PlayCircle, ExternalLink, Phone } from "lucide-react";

/* ---------- Utility: smooth scroll ---------- */
const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-black";

const NavLink = ({ to, children }) => (
  <a
    href={`#${to}`}
    aria-label={`Go to ${to} section`}
    className={`text-sm md:text-base font-medium hover:opacity-80 transition-opacity ${focusRing}`}
    onClick={(e) => {
      e.preventDefault();
      const el = document.getElementById(to);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }}
  >
    {children}
  </a>
);

/* ---------- Simple UI primitives ---------- */
const Btn = ({ as = "button", variant = "solid", className = "", children, ...props }) => {
  const base =
    "inline-flex items-center gap-2 px-4 py-2 rounded-2xl text-sm font-medium transition shadow-sm " + focusRing;
  const styles =
    variant === "outline"
      ? "border border-gray-300 dark:border-white/10 bg-transparent hover:bg-gray-100/60 dark:hover:bg-white/5"
      : "bg-blue-600 text-white hover:bg-blue-700";
  const Comp = as;
  return (
    <Comp className={`${base} ${styles} ${className}`} {...props}>
      {children}
    </Comp>
  );
};

const Card = ({ children, className = "" }) => (
  <div
    className={`rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 flex flex-col ${className}`}
  >
    {children}
  </div>
);
const CardHeader = ({ children, className = "" }) => <div className={`px-5 pt-5 ${className}`}>{children}</div>;
const CardTitle = ({ children, className = "" }) => <h3 className={`text-base font-semibold ${className}`}>{children}</h3>;
const CardContent = ({ children, className = "" }) => (
  <div className={`px-5 pb-5 pt-3 space-y-3 ${className}`}>{children}</div>
);

/* ---------- Section wrapper ---------- */
const Section = ({ id, className = "", children }) => (
  <motion.section
    id={id}
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.5, ease: "easeOut" }}
    className={`max-w-6xl mx-auto px-4 md:px-8 ${className}`}
  >
    {children}
  </motion.section>
);

export default function Portfolio() {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    if (dark) root.classList.add("dark");
    else root.classList.remove("dark");
  }, [dark]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-blue-100 dark:from-gray-950 dark:to-black text-gray-900 dark:text-gray-100 selection:bg-blue-300/60 selection:text-gray-900">
      {/* Top Nav */}
      <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-black/30 border-b border-white/20 dark:border-white/10">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-4 md:px-8 py-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-500 to-indigo-500 shadow-md" />
            <span className="font-semibold tracking-tight">Lokendra Prajapati</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <NavLink to="home">Home</NavLink>
            <NavLink to="projects">Projects</NavLink>
            <NavLink to="skills">Skills</NavLink>
            <NavLink to="contact">Contact</NavLink>
          </nav>
          <div className="flex items-center gap-2">
            <Btn
              as="button"
              variant="outline"
              onClick={() => setDark((d) => !d)}
              aria-label="Toggle theme"
              title="Toggle theme"
            >
              {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              <span className="hidden sm:inline">Theme</span>
            </Btn>
            <a
              href="/Lokendra_Final_Resume.pdf"
              className={`hidden sm:block ${focusRing}`}
              aria-label="Download Resume PDF"
            >
              <Btn>Download Resume</Btn>
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <Section id="home" className="pt-12 md:pt-20 pb-8">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* LEFT */}
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-4xl md:text-5xl font-bold leading-tight"
            >
              Backend Developer
              <br />
              <span className="text-lg md:text-xl text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-indigo-400">
                Python • Django • Machine Learning • PostgreSQL
              </span>
            </motion.h1>

            <p className="mt-4 text-base md:text-lg text-gray-700 dark:text-gray-300 max-w-xl">
              I build innovative, scalable, and user-focused applications across backend, frontend, and AI domains,
              ensuring performance and clean architecture.
            </p>

            <div className="mt-6 flex gap-3">
              <a href="#projects" className={focusRing} aria-label="View my projects">
                <Btn>View My Work</Btn>
              </a>
              <a href="#contact" className={focusRing} aria-label="Jump to contact section">
                <Btn variant="outline">Get in Touch</Btn>
              </a>
            </div>

            {/* Social / Quick Links */}
            <div className="mt-6 flex gap-x-4 gap-y-2 text-sm flex-wrap">
              <a className={`inline-flex items-center gap-2 hover:opacity-80 ${focusRing}`} href="https://github.com/lokendra-24" target="_blank" rel="noreferrer" aria-label="Open GitHub profile">
                <Github className="h-4 w-4" /> GitHub
              </a>
              <a className={`inline-flex items-center gap-2 hover:opacity-80 ${focusRing}`} href="https://www.linkedin.com/in/lokendra24" target="_blank" rel="noreferrer" aria-label="Open LinkedIn profile">
                <Linkedin className="h-4 w-4" /> LinkedIn
              </a>
              <a className={`inline-flex items-center gap-2 hover:opacity-80 ${focusRing}`} href="mailto:nileshnp7248@gmail.com" aria-label="Send email to Lokendra">
                <Mail className="h-4 w-4" /> Email
              </a>
              <a className={`inline-flex items-center gap-2 hover:opacity-80 ${focusRing}`} href="tel:+919219527660" aria-label="Call Lokendra">
                <Phone className="h-4 w-4" /> +91 9219527660
              </a>
              <a className={`inline-flex items-center gap-2 hover:opacity-80 ${focusRing}`} href="https://leetcode.com/u/lokendraprajapati/" target="_blank" rel="noreferrer" aria-label="Open LeetCode profile">
                🧩 LeetCode
              </a>
              <a className={`inline-flex items-center gap-2 hover:opacity-80 ${focusRing}`} href="https://takeuforward.org/profile/lokindra" target="_blank" rel="noreferrer" aria-label="Open Striver Sheet">
                📄 Striver Sheet
              </a>
            </div>
          </div>

          {/* RIGHT: photo + intro */}
          <div className="relative -mt-6 md:-mt-10">
            <div className="aspect-square rounded-3xl bg-gradient-to-tr from-indigo-500/30 to-blue-500/20 dark:from-indigo-500/20 dark:to-blue-500/10 flex items-center justify-center shadow-2xl">
              <div className="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-white/40 shadow-lg ring-4 ring-blue-500/20">
                <img
                  src="/profile.jpg"
                  alt="Lokendra Prajapati"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>

            <div className="mt-5 md:mt-6 rounded-2xl border border-gray-200 dark:border-white/10 bg-white/70 dark:bg-white/5 backdrop-blur px-5 py-4">
              <p className="text-sm md:text-base text-gray-800 dark:text-gray-300 leading-relaxed text-center md:text-left">
                I’m <strong>Lokendra Prajapati</strong>, a final-year B.Tech student in Computer Science and
                Engineering (Artificial Intelligence), passionate about building intelligent, scalable, and
                user-focused applications that combine backend efficiency with AI-driven innovation.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Projects */}
      <Section id="projects" className="py-12 md:py-16">
        <h2 className="text-2xl md:text-3xl font-bold mb-6">Projects</h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* 1) Jarvis */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Jarvis – AI Voice Assistant</span>
                <span className="text-xs px-2 py-1 rounded-full bg-blue-600 text-white">Featured</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-700 dark:text-gray-300">
                Multilingual desktop assistant with hotword detection, face authentication, WhatsApp automation,
                Android ADB integration, YouTube playback, and chatbot mode using Hugging Face API.
              </p>
              <div className="flex flex-wrap gap-2 text-xs">
                {["Python", "SpeechRecognition", "OpenCV", "ADB", "WhatsApp automation", "YouTube", "HuggingFace API"].map((t) => (
                  <span key={t} className="px-2 py-1 rounded-full bg-gray-200 dark:bg-white/10">{t}</span>
                ))}
              </div>
              <div className="flex items-center gap-2 pt-2 flex-wrap">
                <a
                  href="https://www.youtube.com/watch?v=qUFTJay_eqY"
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex items-center gap-2 px-2.5 py-1.5 rounded-xl hover:bg-white/10 transition ${focusRing}`}
                  aria-label="Watch Jarvis demo on YouTube"
                >
                  <PlayCircle className="h-4 w-4" /> Demo Video
                </a>
                <a
                  href="https://github.com/lokendra-24/jarvis-main"
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex items-center gap-2 px-2.5 py-1.5 rounded-xl hover:bg-white/10 transition ${focusRing}`}
                  aria-label="Open Jarvis source code on GitHub"
                >
                  <Github className="h-4 w-4" /> Code
                </a>
                <span className="inline-flex items-center gap-2 opacity-60 px-2.5 py-1.5 rounded-xl">
                  <ExternalLink className="h-4 w-4" /> Live
                </span>
              </div>
            </CardContent>
          </Card>

          {/* 2) Credit Approval System */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Credit Approval System</span>
                <span className="text-xs px-2 py-1 rounded-full bg-blue-600 text-white">Backend</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-700 dark:text-gray-300">
                Backend to register customers, check credit eligibility, and manage loans. Built with Django, DRF,
                PostgreSQL, Celery & Redis; containerized with Docker.
              </p>
              <div className="flex flex-wrap gap-2 text-xs">
                {["Django", "DRF", "PostgreSQL", "Redis", "Celery", "Docker"].map((t) => (
                  <span key={t} className="px-2 py-1 rounded-full bg-gray-200 dark:bg-white/10">{t}</span>
                ))}
              </div>
              <a
                href="https://github.com/lokendra-24/credit-approval-system"
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center gap-2 px-2.5 py-1.5 rounded-xl hover:bg-white/10 transition mt-2 ${focusRing}`}
                aria-label="Open Credit Approval System code on GitHub"
              >
                <Github className="h-4 w-4" /> Code
              </a>
            </CardContent>
          </Card>

          {/* 3) Vibetune */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Vibetune – Emotion-Based Hindi Song Recommender</span>
                <span className="text-xs px-2 py-1 rounded-full bg-blue-600 text-white">CV + Recommender</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-700 dark:text-gray-300">
                Real-time emotion detection via webcam using DeepFace and Hindi song recommendations.
                FastAPI backend + React/Tailwind frontend.
              </p>
              <div className="flex flex-wrap gap-2 text-xs">
                {["React", "Tailwind", "FastAPI", "DeepFace", "CSV"].map((t) => (
                  <span key={t} className="px-2 py-1 rounded-full bg-gray-200 dark:bg-white/10">{t}</span>
                ))}
              </div>
              <a
                href="https://github.com/lokendra-24/Vibetune"
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center gap-2 px-2.5 py-1.5 rounded-xl hover:bg-white/10 transition mt-2 ${focusRing}`}
                aria-label="Open Vibetune code on GitHub"
              >
                <Github className="h-4 w-4" /> Code
              </a>
            </CardContent>
          </Card>
        </div>
      </Section>

      {/* Skills */}
      <Section id="skills" className="py-12 md:py-16">
        <h2 className="text-2xl md:text-3xl font-bold mb-6">Skills</h2>
        <div className="grid md:grid-cols-2 gap-6 items-stretch">
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="leading-none">Core</CardTitle>
            </CardHeader>
            <CardContent>
              {/* denser on wider screens */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-sm">
                {["Python","Django","JavaScript","PostgreSQL","React","NumPy","Pandas","REST APIs","SQLite"].map((s) => (
                  <span key={s} className="px-3 py-1 rounded-full bg-gray-200 dark:bg-white/10 text-center sm:text-left">
                    {s}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="h-full">
            <CardHeader>
              <CardTitle className="leading-none">Developer Tools</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-sm">
                {["Jupyter Notebook","VS Code","Git","GitHub"].map((s) => (
                  <span key={s} className="px-3 py-1 rounded-full bg-gray-200 dark:bg-white/10 text-center sm:text-left">
                    {s}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact" className="py-12 md:py-20">
        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">Contact</h2>
            <p className="mt-2 text-gray-700 dark:text-gray-300">
              Open to backend roles, internships, and freelance work.
            </p>

            {/* responsive, wrapped contact list */}
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
              <a className={`inline-flex items-center gap-2 hover:opacity-80 ${focusRing}`} href="mailto:nileshnp7248@gmail.com" aria-label="Email Lokendra">
                <Mail className="h-4 w-4" /> nileshnp7248@gmail.com
              </a>
              <a className={`inline-flex items-center gap-2 hover:opacity-80 ${focusRing}`} href="tel:+919219527660" aria-label="Call Lokendra">
                <Phone className="h-4 w-4" /> +91 9219527660
              </a>
              <a
                className={`inline-flex items-center gap-2 hover:opacity-80 ${focusRing}`}
                href="https://www.linkedin.com/in/lokendra24"
                target="_blank"
                rel="noreferrer"
                aria-label="Open LinkedIn profile"
              >
                <Linkedin className="h-4 w-4" /> linkedin.com/in/lokendra24
              </a>
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Quick Intro</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-700 dark:text-gray-300">
                I’m <strong>Lokendra Prajapati</strong>, a final-year B.Tech student in Computer Science and Engineering
                (Artificial Intelligence), passionate about building intelligent, scalable, and user-focused applications
                that combine backend efficiency with AI-driven innovation.
              </p>
            </CardContent>
          </Card>
        </div>
      </Section>

      {/* Footer */}
      <footer className="py-8 text-center text-xs text-gray-600 dark:text-gray-400">
        © {new Date().getFullYear()} Lokendra Prajapati · Built with React & Tailwind
      </footer>
    </div>
  );
}
