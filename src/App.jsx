import { useEffect, useRef, useState } from 'react'
import { T, PROJECTS } from './i18n.js'

const LINKEDIN = 'https://www.linkedin.com/in/shabbermollah'
const GITHUB = 'https://github.com/shabbermollah'
const EMAIL = 'mdshabbermollah@gmail.com'
const CV = '/Shabber-Mollah-CV.pdf'
const WHATSAPP = 'https://wa.me/8801911804784'
const NAV = ['home', 'about', 'journey', 'skills', 'projects', 'experience', 'contact']

const card = 'rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900'
const heading = 'font-display text-lg font-semibold text-slate-900 dark:text-white'
const body = 'leading-relaxed text-slate-600 dark:text-slate-300'
const muted = 'text-sm text-slate-600 dark:text-slate-400'

function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); o.disconnect() } }, { threshold: 0.1 })
    o.observe(el)
    return () => o.disconnect()
  }, [])
  return (
    <div ref={ref} style={{ transitionDelay: `${delay}ms` }}
      className={`${className} transition-all duration-700 ease-out ${visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}>
      {children}
    </div>
  )
}

function SectionHeading({ title, subtitle }) {
  return (
    <Reveal className="mb-10 w-full text-center">
      <h2 className="text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">{title}</h2>
      {subtitle ? <p className="mt-3 text-slate-500 dark:text-slate-400">{subtitle}</p> : null}
    </Reveal>
  )
}

function ScrollProgress() {
  const [p, setP] = useState(0)
  useEffect(() => {
    const on = () => { const el = document.documentElement; const total = el.scrollHeight - el.clientHeight; setP(total > 0 ? (el.scrollTop / total) * 100 : 0) }
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return <div className="fixed left-0 top-0 z-[60] h-1 w-full"><div className="h-full bg-brand-500 transition-[width] duration-100" style={{ width: `${p}%` }} /></div>
}

/* CSS mock visuals (demo data only — no real shop/customer data) */
function ProjectVisual({ kind, demoLabel }) {
  const rows = {
    shop: { title: 'Bhai Bon — Shop App', items: [['Products', 'Electronics · Furniture'], ['Billing', 'Invoice #001'], ['Backup', 'Export / Restore']], accent: 'bg-brand-500' },
    study: { title: 'StudyFlow', items: [['Today’s plan', 'Study sessions'], ['Subjects', 'React · JavaScript'], ['Progress', 'Keep going']], accent: 'bg-emerald-500' },
    repair: { title: 'Cool Care Khata', items: [['AC service', 'Job assigned'], ['Fridge repair', 'Warranty noted'], ['Cash record', 'Updated']], accent: 'bg-sky-500' },
  }[kind]
  return (
    <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-slate-950 p-4 dark:border-slate-800" aria-hidden="true">
      <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-brand-600/40 blur-2xl" />
      <div className="relative">
        <div className="flex items-center justify-between">
          <p className="font-display text-sm font-bold text-white">{rows.title}</p>
          <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-medium text-slate-300">{demoLabel}</span>
        </div>
        <div className="mt-3 space-y-2">
          {rows.items.map(([a, b]) => (
            <div key={a} className="flex items-center gap-3 rounded-lg bg-white/5 px-3 py-2">
              <span className={`h-2 w-2 shrink-0 rounded-full ${rows.accent}`} />
              <span className="text-xs font-semibold text-white">{a}</span>
              <span className="ml-auto text-right text-[11px] text-slate-400">{b}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function CaseStudyModal({ project, t, lang, onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [onClose])
  if (!project) return null
  const p = project[lang]
  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center bg-slate-950/70 p-0 backdrop-blur-sm sm:items-center sm:p-6" onClick={onClose} role="dialog" aria-modal="true" aria-label={p.title}>
      <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-white p-6 shadow-2xl dark:bg-slate-900 sm:rounded-3xl sm:p-8" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-display text-xl font-bold leading-snug text-slate-900 dark:text-white">{p.title}</h3>
            <p className="mt-1 text-sm font-medium text-brand-600 dark:text-brand-300">{p.date} · {p.status}</p>
          </div>
          <button onClick={onClose} aria-label={t.close} className="shrink-0 rounded-full border border-slate-300 px-3 py-1.5 text-sm font-semibold text-slate-700 transition-colors hover:border-brand-400 hover:text-brand-600 dark:border-slate-700 dark:text-slate-200 dark:hover:text-brand-300">✕</button>
        </div>
        <div className="mt-5"><ProjectVisual kind={project.visual} demoLabel={t.demoData} /></div>
        <h4 className="mt-6 font-display font-semibold text-slate-900 dark:text-white">{t.problem}</h4>
        <p className={`mt-2 ${body}`}>{p.problem}</p>
        <h4 className="mt-5 font-display font-semibold text-slate-900 dark:text-white">{t.built}</h4>
        <p className={`mt-2 ${body}`}>{p.built}</p>
        <h4 className="mt-5 font-display font-semibold text-slate-900 dark:text-white">{t.features}</h4>
        <ul className="mt-2 space-y-1.5">
          {p.features.map((f) => (
            <li key={f} className={`flex gap-2 ${body}`}><span className="mt-1 text-brand-500">▸</span><span>{f}</span></li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => <span key={tag} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">{tag}</span>)}
        </div>
      </div>
    </div>
  )
}

function ContactForm({ t }) {
  const [fields, setFields] = useState({ name: '', email: '', subject: '', message: '', company: '' })
  const [status, setStatus] = useState('idle') // idle | sending | success | fallback | error
  const set = (k) => (e) => setFields({ ...fields, [k]: e.target.value })
  const inputCls = 'w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder-slate-400 outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:placeholder-slate-500'
  const labelCls = 'mb-1.5 block text-left text-sm font-semibold text-slate-700 dark:text-slate-300'
  const waLink = `${WHATSAPP}?text=${encodeURIComponent(`Hello Shabber, I'm ${fields.name}.\nSubject: ${fields.subject}\n\n${fields.message}\n\n— ${fields.email}`)}`

  const submit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fields),
      })
      const data = await res.json().catch(() => ({}))
      if (res.ok && data.ok) setStatus('success')
      else if (data.code === 'not_configured') setStatus('fallback')
      else setStatus('error')
    } catch {
      setStatus('fallback')
    }
  }

  if (status === 'success') {
    return (
      <div className={`${card} mx-auto w-full max-w-2xl p-8 text-center`} role="status">
        <p className="text-lg font-semibold text-emerald-600 dark:text-emerald-400">{t.form.success}</p>
      </div>
    )
  }
  return (
    <form onSubmit={submit} className={`${card} mx-auto w-full max-w-2xl p-6 text-left sm:p-8`}>
      <h3 className={`${heading} text-center`}>{t.form.title}</h3>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className={labelCls}>{t.form.name} *</label>
          <input id="cf-name" required maxLength={100} value={fields.name} onChange={set('name')} className={inputCls} autoComplete="name" />
        </div>
        <div>
          <label htmlFor="cf-email" className={labelCls}>{t.form.email} *</label>
          <input id="cf-email" type="email" required maxLength={254} value={fields.email} onChange={set('email')} className={inputCls} autoComplete="email" />
        </div>
      </div>
      <div className="mt-4">
        <label htmlFor="cf-subject" className={labelCls}>{t.form.subject} *</label>
        <input id="cf-subject" required maxLength={150} value={fields.subject} onChange={set('subject')} className={inputCls} />
      </div>
      <div className="mt-4">
        <label htmlFor="cf-message" className={labelCls}>{t.form.message} *</label>
        <textarea id="cf-message" required rows={5} maxLength={5000} value={fields.message} onChange={set('message')} className={`${inputCls} resize-y`} />
      </div>
      {/* honeypot — hidden from real visitors */}
      <input type="text" name="company" value={fields.company} onChange={set('company')} tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />
      <button type="submit" disabled={status === 'sending'}
        className="mt-6 w-full rounded-full bg-brand-500 px-6 py-3 font-semibold text-white shadow-lg shadow-brand-500/30 transition-all hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto">
        {status === 'sending' ? t.form.sending : t.form.send}
      </button>
      {status === 'fallback' && (
        <div className="mt-5 rounded-xl border border-amber-300 bg-amber-50 p-4 dark:border-amber-500/40 dark:bg-amber-500/10" role="status">
          <p className="text-sm text-amber-800 dark:text-amber-200">{t.form.fallback}</p>
          <a href={waLink} target="_blank" rel="noreferrer" className="mt-3 inline-flex rounded-full bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-600">{t.form.sendWhatsApp}</a>
        </div>
      )}
      {status === 'error' && <p className="mt-5 text-sm font-medium text-red-600 dark:text-red-400" role="alert">{t.form.error}</p>}
    </form>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [lang, setLang] = useState(() => localStorage.getItem('portfolio-lang') === 'bn' ? 'bn' : 'en')
  const [dark, setDark] = useState(() => localStorage.getItem('portfolio-theme') === 'dark')
  const [openProject, setOpenProject] = useState(null)
  const [copied, setCopied] = useState(false)
  const t = T[lang]

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('portfolio-theme', dark ? 'dark' : 'light')
  }, [dark])
  useEffect(() => {
    document.documentElement.lang = lang
    localStorage.setItem('portfolio-lang', lang)
  }, [lang])

  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(EMAIL) }
    catch {
      const ta = document.createElement('textarea'); ta.value = EMAIL; document.body.appendChild(ta); ta.select()
      document.execCommand('copy'); ta.remove()
    }
    setCopied(true); setTimeout(() => setCopied(false), 2000)
  }

  const langBtn = (
    <button onClick={() => setLang(lang === 'en' ? 'bn' : 'en')} aria-label={lang === 'en' ? 'বাংলায় দেখুন' : 'View in English'}
      className="rounded-full border border-white/20 px-3 py-1.5 text-sm font-semibold text-white transition-colors hover:border-brand-400 hover:text-brand-300">
      {lang === 'en' ? 'বাং' : 'EN'}
    </button>
  )
  const themeBtn = (
    <button onClick={() => setDark(!dark)} aria-label={dark ? 'Light mode' : 'Dark mode'}
      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-brand-400 hover:text-brand-300">
      {dark ? (
        <svg className="h-4.5 w-4.5" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
      ) : (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z" /></svg>
      )}
    </button>
  )

  return (
    <div className="min-h-screen bg-[#f6f4ff] font-body text-slate-800 antialiased dark:bg-slate-950 dark:text-slate-200">
      <ScrollProgress />
      <header className="sticky top-0 z-50 border-b border-white/5 bg-slate-950/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-5 sm:px-8 md:h-20">
          <a href="#home" className="flex shrink-0 items-center gap-2 font-display text-lg font-bold text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500 text-white">S</span>
            Shabber<span className="text-brand-400">.</span>
          </a>
          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-300 lg:flex xl:gap-8">
            {NAV.map((k) => <a key={k} href={`#${k}`} className="transition-colors hover:text-white">{t.nav[k]}</a>)}
          </nav>
          <div className="flex items-center gap-2 sm:gap-3">
            {langBtn}{themeBtn}
            <a href={LINKEDIN} target="_blank" rel="noreferrer" className="hidden rounded-full bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-500/30 transition-colors hover:bg-brand-600 md:inline-flex">LinkedIn</a>
            <button className="p-2 text-white lg:hidden" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>
              <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d={menuOpen ? 'M6 6l12 12M18 6L6 18' : 'M4 6h16M4 12h16M4 18h16'} /></svg>
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className="space-y-1 border-t border-white/5 bg-slate-950 px-5 py-4 text-sm font-medium text-slate-200 lg:hidden">
            {NAV.map((k) => <a key={k} href={`#${k}`} className="block py-2" onClick={() => setMenuOpen(false)}>{t.nav[k]}</a>)}
            <a href={LINKEDIN} target="_blank" rel="noreferrer" className="mt-2 inline-flex rounded-full bg-brand-500 px-4 py-2 text-white">LinkedIn</a>
          </div>
        )}
      </header>

      {/* HERO */}
      <section id="home" className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden bg-slate-950 md:min-h-[calc(100vh-5rem)]">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -right-24 -top-24 h-96 w-96 animate-drift rounded-full bg-brand-600/30 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-96 w-96 animate-drift rounded-full bg-brand-800/30 blur-3xl" style={{ animationDelay: '4s' }} />
        </div>
        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 md:py-24">
          <div className="text-center md:text-left">
            <span className="mb-5 inline-block animate-fade-up rounded-full border border-brand-500/30 bg-brand-500/10 px-4 py-1.5 text-xs font-semibold text-brand-300">{t.hello}</span>
            <h1 className="animate-fade-up font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl" style={{ animationDelay: '100ms' }}>Shabber Mollah</h1>
            {t.roles.map((r, i) => (
              <p key={r} className={`animate-fade-up text-lg font-semibold sm:text-xl ${i === 0 ? 'mt-4 text-brand-400' : i === 1 ? 'mt-1 text-brand-300' : 'mt-1 text-brand-200'}`} style={{ animationDelay: `${200 + i * 80}ms` }}>{r}</p>
            ))}
            <p className="mx-auto mt-5 max-w-md animate-fade-up leading-relaxed text-slate-400 md:mx-0" style={{ animationDelay: '450ms' }}>{t.heroLine}</p>
            <div className="mt-8 flex animate-fade-up flex-wrap justify-center gap-4 md:justify-start" style={{ animationDelay: '550ms' }}>
              <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-6 py-3 font-semibold text-white shadow-lg shadow-brand-500/30 transition-all hover:scale-105 hover:bg-brand-600">{t.viewProjects}</a>
              <a href={CV} download className="inline-flex items-center gap-2 rounded-full border border-slate-700 px-6 py-3 font-semibold text-slate-200 transition-all hover:border-brand-400 hover:text-brand-300">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12M6 11l6 6 6-6M4 21h16" /></svg>
                {t.downloadCv}
              </a>
            </div>
          </div>
          <div className="relative flex animate-fade-up justify-center py-4" style={{ animationDelay: '250ms' }}>
            <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 sm:h-96 sm:w-96">
              <div className="h-full w-full animate-spin-slow rounded-full bg-[conic-gradient(from_0deg,#6c5ce7,#a89ff7,#3d269d,#6c5ce7)] opacity-40 blur-3xl" />
            </div>
            <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 animate-glow rounded-full bg-brand-500/30 blur-3xl sm:h-80 sm:w-80" />
            <div className="absolute left-1/2 top-1/2 ml-4 mt-4 h-64 w-48 -translate-x-1/2 -translate-y-1/2 rounded-[2rem] border-2 border-dashed border-brand-400/40 sm:h-80 sm:w-64" />
            <div className="relative animate-float rounded-[1.75rem] bg-gradient-to-b from-brand-300 via-brand-500 to-indigo-700 p-1.5 shadow-2xl shadow-brand-500/40">
              <div className="relative overflow-hidden rounded-[1.4rem]">
                <img src="/shabber.jpg" alt={t.photoAlt} className="h-64 w-48 rounded-[1.4rem] object-cover object-top sm:h-80 sm:w-64" />
                <div className="pointer-events-none absolute inset-y-0 left-0 w-1/2 animate-shine bg-gradient-to-r from-transparent via-white/30 to-transparent" />
              </div>
            </div>
            <div className="absolute right-0 top-8 hidden animate-bob items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white shadow-lg backdrop-blur sm:flex lg:right-4">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />{t.chipIntern}
            </div>
            <div className="absolute bottom-8 left-0 hidden animate-bob items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white shadow-lg backdrop-blur sm:flex lg:left-4" style={{ animationDelay: '2s' }}>
              <span className="h-2 w-2 rounded-full bg-brand-400" />{t.chipStudent}
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="mx-auto w-full max-w-7xl scroll-mt-16 px-5 py-16 sm:px-8 md:scroll-mt-20 md:py-24">
        <SectionHeading title={t.aboutTitle} />
        <div className="mx-auto grid w-full max-w-5xl items-start gap-8 md:grid-cols-[1fr_320px]">
          <Reveal delay={100}>
            <div className={`space-y-5 text-center md:text-left ${body}`}>
              {t.about.map((para) => <p key={para.slice(0, 24)}>{para}</p>)}
            </div>
          </Reveal>
          <Reveal delay={200}>
            <div className={`${card} p-6`}>
              <h3 className={heading}>{t.quickFacts}</h3>
              <dl className="mt-4 space-y-4">
                {t.facts.map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-300">{k}</dt>
                    <dd className="mt-0.5 text-sm font-medium text-slate-800 dark:text-slate-200">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

      {/* JOURNEY */}
      <section id="journey" className="scroll-mt-16 bg-[#eae6ff] py-16 dark:bg-[#171233] md:scroll-mt-20 md:py-24">
        <div className="mx-auto w-full max-w-3xl px-5 sm:px-8">
          <SectionHeading title={t.journeyTitle} subtitle={t.journeySub} />
          <div className="relative ml-3 border-l-2 border-brand-300 pl-8 dark:border-brand-800 sm:ml-6">
            {t.journey.map(([date, title, desc], i) => (
              <Reveal key={title} delay={i * 80} className="relative pb-8 last:pb-0">
                <span className="absolute -left-[41px] top-1.5 h-4 w-4 rounded-full border-4 border-[#eae6ff] bg-brand-500 dark:border-[#171233]" />
                <p className="text-sm font-bold text-brand-600 dark:text-brand-300">{date}</p>
                <h3 className={`mt-1 ${heading}`}>{title}</h3>
                <p className={`mt-1 ${body}`}>{desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="scroll-mt-16 py-16 md:scroll-mt-20 md:py-24">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <SectionHeading title={t.skillsTitle} subtitle={t.skillsSub} />
          <div className="grid gap-6 md:grid-cols-3">
            {t.skillGroups.map((g, i) => (
              <Reveal key={g.title} delay={i * 120} className="h-full">
                <div className={`${card} h-full p-6`}>
                  <h3 className={heading}>{g.title}</h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {g.skills.map((s) => <span key={s} className="rounded-full bg-brand-50 px-3 py-1.5 text-sm font-medium text-brand-700 ring-1 ring-brand-100 dark:bg-brand-500/10 dark:text-brand-200 dark:ring-brand-500/30">{s}</span>)}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="scroll-mt-16 bg-[#eae6ff] py-16 dark:bg-[#171233] md:scroll-mt-20 md:py-24">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <SectionHeading title={t.projectsTitle} subtitle={t.projectsSub} />
          <div className="grid w-full gap-6 md:grid-cols-3">
            {PROJECTS.map((project, i) => {
              const p = project[lang]
              return (
                <Reveal key={project.id} delay={i * 120} className="h-full">
                  <article className={`${card} flex h-full flex-col p-5`}>
                    <ProjectVisual kind={project.visual} demoLabel={t.demoData} />
                    <div className="mt-5 flex items-start justify-between gap-3">
                      <h3 className={`${heading} leading-snug`}>{p.title}</h3>
                      <span className="shrink-0 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800 dark:bg-amber-500/15 dark:text-amber-300">{p.status}</span>
                    </div>
                    <p className="mt-2 text-sm font-medium text-brand-600 dark:text-brand-300">{p.date}</p>
                    <p className={`mt-3 flex-1 ${body}`}>{p.description}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tags.map((tag) => <span key={tag} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">{tag}</span>)}
                    </div>
                    <button onClick={() => setOpenProject(project)} className="mt-5 inline-flex items-center gap-1 self-start text-sm font-semibold text-brand-600 transition-colors hover:text-brand-700 dark:text-brand-300 dark:hover:text-brand-200">
                      {t.caseStudy} →
                    </button>
                  </article>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* EXPERIENCE & EDUCATION */}
      <section id="experience" className="mx-auto w-full max-w-7xl scroll-mt-16 px-5 py-16 sm:px-8 md:scroll-mt-20 md:py-24">
        <SectionHeading title={t.expEduTitle} />
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
          <Reveal className="h-full">
            <div className={`${card} h-full p-6`}>
              <h3 className={heading}>{t.experience}</h3>
              <p className="mt-4 font-semibold text-slate-900 dark:text-white">{t.jobTitle}</p>
              <p className="mt-1 text-sm font-medium text-brand-600 dark:text-brand-300">{t.jobDate}</p>
              <p className={`mt-3 ${body}`}>{t.jobDesc}</p>
            </div>
          </Reveal>
          <Reveal delay={120} className="h-full">
            <div className={`${card} h-full p-6`}>
              <h3 className={heading}>{t.education}</h3>
              <div className="mt-4 space-y-4">
                {t.edu.map(([name, desc]) => (
                  <div key={name}>
                    <p className="font-semibold text-slate-900 dark:text-white">{name}</p>
                    <p className={`mt-1 ${muted}`}>{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section className="bg-[#eae6ff] py-16 dark:bg-[#171233] md:py-24">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <SectionHeading title={t.certsTitle} />
          <div className="mx-auto w-full max-w-3xl space-y-4">
            {t.certs.map(([name, desc], i) => (
              <Reveal key={name} delay={i * 100}>
                <div className={`${card} p-6`}>
                  <p className="font-semibold text-slate-900 dark:text-white">{name}</p>
                  <p className={`mt-1 break-words ${muted}`}>{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* VOLUNTEERING */}
      <section className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 md:py-24">
        <SectionHeading title={t.volunteeringTitle} />
        <div className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-2">
          {t.volunteering.map(([name, desc], i) => (
            <Reveal key={name} delay={i * 120} className="h-full">
              <div className={`${card} h-full p-6`}>
                <p className="font-semibold text-slate-900 dark:text-white">{name}</p>
                <p className={`mt-1 ${muted}`}>{desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="scroll-mt-16 bg-[#eae6ff] py-16 dark:bg-[#171233] md:scroll-mt-20 md:py-24">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <SectionHeading title={t.contactTitle} subtitle={t.contactSub} />
          <Reveal delay={100}>
            <ContactForm t={t} />
            <div className="mx-auto mt-10 flex w-full max-w-2xl flex-col items-center gap-4 text-center">
              <div className="flex flex-wrap items-center justify-center gap-3">
                <a href={`mailto:${EMAIL}`} className="break-all font-semibold text-brand-600 hover:text-brand-700 dark:text-brand-300 dark:hover:text-brand-200">{EMAIL}</a>
                <button onClick={copyEmail} aria-live="polite"
                  className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors ${copied ? 'border-emerald-500 text-emerald-600 dark:text-emerald-400' : 'border-slate-300 text-slate-700 hover:border-brand-400 hover:text-brand-600 dark:border-slate-700 dark:text-slate-200 dark:hover:text-brand-300'}`}>
                  {copied ? (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg>
                  ) : (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="12" height="12" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></svg>
                  )}
                  {copied ? t.copied : t.copyEmail}
                </button>
              </div>
              <div className="mt-2 flex flex-wrap justify-center gap-4">
                <a href={LINKEDIN} target="_blank" rel="noreferrer" className="rounded-full bg-brand-500 px-6 py-3 font-semibold text-white shadow-lg shadow-brand-500/30 transition-colors hover:bg-brand-600">LinkedIn</a>
                <a href={GITHUB} target="_blank" rel="noreferrer" className="rounded-full border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-800 transition-colors hover:border-brand-400 hover:text-brand-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:text-brand-300">GitHub</a>
                <a href={WHATSAPP} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 font-semibold text-white shadow-lg shadow-emerald-500/30 transition-colors hover:bg-emerald-600">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.3z"/></svg>
                  {t.whatsapp}
                </a>
                <a href={CV} download className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-800 transition-colors hover:border-brand-400 hover:text-brand-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:text-brand-300">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12M6 11l6 6 6-6M4 21h16" /></svg>
                  {t.downloadCv}
                </a>
              </div>
              <p className={muted}>{t.cvUpdated}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 text-slate-400">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-3">
          <div>
            <p className="font-display text-lg font-bold text-white">Shabber Mollah</p>
            <p className="mt-3 text-sm leading-relaxed">{t.roles.map((r) => <span key={r} className="block">{r}</span>)}</p>
          </div>
          <div>
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-white">{t.quickLinks}</p>
            <ul className="mt-3 space-y-2 text-sm">
              {NAV.map((k) => <li key={k}><a href={`#${k}`} className="transition-colors hover:text-white">{t.nav[k]}</a></li>)}
            </ul>
          </div>
          <div>
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-white">{t.connect}</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li><a href={LINKEDIN} target="_blank" rel="noreferrer" className="transition-colors hover:text-white">LinkedIn</a></li>
              <li><a href={GITHUB} target="_blank" rel="noreferrer" className="transition-colors hover:text-white">GitHub</a></li>
              <li><a href={WHATSAPP} target="_blank" rel="noreferrer" className="transition-colors hover:text-white">{t.whatsapp}</a></li>
              <li><a href={`mailto:${EMAIL}`} className="break-all transition-colors hover:text-white">{EMAIL}</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 px-5 py-5 text-center text-sm">{t.builtWith}</div>
      </footer>

      <CaseStudyModal project={openProject} t={t} lang={lang} onClose={() => setOpenProject(null)} />
    </div>
  )
}
