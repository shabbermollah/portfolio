import { useEffect, useRef, useState } from 'react'
import { T, PROJECTS } from './i18n.js'

const LINKEDIN = 'https://www.linkedin.com/in/shabbermollah'
const GITHUB = 'https://github.com/shabbermollah'
const EMAIL = 'mdshabbermollah@gmail.com'
const CV = '/Shabber-Mollah-CV.pdf'
const WHATSAPP = 'https://wa.me/8801911804784'
const FACEBOOK = 'https://www.facebook.com/shabber.mollah'
const INSTAGRAM = 'https://www.instagram.com/justt_shabber'
const THREADS = 'https://www.threads.net/@justt_shabber'
const NAV = ['home', 'about', 'journey', 'skills', 'projects', 'experience', 'contact']

const card = 'wow-card wow-card-hover rounded-[1.75rem]'
const body = 'leading-relaxed text-slate-600 dark:text-slate-300'
const muted = 'text-sm leading-relaxed text-slate-600 dark:text-slate-300'

const ICONS = {
  briefcase: 'M4 7h16v13H4zM9 7V5a3 3 0 0 1 6 0v2M4 13h16',
  school: 'M12 4L2 9l10 5 10-5-10-5zM6 11.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5M22 9v5',
  code: 'M8 6l-6 6 6 6M16 6l6 6-6 6',
  spark: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3zM19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15z',
  layers: 'M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5',
  users: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8',
  award: 'M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM8.5 14L7 22l5-3 5 3-1.5-8',
  heart: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z',
  flag: 'M5 21V4h11l-2 4 2 4H5',
  globe: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20',
  check: 'M20 6L9 17l-5-5',
  mail: 'M4 6h16v12H4zM4 7l8 6 8-6',
  pin: 'M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
}
function Icon({ name, size = 20, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={ICONS[name]} />
    </svg>
  )
}
/* Animated >SM_ terminal logo: draw-in on load, cursor blink loop (CSS only) */
function LogoMark({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className="logo-mark shrink-0" aria-hidden="true" focusable="false">
      <rect x="2" y="2" width="60" height="60" rx="14" fill="#0f172a" stroke="#334155" strokeWidth="2" />
      <path className="logo-draw logo-prompt" pathLength="100" d="M8 24 L14.5 31 L8 38" fill="none" stroke="#a78bfa" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <g transform="translate(18.5 18)"><path className="logo-draw logo-s" pathLength="100" d="M17 5 C15 1.5 7 1 5 4.5 C3 8 7 10 11 11.5 C15 13 18 15 17 19 C16 23 8 23.5 5 19.5" fill="none" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></g>
      <g transform="translate(39.5 18)"><path className="logo-draw logo-m" pathLength="100" d="M2 23 V2 L10 12 L18 2 V23" fill="none" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></g>
      <path className="logo-cursor" d="M41 50 H56" fill="none" stroke="#a78bfa" strokeWidth="4.5" strokeLinecap="round" />
    </svg>
  )
}
/* render **highlighted** phrases with gradient */
function Rich({ text }) {
  return text.split('**').map((part, i) =>
    i % 2 === 1
      ? <strong key={i} className="text-gradient font-extrabold">{part}</strong>
      : <span key={i}>{part}</span>
  )
}
function Section({ id, tone = 'light', children, className = '' }) {
  return (
    <section id={id} className={`section-shell section-tone-${tone} py-20 md:py-28 ${className}`}>
      <div className="dot-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="orb -left-24 top-10 h-72 w-72 bg-brand-500/20" aria-hidden="true" />
      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">{children}</div>
    </section>
  )
}

function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null)
  // Reduced motion / no IntersectionObserver: always visible, never animated.
  const [alwaysVisible] = useState(() =>
    typeof window !== 'undefined' &&
    (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches))
  const [visible, setVisible] = useState(alwaysVisible)
  useEffect(() => {
    const el = ref.current
    if (!el || alwaysVisible) return
    // One-shot: animate in once when the element enters the viewport,
    // then stay visible (no reverse/replay on scroll).
    let observer = null
    const observe = () => {
      observer = new IntersectionObserver(([e]) => {
        if (e.isIntersecting) { setVisible(true); observer.disconnect() }
      }, { threshold: 0.1 })
      observer.observe(el)
    }
    observe()
    // The first-visit tour scrolls down to Contact, which would burn the
    // one-shot animations on the way. When the tour ends (back at top),
    // elements below the fold reset to hidden and re-observe, so they
    // animate fresh when the visitor scrolls to them naturally.
    const onTourEnded = () => {
      if (el.getBoundingClientRect().top >= window.innerHeight) {
        setVisible(false)
        observer.disconnect()
        observe()
      }
    }
    window.addEventListener('portfolio-tour-ended', onTourEnded)
    return () => {
      observer.disconnect()
      window.removeEventListener('portfolio-tour-ended', onTourEnded)
    }
  }, [alwaysVisible])
  return (
    <div ref={ref} style={{ transitionDelay: `${delay}ms` }}
      className={`${className} transition-all duration-700 ease-out ${visible ? 'is-visible translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}>
      {children}
    </div>
  )
}

function SectionHeading({ title, subtitle, eyebrow, dark = false }) {
  return (
    <Reveal className="mb-14 w-full text-center">
      {eyebrow ? (
        <span className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.18em] ${dark ? 'border-white/15 bg-white/5 text-slate-300' : 'border-slate-300/80 bg-white/50 text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300'}`}>
          {eyebrow}
        </span>
      ) : null}
      <h2 className="section-title mt-4 text-balance font-display text-4xl font-extrabold tracking-tight sm:text-5xl">{title}</h2>
      <div className="heading-underline mx-auto mt-5 w-20" aria-hidden="true" />
      {subtitle ? <p className={`mx-auto mt-4 max-w-2xl text-pretty text-base leading-relaxed sm:text-lg ${dark ? 'text-slate-200' : 'text-slate-600 dark:text-slate-300'}`}>{subtitle}</p> : null}
    </Reveal>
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
    <div aria-hidden="true" className="fixed left-0 top-0 z-[60] h-1 w-full">
      <div
        className="h-full bg-brand-500 transition-[width] duration-100"
        style={{ width: `${progress}%` }}
      />
    </div>
  )
}

const BHAI_BON_SCREENS = [
  '/projects/bhai-bon-electronics.png',
  '/projects/bhai-bon-furniture.png',
  '/projects/bhai-bon-entry-form.png',
]

/* Bhai Bon: real app screens with demo data. Others: CSS mock visuals (demo data only) */
function ProjectVisual({ kind, demoLabel, appScreensLabel, appScreenAlt, gallery = false }) {
  if (kind === 'shop') {
    if (gallery) {
      return (
        <figure>
          <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
            {BHAI_BON_SCREENS.map((src) => (
              <img key={src} src={src} alt={appScreenAlt} loading="lazy" decoding="async" width={780} height={1688}
                className="aspect-[9/16] w-full rounded-xl border border-white/15 object-cover object-top shadow-[0_10px_28px_rgba(15,23,42,0.35)]" />
            ))}
          </div>
          <figcaption className="mt-3 text-center text-xs font-semibold text-slate-300">{appScreensLabel}</figcaption>
        </figure>
      )
    }
    return (
      <div className="group/visual relative overflow-hidden rounded-2xl border border-slate-300/60 bg-slate-950 shadow-[0_10px_28px_rgba(15,23,42,0.25)] dark:border-white/15">
        <img src={BHAI_BON_SCREENS[0]} alt={appScreenAlt} loading="lazy" decoding="async" width={780} height={1688}
          className="h-52 w-full object-cover object-top transition-transform duration-500 group-hover/visual:scale-[1.03] sm:h-56" />
        <span className="absolute right-3 top-3 z-10 whitespace-nowrap rounded-full bg-slate-950/85 px-2.5 py-1 text-[10px] font-semibold text-white">{appScreensLabel}</span>
      </div>
    )
  }
  const rows = {
    study: { title: 'StudyFlow', items: [['Today’s plan', 'Study sessions'], ['Subjects', 'React · JavaScript'], ['Progress', 'Keep going']], accent: 'bg-brand-400' },
    repair: { title: 'Cool Care Khata', items: [['AC service', 'Job assigned'], ['Fridge repair', 'Warranty noted'], ['Cash record', 'Updated']], accent: 'bg-brand-400' },
  }[kind]
  return (
    <div className="group/visual relative overflow-hidden rounded-2xl border border-white/15 bg-slate-950 p-4 shadow-[0_10px_28px_rgba(15,23,42,0.25)]" aria-hidden="true">
      <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand-600/20 blur-2xl transition-transform duration-700 group-hover/visual:scale-150" />
      <div className="hero-grid-bg absolute inset-0 opacity-70" />
      <div className="relative transition-transform duration-500 group-hover/visual:scale-[1.03]">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-600" /><span className="h-2.5 w-2.5 rounded-full bg-slate-500" /><span className="h-2.5 w-2.5 rounded-full bg-slate-400" />
          <span className="ml-auto rounded-full border border-white/15 bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-slate-200">{demoLabel}</span>
        </div>
        <p className="mt-3 font-display text-base font-extrabold text-white">{rows.title}</p>
        <div className="mt-3 space-y-2">
          {rows.items.map(([a, b]) => (
            <div key={a} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.06] px-3 py-2.5">
              <span className={`h-2 w-2 shrink-0 rounded-full ${rows.accent}`} />
              <span className="text-xs font-bold text-white">{a}</span>
              <span className="ml-auto text-right text-[11px] font-medium text-slate-300">{b}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function CaseStudyModal({ project, t, lang, onClose }) {
  const closeRef = useRef(null)
  const panelRef = useRef(null)
  useEffect(() => {
    if (!project) return
    const opener = document.activeElement
    const onKey = (e) => {
      if (e.key === 'Escape') { onClose(); return }
      if (e.key !== 'Tab' || !panelRef.current) return
      const focusables = panelRef.current.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])')
      if (!focusables.length) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      if (opener && typeof opener.focus === 'function') opener.focus()
    }
  }, [project, onClose])
  if (!project) return null
  const p = project[lang]
  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center bg-slate-950/70 p-0 backdrop-blur-sm sm:items-center sm:p-6" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="case-study-title">
      <div ref={panelRef} className="max-h-[92dvh] w-full max-w-2xl overflow-y-auto overscroll-contain rounded-t-[2rem] bg-[#f4f5f8] shadow-[0_32px_80px_rgba(0,0,0,0.5)] dark:bg-[#0f172a] sm:rounded-[2rem]" onClick={(e) => e.stopPropagation()}>
        <div className="section-deep relative overflow-hidden p-6 sm:p-8">
          <div className="hero-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative flex items-start justify-between gap-4">
            <div>
              <span className="inline-flex rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-bold text-slate-300">{p.date} · {p.status}</span>
              <h3 id="case-study-title" className="mt-3 font-display text-2xl font-extrabold leading-snug text-white sm:text-3xl">{p.title}</h3>
            </div>
            <button ref={closeRef} onClick={onClose} aria-label={t.close} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/10 text-lg font-bold text-white transition-all hover:rotate-90 hover:bg-white/20">✕</button>
          </div>
          <div className="relative mt-6"><ProjectVisual kind={project.visual} demoLabel={t.demoData} appScreensLabel={t.appScreens} appScreenAlt={t.appScreenAlt} gallery /></div>
        </div>
        <div className="p-6 sm:p-8">
          {[[t.problem, p.problem, 'flag'], [t.built, p.built, 'spark']].map(([h, text, icon]) => (
            <div key={h} className="mt-2 first:mt-0">
              <h4 className="flex items-center gap-2.5 font-display text-lg font-extrabold text-slate-900 dark:text-white">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-white dark:bg-white/10"><Icon name={icon} size={17} /></span>{h}
              </h4>
              <p className={`mt-3 pl-1 ${body}`}>{text}</p>
            </div>
          ))}
          <h4 className="mt-7 flex items-center gap-2.5 font-display text-lg font-extrabold text-slate-900 dark:text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-white dark:bg-white/10"><Icon name="layers" size={17} /></span>{t.features}
          </h4>
          <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {p.features.map((f) => (
              <li key={f} className="flex items-start gap-2.5 rounded-2xl border border-slate-300/70 bg-white/60 px-3.5 py-3 text-sm leading-relaxed text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white"><Icon name="check" size={12} /></span><span>{f}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((tag) => <span key={tag} className="rounded-full border border-slate-300 bg-white/60 px-3.5 py-1.5 text-xs font-bold text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200">{tag}</span>)}
          </div>
        </div>
      </div>
    </div>
  )
}

function ContactForm({ t }) {
  const [fields, setFields] = useState({ name: '', email: '', subject: '', message: '', company: '' })
  const [status, setStatus] = useState('idle') // idle | sending | success | fallback | error
  const set = (k) => (e) => setFields({ ...fields, [k]: e.target.value })
  const inputCls = 'min-h-12 w-full rounded-2xl border border-white/20 bg-white/[0.08] px-4 py-3.5 text-base text-white placeholder-slate-300 backdrop-blur-md transition-all focus:border-brand-300 focus:bg-white/[0.12] focus:outline-none focus:ring-4 focus:ring-brand-400/25'
  const labelCls = 'mb-1.5 block text-left text-sm font-bold text-slate-200'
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
      else if (data.code === 'not_configured' || data.code === 'send_failed') setStatus('fallback')
      else setStatus('error')
    } catch {
      setStatus('fallback')
    }
  }

  if (status === 'success') {
    return (
      <div className="glass-deep mx-auto w-full max-w-2xl rounded-[2rem] p-10 text-center" role="status">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-700 text-white"><Icon name="check" size={30} /></span>
        <p className="mt-5 text-lg font-bold text-emerald-200">{t.form.success}</p>
      </div>
    )
  }
  return (
    <form data-tour="contact-form" onSubmit={submit} aria-busy={status === 'sending'} className="glass-deep relative mx-auto w-full max-w-2xl overflow-hidden rounded-[2rem] p-6 text-left sm:p-9">
      <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand-600/15 blur-3xl" aria-hidden="true" />
      <h3 className="relative flex items-center justify-center gap-3 text-center font-display text-2xl font-extrabold text-white">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 border border-white/15"><Icon name="mail" size={20} /></span>
        {t.form.title}
      </h3>
      <div className="relative mt-7 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className={labelCls}>{t.form.name} <span aria-hidden="true">*</span></label>
          <input id="cf-name" required aria-required="true" maxLength={100} value={fields.name} onChange={set('name')} className={inputCls} autoComplete="name" aria-describedby={status === 'error' ? 'cf-error' : undefined} />
        </div>
        <div>
          <label htmlFor="cf-email" className={labelCls}>{t.form.email} <span aria-hidden="true">*</span></label>
          <input id="cf-email" type="email" required aria-required="true" maxLength={254} value={fields.email} onChange={set('email')} className={inputCls} autoComplete="email" />
        </div>
      </div>
      <div className="mt-4">
        <label htmlFor="cf-subject" className={labelCls}>{t.form.subject} <span aria-hidden="true">*</span></label>
        <input id="cf-subject" required aria-required="true" maxLength={150} value={fields.subject} onChange={set('subject')} className={inputCls} autoComplete="off" />
      </div>
      <div className="mt-4">
        <label htmlFor="cf-message" className={labelCls}>{t.form.message} <span aria-hidden="true">*</span></label>
        <textarea id="cf-message" required aria-required="true" rows={5} maxLength={5000} value={fields.message} onChange={set('message')} className={`${inputCls} resize-y`} />
      </div>
      {/* honeypot — hidden from real visitors */}
      <input type="text" name="company" value={fields.company} onChange={set('company')} tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />
      <button type="submit" disabled={status === 'sending'}
        className="relative mt-7 min-h-12 w-full rounded-full bg-brand-600 px-8 py-3.5 text-base font-extrabold text-white shadow-[0_8px_24px_rgba(2,6,23,0.35)] transition-all hover:bg-brand-500 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto">
        {status === 'sending' ? t.form.sending : t.form.send}
      </button>
      {status === 'fallback' && (
        <div className="relative mt-5 rounded-2xl border border-amber-300/50 bg-amber-400/10 p-4" role="status">
          <p className="text-sm leading-relaxed text-amber-100">{t.form.fallback}</p>
          <a href={waLink} target="_blank" rel="noreferrer" className="mt-3 inline-flex min-h-11 items-center rounded-full bg-emerald-700 px-5 py-2.5 text-sm font-extrabold text-white transition-all hover:bg-emerald-600">{t.form.sendWhatsApp}</a>
        </div>
      )}
      {status === 'error' && <p id="cf-error" className="relative mt-5 text-sm font-bold text-rose-200" role="alert">{t.form.error}</p>}
    </form>
  )
}


/* ---- First-visit coach-mark tour: theme + language toggles ----
   Shown on first visit, then again only after 48 hours.
   Timestamp is written as soon as the tour is displayed, so a reload
   (even mid-tour or after skipping) does not show it again. */
const TOUR_KEY = 'portfolio-tour-seen-at'
const TOUR_RESHOW_MS = 48 * 60 * 60 * 1000
const TOUR_STEPS = [
  {
    target: 'theme',
    titleEn: 'Dark / light mode',
    titleBn: 'ডার্ক / লাইট মোড',
    bodyEn: 'Tap this button to switch between dark and light mode.',
    bodyBn: 'এই বোতামে চাপ দিলে ডার্ক আর লাইট মোড বদলাতে পারবেন।',
  },
  {
    target: 'lang',
    titleEn: 'Bangla / English',
    titleBn: 'বাংলা / English',
    bodyEn: 'Tap this button to read the whole site in Bangla or English.',
    bodyBn: 'এই বোতামে চাপ দিলে পুরো সাইট বাংলা বা English-এ পড়তে পারবেন।',
  },
  {
    target: 'contact-form',
    titleEn: 'Send me an email',
    titleBn: 'ইমেইল পাঠান',
    bodyEn: 'You can send me an email right from here — just fill in this form.',
    bodyBn: 'এখান থেকে আমাকে ইমেইল পাঠাতে পারবেন — শুধু এই ফর্মটা পূরণ করুন।',
  },
  {
    target: 'social',
    titleEn: 'Find me on social media',
    titleBn: 'সোশ্যাল মিডিয়ায় আমি',
    bodyEn: 'My Facebook, Instagram and Threads links are here — come say hello.',
    bodyBn: 'আমার Facebook, Instagram আর Threads লিংক এখানে আছে — এসে হাই বলুন।',
  },
]

function CoachTour({ step, rect, onNext, onBack, onClose }) {
  const nextRef = useRef(null)
  useEffect(() => { nextRef.current?.focus() }, [step])
  if (step === null || !rect) return null
  const info = TOUR_STEPS[step]
  const last = step === TOUR_STEPS.length - 1
  const vw = window.innerWidth
  const vh = window.innerHeight
  const cardW = Math.min(320, vw - 24)
  const cardH = 352
  // below target if it fits, above if that fits, else pinned to viewport bottom
  const placement = rect.bottom + 18 + cardH < vh ? 'below'
    : rect.top - 18 - cardH > 72 ? 'above' : 'bottom'
  const cardLeft = placement === 'bottom'
    ? (vw - cardW) / 2
    : Math.min(Math.max(rect.left + rect.width / 2 - cardW / 2, 12), vw - cardW - 12)
  const cardTop = placement === 'below' ? rect.bottom + 18
    : placement === 'above' ? rect.top - 18 - cardH : vh - cardH - 16
  const arrowLeft = Math.min(Math.max(rect.left + rect.width / 2 - cardLeft - 7, 18), cardW - 32)
  return (
    <div className="fixed inset-0 z-[75]" role="dialog" aria-modal="false"
      aria-label={`Site tour, step ${step + 1} of ${TOUR_STEPS.length}: ${info.titleEn}`}>
      {/* click anywhere outside the card to skip */}
      <button type="button" aria-label="Skip tour · ট্যুর বাদ দিন" onClick={onClose}
        className="absolute inset-0 h-full w-full cursor-default" tabIndex={-1} />
      {/* spotlight ring around the real toggle; huge shadow dims the rest */}
      <div aria-hidden="true" className="tour-ring pointer-events-none absolute"
        style={{
          left: rect.left - 6, top: rect.top - 6,
          width: rect.width + 12, height: rect.height + 12,
          borderRadius: rect.height > 100 ? 36 : 9999,
          transition: rect.height > 100 ? 'none' : undefined,
        }} />
      <div className="tour-card absolute rounded-3xl border border-brand-300/40 bg-[#131c33] p-5 text-left shadow-[0_24px_60px_rgba(2,6,23,0.55)]"
        style={{ left: cardLeft, top: cardTop, width: cardW }}>
        {placement !== 'bottom' && (
          <span aria-hidden="true" className={`absolute h-3.5 w-3.5 rotate-45 bg-[#131c33] ${placement === 'below' ? '-top-[7px] border-l border-t' : '-bottom-[7px] border-b border-r'} border-brand-300/40`}
            style={{ left: arrowLeft }} />
        )}
        <div aria-live="polite">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-brand-300">
            {step + 1} / {TOUR_STEPS.length}
          </p>
          <h2 className="mt-1.5 font-display text-lg font-extrabold text-white">
            {info.titleEn} <span className="text-brand-200">· {info.titleBn}</span>
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-200">{info.bodyEn}</p>
          <p className="mt-1 text-sm leading-relaxed text-slate-300">{info.bodyBn}</p>
        </div>
        <div className="mt-4 flex flex-col gap-1">
          <div className="flex items-center justify-between gap-2">
            <div className="flex shrink-0 gap-1.5" aria-hidden="true">
              {TOUR_STEPS.map((_, i) => (
                <span key={i} className={`h-2 rounded-full transition-all ${i === step ? 'w-6 bg-brand-400' : 'w-2 bg-white/25'}`} />
              ))}
            </div>
            {!last && (
              <button type="button" onClick={onClose}
                className="-mr-2 min-h-11 whitespace-nowrap rounded-full px-2 py-2 text-[13px] font-bold text-slate-300 transition-colors hover:text-white">
                Skip · বাদ দিন
              </button>
            )}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            {step > 0 ? (
              <button type="button" onClick={onBack}
                className="-ml-2 min-h-11 whitespace-nowrap rounded-full px-2 py-2 text-[13px] font-bold text-slate-300 transition-colors hover:text-white">
                Back · পিছনে
              </button>
            ) : <span aria-hidden="true" />}
            <button type="button" ref={nextRef} onClick={last ? onClose : onNext}
              className="min-h-11 whitespace-nowrap rounded-full bg-brand-600 px-4 py-2 text-sm font-extrabold text-white transition-colors hover:bg-brand-500">
              {last ? 'Got it · বুঝেছি' : 'Next · পরবর্তী'}
            </button>
          </div>
        </div>
        <button type="button" onClick={onClose} aria-label="Close tour · ট্যুর বন্ধ করুন"
          className="absolute right-2.5 top-2.5 flex h-9 w-9 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-white/10 hover:text-white">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </div>
    </div>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [lang, setLang] = useState(() => localStorage.getItem('portfolio-lang') === 'bn' ? 'bn' : 'en')
  const [dark, setDark] = useState(() => localStorage.getItem('portfolio-theme') === 'dark')
  const [openProject, setOpenProject] = useState(null)
  const [copied, setCopied] = useState(false)
  const [active, setActive] = useState('home')
  const [showTop, setShowTop] = useState(false)
  const [tourStep, setTourStep] = useState(null)
  const [tourRect, setTourRect] = useState(null)
  const themeBtnRef = useRef(null)
  const langBtnRef = useRef(null)
  const t = T[lang]

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('portfolio-theme', dark ? 'dark' : 'light')
  }, [dark])
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false) }
    const onResize = () => { if (window.innerWidth >= 1024) setMenuOpen(false) }
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('resize', onResize) }
  }, [menuOpen])
  useEffect(() => {
    document.documentElement.lang = lang
    localStorage.setItem('portfolio-lang', lang)
  }, [lang])
  useEffect(() => {
    const o = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) }),
      { rootMargin: '-38% 0px -55% 0px' }
    )
    NAV.forEach((k) => { const el = document.getElementById(k); if (el) o.observe(el) })
    const onScroll = () => setShowTop(window.scrollY > 700)
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true })
    return () => { o.disconnect(); window.removeEventListener('scroll', onScroll) }
  }, [])


  const closeTour = () => {
    setTourStep(null)
    // Owner's preference: after the tutorial, the site returns to dark mode
    // and English (persisted by the effects; no-op if already set).
    setDark(true)
    setLang('en')
    // Tell Reveal elements the tour is over so below-fold ones reset and
    // animate fresh later — but only once back at the top, otherwise the
    // smooth scroll back up would re-trigger them on the way past.
    const announceEnd = () => window.dispatchEvent(new CustomEvent('portfolio-tour-ended'))
    if (window.scrollY > 4) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
      if (reduced) { requestAnimationFrame(announceEnd); return }
      const started = Date.now()
      const waitForTop = setInterval(() => {
        if (window.scrollY <= 4 || Date.now() - started > 2500) {
          clearInterval(waitForTop)
          announceEnd()
        }
      }, 80)
    } else {
      announceEnd()
    }
  }
  /* first-visit tour: show if never seen or last seen 48h+ ago */
  useEffect(() => {
    let seenAt = 0
    try { seenAt = Number(localStorage.getItem(TOUR_KEY)) || 0 } catch { seenAt = 0 }
    if (Date.now() - seenAt < TOUR_RESHOW_MS) return
    const timer = setTimeout(() => {
      if (!themeBtnRef.current || !langBtnRef.current) return // fail silently
      try { localStorage.setItem(TOUR_KEY, String(Date.now())) } catch { /* private mode */ }
      setTourStep(0)
    }, 800)
    return () => clearTimeout(timer)
  }, [])
  useEffect(() => {
    if (tourStep === null) return
    const target = document.querySelector(`[data-tour="${TOUR_STEPS[tourStep].target}"]`)
    if (!target) { requestAnimationFrame(() => setTourStep(null)); return }
    const measure = () => setTourRect(target.getBoundingClientRect())
    // bring the target into view: header steps back to top, contact steps scroll down
    const r = target.getBoundingClientRect()
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (tourStep < 2) {
      if (window.scrollY > 4) window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
    } else if (r.top < 96 || r.bottom > window.innerHeight - 8) {
      const center = TOUR_STEPS[tourStep].target === 'social'
      const y = window.scrollY + r.top - (center ? Math.max(96, (window.innerHeight - r.height) / 2 - 60) : 96)
      window.scrollTo({ top: Math.max(0, y), behavior: reduced ? 'auto' : 'smooth' })
    }
    measure()
    const settle = setTimeout(measure, 650)
    const onKey = (e) => { if (e.key === 'Escape') closeTour() }
    window.addEventListener('resize', measure)
    window.addEventListener('scroll', measure, { passive: true })
    window.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(settle)
      window.removeEventListener('resize', measure)
      window.removeEventListener('scroll', measure)
      window.removeEventListener('keydown', onKey)
    }
  }, [tourStep])

  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(EMAIL) }
    catch {
      const ta = document.createElement('textarea'); ta.value = EMAIL; document.body.appendChild(ta); ta.select()
      document.execCommand('copy'); ta.remove()
    }
    setCopied(true); setTimeout(() => setCopied(false), 2000)
  }

  const langBtn = (
    <button ref={langBtnRef} data-tour="lang" onClick={() => setLang(lang === 'en' ? 'bn' : 'en')} aria-label={lang === 'en' ? 'বাংলায় দেখুন' : 'View in English'}
      className="flex min-h-11 min-w-11 items-center justify-center rounded-full border border-white/20 px-3.5 text-sm font-semibold text-white transition-colors hover:border-brand-400 hover:text-brand-300">
      {lang === 'en' ? 'বাং' : 'EN'}
    </button>
  )
  const themeBtn = (
    <button ref={themeBtnRef} data-tour="theme" onClick={() => setDark(!dark)} aria-label={dark ? 'Light mode' : 'Dark mode'}
      aria-pressed={dark} className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-brand-400 hover:text-brand-300">
      {dark ? (
        <svg className="h-4.5 w-4.5" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
      ) : (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z" /></svg>
      )}
    </button>
  )

  return (
    <div className="min-h-screen bg-[#eef0f4] font-body text-slate-800 antialiased dark:bg-slate-950 dark:text-slate-200">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-brand-600 focus:px-5 focus:py-3 focus:font-bold focus:text-white">{t.skipToContent}</a>
      <ScrollProgress />
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0a101f]/92 backdrop-blur-xl shadow-[0_6px_24px_rgba(2,6,23,0.3)]">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-5 sm:px-8 md:h-20">
          <a href="#home" className="flex min-h-11 shrink-0 items-center gap-2 font-display text-lg font-bold text-white">
            <LogoMark size={40} />
            Shabber<span className="text-gradient-animated">.</span>
          </a>
          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-300 lg:flex xl:gap-8">
            {NAV.map((k) => (
              <a key={k} href={`#${k}`} aria-current={active === k ? 'true' : undefined}
                className={`inline-flex min-h-11 items-center rounded-full px-4 py-2 transition-all ${active === k ? 'bg-brand-600 font-bold text-white' : 'hover:bg-white/10 hover:text-white'}`}>
                {t.nav[k]}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2 sm:gap-3">
            {langBtn}{themeBtn}
            <a href={LINKEDIN} target="_blank" rel="noreferrer" className="hidden min-h-11 items-center rounded-full border border-white/25 px-5 py-2.5 text-sm font-extrabold text-white transition-all hover:border-brand-300 hover:text-brand-200 md:inline-flex">LinkedIn</a>
            <button className="flex h-11 w-11 items-center justify-center text-white lg:hidden" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={() => setMenuOpen(!menuOpen)}>
              <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d={menuOpen ? 'M6 6l12 12M18 6L6 18' : 'M4 6h16M4 12h16M4 18h16'} /></svg>
            </button>
          </div>
        </div>
        {menuOpen && (
          <div id="mobile-menu" className="space-y-1 border-t border-white/5 bg-slate-950 px-5 py-4 text-sm font-medium text-slate-200 lg:hidden">
            {NAV.map((k) => <a key={k} href={`#${k}`} className={`flex min-h-12 items-center rounded-xl px-4 py-3 ${active === k ? 'bg-brand-600 font-bold text-white' : ''}`} onClick={() => setMenuOpen(false)}>{t.nav[k]}</a>)}
            <a href={LINKEDIN} target="_blank" rel="noreferrer" className="mt-2 inline-flex min-h-11 items-center rounded-full bg-brand-600 px-5 py-2.5 font-bold text-white">LinkedIn</a>
          </div>
        )}
      </header>
      <CoachTour step={tourStep} rect={tourStep === null ? null : tourRect}
        onNext={() => setTourStep((v) => (v === null ? null : Math.min(v + 1, TOUR_STEPS.length - 1)))}
        onBack={() => setTourStep((v) => (v === null ? null : Math.max(v - 1, 0)))}
        onClose={closeTour} />

      <main id="main" tabIndex={-1}>
      {/* HERO */}
      <section id="home" className="relative flex flex-col overflow-hidden bg-[#16213a] transition-colors duration-500 dark:bg-[#070d1a]">
        {/* layered background: base gradient + grid + aurora orbs (lighter indigo in light mode, deep navy in dark) */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_78%_-10%,rgba(108,92,231,0.28),transparent),linear-gradient(180deg,#1a2745_0%,#121c33_100%)] transition-opacity duration-500 dark:bg-[radial-gradient(ellipse_70%_55%_at_78%_-10%,rgba(108,92,231,0.18),transparent),linear-gradient(180deg,#0b1322_0%,#070d1a_100%)]" />
        <div className="hero-grid-bg pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute inset-0">
          <div className="hero-aurora absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-brand-600/30 blur-3xl" />
          <div className="hero-aurora absolute -left-40 bottom-10 h-96 w-96 rounded-full bg-slate-500/20 blur-3xl" style={{ animationDelay: '-6s' }} />
          <div className="hero-aurora absolute left-1/3 top-1/4 h-64 w-64 rounded-full bg-brand-500/20 blur-3xl" style={{ animationDelay: '-11s' }} />
        </div>

        <div className="relative mx-auto grid w-full max-w-7xl flex-1 items-center gap-10 px-5 pb-10 pt-10 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pb-16 lg:pt-16">
          {/* left: text */}
          <div className="text-center lg:text-left">
            <span className="glass-card inline-flex animate-fade-up items-center gap-2.5 rounded-full px-4 py-2 text-xs font-semibold text-slate-200 sm:text-sm">
              <span className="ping-dot relative h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-400" />
              {t.heroStatus}
            </span>
            <p className={`mt-5 animate-fade-up text-sm font-bold uppercase text-brand-300 ${lang === 'en' ? 'tracking-[0.3em]' : 'tracking-normal'}`} style={{ animationDelay: '80ms' }}>{t.hello}</p>
            <h1 className="mt-2 animate-fade-up font-display text-[3.2rem] font-extrabold leading-[0.98] tracking-tight text-white sm:text-7xl xl:text-[5.7rem]" style={{ animationDelay: '160ms' }}>
              Shabber
              <span className="text-gradient-animated block">Mollah</span>
            </h1>
            <div className="mx-auto mt-6 max-w-xl animate-fade-up border-l-0 lg:mx-0 lg:border-l-4 lg:border-brand-500 lg:pl-5" style={{ animationDelay: '280ms' }}>
              {t.roles.map((r, i) => (
                <p key={r} className={`text-lg font-bold leading-snug sm:text-[1.35rem] ${i === 0 ? 'text-white' : i === 1 ? 'mt-1 text-slate-300' : 'mt-1 text-brand-300'}`}>{r}</p>
              ))}
              <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">{t.heroLine}</p>
            </div>
            <div className="mt-7 flex animate-fade-up flex-wrap justify-center gap-4 lg:justify-start" style={{ animationDelay: '400ms' }}>
              <a href="#projects" className="group inline-flex items-center gap-2 rounded-full bg-brand-600 min-h-12 px-7 py-3.5 text-base font-bold text-white shadow-[0_8px_24px_rgba(2,6,23,0.35)] transition-all hover:bg-brand-500">
                {t.viewProjects}
                <svg className="transition-transform group-hover:translate-x-1" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </a>
              <a href={CV} download className="glass-card inline-flex min-h-12 items-center gap-2 rounded-full px-7 py-3.5 text-base font-bold text-white transition-all hover:scale-105 hover:border-brand-300">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12M6 11l6 6 6-6M4 21h16" /></svg>
                {t.downloadCv}
              </a>
            </div>

            {/* stats strip */}
            <dl className="glass-card mx-auto mt-8 grid max-w-xl animate-fade-up grid-cols-2 divide-white/10 rounded-3xl px-2 py-4 sm:grid-cols-4 lg:mx-0" style={{ animationDelay: '520ms' }}>
              {t.heroStats.map(([value, label], i) => (
                <div key={label} className={`flex flex-col px-3 text-center ${i > 0 ? 'sm:border-l sm:border-white/10' : ''} ${i >= 2 ? 'mt-4 sm:mt-0' : ''}`}>
                  <dt className="order-2 mt-1 block text-[11px] font-bold uppercase tracking-wider text-slate-200">{label}</dt>
                  <dd className="order-1 text-white font-display text-3xl font-extrabold leading-none">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* right: photo with layered frames + floating glass cards */}
          <div className="relative mx-auto w-full max-w-[320px] animate-fade-up px-6 py-6 sm:max-w-[380px] lg:max-w-[405px]" style={{ animationDelay: '250ms' }}>
            <div className="absolute left-1/2 top-1/2 h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2">
              <div className="photo-glow h-full w-full animate-spin-slow rounded-full blur-3xl" />
            </div>
            <div className="absolute inset-x-10 inset-y-4 rotate-3 rounded-[2.2rem] bg-brand-500/15" aria-hidden="true" />
            <div className="absolute inset-x-10 inset-y-4 -rotate-2 rounded-[2.2rem] border border-white/15" aria-hidden="true" />
            <div className="relative animate-float rounded-[2.2rem] border border-white/20 p-[3px] shadow-[0_20px_48px_rgba(2,6,23,0.45)]">
              <div className="relative overflow-hidden rounded-[2.05rem]">
                <img src="/shabber.jpg" alt={t.photoAlt} width={760} height={1013} fetchPriority="high" decoding="async" className="aspect-[4/5] w-full object-cover object-top" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070d1a]/80 via-transparent to-transparent" />
                <div className="pointer-events-none absolute inset-y-0 left-0 w-1/2 animate-shine bg-gradient-to-r from-transparent via-white/12 to-transparent" />
              </div>
            </div>

            {/* floating cards — real facts only */}
            <div className="glass-card float-card absolute -left-1 top-2 flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 sm:-left-4" style={{ '--tilt': '-1.5deg', background: 'rgba(7,9,32,0.82)' }}>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-sm font-extrabold text-white">Py</span>
              <span className="text-left leading-tight">
                <span className="block text-xs font-bold text-white sm:text-sm">{t.cardCert}</span>
                <span className="block text-[11px] font-medium text-slate-200">{t.cardCertSub}</span>
              </span>
            </div>
            <div className="glass-card float-card absolute -right-1 bottom-20 rounded-2xl px-3.5 py-2.5 sm:-right-6 sm:bottom-3" style={{ '--tilt': '1.5deg', animationDelay: '-2s', background: 'rgba(7,9,32,0.82)' }}>
              <span className="flex items-center gap-2 text-left leading-tight">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-sm font-extrabold text-white">B</span>
                <span>
                  <span className="block text-xs font-bold text-white sm:text-sm">{t.cardApp}</span>
                  <span className="block text-[11px] font-medium text-emerald-200">{t.cardAppSub}</span>
                </span>
              </span>
            </div>
            <div className="glass-card float-card absolute -left-1 bottom-3 rounded-2xl px-3.5 py-2.5 sm:-left-6" style={{ '--tilt': '1deg', animationDelay: '-4s', background: 'rgba(7,9,32,0.82)' }}>
              <span className="flex items-center gap-2 text-left leading-tight">
                <svg className="shrink-0 text-rose-300" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" /></svg>
                <span>
                  <span className="block text-xs font-bold text-white sm:text-sm">{t.cardBlood}</span>
                  <span className="block text-[11px] font-medium text-slate-200">{t.cardBloodSub}</span>
                </span>
              </span>
            </div>
          </div>
        </div>

        {/* scroll indicator */}
        <a href="#about" aria-label={t.scrollDown} className="relative z-10 mx-auto mb-2 hidden h-11 w-11 items-center justify-center lg:flex">
          <span className="flex h-9 w-6 items-start justify-center rounded-full border-2 border-white/30 p-1.5 transition-colors hover:border-brand-300"><span className="h-2 w-1 animate-bounce rounded-full bg-brand-300" /></span>
        </a>

        {/* skills marquee */}
        <div aria-hidden="true" className="marquee-wrap relative overflow-hidden border-y border-white/10 bg-white/[0.04] py-4 backdrop-blur-md">
          <div className="marquee-track items-center gap-8 pr-8">
            {[0, 1].map((dup) => (
              <div key={dup} aria-hidden={dup === 1} className="flex shrink-0 items-center gap-8">
                {['HTML', 'CSS', 'Bootstrap', 'JavaScript', 'React', 'Node.js', 'Express.js', 'MongoDB', 'Python', 'Tailwind CSS', 'Problem Solving', 'Troubleshooting', 'Customer Support'].map((s) => (
                  <span key={s} className="flex items-center gap-8 whitespace-nowrap font-display text-[13px] font-semibold uppercase tracking-[0.18em] text-slate-300/90">
                    {s}<span className="text-slate-500">·</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#121c33] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#121c33] to-transparent" />
        </div>
      </section>

      {/* ABOUT */}
      <Section id="about" tone="light">
        <SectionHeading title={t.aboutTitle} eyebrow={t.eyebrows.about} />
        <div className="mx-auto grid w-full max-w-6xl items-stretch gap-7 lg:grid-cols-[1.25fr_0.75fr]">
          <Reveal delay={100} className="h-full">
            <div className={`${card} relative h-full overflow-hidden p-7 sm:p-10`}>
              <span className="pointer-events-none absolute -right-4 -top-8 select-none font-display text-[9rem] font-extrabold leading-none text-slate-900/[0.05] dark:text-white/[0.06]" aria-hidden="true">”</span>
              <div className="relative text-center md:text-left">
                <p className="text-pretty text-xl font-medium leading-relaxed text-slate-800 dark:text-slate-100 sm:text-2xl sm:leading-relaxed">
                  <Rich text={t.aboutLead} />
                </p>
                <blockquote className="relative mx-auto mt-7 max-w-xl rounded-3xl border border-slate-300/70 bg-slate-900/[0.03] dark:bg-white/[0.04] px-6 py-5 dark:border-white/10 md:mx-0">
                  <span className="absolute -top-4 left-5 flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 font-display text-lg font-extrabold text-white" aria-hidden="true">”</span>
                  <p className="font-display text-base font-bold italic leading-relaxed text-slate-800 dark:text-slate-100 sm:text-lg">{t.aboutQuote}</p>
                </blockquote>
              </div>
              <div className="relative mt-8 grid gap-4 sm:grid-cols-2">
                {t.aboutBlocks.map((b, i) => {
                  const themes = [
                    { icon: 'briefcase' }, { icon: 'code' }, { icon: 'spark' }, { icon: 'heart' },
                  ][i]
                  return (
                    <div key={b.title} className="group h-full rounded-3xl border border-slate-300/60 bg-white/50 p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-900/10 dark:border-white/10 dark:bg-white/5 sm:p-6">
                      <div className="flex items-center gap-3">
                        <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-slate-900 text-white transition-transform duration-300 group-hover:scale-105 dark:bg-white/10`}>
                          <Icon name={themes.icon} size={20} />
                        </span>
                        <h3 className="font-display text-lg font-extrabold text-slate-900 dark:text-white">{b.title}</h3>
                      </div>
                      <p className={`mt-3.5 text-[15px] ${body}`}>{b.text}</p>
                    </div>
                  )
                })}
              </div>
              <div className="relative mt-8 flex flex-wrap justify-center gap-2.5 md:justify-start">
                {['MySolution', 'C# backend', 'React', 'Node.js', 'RunRise Nation', '11× Blood Donor'].map((chip) => (
                  <span key={chip} className="rounded-full border border-slate-300 bg-white/50 px-4 py-1.5 backdrop-blur-sm text-sm font-bold text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200">{chip}</span>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={220} className="h-full">
            <div className="section-deep relative h-full overflow-hidden rounded-[2rem] p-7 shadow-[0_16px_40px_rgba(2,6,23,0.3)] sm:p-8">
              <div className="hero-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
              <div className="orb -right-16 -top-16 h-48 w-48 bg-brand-600/30" aria-hidden="true" />
              <h3 className="relative flex items-center gap-3 font-display text-xl font-extrabold text-white">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/10"><Icon name="spark" size={20} /></span>
                {t.quickFacts}
              </h3>
              <dl className="relative mt-7 space-y-5">
                {t.facts.map(([k, v], i) => (
                  <div key={k} className="flex gap-4 rounded-2xl border border-white/12 bg-white/[0.06] p-4 transition-colors hover:bg-white/[0.1]">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/12 bg-white/[0.07] text-slate-200">
                      <Icon name={['briefcase', 'school', 'globe', 'heart'][i]} size={19} />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-slate-400">{k}</dt>
                      <dd className="mt-1 text-sm font-semibold leading-relaxed text-white">{v}</dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>

        {/* Currently / Now strip */}
        <Reveal delay={150} className="mx-auto mt-7 w-full max-w-6xl">
          <div className={`${card} flex flex-col items-center gap-x-8 gap-y-3 px-7 py-5 text-center sm:px-9 lg:flex-row lg:text-left`}>
            <span className="inline-flex shrink-0 items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
              <span className="ping-dot relative h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
              {t.nowTitle}
            </span>
            <ul className="grid gap-x-8 gap-y-2 text-left text-sm font-semibold text-slate-700 dark:text-slate-200 sm:grid-cols-2">
              {t.nowItems.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </Section>

      {/* JOURNEY */}
      <Section id="journey" tone="alt">
        <SectionHeading title={t.journeyTitle} subtitle={t.journeySub} eyebrow={t.eyebrows.journey} />
        <div className="relative mx-auto w-full max-w-5xl">
          <div className="timeline-line absolute bottom-2 left-[19px] top-2 w-0.5 -translate-x-1/2 rounded-full md:left-1/2" aria-hidden="true" />
          {t.journey.map(([date, title, desc], i) => {
            const left = i % 2 === 0
            return (
              <Reveal key={title} delay={i * 90} className="relative pb-8 pl-14 last:pb-0 md:pl-0">
                <span className="absolute left-[19px] top-7 z-10 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full bg-brand-600 font-display text-sm font-extrabold text-white shadow-[0_0_0_6px_rgba(108,92,231,0.15)] md:left-1/2">
                  {i + 1}
                </span>
                <div className={`${card} p-6 sm:p-7 md:w-[calc(50%-3rem)] ${left ? 'md:mr-auto' : 'md:ml-auto'}`}>
                  <span className="inline-flex rounded-full bg-slate-900 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-white dark:bg-brand-600">{date}</span>
                  <h3 className="mt-3.5 font-display text-xl font-extrabold text-slate-900 dark:text-white">{title}</h3>
                  <p className={`mt-2 ${body}`}>{desc}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </Section>

      {/* SKILLS */}
      <Section id="skills" tone="light">
        <SectionHeading title={t.skillsTitle} subtitle={t.skillsSub} eyebrow={t.eyebrows.skills} />
        <div className="grid gap-7 md:grid-cols-3">
          {t.skillGroups.map((g, i) => {
            const themes = [
              { icon: 'check' }, { icon: 'code' }, { icon: 'users' },
            ][i]
            return (
              <Reveal key={g.title} delay={i * 130} className="h-full">
                <div className={`${card} group relative h-full overflow-hidden p-7`}>
                  <div className="relative flex items-center gap-4">
                    <span className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-[1.15rem] bg-slate-900 text-white transition-transform duration-300 group-hover:scale-105 dark:bg-white/10`}>
                      <Icon name={themes.icon} size={26} />
                    </span>
                    <div>
                      <h3 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">{g.title}</h3>
                      <p className="text-sm font-bold text-slate-600 dark:text-slate-300">{g.skills.length} {lang === 'bn' ? 'টি' : g.skills.length === 1 ? 'skill' : 'skills'}</p>
                    </div>
                  </div>
                  <div className="relative mt-6 flex flex-wrap gap-2.5">
                    {g.skills.map((skill) => (
                      <span key={skill} className={`pill-glow cursor-default rounded-full border border-slate-300 bg-white/50 px-4 py-2 backdrop-blur-sm text-sm font-bold text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200`}>{skill}</span>
                    ))}
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>

        {/* Tools strip */}
        <Reveal delay={150}>
          <div className="mt-10 flex flex-col items-center gap-4 text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">{t.toolsTitle}</p>
            <ul className="flex flex-wrap justify-center gap-2.5">
              {t.tools.map((tool) => (
                <li key={tool} className="pill-glow rounded-full border border-slate-300 bg-white/50 px-4 py-2 backdrop-blur-sm text-sm font-bold text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200">{tool}</li>
              ))}
            </ul>
          </div>
        </Reveal>
      </Section>

      {/* PROJECTS */}
      <Section id="projects" tone="alt">
        <SectionHeading title={t.projectsTitle} subtitle={t.projectsSub} eyebrow={t.eyebrows.projects} />
        <div className="grid w-full gap-7 lg:grid-cols-3">
          {PROJECTS.map((project, i) => {
            const p = project[lang]
            const statusCls = ['bg-emerald-700', 'bg-brand-600', 'bg-amber-700'][i]
            return (
              <Reveal key={project.id} delay={i * 130} className="h-full">
                <article className={`${card} group flex h-full flex-col p-6 sm:p-7`}>
                  <ProjectVisual kind={project.visual} demoLabel={t.demoData} appScreensLabel={t.appScreens} appScreenAlt={t.appScreenAlt} />
                  <div className="mt-6 flex items-start justify-between gap-3">
                    <h3 className="font-display text-xl font-extrabold leading-snug text-slate-900 dark:text-white">{p.title}</h3>
                    <span className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-extrabold text-white ${statusCls}`}>{p.status}</span>
                  </div>
                  <p className="text-gradient mt-2.5 text-sm font-extrabold uppercase tracking-wide">{p.date}</p>
                  <p className={`mt-3 flex-1 ${body}`}>{p.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => <span key={tag} className="rounded-full border border-slate-300 bg-white/50 px-3 py-1 text-xs font-bold text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200">{tag}</span>)}
                  </div>
                  <button onClick={() => setOpenProject(project)}
                    className="group/btn mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-brand-600 px-6 py-3.5 font-extrabold text-white transition-all hover:bg-brand-500">
                    {t.caseStudy}
                    <svg className="transition-transform group-hover/btn:translate-x-1.5" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                  </button>
                </article>
              </Reveal>
            )
          })}
        </div>
        <Reveal delay={150}>
          <p className="mt-10 text-center">
            <a href={GITHUB} target="_blank" rel="noreferrer"
              className="group inline-flex min-h-12 items-center gap-2 rounded-full border border-slate-400/70 px-6 py-3 font-bold text-slate-800 transition-all hover:border-brand-500 hover:text-brand-700 dark:border-white/20 dark:text-slate-100 dark:hover:border-brand-300 dark:hover:text-brand-200">
              {t.moreOnGitHub}
              <svg className="transition-transform group-hover:translate-x-1" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </a>
          </p>
        </Reveal>
      </Section>

      {/* EXPERIENCE & EDUCATION */}
      <Section id="experience" tone="light">
        <SectionHeading title={t.expEduTitle} eyebrow={t.eyebrows.experience} />
        <div className="mx-auto grid max-w-6xl gap-7 lg:grid-cols-2">
          <Reveal className="h-full">
            <div className="section-deep relative h-full overflow-hidden rounded-[2rem] p-7 shadow-[0_16px_40px_rgba(2,6,23,0.3)] sm:p-9">
              <div className="hero-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
              <div className="orb -right-16 -top-16 h-52 w-52 bg-brand-600/30" aria-hidden="true" />
              <div className="relative">
                <div className="flex items-center gap-4">
                  <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[1.3rem] bg-brand-600 font-display text-2xl font-extrabold text-white">M</span>
                  <div>
                    <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-slate-400">{t.experience}</p>
                    <h3 className="mt-1 font-display text-2xl font-extrabold leading-tight text-white">{t.jobTitle}</h3>
                  </div>
                </div>
                <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-4 py-1.5 text-sm font-bold text-slate-200">
                  <span className="ping-dot relative h-2 w-2 rounded-full bg-emerald-400" />{t.jobDate}
                </span>
                <p className="mt-5 text-base leading-relaxed text-slate-200 sm:text-lg">{t.jobDesc}</p>
                <div className="mt-6 flex flex-wrap gap-2.5">
                  {(lang === 'bn' ? ['সমস্যা সমাধান', 'ট্রাবলশুটিং', 'কাস্টমার সাপোর্ট', 'ডেভেলপমেন্ট'] : ['Problem Solving', 'Troubleshooting', 'Customer Support', 'Development']).map((chip) => (
                    <span key={chip} className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 backdrop-blur-sm text-xs font-bold text-white">{chip}</span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={140} className="h-full">
            <div className={`${card} h-full p-7 sm:p-9`}>
              <h3 className="flex items-center gap-3 font-display text-2xl font-extrabold text-slate-900 dark:text-white">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-white dark:bg-white/10"><Icon name="school" size={23} /></span>
                {t.education}
              </h3>
              <div className="mt-7 space-y-5">
                {t.edu.map(([name, desc], i) => (
                  <div key={name} className="flex gap-4 rounded-3xl border border-slate-300/60 bg-white/50 p-5 transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-900/10 dark:border-white/10 dark:bg-white/5">
                    <span className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl font-display text-sm font-extrabold text-white ${i === 0 ? 'bg-brand-600' : 'bg-slate-700 dark:bg-white/10'}`}>
                      {i === 0 ? 'KIPI' : 'SSC'}
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-lg font-extrabold leading-snug text-slate-900 dark:text-white">{name}</p>
                      <p className={`mt-1.5 ${muted}`}>{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* CERTIFICATIONS */}
      <Section tone="alt">
        <SectionHeading title={t.certsTitle} eyebrow={t.eyebrows.certs} />
        <div className="mx-auto grid w-full max-w-6xl gap-6 md:grid-cols-3">
          {t.certs.map(([name, desc], i) => {
            const inProgress = /progress|চলমান/i.test(desc)
            const cred = desc.includes('Credential ID:')
            return (
              <Reveal key={name} delay={i * 120} className="h-full">
                <div className={`${card} group relative h-full overflow-hidden p-7 text-center`}>
                  <span className="relative mx-auto flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full border border-slate-300 bg-white/60 text-brand-700 transition-transform duration-300 group-hover:scale-105 dark:border-white/12 dark:bg-white/[0.06] dark:text-brand-300">
                    <Icon name="award" size={34} />
                  </span>
                  <p className="relative mt-6 font-display text-lg font-extrabold leading-snug text-slate-900 dark:text-white">{name}</p>
                  {cred ? (
                    <div className="relative mt-4 space-y-2.5">
                      <span className="inline-flex rounded-full bg-emerald-700 px-3.5 py-1 text-xs font-extrabold text-white">{desc.split('·')[0].trim()}</span>
                      <p className="break-all rounded-xl border border-dashed border-slate-300 bg-white/50 px-3 py-2 font-mono text-[11px] font-semibold text-slate-600 dark:border-white/15 dark:bg-white/5 dark:text-slate-300">{desc.split('·').slice(1).join('·').trim()}</p>
                    </div>
                  ) : (
                    <div className="relative mt-4">
                      <span className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-extrabold text-white ${inProgress ? 'bg-brand-600' : 'bg-emerald-700'}`}>
                        {inProgress ? <span className="ping-dot relative h-2 w-2 rounded-full bg-white" /> : null}{desc.split('·')[0].trim()}
                      </span>
                      {desc.includes('·') ? <p className="mx-auto mt-3 max-w-xs text-sm font-semibold leading-relaxed text-slate-600 dark:text-slate-300">{desc.split('·').slice(1).join('·').trim()}</p> : null}
                    </div>
                  )}
                </div>
              </Reveal>
            )
          })}
        </div>
      </Section>

      {/* VOLUNTEERING */}
      <Section tone="light">
        <SectionHeading title={t.volunteeringTitle} eyebrow={t.eyebrows.volunteering} />
        <div className="mx-auto grid max-w-5xl gap-7 sm:grid-cols-2">
          {t.volunteering.map(([name, desc], i) => {
            const blood = i === 1
            return (
              <Reveal key={name} delay={i * 140} className="h-full">
                <div className={`group relative h-full overflow-hidden rounded-[2rem] p-8 text-white shadow-[0_14px_36px_rgba(2,6,23,0.28)] transition-all duration-300 hover:-translate-y-1 ${blood ? 'bg-[linear-gradient(160deg,#3a1f2b,#5c2739)]' : 'bg-[linear-gradient(160deg,#111c33,#1b2a4a)]'}`}>
                  <div className="hero-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
                  <span className="pointer-events-none absolute -bottom-8 -right-3 select-none font-display text-[7.5rem] font-extrabold leading-none text-white/15" aria-hidden="true">{blood ? '11×' : 'RR'}</span>
                  <div className="relative">
                    <span className="flex h-16 w-16 items-center justify-center rounded-[1.3rem] border border-white/20 bg-white/10 transition-transform duration-300 group-hover:scale-105">
                      <Icon name={blood ? 'heart' : 'flag'} size={30} />
                    </span>
                    <p className="mt-6 font-display text-2xl font-extrabold leading-snug">{name}</p>
                    <p className="mt-2.5 whitespace-pre-line text-base font-semibold leading-relaxed text-white/85">{desc}</p>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </Section>

      {/* CONTACT */}
      <section id="contact" className="section-shell section-deep py-20 md:py-28">
        <div className="dot-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="orb -left-28 top-16 h-80 w-80 bg-brand-600/25" aria-hidden="true" />
        <div className="orb -right-28 bottom-16 h-80 w-80 bg-slate-500/20" style={{ animationDelay: '-6s' }} aria-hidden="true" />
          <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
          <SectionHeading title={t.contactTitle} subtitle={t.contactSub} eyebrow={t.eyebrows.contact} dark />
          <Reveal delay={100}>
            <ContactForm t={t} />
            <div className="mx-auto mt-10 w-full max-w-3xl">
              <div className="glass-deep flex flex-col items-center justify-center gap-3 rounded-[1.6rem] px-5 py-5 text-center sm:flex-row sm:gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-white"><Icon name="mail" size={20} /></span>
                <a href={`mailto:${EMAIL}`} className="break-all font-display text-base font-extrabold text-white transition-colors hover:text-brand-200 sm:text-lg">{EMAIL}</a>
                <button onClick={copyEmail}
                  className={`inline-flex min-h-11 shrink-0 items-center items-center gap-1.5 rounded-full px-4 py-2 text-sm font-extrabold text-white transition-all ${copied ? 'bg-emerald-700' : 'bg-brand-600 hover:bg-brand-500'}`}>
                  {copied ? <Icon name="check" size={14} /> : (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="12" height="12" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></svg>
                  )}
                  {copied ? t.copied : t.copyEmail}
                </button>
                <span className="sr-only" role="status">{copied ? t.copied : ''}</span>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
                <a href={WHATSAPP} target="_blank" rel="noreferrer" className="group rounded-[1.6rem] border border-white/12 bg-white/[0.06] p-5 text-center text-white transition-all hover:-translate-y-1 hover:border-brand-300/50 hover:bg-white/[0.1]">
                  <svg className="mx-auto transition-transform group-hover:scale-110" width="30" height="30" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.3z"/></svg>
                  <span className="mt-2.5 block font-display font-extrabold">{t.whatsapp}</span>
                </a>
                <a href={LINKEDIN} target="_blank" rel="noreferrer" className="group rounded-[1.6rem] border border-white/12 bg-white/[0.06] p-5 text-center text-white transition-all hover:-translate-y-1 hover:border-brand-300/50 hover:bg-white/[0.1]">
                  <span className="mx-auto flex h-[30px] w-[30px] items-center justify-center rounded-lg bg-white font-display text-sm font-extrabold text-slate-900 transition-transform group-hover:scale-110">in</span>
                  <span className="mt-2.5 block font-display font-extrabold">LinkedIn</span>
                </a>
                <a href={GITHUB} target="_blank" rel="noreferrer" className="group rounded-[1.6rem] border border-white/12 bg-white/[0.06] p-5 text-center text-white transition-all hover:-translate-y-1 hover:border-brand-300/50 hover:bg-white/[0.1]">
                  <svg className="mx-auto transition-transform group-hover:scale-110" width="30" height="30" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.3 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 1.11.36.31.68.92.68 1.85V21c0 .27.18.58.69.48A10 10 0 0 0 12 2z"/></svg>
                  <span className="mt-2.5 block font-display font-extrabold">GitHub</span>
                </a>
                <a href={CV} download className="group rounded-[1.6rem] bg-brand-600 p-5 text-center text-white transition-all hover:-translate-y-1 hover:bg-brand-500">
                  <svg className="mx-auto transition-transform group-hover:translate-y-0.5 group-hover:scale-110" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12M6 11l6 6 6-6M4 21h16" /></svg>
                  <span className="mt-2.5 block font-display font-extrabold">{t.downloadCv}</span>
                </a>
              </div>
              <div data-tour="social" className="rounded-[1.6rem]">
              <p className="mt-8 text-center text-xs font-extrabold uppercase tracking-[0.22em] text-slate-300">{t.followMe}</p>
              <div className="mt-3 grid grid-cols-3 gap-4">
                <a href={FACEBOOK} target="_blank" rel="noreferrer" aria-label="Facebook" className="group rounded-[1.6rem] border border-white/12 bg-white/[0.06] p-5 text-center text-white transition-all hover:-translate-y-1 hover:border-brand-300/50 hover:bg-white/[0.1]">
                  <svg className="mx-auto transition-transform group-hover:scale-110" width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21.9v-7.4h2.5l.4-2.9h-2.9V9.7c0-.8.2-1.4 1.5-1.4h1.5V5.7c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2H7.8v2.9h2.5v7.4a10 10 0 0 0 3.2 0z"/></svg>
                  <span className="mt-2.5 block font-display text-sm font-extrabold sm:text-base">Facebook</span>
                </a>
                <a href={INSTAGRAM} target="_blank" rel="noreferrer" aria-label="Instagram" className="group rounded-[1.6rem] border border-white/12 bg-white/[0.06] p-5 text-center text-white transition-all hover:-translate-y-1 hover:border-brand-300/50 hover:bg-white/[0.1]">
                  <svg className="mx-auto transition-transform group-hover:scale-110" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" stroke="none"/></svg>
                  <span className="mt-2.5 block font-display text-sm font-extrabold sm:text-base">Instagram</span>
                </a>
                <a href={THREADS} target="_blank" rel="noreferrer" aria-label="Threads" className="group rounded-[1.6rem] border border-white/12 bg-white/[0.06] p-5 text-center text-white transition-all hover:-translate-y-1 hover:border-brand-300/50 hover:bg-white/[0.1]">
                  <span className="mx-auto flex h-[30px] items-center justify-center font-display text-[26px] font-extrabold leading-none transition-transform group-hover:scale-110" aria-hidden="true">@</span>
                  <span className="mt-2.5 block font-display text-sm font-extrabold sm:text-base">Threads</span>
                </a>
              </div>
              </div>
              <p className="mt-5 text-center text-sm font-semibold text-slate-300">{t.cvUpdated}</p>
            </div>
          </Reveal>
        </div>
      </section>

      </main>

      {/* FOOTER */}
      <footer className="section-shell bg-[#070d1a] text-slate-400">
        <div className="h-px bg-white/10" aria-hidden="true" />
        <div className="dot-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="orb -left-24 top-10 h-64 w-64 bg-brand-600/20" aria-hidden="true" />
          <div className="relative mx-auto max-w-7xl px-5 pb-10 pt-14 sm:px-8">
          <div className="flex flex-col items-center text-center">
            <LogoMark size={56} />
            <p className="mt-5 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">Shabber <span className="text-gradient-animated">Mollah</span></p>
            <p className="mt-3 max-w-xl text-sm font-semibold leading-relaxed text-slate-300 sm:text-base">{t.roles.join('  ·  ')}</p>
          </div>
          <nav className="mt-9 flex flex-wrap justify-center gap-2.5" aria-label={t.quickLinks}>
            {NAV.map((k) => (
              <a key={k} href={`#${k}`} className="inline-flex min-h-11 items-center rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-sm font-bold text-slate-200 transition-all hover:-translate-y-0.5 hover:border-brand-300 hover:text-white">{t.nav[k]}</a>
            ))}
          </nav>
          <div className="mt-6 flex flex-wrap justify-center gap-x-7 gap-y-2.5 text-sm font-bold">
            <a href={LINKEDIN} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center transition-colors hover:text-white">LinkedIn</a>
            <a href={GITHUB} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center transition-colors hover:text-white">GitHub</a>
            <a href={WHATSAPP} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center transition-colors hover:text-white">{t.whatsapp}</a>
            <a href={FACEBOOK} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center transition-colors hover:text-white">Facebook</a>
            <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center transition-colors hover:text-white">Instagram</a>
            <a href={THREADS} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center transition-colors hover:text-white">Threads</a>
            <a href={`mailto:${EMAIL}`} className="inline-flex min-h-11 items-center break-all transition-colors hover:text-white">{EMAIL}</a>
          </div>
          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-center text-sm sm:flex-row sm:text-left">
            <p>{t.builtWith}</p>
            <a href="#home" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 font-extrabold text-white transition-all hover:bg-brand-500">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
              {t.backToTop}
            </a>
          </div>
        </div>
      </footer>

      {showTop && (
        <a href="#home" aria-label={t.backToTop}
          className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-[65] flex h-12 w-12 items-center justify-center rounded-full bg-brand-600 text-white shadow-[0_10px_28px_rgba(2,6,23,0.4)] transition-all hover:-translate-y-1 hover:bg-brand-500">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
        </a>
      )}

      <CaseStudyModal project={openProject} t={t} lang={lang} onClose={() => setOpenProject(null)} />
    </div>
  )
}
