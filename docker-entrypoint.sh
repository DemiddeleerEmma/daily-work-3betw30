#!/bin/sh
set -e

# Applique les migrations Drizzle (avec retries tant que Postgres n'est pas prêt), puis lance Next.js
node ./scripts/migrate.mjs

exec node server.js
