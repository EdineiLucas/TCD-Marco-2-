# Sistema de Avaliação Atitudinal — Modelo de Domínio e Interface Mock

Sistema web para professores registrarem e acompanharem a **avaliação atitudinal** dos estudantes.

**Escopo da equipe:** nossa visão de avaliação atitudinal é a do **registro por aula com consolidação por etapa (bimestre)**. Em cada aula, o professor registra uma nota de 1 a 5 para o estudante em uma categoria de atitude (pontualidade, participação, respeito, colaboração, responsabilidade), com uma observação opcional. Cada registro pertence a uma etapa, o que permite calcular, nos marcos seguintes, o consolidado do estudante por bimestre.

Este marco entrega o modelo do domínio (UML e ER), os tipos TypeScript, a camada mock e a primeira tela: a listagem de estudantes em `/lab/students`.

---

## Integrantes da equipe

| Integrantes |
|---|---|
| [Lucas de Limas Santos] |
| [Edinei Lucas Silva Souza] |

## Divisão de tarefas

A equipe tem dois integrantes. O trabalho seguiu a cadeia de artefatos: primeiro o modelo, discutido em conjunto, e depois a implementação, dividida em duas frentes (**domínio e dados** / **interface e documentação**). Cada integrante revisou o que o outro produziu.

| Atividade | Integrante 1 | Integrante 2 |
|---|:---:|:---:|
| Discussão do domínio e definição das entidades e multiplicidades | ✔ | ✔ |
| **Artefato 1** — Diagrama de classes (`public/uml.png`) | ✔ (elaboração) | ✔ (revisão) |
| **Artefato 2** — Diagrama ER (`public/der.png`): tipos PostgreSQL, PK/FK, UNIQUE, CHECK, índices | ✔ | |
| **Artefato 3** — Tipos em `src/types/domain.ts` (entidades, uniões de literais, `ActionResult<T>`, type guards) | ✔ | |
| **Artefato 4** — Mock de estudantes (`src/lib/data/students.ts`) | ✔ | |
| **Artefato 5** — Consultas com latência (`src/lib/data/index.ts`) | ✔ | |
| **Artefato 6** — Componente `StudentCard` (HTML semântico, acessibilidade, estilos) | | ✔ |
| **Artefato 7** — Página `StudentsPage` (4 estados, `useEffect` com `cancelled`) | | ✔ |
| Testes manuais: `npx tsc --noEmit` e os estados de carregamento, erro, vazio e sucesso | ✔ | ✔ |
| README, justificativas e publicação no repositório | | ✔ |
| Revisão cruzada final (coerência UML → ER → tipos → mock → tela) | ✔ | ✔ |

**Resumo:**
- **[Lucas de Lima Santos]**: domínio e dados. Fez o diagrama de classes, o DER, os tipos (`domain.ts`), os dados mock e as funções de consulta.
- **[Edinei Lucas Silva Souza]**: interface e documentação. Revisou o UML e fez o `StudentCard`, a `StudentsPage`, os estilos e a acessibilidade, o README e a publicação.

---

## Como executar

Versões esperadas: **Node.js 22 LTS** (mínimo 20.9) e **npm 10**.

```bash
npm install
npm run dev
```

Abra <http://localhost:3000/lab/students>.

Verificação de tipos:

```bash
npx tsc --noEmit
```

---

## Arquivos produzidos

```
.
├── README.md                                   # Este documento
├── package.json                                # Dependências e scripts (dev, build, typecheck)
├── tsconfig.json                               # TypeScript estrito + alias @/* → src/*
├── next.config.ts                              # Configuração do Next.js
├── diagrams/
│   ├── uml.dot                                 # Fonte editável do diagrama de classes (Graphviz)
│   └── der.dot                                 # Fonte editável do diagrama ER (Graphviz)
├── public/
│   ├── uml.png                                 # Diagrama de classes exportado (4009 px de largura)
│   └── der.png                                 # Diagrama ER exportado (5188 px de largura)
└── src/
    ├── types/
    │   └── domain.ts                           # Fonte da verdade dos tipos do domínio + ActionResult<T>
    ├── lib/data/
    │   ├── students.ts                         # 15 estudantes fictícios (readonly)
    │   └── index.ts                            # listStudents / getStudent com latência de 500–1000 ms
    ├── components/students/
    │   ├── student-card.tsx                    # Componente de apresentação de um estudante
    │   └── student-card.module.css             # Estilos do card
    └── app/
        ├── layout.tsx                          # Layout raiz (lang="pt-BR")
        ├── globals.css                         # Estilos globais mínimos
        ├── page.tsx                            # Página inicial com link para a listagem
        └── lab/students/
            ├── page.tsx                        # StudentsPage: busca e exibe os estudantes
            └── page.module.css                 # Estilos da página
```

---

## Decisões de modelagem

### 1. Diagrama de classes (UML)

![Diagrama de classes](public/uml.png)

- **Estudante** é a entidade central. Tem apenas os atributos de identificação definidos pela equipe: `nome`, `matricula`, `status` e os timestamps. A **turma** do estudante é modelada como associação com `Turma`, e não como atributo de texto, para evitar duplicação e permitir listar estudantes por turma.
- **Turma** (1) — (0..*) **Estudante**: uma turma pode estar vazia no começo do ano, e um estudante tem exatamente uma turma atual.
- **AvaliacaoAtitudinal** registra o encontro entre **um professor**, **uma categoria** e **um estudante**, em **uma data** e dentro de **uma etapa**. Por isso as quatro associações são `1` do lado da entidade e `0..*` do lado da avaliação.
- A associação Estudante–Avaliação é uma **composição** (losango cheio): a avaliação não existe sem o estudante. No banco, isso vira `ON DELETE CASCADE`.
- **Etapa** (bimestre) entrou no modelo porque a visão da equipe é consolidar por etapa. Sem ela, o consolidado teria de ser calculado só por intervalo de datas, sem um nome oficial de período.
- **CategoriaAtitude** é uma entidade, e não uma enumeração, porque a escola pode criar ou renomear dimensões sem mudar o código.
- A `observacao` tem multiplicidade `[0..1]` porque nem toda nota precisa de comentário.
- O diagrama é agnóstico de tecnologia: usa tipos conceituais (Texto, Inteiro, Data, DataHora, Identificador) e não menciona PostgreSQL, Next.js ou TypeScript.

### 2. Diagrama entidade-relacionamento (ER)

![Diagrama ER](public/der.png)

- Toda tabela tem `id UUID PRIMARY KEY DEFAULT gen_random_uuid()`, porque UUID não vaza a ordem de criação e é seguro em URL. Toda tabela também tem `created_at TIMESTAMPTZ NOT NULL DEFAULT now()`. Como todas as tabelas são mutáveis, todas têm `updated_at TIMESTAMPTZ`.
- Os instantes usam **TIMESTAMPTZ** (com fuso). Datas de calendário (`assessed_on`, `starts_on`, `ends_on`) usam **DATE**, porque representam um dia e não um instante.
- A nota (`score`) é **INTEGER** com `CHECK (score BETWEEN 1 AND 5)`, e não FLOAT. Médias futuras usarão `NUMERIC(4,2)`.
- Enumerações viram `TEXT` + `CHECK`: `status` (`active`, `inactive`, `transferred`) e `shift` (`morning`, `afternoon`, `evening`).
- **UNIQUE:**
  - `students.registration`: a matrícula é o identificador natural na escola.
  - `teachers.email` e `attitude_categories.name`.
  - `(name, school_year)` em `class_groups` e em `terms`.
  - `(student_id, teacher_id, category_id, assessed_on)` em `attitude_assessments`: impede que o mesmo professor avalie a mesma categoria do mesmo estudante duas vezes no mesmo dia.
- **FKs:** `attitude_assessments.student_id` usa `ON DELETE CASCADE` (composição). As demais usam `RESTRICT`, para que excluir um professor, uma categoria, uma etapa ou uma turma não apague histórico de avaliações nem deixe estudantes órfãos.
- **Índices** nas consultas frequentes:
  - `students(class_group_id)`: listar alunos por turma.
  - `students(status)`: filtrar os ativos.
  - `attitude_assessments(student_id, term_id)`: consolidado do estudante por bimestre.
  - `attitude_assessments(teacher_id)` e `attitude_assessments(category_id)`: relatórios por professor e por categoria.

### 3. Tipos (`src/types/domain.ts`)

- Há um `type` para cada entidade do UML e cada tabela do ER: `Student`, `ClassGroup`, `Teacher`, `AttitudeCategory`, `Term` e `AttitudeAssessment`. Os campos comuns ficam em `Entity` e `MutableEntity`, combinados por interseção.
- As enumerações são uniões de literais (`StudentStatus`, `AttitudeScore`, `Shift`), nunca `enum`. As constantes `STUDENT_STATUSES` e afins usam `satisfies` para ficarem sincronizadas com os tipos.
- Os timestamps são `IsoDateTime` (string ISO 8601 com `Z`), e não `Date`, porque `Date` não serve para transporte. Datas de calendário são `IsoDate` (`"YYYY-MM-DD"`), em correspondência com `DATE` no banco.
- Campos opcionais do banco são `T | null`, como `note: string | null`, e não `undefined`, porque o banco devolve `NULL`.
- `ActionResult<T>` é uma união discriminada por `ok`, que obriga o chamador a tratar o erro antes de acessar `data`.
- O arquivo não usa `any`. Os type guards (`isStudent`, `isStudentStatus`, `isAttitudeScore`) recebem `unknown` e fazem narrowing.
- Todos os campos são `readonly`, porque mutação só acontecerá por Server Actions.

### 4. Mock de estudantes (`src/lib/data/students.ts`)

- São 15 estudantes **fictícios**, com nomes comuns e matrículas no formato `2026-0001`. Nenhum dado pertence a uma pessoa real (LGPD).
- Os dados cobrem os três status: 10 ativos, 3 inativos e 2 transferidos. Os estudantes estão distribuídos em 3 turmas.
- Todos os IDs são UUID v4 válidos, e todas as datas são ISO 8601 com `Z`. O campo `updatedAt` é posterior a `createdAt` nos estudantes cujo status mudou.
- O array é tipado como `readonly Student[]`: qualquer campo a mais ou a menos é erro de compilação.
- Este marco não tem mock de turmas, professores, categorias, etapas ou avaliações. Esses tipos existem, mas seus dados entram nos próximos marcos, quando houver telas que os consumam.

### 5. Consultas (`src/lib/data/index.ts`)

- `listStudents(): Promise<Student[]>` e `getStudent(id): Promise<Student | null>` são `async` e têm um atraso aleatório entre **500 e 1000 ms**. Esse atraso faz o estado de carregamento aparecer na tela.
- `listStudents` sempre retorna uma cópia (`[...MOCK_STUDENTS]`). `getStudent` retorna uma cópia do objeto, ou `null` quando não encontra o estudante.
- `listStudents` valida os dados com `isStudent`. Se um campo for removido do mock, a página mostra o **estado de erro** em vez de exibir `undefined`.
- As assinaturas são as mesmas que as funções terão com o Supabase (Cap. 9).

### 6. Componente `StudentCard`

- É um componente só de apresentação: recebe `student` via `StudentCardProps` e não usa `useState`, `useEffect` nem busca dados.
- Usa HTML semântico: `<article>` como raiz, `<header>` com `<h2>` e `<dl>`/`<dt>`/`<dd>` para os dados.
- Acessibilidade:
  - `aria-label` no `<article>`.
  - O avatar de iniciais e o indicador colorido de status têm `role="img"` e `aria-label`.
  - O status também aparece em texto (Ativo, Inativo, Transferido), para não depender só da cor.
- Extras como turma, média e ação de seleção vêm por **props opcionais**. O botão só é renderizado quando o pai fornece `onSelect`.

### 7. Página `StudentsPage` (`/lab/students`)

- O estado é uma única união discriminada: `loading | error | success`. O estado **vazio não é armazenado**: ele é derivado de `students.length === 0` na renderização, o que evita estado derivado.
- Os quatro estados:
  - **Carregamento:** `role="status"`.
  - **Erro:** `role="alert"`.
  - **Vazio:** `role="status"`.
  - **Sucesso:** lista de `StudentCard`.
- O `useEffect` usa a flag `cancelled` no cleanup, para não chamar `setState` depois que o componente desmonta.
- A lista usa `key={student.id}`, nunca o índice.

---

## Como verificar os quatro estados

| Estado | Como forçar |
|---|---|
| Carregamento | Aparece por 0,5–1 s ao abrir `/lab/students`. |
| Sucesso | Estado normal, com os 15 cards. |
| Vazio | Em `students.ts`, troque o conteúdo do array por `[]`. A tela mostra "Nenhum estudante cadastrado." |
| Erro | Remova um campo (ex.: `registration`) de um estudante. O `tsc` acusa o erro e, em tempo de execução, a página mostra "Não foi possível carregar os estudantes…". |

---

## Observações e limitações

- **Coberto neste marco:** UML, ER, tipos, mock de estudantes, consultas mock e listagem de estudantes.
- **Fica para as próximas etapas:**
  - Criação das tabelas no PostgreSQL/Supabase (Cap. 8–9).
  - Mocks e telas de turmas, professores, categorias e avaliações.
  - Cálculo do consolidado por etapa.
  - Autenticação e RLS (Cap. 10–11).
  - Server Actions (Cap. 14), quando `ActionResult<T>` passará a ser usado.
- A página usa `"use client"` + `useEffect` como solução temporária. No Cap. 6, ela será convertida em Server Component.
- Os diagramas foram feitos em Graphviz. As fontes editáveis estão em `diagrams/`, e para regerar os PNGs basta rodar `dot -Tpng -Gdpi=200 diagrams/uml.dot -o public/uml.png`.
- O sistema ainda não tem persistência: recarregar a página sempre mostra os mesmos dados fictícios.
