import { Hono } from 'hono'
import { requireRol } from '../middleware/roles'
import type { Bindings, Variables } from '../index'

const trabajos = new Hono<{ Bindings: Bindings; Variables: Variables }>()

trabajos.get('/', async (c) => {
  // Lista trabajos (filtrado por rol vía RLS o en query)
  return c.json({ message: 'Listar trabajos - TODO' })
})

trabajos.post('/', requireRol('investigador'), async (c) => {
  // Crea un trabajo
  return c.json({ message: 'Crear trabajo - TODO' })
})

trabajos.get('/:id', async (c) => {
  // Detalle + versiones + comentarios
  return c.json({ message: 'Detalle del trabajo - TODO' })
})

trabajos.patch('/:id/estado', requireRol('revisor', 'admin'), async (c) => {
  // Cambia estado, genera notificación
  return c.json({ message: 'Cambiar estado - TODO' })
})

trabajos.post('/:id/versiones', requireRol('investigador'), async (c) => {
  // Registra nueva versión
  return c.json({ message: 'Nueva versión - TODO' })
})

// Sub-rutas de comentarios en un trabajo
trabajos.get('/:id/comentarios', async (c) => {
  return c.json({ message: 'Listar comentarios del trabajo - TODO' })
})

trabajos.post('/:id/comentarios', requireRol('revisor', 'investigador'), async (c) => {
  return c.json({ message: 'Nuevo comentario - TODO' })
})

// Sub-ruta tabla-datos
trabajos.get('/:id/tabla-datos', requireRol('revisor'), async (c) => {
  return c.json({ message: 'Leer tabla de datos - TODO' })
})

trabajos.put('/:id/tabla-datos', requireRol('revisor'), async (c) => {
  return c.json({ message: 'Editar tabla de datos - TODO' })
})

export default trabajos
