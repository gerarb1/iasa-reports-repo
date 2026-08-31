import { Hono } from 'hono'
import { requireRol } from '../middleware/roles'
import type { Bindings, Variables } from '../index'

// Esta ruta puede ser montada en trabajos.ts o index.ts
const tablasDatos = new Hono<{ Bindings: Bindings; Variables: Variables }>()

tablasDatos.get('/', requireRol('revisor'), async (c) => {
  return c.json({ message: 'Leer tabla de datos - TODO' })
})

tablasDatos.put('/', requireRol('revisor'), async (c) => {
  return c.json({ message: 'Editar tabla de datos - TODO' })
})

export default tablasDatos
