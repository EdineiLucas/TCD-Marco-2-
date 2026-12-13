# Sistema de Avaliação Atitudinal

Sistema web para **avaliação atitudinal** dos estudantes do Ensino Básico.


🔗 **URL pública:** `COLE-AQUI-A-URL-DA-VERCEL` _(ex.: `https://avaliacao-atitudinal.vercel.app`)_

---

## Integrantes da equipe

| Integrantes |
|---|
| Lucas de Lima Santos |
| Edinei Lucas Silva Souza |

## Divisão de tarefas

A equipe tem dois integrantes. O trabalho seguiu a cadeia de artefatos: primeiro o modelo, discutido em conjunto, e depois a implementação, dividida em duas frentes (**domínio e dados** / **interface e documentação**). Cada integrante revisou o que o outro produziu.

| Atividade | Lucas | Edinei |
|---|:---:|:---:|
| Discussão do domínio, entidades e multiplicidades | ✔ | ✔ |
| Diagrama de classes (`public/uml.png`) | ✔ (elaboração) | ✔ (revisão) |
| Diagrama ER (`public/der.png`) | ✔ | |
| Tipos do domínio (`src/types/domain.ts`) | ✔ | |
| Migração e seed do banco (`supabase/`) | ✔ | |
| Camada de dados com Supabase (`src/lib/supabase`, `src/lib/data`) | ✔ | |
| Rotas, layouts, `loading.tsx`, `error.tsx`, `not-found.tsx` | | ✔ |
| Componentes de interface, design tokens e tema claro/escuro | | ✔ |
| Deploy na Vercel, README e publicação no repositório | | ✔ |
| Testes manuais e revisão cruzada final | ✔ | ✔ |

---

## Stack

| Tecnologia | Versão usada |
|---|---|
| Node.js | 20.9 ou superior (recomendado: versão LTS atual) |
| Next.js (App Router, Turbopack) | 16.5 |
| React | 19 |
| TypeScript | 5.9 (modo `strict`) |
| Tailwind CSS | 4.3 |
| Supabase (PostgreSQL 17, `@supabase/supabase-js` + `@supabase/ssr`) | CLI 3.6 |
| Hospedagem | Vercel |

Bibliotecas de interface: `class-variance-authority` (variantes), `clsx` + `tailwind-merge` (utilitário `cn()`).

---

## Pré-requisitos

- **Node.js** (veja a tabela acima) e **npm 10+**.
- **Docker** em execução, para subir o Supabase local (`npx supabase start`).
- Conta no **Supabase** (projeto remoto) e conta na **Vercel** (deploy), ambas gratuitas.
- Repositório no **GitHub**.

---

## Como executar localmente

```bash
npm install
cp .env.example .env.local      # no PowerShell: Copy-Item .env.example .env.local
npx supabase start              # sobe o Postgres e a API local (Docker)
npx supabase db reset           # aplica as migrações e o seed (dados fictícios)
npm run dev
```

1. Rode `npx supabase status` e copie a **Project URL** e a chave **Publishable** para o `.env.local`:

   ```
   NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:54321
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
   ```

2. Abra <http://localhost:3000>. A raiz redireciona para `/students`.
3. O Studio local (tabelas e SQL) fica em <http://127.0.0.1:54323>.

---

## Deploy (Supabase remoto + Vercel)

### 1. Banco remoto

1. Crie um projeto no Supabase.
2. Vincule e aplique as migrações:

   ```bash
   npx supabase login
   npx supabase link --project-ref <ref-do-projeto>
   npx supabase db push --remote
   ```

3. Popule os dados de demonstração: o `db push` **não** aplica o seed. Abra o **SQL Editor** do projeto remoto, cole o conteúdo de `supabase/seeds/demo.sql` e execute. O seed é idempotente (pode ser executado mais de uma vez).

### 2. Vercel

1. Em **Add New… → Project**, importe o repositório do GitHub. A Vercel detecta o Next.js e configura o build sozinha.
2. Em **Settings → Environment Variables**, cadastre para **Production, Preview e Development**:

   | Variável | Valor (Supabase remoto) |
   |---|---|
   | `NEXT_PUBLIC_SUPABASE_URL` | *Project Settings → API → Project URL* |
   | `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | *Project Settings → API Keys → Publishable key* |

3. Faça o deploy. A cada `push` na `main` a Vercel publica uma nova versão; cada pull request gera um *preview deployment* com URL própria.
4. Verifique na URL pública a listagem (`/students`) e o detalhe de um estudante.

Se as variáveis forem alteradas depois do deploy, é preciso fazer um novo deploy (*Redeploy*) para que passem a valer.

---

## Estrutura do repositório

```
.
├── README.md
├── .env.example                      # Modelo das variáveis de ambiente (sem segredos)
├── package.json
├── postcss.config.mjs                # Plugin do Tailwind 4
├── tsconfig.json                     # TypeScript estrito + alias @/* → src/*
├── next.config.ts
├── diagrams/
│   ├── uml.dot                       # Fonte do diagrama de classes (Graphviz)
│   └── der.dot                       # Fonte do diagrama ER (Graphviz)
├── public/
│   ├── uml.png                       # Diagrama de classes
│   └── der.png                       # Diagrama ER
├── supabase/
│   ├── config.jsonc                  # Configuração do Supabase local
│   ├── migrations/
│   │   └── 20261212171036_initial_schema.sql   # class_groups e students
│   └── seeds/
│       └── demo.sql                  # 3 turmas e 15 estudantes fictícios
└── src/
    ├── app/
    │   ├── layout.tsx                # Layout raiz: script anti-FOUC + ThemeProvider
    │   ├── globals.css               # Design tokens (@theme inline) e temas claro/escuro
    │   ├── page.tsx                  # Redireciona para /students
    │   ├── not-found.tsx             # 404 global
    │   └── students/
    │       ├── layout.tsx            # Cabeçalho compartilhado + ThemeToggle
    │       ├── page.tsx              # Listagem (Server Component)
    │       ├── loading.tsx           # Estado de carregamento
    │       ├── error.tsx             # Estado de erro (Client Component)
    │       └── [studentId]/
    │           ├── layout.tsx        # Link de volta à listagem
    │           └── page.tsx          # Detalhe (Server Component)
    ├── components/
    │   ├── ui/                       # Button e TextField (variantes com CVA)
    │   ├── theme/theme-toggle.tsx    # Alternância claro / escuro / sistema
    │   └── students/                 # StudentCard (servidor) e StudentList (busca, cliente)
    ├── lib/
    │   ├── data/index.ts             # listStudents / getStudent (consultas ao Supabase)
    │   ├── data/students.ts          # Mock original, mantido apenas como referência do seed
    │   ├── supabase/                 # env.ts, client.ts (navegador), server.ts (servidor)
    │   ├── students/format.ts        # Rótulos de status e formatação de datas
    │   ├── theme/theme-provider.tsx  # ThemeProvider e useTheme
    │   └── utils/cn.ts               # clsx + tailwind-merge
    └── types/
        ├── domain.ts                 # Tipos do domínio (fonte da verdade da aplicação)
        └── database.types.ts         # Tipos gerados pelo Supabase CLI
```

---

## Decisões de modelagem

### Diagrama de classes (UML)

![Diagrama de classes](public/uml.png)

- **Estudante** é a entidade central. A **turma** é uma associação com `Turma`, e não um atributo de texto, para evitar duplicação e permitir listar estudantes por turma.
- **Turma** (1) — (0..*) **Estudante**: uma turma pode começar vazia, e cada estudante tem exatamente uma turma atual.
- **AvaliacaoAtitudinal** registra o encontro entre **um professor**, **uma categoria** e **um estudante**, em **uma data** e dentro de **uma etapa**.
- A associação Estudante–Avaliação é uma **composição**: a avaliação não existe sem o estudante (`ON DELETE CASCADE` no banco).
- **Etapa** (bimestre) está no modelo porque a visão da equipe é consolidar por etapa.
- **CategoriaAtitude** é entidade, e não enumeração, para a escola poder criar ou renomear dimensões sem alterar o código.
- O diagrama é agnóstico de tecnologia (tipos conceituais, sem menção a PostgreSQL ou TypeScript).

### Diagrama entidade-relacionamento (ER)

![Diagrama ER](public/der.png)

- Toda tabela tem `id UUID PRIMARY KEY DEFAULT gen_random_uuid()`, `created_at` e `updated_at` (`TIMESTAMPTZ`). UUID não vaza a ordem de criação e é seguro em URL.
- Instantes usam `TIMESTAMPTZ`; datas de calendário usam `DATE`.
- Enumerações viram `TEXT` + `CHECK` (por exemplo, `status` em `active | inactive | transferred`).
- **UNIQUE:** `students.registration` (matrícula) e `(name, school_year)` nas turmas, entre outros.
- **FKs:** `RESTRICT` por padrão, para não apagar histórico nem deixar estudantes órfãos; `CASCADE` apenas na composição avaliação → estudante.
- **Índices** nas consultas frequentes: `students(class_group_id)` e `students(status)`.

### Banco implementado neste marco

A migração `20261212171036_initial_schema.sql` cria as tabelas `class_groups` e `students`, com `CHECK`s, `UNIQUE`s, chaves estrangeiras, índices e um *trigger* que mantém `updated_at` atualizado. As demais tabelas do ER entram junto com as telas que as utilizam. O seed insere 3 turmas e 15 estudantes fictícios (11 ativos, 2 inativos e 2 transferidos).

### Tipos

`src/types/domain.ts` é a fonte da verdade dos tipos da aplicação (camelCase, uniões de literais em vez de `enum`, timestamps em ISO 8601 com `Z`). `src/types/database.types.ts` é gerado pelo Supabase CLI. A camada de dados converte um no outro em `src/lib/data/index.ts`, validando o `status` com um *type guard*.

### Leitura de dados e renderização

- As páginas `/students` e `/students/[studentId]` são **Server Components assíncronos**: buscam os dados no servidor e enviam HTML pronto. Não há `useEffect` nem estado de carregamento manual.
- `loading.tsx` aparece enquanto a consulta não termina; `error.tsx` aparece se ela falhar (com botão "Tentar novamente"); `not-found.tsx` cobre ids inexistentes ou mal formados.
- Como o cliente Supabase do servidor lê cookies, as rotas são dinâmicas (renderizadas a cada requisição) e o build não precisa das variáveis de ambiente.
- Só o que é interativo é Client Component: a busca (`StudentList`), o `TextField`, o `ThemeToggle` e o `error.tsx`.

---

## Decisões de design

### Tema claro/escuro

O tema alternável:

- O atributo `data-theme` no `<html>` seleciona o conjunto de variáveis; o padrão é seguir o sistema (`prefers-color-scheme`).
- `ThemeProvider` e `useTheme` guardam a escolha em `localStorage`; o `ThemeToggle` alterna entre **Claro → Escuro → Sistema**, com `aria-label` descrevendo o estado atual.

### Acessibilidade

- **Foco visível** global (`:focus-visible`, contorno de 3 px com cor de token) em links, botões e campos, nos dois temas.
- Link "Pular para o conteúdo", HTML semântico (`header`, `main`, `article`, `dl`) e papéis `status`/`alert` nos estados de carregamento, busca e erro.