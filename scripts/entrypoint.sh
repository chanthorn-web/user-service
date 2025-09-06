#!/usr/bin/env sh
set -e

# wait for db
echo "Waiting for database..."
RETRIES=30
until node -e "const { Client } = require('pg'); const c=new Client({ connectionString: process.env.DATABASE_URL }); c.connect().then(()=>c.end()).catch(()=>process.exit(1))" >/dev/null 2>&1
do
  sleep 1
  RETRIES=$((RETRIES - 1))
  if [ "$RETRIES" -le 0 ]; then
    echo 'DB not reachable'; exit 1
  fi
done

# run migrations
npm run migrate

# start app
node src/server.js
