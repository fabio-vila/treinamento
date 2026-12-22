-- Dados de treino (todos inventados).
-- Rode DEPOIS de criar as 3 tabelas:  ./rodar.sh dados.sql
-- Se der erro aqui, a sua tabela está diferente do que foi pedido. Leia o erro e ajuste o CREATE TABLE.

INSERT INTO clientes (id, nome, cidade, email) VALUES
  (1, 'Mariana Duarte',  'Natal',        'mariana@exemplo.com'),
  (2, 'Paulo Henrique',  'Mossoró',      'paulo@exemplo.com'),
  (3, 'Marcos Vieira',   'Natal',        NULL),
  (4, 'Luciana Ramos',   'Parnamirim',   'luciana@exemplo.com'),
  (5, 'Roberto Farias',  'Natal',        'roberto@exemplo.com'),
  (6, 'Tatiane Melo',    'Caicó',        'tatiane@exemplo.com');

INSERT INTO produtos (id, nome, categoria, preco) VALUES
  (1, 'Teclado',            'Periféricos', 89.90),
  (2, 'Mouse sem fio',      'Periféricos', 59.90),
  (3, 'Monitor 24"',        'Monitores',   799.00),
  (4, 'Cadeira de escritório', 'Móveis',   650.00),
  (5, 'Headset',            'Periféricos', 149.90),
  (6, 'Suporte de notebook','Acessórios',  45.00);

INSERT INTO pedidos (id, cliente_id, produto_id, quantidade, data_pedido, status) VALUES
  (1,  1, 3, 2, '2026-11-03', 'entregue'),
  (2,  1, 1, 2, '2026-11-03', 'entregue'),
  (3,  2, 4, 1, '2026-11-10', 'entregue'),
  (4,  3, 2, 3, '2026-11-15', 'entregue'),
  (5,  4, 5, 1, '2026-11-22', 'enviado'),
  (6,  2, 6, 4, '2026-12-01', 'enviado'),
  (7,  5, 3, 1, '2026-12-02', 'pendente'),
  (8,  1, 5, 1, '2026-12-05', 'pendente'),
  (9,  4, 1, 1, '2026-12-08', 'pendente'),
  (10, 3, 4, 2, '2026-12-09', 'cancelado');
