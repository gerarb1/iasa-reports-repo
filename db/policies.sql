-- Habilitar Row Level Security en todas las tablas
ALTER TABLE public.perfiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.trabajos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.versiones_trabajo ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tablas_datos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.comentarios ENABLE ROW LEVEL SECURITY;

-- Políticas para Perfiles
-- Admin: puede ver y modificar todos los perfiles
CREATE POLICY "Admins pueden ver todo" ON public.perfiles
  FOR SELECT USING (auth.uid() IN (SELECT id FROM public.perfiles WHERE rol = 'admin'));

CREATE POLICY "Admins pueden editar todo" ON public.perfiles
  FOR ALL USING (auth.uid() IN (SELECT id FROM public.perfiles WHERE rol = 'admin'));

-- Todos pueden ver su propio perfil
CREATE POLICY "Usuarios pueden ver su propio perfil" ON public.perfiles
  FOR SELECT USING (auth.uid() = id);

-- Políticas para Trabajos
-- Admin ve todo
CREATE POLICY "Admins ven todos los trabajos" ON public.trabajos
  FOR SELECT USING (auth.uid() IN (SELECT id FROM public.perfiles WHERE rol = 'admin'));

-- Investigador ve sus propios trabajos
CREATE POLICY "Investigador ve sus trabajos" ON public.trabajos
  FOR SELECT USING (auth.uid() = autor_id);

-- Revisor ve trabajos asignados
CREATE POLICY "Revisor ve trabajos asignados" ON public.trabajos
  FOR SELECT USING (auth.uid() = revisor_asignado);

-- (Se debe hacer lo mismo para INSERT, UPDATE según corresponda la lógica)

-- Políticas para Versiones, Tablas, Comentarios
-- (La lógica sigue el mismo patrón: si tienes acceso al trabajo_id, tienes acceso a sus dependencias)
