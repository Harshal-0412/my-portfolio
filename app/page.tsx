
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Download,
  ArrowUpRight,
  Code2,
  BrainCircuit,
  Database,
  Terminal,
  Menu,
  X,
  ExternalLink,
  ChevronDown,
  BriefcaseBusiness,
  GraduationCap,
  Award,
} from "lucide-react";

import { FaGithub, FaLinkedin, FaKaggle } from "react-icons/fa";

const navLinks = [
  "Home",
  "About",
  "Skills",
  "Projects",
  "Experience",
  "Certifications",
  "Contact",
];

const skills = [
  {
    title: "Programming",
    icon: Code2,
    items: ["Python", "SQL", "JavaScript", "Data Structures & Algorithms"],
  },
  {
    title: "AI / Machine Learning",
    icon: BrainCircuit,
    items: ["Machine Learning", "Deep Learning", "NLP", "Generative AI", "RAG"],
  },
  {
    title: "Frameworks & Tools",
    icon: Terminal,
    items: ["FastAPI", "Streamlit", "LangChain", "Git", "Docker"],
  },
  {
    title: "Data & Cloud",
    icon: Database,
    items: ["Pandas", "NumPy", "Scikit-learn", "GCP", "BigQuery"],
  },
];

const projects = [
  {
    number: "01",
    title: "CSV Chatbot",
    category: "Generative AI · Data Analytics",
    description:
      "An AI-powered application that allows users to upload CSV datasets and ask questions in natural language. The system converts questions into SQL queries and retrieves relevant results.",
    stack: ["Python", "FastAPI", "Streamlit", "SQLite", "LLM"],
    github: "https://github.com/Harshal-0412/csv_chatbot",
    demo: "#",
  },
  {
    number: "02",
    title: "AI Data Analytics Dashboard",
    category: "Data Science · Generative AI",
    description:
      "An intelligent analytics dashboard that profiles uploaded datasets and uses an LLM to recommend meaningful visualizations and data insights.",
    stack: ["Python", "Streamlit", "FastAPI", "Pandas", "Gemini API"],
    github: "#",
    demo: "#",
  },
  {
    number: "03",
    title: "CPG Demand Forecast Explanation Generator",
    category: "AI Agents · Forecasting",
    description:
      "A GenAI-powered solution that explains demand forecasts, identifies contributing factors and generates inventory and reorder recommendations.",
    stack: ["Python", "GenAI", "Streamlit", "LLM", "Pandas"],
    github: "#",
    demo: "#",
  },
];

const experiences = [
  {
    role: "AI / ML Engineer",
    company: "Tata Consultancy Services",
    period: "Professional Experience",
    description:
      "Working on AI/ML solutions, automation and intelligent applications for automotive use cases.",
    points: [
      "Developed AI agent workflows using LLMs to generate test scenarios from automotive digital key documentation.",
      "Documented 100+ digital key vehicle interaction scenarios.",
      "Worked with Python, NumPy, Keras and Pandas for machine learning model development and optimization.",
      "Explored GCP Vertex AI, AutoML and BigQuery ML for AI/ML implementation.",
    ],
  },
];

const socials = [
  {
    name: "GitHub",
    icon: FaGithub,
    url: "https://github.com/Harshal-0412",
  },
  {
    name: "LinkedIn",
    icon: FaLinkedin,
    url: "#",
  },
  {
    name: "Email",
    icon: Mail,
    url: "mailto:your-email@example.com",
  },
];

function SectionHeading({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-12">
      <p className="section-label">{label}</p>
      <h2 className="section-title">{title}</h2>
      <p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-400 md:text-base">
        {description}
      </p>
    </div>
  );
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/[0.06] bg-[#08090d]/85 backdrop-blur-xl">
      <nav className="container-main flex h-[76px] items-center justify-between">
        <a href="#home" className="text-xl font-bold tracking-tight">
          <span className="text-white">Portfolio</span>
          <span className="text-violet-400">.</span>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-xs font-medium text-zinc-400 transition hover:text-white"
            >
              {link}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden rounded-full border border-violet-400/40 px-5 py-2.5 text-xs font-semibold text-violet-300 transition hover:bg-violet-500 hover:text-white lg:block"
        >
          Let's Connect <ArrowUpRight size={14} className="ml-1 inline" />
        </a>

        <button
          className="text-white lg:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-white/10 bg-[#08090d] px-6 py-5 lg:hidden">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              className="block border-b border-white/5 py-3 text-sm text-zinc-300"
            >
              {link}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section
      id="home"
      className="hero-grid relative flex min-h-screen items-center overflow-hidden pt-28"
    >
      <div className="hero-glow hero-glow-one" />
      <div className="hero-glow hero-glow-two" />

      <div className="container-main relative z-10 grid items-center gap-12 lg:grid-cols-[1.3fr_0.7fr]">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/[0.07] px-4 py-2 text-xs text-violet-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
            AI / ML Engineer · Python Developer
          </div>

          <p className="mb-4 text-sm font-medium tracking-wide text-zinc-400">
            HELLO, I'M
          </p>

          <h1 className="text-5xl font-bold leading-[1.12] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Building
            <br />
            intelligent
            <br />
            <span className="gradient-text">solutions.</span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-zinc-400">
            I am a technology professional passionate about Python,
            Artificial Intelligence, Machine Learning and Generative AI.
            I enjoy building practical solutions that transform ideas
            into intelligent applications.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a href="#projects" className="primary-button">
              Explore My Work <ArrowUpRight size={17} />
            </a>

            <a href="/resume.pdf" download className="secondary-button">
              Download Resume <Download size={17} />
            </a>
          </div>

          <div className="mt-10 flex items-center gap-5">
            {socials.map(({ name, icon: Icon, url }) => (
              <a
                key={name}
                href={url}
                target={url.startsWith("mailto:") ? undefined : "_blank"}
                rel="noreferrer"
                aria-label={name}
                className="text-zinc-500 transition hover:-translate-y-1 hover:text-violet-300"
              >
                <Icon size={21} />
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto hidden w-full max-w-[380px] lg:block"
        >
          <div className="profile-card relative aspect-square overflow-hidden rounded-[36px] border border-violet-400/20 p-8">
            <div className="absolute inset-0 bg-gradient-to-br from-violet-500/20 via-transparent to-blue-500/10" />

            <div className="relative flex h-full flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-xs tracking-[0.25em] text-violet-300">
                  DEVELOPER PROFILE
                </span>
                <Code2 className="text-violet-300" size={23} />
              </div>

              <div className="space-y-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-violet-400/30 bg-violet-500/15">
                  <BrainCircuit size={34} className="text-violet-300" />
                </div>
                <h3 className="text-3xl font-bold text-white">
                  AI Engineer
                </h3>
                <p className="text-sm leading-6 text-zinc-400">
                  Python · Machine Learning
                  <br />
                  Generative AI · Problem Solving
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-white/10 pt-5">
                <span className="text-xs text-zinc-500">
                  Turning ideas into code
                </span>
                <span className="text-sm text-violet-300">01 / 04</span>
              </div>
            </div>
          </div>

          <div className="absolute -right-5 top-12 rounded-xl border border-white/10 bg-[#15151f] p-4 shadow-2xl">
            <BrainCircuit className="text-violet-300" size={25} />
          </div>

          <div className="absolute -bottom-5 -left-6 rounded-xl border border-white/10 bg-[#15151f] p-4 shadow-2xl">
            <Terminal className="text-blue-300" size={25} />
          </div>
        </motion.div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs text-zinc-500 md:flex"
      >
        Scroll to explore
        <ChevronDown className="animate-bounce" size={17} />
      </a>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section-padding">
      <div className="container-main">
        <SectionHeading
          label="01 / ABOUT ME"
          title="A little about myself."
          description="My background, interests and what drives me as a technology professional."
        />

        <div className="grid gap-8 lg:grid-cols-[1.4fr_0.6fr]">
          <div className="content-card">
            <h3 className="mb-5 text-2xl font-semibold text-white">
              Passionate about building with AI.
            </h3>

            <p className="leading-8 text-zinc-400">
              I enjoy working at the intersection of software engineering,
              data science and artificial intelligence. My interests include
              developing machine learning solutions, building LLM-powered
              applications and creating systems that solve real-world problems.
            </p>

            <p className="mt-5 leading-8 text-zinc-400">
              I continuously explore new technologies, strengthen my
              problem-solving abilities and work on independent projects
              to expand my technical expertise.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <div className="content-card">
              <BriefcaseBusiness className="mb-4 text-violet-300" size={25} />
              <p className="text-2xl font-bold text-white">TCS</p>
              <p className="mt-2 text-sm text-zinc-500">
                Professional Experience
              </p>
            </div>

            <div className="content-card">
              <GraduationCap className="mb-4 text-blue-300" size={25} />
              <p className="text-2xl font-bold text-white">AI / ML</p>
              <p className="mt-2 text-sm text-zinc-500">
                Primary Technical Interest
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section-padding bg-[#0b0c12]">
      <div className="container-main">
        <SectionHeading
          label="02 / TECHNICAL EXPERTISE"
          title="Skills & technologies."
          description="Technologies and tools I use to build applications, develop intelligent solutions and solve problems."
        />

        <div className="grid gap-5 sm:grid-cols-2">
          {skills.map(({ title, icon: Icon, items }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="content-card"
            >
              <div className="mb-6 flex items-center gap-4">
                <div className="rounded-xl bg-violet-500/10 p-3">
                  <Icon className="text-violet-300" size={23} />
                </div>
                <h3 className="font-semibold text-white">{title}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <span key={item} className="skill-tag">
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="section-padding">
      <div className="container-main">
        <SectionHeading
          label="03 / SELECTED WORK"
          title="Projects I've built."
          description="A collection of projects demonstrating my interest in AI, data science and software development."
        />

        <div className="space-y-5">
          {projects.map((project, index) => (
            <motion.div
              key={project.number}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12 }}
              className="project-card"
            >
              <div className="flex flex-col justify-between gap-7 lg:flex-row">
                <div className="flex-1">
                  <div className="mb-5 flex items-center gap-3">
                    <span className="text-sm text-violet-300">
                      {project.number}
                    </span>
                    <span className="text-xs text-zinc-500">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="text-2xl font-semibold text-white">
                    {project.title}
                  </h3>

                  <p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-400">
                    {project.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <span key={item} className="skill-tag">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-3 lg:flex-col lg:items-end lg:justify-center">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="secondary-button"
                  >
                    GitHub <FaGithub size={16} />
                  </a>

                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="secondary-button"
                  >
                    Live Demo <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="https://github.com/Harshal-0412"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm text-violet-300 hover:text-white"
          >
            Explore more on GitHub <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section-padding bg-[#0b0c12]">
      <div className="container-main">
        <SectionHeading
          label="04 / EXPERIENCE"
          title="Where I've worked."
          description="My professional journey and the work I've contributed to."
        />

        <div className="space-y-6">
          {experiences.map((experience) => (
            <div key={experience.company} className="content-card">
              <div className="flex flex-col justify-between gap-3 md:flex-row">
                <div>
                  <h3 className="text-xl font-semibold text-white">
                    {experience.role}
                  </h3>
                  <p className="mt-2 text-violet-300">
                    {experience.company}
                  </p>
                </div>
                <span className="h-fit rounded-full border border-white/10 px-4 py-2 text-xs text-zinc-400">
                  {experience.period}
                </span>
              </div>

              <p className="mt-6 text-sm leading-7 text-zinc-400">
                {experience.description}
              </p>

              <ul className="mt-5 space-y-3">
                {experience.points.map((point) => (
                  <li
                    key={point}
                    className="flex gap-3 text-sm leading-7 text-zinc-400"
                  >
                    <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-5 content-card border-dashed">
          <div className="flex items-center gap-3">
            <GraduationCap className="text-violet-300" />
            <div>
              <h3 className="font-semibold text-white">
                Internship Experience
              </h3>
              <p className="mt-1 text-sm text-zinc-500">
                Internship details will be added here.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Certifications() {
  return (
    <section id="certifications" className="section-padding">
      <div className="container-main">
        <SectionHeading
          label="05 / LEARNING"
          title="Certifications & achievements."
          description="Professional certifications, courses and continuous learning milestones."
        />

        <div className="content-card flex items-center gap-5">
          <div className="rounded-xl bg-violet-500/10 p-4">
            <Award className="text-violet-300" size={28} />
          </div>
          <div>
            <h3 className="font-semibold text-white">
              Certifications coming soon
            </h3>
            <p className="mt-2 text-sm text-zinc-500">
              Your certification details and credential links will be displayed here.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="section-padding bg-[#0b0c12]">
      <div className="container-main">
        <div className="contact-card text-center">
          <p className="section-label">06 / GET IN TOUCH</p>
          <h2 className="mt-5 text-4xl font-bold text-white md:text-5xl">
            Let's build something
            <br />
            <span className="gradient-text">meaningful together.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-zinc-400">
            I'm always interested in connecting with people, exploring
            opportunities and discussing ideas around AI, machine learning
            and technology.
          </p>

          <a
            href="mailto:your-email@example.com"
            className="primary-button mt-9"
          >
            Get in Touch <Mail size={17} />
          </a>

          <div className="mt-10 flex justify-center gap-6">
            {socials.map(({ name, icon: Icon, url }) => (
              <a
                key={name}
                href={url}
                aria-label={name}
                target={url.startsWith("mailto:") ? undefined : "_blank"}
                rel="noreferrer"
                className="text-zinc-500 transition hover:text-violet-300"
              >
                <Icon size={21} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-[#08090d] text-white">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Certifications />
      <Contact />

      <footer className="border-t border-white/[0.06] py-8">
        <div className="container-main flex flex-col items-center justify-between gap-3 text-xs text-zinc-500 md:flex-row">
          <p>© 2026 My Portfolio. All rights reserved.</p>
          <p>Designed & built with Next.js and Python.</p>
        </div>
      </footer>
    </main>
  );
}
