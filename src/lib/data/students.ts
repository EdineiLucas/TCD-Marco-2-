/**
 * src/lib/data/students.ts
 *
 * Estudantes FICTÍCIOS do marco anterior (camada mock). Nenhum dado pertence a pessoa real (LGPD).
 * O array é `readonly`: mutações no domínio serão feitas por Server Actions,
 * nunca por manipulação direta deste array.
 *
 * Desde o Capítulo 9 a aplicação lê do Supabase e `src/lib/data/index.ts` não importa mais este
 * arquivo. Ele permanece como referência dos dados de demonstração: `supabase/seeds/demo.sql`
 * espelha estes registros valor a valor.
 */
import type { Student, UUID } from "@/types/domain";

/** Turmas fictícias referenciadas por `classGroupId`. */
export const CLASS_GROUP_IDS = {
  nono_A: "44dfb891-d643-43bc-a7b4-b4babf211b23",
  nono_B: "88a578ea-5573-4999-a78d-03c109183909",
  oitavo_A: "a2e4a969-0840-4e55-9f7e-3fe7a6403999",
} as const satisfies Record<string, UUID>;

export const MOCK_STUDENTS: readonly Student[] = [
  {
    id: "ba70c76e-dac5-4cd8-8a11-ed220315308f",
    name: "Ana Beatriz Souza",
    registration: "2026-0001",
    classGroupId: CLASS_GROUP_IDS.nono_A,
    status: "active",
    createdAt: "2026-02-02T11:00:00.000Z",
    updatedAt: "2026-02-02T11:00:00.000Z",
  },
  {
    id: "6c2917fe-758e-4373-bb2c-6fb50cfe89ec",
    name: "Bruno Henrique Lima",
    registration: "2026-0002",
    classGroupId: CLASS_GROUP_IDS.nono_A,
    status: "active",
    createdAt: "2026-02-02T11:05:00.000Z",
    updatedAt: "2026-02-02T11:05:00.000Z",
  },
  {
    id: "28d1f1eb-9bb6-40a9-984e-4873545ee670",
    name: "Carla Mendes Rocha",
    registration: "2026-0003",
    classGroupId: CLASS_GROUP_IDS.nono_A,
    status: "inactive",
    createdAt: "2026-02-02T11:10:00.000Z",
    updatedAt: "2026-05-14T17:30:00.000Z",
  },
  {
    id: "8dfb2426-f5d3-477d-a92c-21e5b06136d5",
    name: "Daniel Oliveira Costa",
    registration: "2026-0004",
    classGroupId: CLASS_GROUP_IDS.nono_A,
    status: "active",
    createdAt: "2026-02-02T11:15:00.000Z",
    updatedAt: "2026-02-02T11:15:00.000Z",
  },
  {
    id: "62e4d873-f95e-49a2-bd70-ef2e2a037700",
    name: "Eduarda Martins Alves",
    registration: "2026-0005",
    classGroupId: CLASS_GROUP_IDS.nono_A,
    status: "transferred",
    createdAt: "2026-02-02T11:20:00.000Z",
    updatedAt: "2026-06-30T14:00:00.000Z",
  },
  {
    id: "e02a22ea-3d27-4f26-adc6-dc21fe4884b0",
    name: "Felipe Araújo Santos",
    registration: "2026-0006",
    classGroupId: CLASS_GROUP_IDS.nono_B,
    status: "active",
    createdAt: "2026-02-02T12:00:00.000Z",
    updatedAt: "2026-02-02T12:00:00.000Z",
  },
  {
    id: "f6711837-8a9c-4b20-a49c-32f4427029f9",
    name: "Gabriela Ferreira Nunes",
    registration: "2026-0007",
    classGroupId: CLASS_GROUP_IDS.nono_B,
    status: "active",
    createdAt: "2026-02-02T12:05:00.000Z",
    updatedAt: "2026-02-02T12:05:00.000Z",
  },
  {
    id: "90c07c4c-9dfc-41e4-9aea-61c9e10bd57a",
    name: "Heitor Ribeiro Gomes",
    registration: "2026-0008",
    classGroupId: CLASS_GROUP_IDS.nono_B,
    status: "active",
    createdAt: "2026-02-02T12:10:00.000Z",
    updatedAt: "2026-03-09T13:45:00.000Z",
  },
  {
    id: "04de5335-962d-4b5b-9fa4-9a457b415fda",
    name: "Isabela Carvalho Pinto",
    registration: "2026-0009",
    classGroupId: CLASS_GROUP_IDS.nono_B,
    status: "inactive",
    createdAt: "2026-02-02T12:15:00.000Z",
    updatedAt: "2026-08-04T10:20:00.000Z",
  },
  {
    id: "877fbb14-d2ec-42cf-a299-a87273f10505",
    name: "João Pedro Barbosa",
    registration: "2026-0010",
    classGroupId: CLASS_GROUP_IDS.nono_B,
    status: "active",
    createdAt: "2026-02-02T12:20:00.000Z",
    updatedAt: "2026-02-02T12:20:00.000Z",
  },
  {
    id: "aa3239b6-d6e1-44e8-9c60-68815c095226",
    name: "Larissa Teixeira Moura",
    registration: "2026-0011",
    classGroupId: CLASS_GROUP_IDS.oitavo_A,
    status: "active",
    createdAt: "2026-02-03T11:00:00.000Z",
    updatedAt: "2026-02-03T11:00:00.000Z",
  },
  {
    id: "af1e2646-8f4b-41b1-b83b-3ff52cfb5eba",
    name: "Matheus Cardoso Dias",
    registration: "2026-0012",
    classGroupId: CLASS_GROUP_IDS.oitavo_A,
    status: "transferred",
    createdAt: "2026-02-03T11:05:00.000Z",
    updatedAt: "2026-09-12T15:10:00.000Z",
  },
  {
    id: "be5ca830-9210-4dc6-9e90-31c1607d91a4",
    name: "Natália Correia Freitas",
    registration: "2026-0013",
    classGroupId: CLASS_GROUP_IDS.oitavo_A,
    status: "active",
    createdAt: "2026-02-03T11:10:00.000Z",
    updatedAt: "2026-02-03T11:10:00.000Z",
  },
  {
    id: "e73d21ca-1bae-4169-abdb-82fa14078f66",
    name: "Otávio Moreira Batista",
    registration: "2026-0014",
    classGroupId: CLASS_GROUP_IDS.oitavo_A,
    status: "active",
    createdAt: "2026-02-03T11:15:00.000Z",
    updatedAt: "2026-04-22T18:00:00.000Z",
  },
  {
    id: "13d2d535-c5bb-4d58-ba61-bcda6bce1436",
    name: "Paula Vieira Castro",
    registration: "2026-0015",
    classGroupId: CLASS_GROUP_IDS.oitavo_A,
    status: "active",
    createdAt: "2026-02-03T11:20:00.000Z",
    updatedAt: "2026-02-03T11:20:00.000Z",
  },
];
