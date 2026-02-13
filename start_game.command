#!/bin/bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")" && pwd)"
PORT="${1:-8000}"

find_open_port() {
  local port="$1"
  while lsof -iTCP:"$port" -sTCP:LISTEN >/dev/null 2>&1; do
    port=$((port + 1))
  done
  echo "$port"
}

PORT="$(find_open_port "$PORT")"
LOG_FILE="/tmp/jinsei-sim-server.log"

cd "$ROOT_DIR"
python3 -m http.server "$PORT" --directory "$ROOT_DIR" >"$LOG_FILE" 2>&1 &
SERVER_PID=$!

sleep 1
if ! kill -0 "$SERVER_PID" >/dev/null 2>&1; then
  echo "サーバー起動に失敗しました。ログを確認してください: $LOG_FILE"
  exit 1
fi

URL="http://localhost:${PORT}/index.html"
if command -v open >/dev/null 2>&1; then
  open "$URL"
elif command -v xdg-open >/dev/null 2>&1; then
  xdg-open "$URL" >/dev/null 2>&1 || true
fi

echo "じんせいシミュレーションを起動しました: $URL"
echo "終了するにはこのターミナルで Ctrl + C を押してください。"

tail --pid="$SERVER_PID" -f /dev/null
