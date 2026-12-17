// Shared contact-form logic used by both the Vercel serverless
// function (api/contact.js) and the local Express server (server/index.js).

const LIMITS = { name: 100, email: 254, subject: 150, message: 5000 }
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateContact(body = {}) {
  // Honeypot: real visitors never see/fill this field.
  if (typeof body.company === 'string' && body.company.trim() !== '') {
    return { ok: true, honeypot: true, data: null }
  }
  const data = {}
  const errors = {}
  for (const field of Object.keys(LIMITS)) {
    const value = typeof body[field] === 'string' ? body[field].trim() : ''
    data[field] = value
    if (!value) errors[field] = 'required'
    else if (value.length > LIMITS[field]) errors[field] = 'too_long'
  }
  if (data.name && data.name.length < 2) errors.name = 'too_short'
  if (data.subject && data.subject.length < 2) errors.subject = 'too_short'
  if (data.message && data.message.length < 5) errors.message = 'too_short'
  if (data.email && !EMAIL_RE.test(data.email)) errors.email = 'invalid_email'
  return { ok: Object.keys(errors).length === 0, errors, data }
}

export async function handleContact(body, env = process.env) {
  const { ok, errors, data, honeypot } = validateContact(body)
  if (honeypot) return { status: 200, json: { ok: true } } // silently drop bots
  if (!ok) return { status: 400, json: { ok: false, code: 'invalid', errors } }

  if (!env.RESEND_API_KEY) {
    return { status: 503, json: { ok: false, code: 'not_configured' } }
  }

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: env.RESEND_FROM || 'Portfolio Contact <onboarding@resend.dev>',
        to: ['mdshabbermollah@gmail.com'],
        reply_to: data.email,
        subject: `[Portfolio] ${data.subject}`,
        text: `Name: ${data.name}\nEmail: ${data.email}\nSubject: ${data.subject}\n\n${data.message}`,
      }),
    })
    if (!res.ok) return { status: 502, json: { ok: false, code: 'send_failed' } }
    return { status: 200, json: { ok: true } }
  } catch {
    return { status: 502, json: { ok: false, code: 'send_failed' } }
  }
}
