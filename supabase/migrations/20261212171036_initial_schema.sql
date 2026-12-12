-- Migração inicial: tabelas class_groups e students.
--
-- Traduz para PostgreSQL o diagrama ER do marco anterior (public/der.png), no recorte
-- deste marco: o estudante e a turma a que ele pertence. As demais tabelas do ER
-- (teachers, attitude_categories, terms, attitude_assessments) entram em marcos futuros,
-- em novas migrações.

-- Extensão para geração de UUIDs.
-- No PostgreSQL 13+, gen_random_uuid() já é nativo, mas a extensão fica explícita.
create extension if not exists pgcrypto;

-- Mantém updated_at correto em qualquer UPDATE futuro (o DEFAULT só vale no INSERT).
create function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- Turma. Existe como tabela porque students.class_group_id é uma FK obrigatória
-- no ER: o estudante pertence a exatamente uma turma.
create table public.class_groups (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 1 and 60),
  school_year integer not null check (school_year between 2000 and 2100),
  shift text not null check (shift in ('morning', 'afternoon', 'evening')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (name, school_year)
);

-- Estudante: entidade central do sistema.
create table public.students (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 1 and 120),
  -- Matrícula escolar: identificador natural, por isso UNIQUE.
  registration text not null unique
    check (char_length(btrim(registration)) between 1 and 30),
  -- RESTRICT: não é possível excluir uma turma que ainda tenha estudantes.
  class_group_id uuid not null references public.class_groups (id) on delete restrict,
  status text not null default 'active'
    check (status in ('active', 'inactive', 'transferred')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Listar os estudantes de uma turma e filtrar por status são as consultas frequentes.
create index idx_students_class_group on public.students (class_group_id);
create index idx_students_status on public.students (status);

create trigger class_groups_set_updated_at
  before update on public.class_groups
  for each row execute function public.set_updated_at();

create trigger students_set_updated_at
  before update on public.students
  for each row execute function public.set_updated_at();

-- Acesso pela Data API (chave pública / papel anon).
--
-- Este marco é explicitamente SEM RLS: não há políticas, e a leitura é pública
-- (dados fictícios). Só que, sem RLS, quem tem a chave pública poderia também
-- inserir, alterar e apagar linhas. Como a operação do marco é apenas de leitura,
-- os papéis da API recebem somente SELECT. O RLS definitivo vem com a autenticação (Cap. 11).
revoke all on table public.class_groups, public.students from anon, authenticated;
grant select on table public.class_groups, public.students to anon, authenticated;
