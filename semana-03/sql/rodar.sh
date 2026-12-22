#!/usr/bin/env bash
# Roda um arquivo .sql no banco de treino e mostra o resultado em tabela.
# Como usar:  ./rodar.sh consultas/01.sql   (de dentro de semana-03/sql)

set -euo pipefail

if [ $# -ne 1 ] || [ ! -f "$1" ]; then
  echo "Uso: ./rodar.sh caminho/do/arquivo.sql (e o arquivo precisa existir)"
  exit 1
fi
arquivo="$(realpath "$1")"
cd "$(dirname "$0")"

if [ ! -f .env ]; then
  echo "Falta o arquivo .env. Rode: cp .env.exemplo .env (e troque a senha)"
  exit 1
fi

if ! docker compose ps --status running --services 2>/dev/null | grep -q mysql; then
  echo "O banco não está rodando. Rode: docker compose up -d"
  exit 1
fi

senha="$(grep '^MYSQL_ROOT_PASSWORD=' .env | cut -d= -f2-)"
banco="$(grep '^MYSQL_DATABASE=' .env | cut -d= -f2-)"

# A senha vai por variável de ambiente, e não na linha de comando (onde apareceria no history).
docker compose exec -T -e MYSQL_PWD="$senha" mysql \
  mysql -uroot --table --default-character-set=utf8mb4 "$banco" < "$arquivo"
