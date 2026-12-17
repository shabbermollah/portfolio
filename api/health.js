// Vercel serverless function (Node.js runtime): GET /api/health
export default function handler(req, res) {
  return res.status(200).json({ ok: true, service: 'portfolio-api', runtime: 'nodejs' })
}
