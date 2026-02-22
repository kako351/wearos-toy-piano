#!/bin/bash
# Sets up Android build environment for the ARM64 Linux devcontainer.
# Appends devcontainer-specific settings to gradle.properties that are
# not suitable for committing (e.g., platform-specific paths).

set -e

GRADLE_PROPS="${CONTAINER_WORKSPACE_FOLDER:-/workspaces/wearos-toy-piano}/android/gradle.properties"

# org.gradle.java.home: Use ARM64 OpenJDK 17 installed in the devcontainer
if ! grep -q "org.gradle.java.home" "$GRADLE_PROPS"; then
    echo "org.gradle.java.home=/usr/lib/jvm/java-17-openjdk-arm64" >> "$GRADLE_PROPS"
    echo "Added org.gradle.java.home to gradle.properties"
fi

# android.aapt2FromMavenOverride: Use QEMU-wrapped aapt2 for ARM64 Linux
# (AGP bundles an x86_64 aapt2 binary that cannot run natively on ARM64)
if ! grep -q "android.aapt2FromMavenOverride" "$GRADLE_PROPS"; then
    echo "android.aapt2FromMavenOverride=/home/vscode/aapt2-custom/aapt2" >> "$GRADLE_PROPS"
    echo "Added android.aapt2FromMavenOverride to gradle.properties"
fi
