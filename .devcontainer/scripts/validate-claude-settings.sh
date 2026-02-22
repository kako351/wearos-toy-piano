#!/bin/bash
set -euo pipefail

settings_dir="$HOME/.claude"
settings_file="$settings_dir/settings.json"

mkdir -p "$settings_dir"

if [ ! -f "$settings_file" ]; then
  echo '{}' > "$settings_file"
  exit 0
fi

if node -e "JSON.parse(require('fs').readFileSync(process.argv[1], 'utf8'))" "$settings_file" >/dev/null 2>&1; then
  exit 0
fi

backup_file="${settings_file}.backup.$(date +%s)"
cp "$settings_file" "$backup_file"

tmp_file="$(mktemp)"
node -e "const fs=require('fs'); const p=process.argv[1]; const t=fs.readFileSync(p,'utf8'); const fixed=t.replace(/,(\\s*[}\\]])/g,'$1'); fs.writeFileSync(process.argv[2], fixed);" "$settings_file" "$tmp_file"

if node -e "JSON.parse(require('fs').readFileSync(process.argv[1], 'utf8'))" "$tmp_file" >/dev/null 2>&1; then
  mv "$tmp_file" "$settings_file"
  exit 0
fi

rm -f "$tmp_file"
echo '{}' > "$settings_file"
echo "warning: invalid $settings_file was backed up to $backup_file and reset to {}" >&2
