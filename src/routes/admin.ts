import { Hono } from 'hono'
import { requireRol } from '../middleware/roles'
import type { Bindings, Variables } from '../index'

const admin = new Hono<{ Bindings: Bindings; Variables: Variables }>()

admin.get('/dashboard', requireRol('admin'), async (c) => {
  // Métricas agregadas
  return c.json({ message: 'Métricas del dashboard - TODO' })
})

export default admin
