import { useEffect, useRef, useState } from 'react'

const LINKEDIN = 'https://www.linkedin.com/in/shabbermollah'
const GITHUB = 'https://github.com/shabbermollah'
const EMAIL = 'mdshabbermollah@gmail.com'

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

const SKILL_GROUPS = [
  {
    title: 'Confident',
    skills: ['HTML', 'CSS', 'Python', 'Microsoft Office'],
  },
  {
    title: 'Learning',
    skills: ['JavaScript', 'React', 'Node.js', 'Express.js', 'MongoDB'],
  },
  {
    title: 'Professional',
    skills: ['Problem Solving', 'Troubleshooting', 'Customer Support'],
  },
]

const PROJECTS = [
  {
    title: 'Bhai Bon Electronics And Furniture — Offline Shop Management App',
    date: 'Nov 2026 – Present',
    description:
      'An offline Android app for my uncle’s electronics and furniture shop — product entries, billing and invoices, backup and restore. Built with HTML, CSS, JavaScript and Android WebView.',
    tags: ['JavaScript', 'WebView', 'IndexedDB', 'Offline-first'],
    link: LINKEDIN,
    linkLabel: 'View on LinkedIn',
  },
  {
    title: 'StudyFlow — React Homepage',
    date: 'Nov 2026 – Present',
    description:
      'A React homepage for a study platform, built while learning React in the Programming Hero Product Building Bootcamp.',
    tags: ['React', 'JavaScript', 'Tailwind CSS'],
    link: LINKEDIN,
    linkLabel: 'View on LinkedIn',
  },
  {
    title: 'Cool Care Khata',
    date: 'Coming soon',
    description:
      'A job-tracking app for an AC, fridge and washing-machine repair shop — jobs, technicians, warranties and cash records. The idea came from Product Challenge 01 of the bootcamp.',
    tags: ['React', 'Node.js', 'MongoDB'],
    status: 'In planning',
  },
]

function SectionHeading({ title, subtitle }) {
  return (
    <Reveal className="mb-10 w-full text-center">
      <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">{title}</h2>
      {subtitle ? <p className="mt-3 text-slate-500">{subtitle}</p> : null}
    </Reveal>
  )
}

function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.12 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`${className} transition-all duration-700 ease-out ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      }`}
    >
      {children}
    </div>
  )
}

function ScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement
      const total = el.scrollHeight - el.clientHeight
      setProgress(total > 0 ? (el.scrollTop / total) * 100 : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="fixed left-0 top-0 z-[60] h-1 w-full">
      <div
        className="h-full bg-brand-500 transition-[width] duration-100"
        style={{ width: `${progress}%` }}
      />
    </div>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-[#f6f4ff] font-body text-slate-800 antialiased">
      <ScrollProgress />
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-white/5 bg-slate-950/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 md:h-20">
          <a
            href="#home"
            className="flex items-center gap-2 font-display text-lg font-bold text-white"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500 text-white">
              S
            </span>
            Shabber<span className="text-brand-400">.</span>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-300 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href={LINKEDIN}
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-full bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-500/30 transition-colors hover:bg-brand-600 sm:inline-flex"
          >
            LinkedIn
          </a>

          <button
            className="p-2 text-white md:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              {menuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {menuOpen && (
          <div className="space-y-3 border-t border-white/5 bg-slate-950 px-5 py-4 text-sm font-medium text-slate-200 md:hidden">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block py-1"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex rounded-full bg-brand-500 px-4 py-2 text-white"
            >
              LinkedIn
            </a>
          </div>
        )}
      </header>

      {/* HERO */}
      <section
        id="home"
        className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden bg-slate-950 md:min-h-[calc(100vh-5rem)]"
      >
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -right-24 -top-24 h-96 w-96 animate-drift rounded-full bg-brand-600/30 blur-3xl"></div>
          <div
            className="absolute -bottom-24 -left-24 h-96 w-96 animate-drift rounded-full bg-brand-800/30 blur-3xl"
            style={{ animationDelay: '4s' }}
          ></div>
        </div>

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 md:py-24">
          <div className="text-center md:text-left">
            <span className="mb-5 inline-block animate-fade-up rounded-full border border-brand-500/30 bg-brand-500/10 px-4 py-1.5 text-xs font-semibold text-brand-300">
              Hello, I&rsquo;m
            </span>
            <h1 className="animate-fade-up font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl" style={{ animationDelay: '100ms' }}>
              Shabber Mollah
            </h1>
            <p className="mt-4 animate-fade-up text-lg font-semibold text-brand-400 sm:text-xl" style={{ animationDelay: '200ms' }}>
              Software Support Intern · MySolution
            </p>
            <p className="mt-1 animate-fade-up text-lg font-semibold text-brand-300 sm:text-xl" style={{ animationDelay: '280ms' }}>
              CST Student · KIPI
            </p>
            <p className="mt-1 animate-fade-up text-lg font-semibold text-brand-200 sm:text-xl" style={{ animationDelay: '360ms' }}>
              Aspiring Full-Stack Developer
            </p>
            <p className="mx-auto mt-5 max-w-md animate-fade-up leading-relaxed text-slate-400 md:mx-0" style={{ animationDelay: '450ms' }}>
              I help customers solve software problems — and I&rsquo;m learning
              full-stack web development.
            </p>

            <div className="mt-8 flex animate-fade-up flex-wrap justify-center gap-4 md:justify-start" style={{ animationDelay: '550ms' }}>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-6 py-3 font-semibold text-white shadow-lg shadow-brand-500/30 transition-all hover:scale-105 hover:bg-brand-600"
              >
                View Projects
              </a>
              <a
                href={LINKEDIN}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-slate-700 px-6 py-3 font-semibold text-slate-200 transition-all hover:border-brand-400 hover:text-brand-300"
              >
                LinkedIn
              </a>
            </div>
          </div>

          <div className="relative flex animate-fade-up justify-center py-4" style={{ animationDelay: '250ms' }}>
            {/* rotating conic glow behind the photo */}
            <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 sm:h-96 sm:w-96">
              <div className="h-full w-full animate-spin-slow rounded-full bg-[conic-gradient(from_0deg,#6c5ce7,#a89ff7,#3d269d,#6c5ce7)] opacity-40 blur-3xl"></div>
            </div>
            {/* soft glow behind the photo */}
            <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 animate-glow rounded-full bg-brand-500/30 blur-3xl sm:h-80 sm:w-80"></div>
            {/* dashed rectangle outline, offset for depth */}
            <div className="absolute left-1/2 top-1/2 ml-4 mt-4 h-64 w-48 -translate-x-1/2 -translate-y-1/2 rounded-[2rem] border-2 border-dashed border-brand-400/40 sm:h-80 sm:w-64"></div>

            {/* rectangle photo with gradient ring, gentle float and shine sweep */}
            <div className="relative animate-float rounded-[1.75rem] bg-gradient-to-b from-brand-300 via-brand-500 to-indigo-700 p-1.5 shadow-2xl shadow-brand-500/40">
              <div className="relative overflow-hidden rounded-[1.4rem]">
                <img
                  src="/shabber.jpg"
                  alt="Portrait of Shabber Mollah"
                  className="h-64 w-48 rounded-[1.4rem] object-cover object-top sm:h-80 sm:w-64"
                />
                <div className="pointer-events-none absolute inset-y-0 left-0 w-1/2 animate-shine bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
              </div>
            </div>

            {/* floating chips */}
            <div className="absolute right-0 top-8 hidden animate-bob items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white shadow-lg backdrop-blur sm:flex lg:right-4">
              <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
              MySolution Intern
            </div>
            <div
              className="absolute bottom-8 left-0 hidden animate-bob items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white shadow-lg backdrop-blur sm:flex lg:left-4"
              style={{ animationDelay: '2s' }}
            >
              <span className="h-2 w-2 rounded-full bg-brand-400"></span>
              KIPI · CST Student
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="mx-auto flex min-h-screen w-full max-w-7xl scroll-mt-16 flex-col justify-center px-5 py-16 sm:px-8 md:scroll-mt-20 md:py-24">
        <SectionHeading title="About Me" />
        <Reveal className="w-full" delay={100}>
        <div className="mx-auto w-full max-w-3xl space-y-5 text-center leading-relaxed text-slate-600 md:text-left">
          <p>
            I&rsquo;m a Computer Science student at Kishoreganj Govt.
            Polytechnic Institute and a Software Support Intern at MySolution,
            where I work with a cloud-based software product (backend built in
            C#). My work is a mix of software service sales, problem solving,
            troubleshooting, and development — explaining software to customers
            and fixing their problems.
          </p>
          <p>
            Outside work, I build things. I made an offline shop-management
            app for my uncle’s business, and I&rsquo;m learning React by
            building a study-planner homepage. I also volunteer as crowd
            control with RunRise Nation and have donated blood 11 times since
            2023.
          </p>
        </div>
        </Reveal>
      </section>

      {/* SKILLS */}
      <section id="skills" className="flex min-h-screen scroll-mt-16 flex-col justify-center bg-[#eae6ff] py-16 md:scroll-mt-20 md:py-24">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <SectionHeading
            title="Skills"
            subtitle="What I can do today, and what I'm learning next."
          />
          <div className="grid gap-6 md:grid-cols-3">
            {SKILL_GROUPS.map((group, i) => (
              <Reveal key={group.title} delay={i * 120} className="h-full">
              <div
                className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <h3 className="font-display text-lg font-semibold text-slate-900">
                  {group.title}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full bg-brand-50 px-3 py-1.5 text-sm font-medium text-brand-700 ring-1 ring-brand-100"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="mx-auto flex min-h-screen w-full max-w-7xl scroll-mt-16 flex-col justify-center px-5 py-16 sm:px-8 md:scroll-mt-20 md:py-24">
        <SectionHeading
          title="Projects"
          subtitle="Things I've built — and one I'm planning next."
        />
        <div className="grid w-full gap-6 md:grid-cols-3">
          {PROJECTS.map((project, i) => (
            <Reveal key={project.title} delay={i * 120} className="h-full">
            <article
              className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-lg font-semibold leading-snug text-slate-900">
                  {project.title}
                </h3>
                {project.status ? (
                  <span className="shrink-0 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
                    {project.status}
                  </span>
                ) : null}
              </div>
              <p className="mt-2 text-sm font-medium text-brand-600">
                {project.date}
              </p>
              <p className="mt-3 flex-1 leading-relaxed text-slate-600">
                {project.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              {project.link ? (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-700"
                >
                  {project.linkLabel} →
                </a>
              ) : null}
            </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* EXPERIENCE & EDUCATION */}
      <section id="experience" className="flex min-h-screen scroll-mt-16 flex-col justify-center bg-[#eae6ff] py-16 md:scroll-mt-20 md:py-24">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <SectionHeading title="Experience & Education" />
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
            <Reveal className="h-full">
            <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
              <h3 className="font-display text-lg font-semibold text-slate-900">
                Experience
              </h3>
              <div className="mt-4">
                <p className="font-semibold text-slate-900">
                  Software Support Intern, MySolution
                </p>
                <p className="mt-1 text-sm font-medium text-brand-600">
                  Internship, Oct 2026 – Present
                </p>
                <p className="mt-3 leading-relaxed text-slate-600">
                  Software service sales, problem solving, troubleshooting and
                  development for a cloud-based software product (backend
                  built in C#).
                </p>
              </div>
            </div>
            </Reveal>

            <Reveal delay={120} className="h-full">
            <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
              <h3 className="font-display text-lg font-semibold text-slate-900">
                Education
              </h3>
              <div className="mt-4 space-y-4">
                <div>
                  <p className="font-semibold text-slate-900">
                    Kishoreganj Govt. Polytechnic Institute
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    Computer Science and Technology, 2022 – Present
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-slate-900">
                    Gazipur Govt. Technical School &amp; College
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    SSC (Vocational), 2022, GPA 4.79
                  </p>
                </div>
              </div>
            </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS & COURSES */}
      <section className="mx-auto flex min-h-screen w-full max-w-7xl flex-col justify-center px-5 py-16 sm:px-8 md:py-24">
        <SectionHeading title="Certifications & Courses" />
        <div className="mx-auto w-full max-w-3xl space-y-4">
          <Reveal delay={0}>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">
            <p className="font-semibold text-slate-900">
              Introduction to Python Programming, Bohubrihi
            </p>
            <p className="mt-1 text-sm text-slate-600">
              Sep 2023 · Credential ID: 6513ffc24d14952b3678c661
            </p>
          </div>
          </Reveal>
          <Reveal delay={100}>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">
            <p className="font-semibold text-slate-900">
              Full Stack Web Development with JavaScript (MERN) — Ostad,
              Batch 18
            </p>
            <p className="mt-1 text-sm text-slate-600">In progress</p>
          </div>
          </Reveal>
          <Reveal delay={200}>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">
            <p className="font-semibold text-slate-900">
              AI Product Building Bootcamp — Programming Hero
            </p>
            <p className="mt-1 text-sm text-slate-600">In progress</p>
          </div>
          </Reveal>
        </div>
      </section>

      {/* VOLUNTEERING */}
      <section className="flex min-h-screen flex-col justify-center bg-[#eae6ff] py-16 md:py-24">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <SectionHeading title="Volunteering" />
          <div className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-2">
            <Reveal className="h-full">
            <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
              <p className="font-semibold text-slate-900">
                Crowd Control Volunteer, RunRise Nation
              </p>
              <p className="mt-1 text-sm text-slate-600">Nov 2026</p>
            </div>
            </Reveal>
            <Reveal delay={120} className="h-full">
            <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
              <p className="font-semibold text-slate-900">Blood Donor</p>
              <p className="mt-1 text-sm text-slate-600">
                11 donations since March 2023
              </p>
            </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="mx-auto flex min-h-screen w-full max-w-7xl scroll-mt-16 flex-col justify-center px-5 py-16 sm:px-8 md:scroll-mt-20 md:py-24">
        <SectionHeading
          title="Get In Touch"
          subtitle="Want to talk about software, a project, or an opportunity? Reach out."
        />
        <Reveal className="w-full" delay={100}>
        <div className="mx-auto flex w-full max-w-2xl flex-col items-center gap-3 text-center">
          <a
            href={`mailto:${EMAIL}`}
            className="font-semibold text-brand-600 hover:text-brand-700"
          >
            {EMAIL}
          </a>
          <div className="mt-2 flex flex-wrap justify-center gap-4">
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-brand-500 px-6 py-3 font-semibold text-white shadow-lg shadow-brand-500/30 transition-colors hover:bg-brand-600"
            >
              LinkedIn
            </a>
            <a
              href={GITHUB}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-slate-300 px-6 py-3 font-semibold text-slate-800 transition-colors hover:border-brand-400 hover:text-brand-600"
            >
              GitHub
            </a>
          </div>
        </div>
        </Reveal>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 text-slate-400">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-3">
          <div>
            <p className="font-display text-lg font-bold text-white">
              Shabber Mollah
            </p>
            <p className="mt-3 text-sm leading-relaxed">
              Software Support Intern · MySolution
              <br />
              CST Student · KIPI
              <br />
              Aspiring Full-Stack Developer
            </p>
          </div>

          <div>
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Connect
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href={LINKEDIN}
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-white"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={GITHUB}
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-white"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${EMAIL}`}
                  className="transition-colors hover:text-white"
                >
                  {EMAIL}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 py-5 text-center text-sm">
          © 2026 Shabber Mollah · Built with React &amp; Tailwind CSS
        </div>
      </footer>
    </div>
  )
}
