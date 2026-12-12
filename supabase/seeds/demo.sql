-- Seed de demonstração.
--
-- Dados FICTÍCIOS: nenhum pertence a pessoa real (LGPD). Espelha, valor a valor,
-- o mock de src/lib/data/students.ts (mesmos ids, nomes, matrículas, status e datas).
--
-- NÃO é migração: é dado de demonstração. O `supabase db reset` executa este arquivo
-- depois das migrações. O `supabase db push` NÃO o executa; para popular o projeto
-- remoto, rode este arquivo no SQL Editor do Supabase.
--
-- Idempotente: pode ser executado mais de uma vez sem duplicar nem falhar.

insert into public.class_groups (id, name, school_year, shift, created_at, updated_at)
values
  ('44dfb891-d643-43bc-a7b4-b4babf211b23', '9º Ano A', 2026, 'morning', '2026-01-26T12:00:00.000Z', '2026-01-26T12:00:00.000Z'),
  ('88a578ea-5573-4999-a78d-03c109183909', '9º Ano B', 2026, 'afternoon', '2026-01-26T12:00:00.000Z', '2026-01-26T12:00:00.000Z'),
  ('a2e4a969-0840-4e55-9f7e-3fe7a6403999', '8º Ano A', 2026, 'morning', '2026-01-26T12:00:00.000Z', '2026-01-26T12:00:00.000Z')
on conflict (id) do nothing;

insert into public.students (id, name, registration, class_group_id, status, created_at, updated_at)
values
  ('ba70c76e-dac5-4cd8-8a11-ed220315308f', 'Ana Beatriz Souza', '2026-0001', '44dfb891-d643-43bc-a7b4-b4babf211b23', 'active', '2026-02-02T11:00:00.000Z', '2026-02-02T11:00:00.000Z'),
  ('6c2917fe-758e-4373-bb2c-6fb50cfe89ec', 'Bruno Henrique Lima', '2026-0002', '44dfb891-d643-43bc-a7b4-b4babf211b23', 'active', '2026-02-02T11:05:00.000Z', '2026-02-02T11:05:00.000Z'),
  ('28d1f1eb-9bb6-40a9-984e-4873545ee670', 'Carla Mendes Rocha', '2026-0003', '44dfb891-d643-43bc-a7b4-b4babf211b23', 'inactive', '2026-02-02T11:10:00.000Z', '2026-05-14T17:30:00.000Z'),
  ('8dfb2426-f5d3-477d-a92c-21e5b06136d5', 'Daniel Oliveira Costa', '2026-0004', '44dfb891-d643-43bc-a7b4-b4babf211b23', 'active', '2026-02-02T11:15:00.000Z', '2026-02-02T11:15:00.000Z'),
  ('62e4d873-f95e-49a2-bd70-ef2e2a037700', 'Eduarda Martins Alves', '2026-0005', '44dfb891-d643-43bc-a7b4-b4babf211b23', 'transferred', '2026-02-02T11:20:00.000Z', '2026-06-30T14:00:00.000Z'),
  ('e02a22ea-3d27-4f26-adc6-dc21fe4884b0', 'Felipe Araújo Santos', '2026-0006', '88a578ea-5573-4999-a78d-03c109183909', 'active', '2026-02-02T12:00:00.000Z', '2026-02-02T12:00:00.000Z'),
  ('f6711837-8a9c-4b20-a49c-32f4427029f9', 'Gabriela Ferreira Nunes', '2026-0007', '88a578ea-5573-4999-a78d-03c109183909', 'active', '2026-02-02T12:05:00.000Z', '2026-02-02T12:05:00.000Z'),
  ('90c07c4c-9dfc-41e4-9aea-61c9e10bd57a', 'Heitor Ribeiro Gomes', '2026-0008', '88a578ea-5573-4999-a78d-03c109183909', 'active', '2026-02-02T12:10:00.000Z', '2026-03-09T13:45:00.000Z'),
  ('04de5335-962d-4b5b-9fa4-9a457b415fda', 'Isabela Carvalho Pinto', '2026-0009', '88a578ea-5573-4999-a78d-03c109183909', 'inactive', '2026-02-02T12:15:00.000Z', '2026-08-04T10:20:00.000Z'),
  ('877fbb14-d2ec-42cf-a299-a87273f10505', 'João Pedro Barbosa', '2026-0010', '88a578ea-5573-4999-a78d-03c109183909', 'active', '2026-02-02T12:20:00.000Z', '2026-02-02T12:20:00.000Z'),
  ('aa3239b6-d6e1-44e8-9c60-68815c095226', 'Larissa Teixeira Moura', '2026-0011', 'a2e4a969-0840-4e55-9f7e-3fe7a6403999', 'active', '2026-02-03T11:00:00.000Z', '2026-02-03T11:00:00.000Z'),
  ('af1e2646-8f4b-41b1-b83b-3ff52cfb5eba', 'Matheus Cardoso Dias', '2026-0012', 'a2e4a969-0840-4e55-9f7e-3fe7a6403999', 'transferred', '2026-02-03T11:05:00.000Z', '2026-09-12T15:10:00.000Z'),
  ('be5ca830-9210-4dc6-9e90-31c1607d91a4', 'Natália Correia Freitas', '2026-0013', 'a2e4a969-0840-4e55-9f7e-3fe7a6403999', 'active', '2026-02-03T11:10:00.000Z', '2026-02-03T11:10:00.000Z'),
  ('e73d21ca-1bae-4169-abdb-82fa14078f66', 'Otávio Moreira Batista', '2026-0014', 'a2e4a969-0840-4e55-9f7e-3fe7a6403999', 'active', '2026-02-03T11:15:00.000Z', '2026-04-22T18:00:00.000Z'),
  ('13d2d535-c5bb-4d58-ba61-bcda6bce1436', 'Paula Vieira Castro', '2026-0015', 'a2e4a969-0840-4e55-9f7e-3fe7a6403999', 'active', '2026-02-03T11:20:00.000Z', '2026-02-03T11:20:00.000Z')
on conflict (id) do nothing;
