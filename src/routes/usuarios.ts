import { Hono } from 'hono'
import { requireRol } from '../middleware/roles'
import type { Bindings, Variables } from '../index'
import { getSupabase } from '../lib/supabase'

const usuarios = new Hono<{ Bindings: Bindings; Variables: Variables }>()

usuarios.get('/', requireRol('admin'), async (c) => {
  const supabase = getSupabase(c.env)
  const { data, error } = await supabase.from('perfiles').select('*')
  if (error) return c.json({ error: error.message }, 500)
  return c.json(data)
})

usuarios.post('/', requireRol('admin'), async (c) => {
  // Lógica para crear un usuario y su perfil
  return c.json({ message: 'Crear usuario - TODO' })
})

usuarios.patch('/:id', requireRol('admin'), async (c) => {
  // Lógica para editar un usuario (rol, activo, revisor_asignado)
  return c.json({ message: 'Editar usuario - TODO' })
})

export default usuarios
