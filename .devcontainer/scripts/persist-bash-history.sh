#!/bin/bash
set -e

# Use sudo only when available and needed.
run_privileged() {
    if [ "$(id -u)" -eq 0 ]; then
        "$@"
    elif command -v sudo >/dev/null 2>&1; then
        sudo "$@"
    else
        "$@"
    fi
}

owner="${USER:-$(id -un)}"

run_privileged mkdir -p /commandhistory
run_privileged touch /commandhistory/.bash_history
run_privileged chown -R "$owner:$owner" /commandhistory
run_privileged chmod 664 /commandhistory/.bash_history

if ! grep -q "HISTFILE=/commandhistory/.bash_history" ~/.bashrc 2>/dev/null; then
    echo "export PROMPT_COMMAND='history -a' && export HISTFILE=/commandhistory/.bash_history" >> ~/.bashrc
fi

# this script works with mounts property in devcontainer.json
# refs: https://code.visualstudio.com/remote/advancedcontainers/persist-bash-history
