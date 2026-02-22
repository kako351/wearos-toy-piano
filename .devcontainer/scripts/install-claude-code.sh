#!/bin/bash
set -e

# Setup Claude config files for persistence.
# Note: ~/.claude.json can be a bind mount in devcontainer and may not be removable.
setup_claude_config_persistence() {
    local claude_dir="$HOME/.claude"
    local settings_in_dir="$claude_dir/config.json"
    local settings_file="$HOME/.claude.json"

    mkdir -p "$claude_dir"

    if [ ! -f "$settings_in_dir" ]; then
        if [ -f "$settings_file" ]; then
            cp "$settings_file" "$settings_in_dir"
        else
            echo '{}' > "$settings_in_dir"
        fi
    fi

    if [ ! -f "$settings_file" ]; then
        cp "$settings_in_dir" "$settings_file"
    fi
}

# Use sudo only when available and needed.
if [ -d "$HOME/.claude" ]; then
    owner="${USER:-root}"
    if [ "$(id -u)" -eq 0 ]; then
        chown -R "$owner:$owner" "$HOME/.claude"
    elif command -v sudo >/dev/null 2>&1; then
        sudo chown -R "$owner:$owner" "$HOME/.claude"
    fi
fi

setup_claude_config_persistence
