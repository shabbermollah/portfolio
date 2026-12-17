// Local Node.js server: serves the built frontend (dist/) and the same
// /api routes that run as Vercel serverless functions in production.
// Usage: npm run build && npm start   (PORT env, default 3001)
import express from 'express'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { handleContact } from './contactLogic.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const dist = path.join(__dirname, '..', 'dist')
const app = express()

app.use(express.json({ limit: '20kb' }))

app.get('/api/health', (req, res) => {
  res.json({ ok: true, service: 'portfolio-api', runtime: 'nodejs' })
})

app.post('/api/contact', async (req, res) => {
  const { status, json } = await handleContact(req.body || {})
  res.status(status).json(json)
})

app.use(express.static(dist))
app.use((req, res) => res.sendFile(path.join(dist, 'index.html')))

const port = process.env.PORT || 3001
app.listen(port, () => console.log(`Portfolio server running at http://localhost:${port}`))
