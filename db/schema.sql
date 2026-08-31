-- Tabla de Perfiles (extendiendo auth.users de Supabase)
CREATE TABLE public.perfiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  nombre TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  rol TEXT NOT NULL CHECK (rol IN ('admin', 'revisor', 'investigador')),
  activo BOOLEAN DEFAULT true,
  revisor_asignado UUID REFERENCES public.perfiles(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Tabla de Trabajos
CREATE TABLE public.trabajos (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  titulo TEXT NOT NULL,
  tipo TEXT NOT NULL CHECK (tipo IN ('tesis', 'informe_tecnico', 'paper')),
  autor_id UUID REFERENCES public.perfiles(id) NOT NULL,
  revisor_asignado UUID REFERENCES public.perfiles(id),
  estado TEXT NOT NULL DEFAULT 'recibido' CHECK (estado IN ('recibido', 'en_revision', 'observado', 'corregido', 'aprobado')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Versiones de Trabajo
CREATE TABLE public.versiones_trabajo (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  trabajo_id UUID REFERENCES public.trabajos(id) ON DELETE CASCADE,
  numero_version INTEGER NOT NULL,
  archivo_principal_url TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Tablas de Datos (Excel/CSV)
CREATE TABLE public.tablas_datos (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  trabajo_id UUID REFERENCES public.trabajos(id) ON DELETE CASCADE,
  version INTEGER NOT NULL,
  archivo_original_url TEXT NOT NULL,
  archivo_corregido_url TEXT,
  reglas_validacion JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Comentarios
CREATE TABLE public.comentarios (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  trabajo_id UUID REFERENCES public.trabajos(id) ON DELETE CASCADE,
  autor_id UUID REFERENCES public.perfiles(id) NOT NULL,
  texto TEXT NOT NULL,
  seccion TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Historial de Estados
CREATE TABLE public.historial_estados (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  trabajo_id UUID REFERENCES public.trabajos(id) ON DELETE CASCADE,
  estado_anterior TEXT,
  estado_nuevo TEXT NOT NULL,
  cambiado_por UUID REFERENCES public.perfiles(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Auditoría
CREATE TABLE public.auditoria (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  entidad_afectada TEXT NOT NULL,
  entidad_id UUID NOT NULL,
  accion TEXT NOT NULL,
  usuario_id UUID REFERENCES public.perfiles(id),
  detalles JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Función para actualizar updated_at
CREATE OR REPLACE FUNCTION update_modified_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_trabajos_modtime
BEFORE UPDATE ON public.trabajos
FOR EACH ROW EXECUTE PROCEDURE update_modified_column();
