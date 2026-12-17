# Shabber Mollah — Portfolio

Personal portfolio website of **Shabber Mollah** — Software Support Intern at
MySolution and Computer Science and Technology (CST) student at Kishoreganj
Govt. Polytechnic Institute (KIPI).

## Live

https://shabbermollah.vercel.app/

## Tech

- [Vite](https://vite.dev/) + [React](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/) v4
- [Node.js](https://nodejs.org/) backend for the contact form
  (Vercel serverless functions in production, Express locally)
- Deployed on [Vercel](https://vercel.com/)

## Features

- English / Bangla (বাংলা) language toggle — full-site translation,
  remembered between visits
- Dark / light mode toggle, remembered between visits
- Downloadable 1-page CV (PDF)
- Project case studies (problem → what I built → features) in a modal
- Journey timeline and quick-facts card
- Contact form backed by a Node.js API, with an honest WhatsApp fallback
  when email sending is not configured
- Copy-email button, WhatsApp / LinkedIn / GitHub links
- Open Graph / Twitter share preview image

## Sections

Hero, About (with Quick Facts), Journey, Skills, Projects,
Experience & Education, Certifications & Courses, Volunteering, Contact.

## Projects featured

- **Bhai Bon Electronics And Furniture** — Offline Shop Management App
  (Nov 2026 – Present)
- **StudyFlow** — React Homepage (Nov 2026 – Present, in progress)
- **Cool Care Khata** — job-tracking app for a repair shop (in planning)

## Node.js backend / API

| Route | Method | What it does |
| --- | --- | --- |
| `/api/health` | GET | Health check: `{ ok: true, service: "portfolio-api", runtime: "nodejs" }` |
| `/api/contact` | POST | Validates `{ name, email, subject, message }` (all required, length limits, honeypot field) and emails the message via [Resend](https://resend.com/) |

- Production (Vercel): `api/contact.js` and `api/health.js` run as Node.js
  serverless functions.
- Local: `server/index.js` is an Express server that serves the built
  frontend (`dist/`) plus the same API routes. Both share the validation /
  sending logic in `server/contactLogic.js`.

### Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | For email sending | Resend API key. Without it, `/api/contact` returns `503 { ok: false, code: "not_configured" }` and the form offers a prefilled WhatsApp message instead — it never claims an email was sent. |
| `RESEND_FROM` | No | Sender address. Defaults to `Portfolio Contact <onboarding@resend.dev>`. |
| `PORT` | No | Local Express server port (default `3001`). |

Messages are delivered to mdshabbermollah@gmail.com with the visitor's
address as `reply_to`.

## Run locally

Frontend only (Vite dev server; `/api` is proxied to port 3001):

```bash
npm install
npm run dev
```

Full Node.js app (frontend + API on one port):

```bash
npm install
npm run build
npm start        # http://localhost:3001
```

## Contact

- LinkedIn: https://www.linkedin.com/in/shabbermollah
- GitHub: https://github.com/shabbermollah
- Email: mdshabbermollah@gmail.com
- WhatsApp: https://wa.me/8801911804784
