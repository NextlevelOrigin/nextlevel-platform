#!/usr/bin/env bash

fuser -k 3000/tcp 2>/dev/null || true
pkill -f "next dev" 2>/dev/null || true

> /tmp/nextlevel-dev.log

nohup npm run dev > /tmp/nextlevel-dev.log 2>&1 < /dev/null &

for i in {1..15}; do
  code=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000)
  if [ "$code" = "200" ] || [ "$code" = "307" ] || [ "$code" = "308" ]; then
    echo "SERVIDOR_OK: http://localhost:3000"
    exit 0
  fi
  sleep 1
done

echo "SERVIDOR_ERRO"
tail -n 25 /tmp/nextlevel-dev.log
exit 1
