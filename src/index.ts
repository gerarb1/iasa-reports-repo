import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { authMiddleware } from './middleware/auth'
import usuarios from './routes/usuarios'
import trabajos from './routes/trabajos'
import notificaciones from './routes/notificaciones'
import admin from './routes/admin'

export type Bindings = {
  SUPABASE_URL: string
  SUPABASE_SERVICE_ROLE_KEY: string
  TRABAJOS_BUCKET: R2Bucket
  R2_ACCOUNT_ID: string
  R2_ACCESS_KEY_ID: string
  R2_SECRET_ACCESS_KEY: string
  R2_BUCKET_NAME: string
}

export type Variables = {
  usuario: { id: string; rol: 'admin' | 'revisor' | 'investigador' }
}

const app = new Hono<{ Bindings: Bindings; Variables: Variables }>()

app.use('*', cors({
  origin: ['https://tu-frontend.pages.dev', 'http://localhost:4321'],
  credentials: true,
}))
app.use('/api/*', authMiddleware)

app.route('/api/usuarios', usuarios)
app.route('/api/trabajos', trabajos)
app.route('/api/notificaciones', notificaciones)
app.route('/api/admin', admin)

app.get('/health', (c) => c.json({ ok: true }))

export default app
