import { handleContact } from '../server/contactLogic.js'

// Vercel serverless function (Node.js runtime): POST /api/contact
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, code: 'method_not_allowed' })
  }
  let body = req.body
  if (typeof body === 'string') {
    try { body = JSON.parse(body) } catch { body = {} }
  }
  const { status, json } = await handleContact(body || {})
  return res.status(status).json(json)
}
