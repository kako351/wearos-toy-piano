#!/bin/bash
# Sets up Android build environment for the ARM64 Linux devcontainer.
# Appends devcontainer-specific settings to gradle.properties that are
# not suitable for committing (e.g., platform-specific paths).

set -e

WORKSPACE="${CONTAINER_WORKSPACE_FOLDER:-/workspaces/wearos-toy-piano}"
GRADLE_PROPS="${WORKSPACE}/android/gradle.properties"
LOCAL_PROPS="${WORKSPACE}/android/local.properties"
ANDROID_SDK_DIR="${ANDROID_HOME:-/opt/android-sdk}"
NDK_VERSION="27.1.12297006"

# --- gradle.properties ---

# org.gradle.java.home: Use ARM64 OpenJDK 17 installed in the devcontainer
if ! grep -q "org.gradle.java.home" "$GRADLE_PROPS"; then
    echo "org.gradle.java.home=/usr/lib/jvm/java-17-openjdk-arm64" >> "$GRADLE_PROPS"
    echo "Added org.gradle.java.home to gradle.properties"
fi

# android.aapt2FromMavenOverride: Use QEMU-wrapped aapt2 for ARM64 Linux
# (AGP bundles an x86_64 aapt2 binary that cannot run natively on ARM64)
if ! grep -q "android.aapt2FromMavenOverride" "$GRADLE_PROPS"; then
    echo "android.aapt2FromMavenOverride=${HOME}/aapt2-custom/aapt2" >> "$GRADLE_PROPS"
    echo "Added android.aapt2FromMavenOverride to gradle.properties"
fi

# --- NDK ---

if [ ! -d "${ANDROID_SDK_DIR}/ndk/${NDK_VERSION}" ]; then
    echo "Installing NDK ${NDK_VERSION}..."
    sdkmanager "ndk;${NDK_VERSION}"
    echo "Installed NDK ${NDK_VERSION}"
fi

# --- local.properties ---

if [ ! -f "$LOCAL_PROPS" ]; then
    echo "sdk.dir=${ANDROID_SDK_DIR}" > "$LOCAL_PROPS"
    echo "ndk.dir=${ANDROID_SDK_DIR}/ndk/${NDK_VERSION}" >> "$LOCAL_PROPS"
    echo "Created local.properties"
fi

# --- aapt2-custom (QEMU wrapper for ARM64 Linux) ---

AAPT2_CUSTOM_DIR="${HOME}/aapt2-custom"
AAPT2_SDK_PATH="${ANDROID_SDK_DIR}/build-tools/34.0.0/aapt2"

if [ ! -f "${AAPT2_CUSTOM_DIR}/aapt2" ]; then
    mkdir -p "$AAPT2_CUSTOM_DIR"

    # Test if the SDK aapt2 runs natively (newer build-tools may include ARM64 binary)
    if "${AAPT2_SDK_PATH}" version >/dev/null 2>&1; then
        # Native binary works — symlink it
        ln -sf "$AAPT2_SDK_PATH" "${AAPT2_CUSTOM_DIR}/aapt2"
        echo "Linked native aapt2 to ${AAPT2_CUSTOM_DIR}/aapt2"
    else
        # x86_64-only binary — wrap with qemu-x86_64-static
        if ! command -v qemu-x86_64-static >/dev/null 2>&1; then
            echo "Installing qemu-user-static for aapt2 QEMU wrapper..."
            sudo apt-get update -q && sudo apt-get install -y -q qemu-user-static
        fi
        cat > "${AAPT2_CUSTOM_DIR}/aapt2" << EOF
#!/bin/bash
exec qemu-x86_64-static "${AAPT2_SDK_PATH}" "\$@"
EOF
        chmod +x "${AAPT2_CUSTOM_DIR}/aapt2"
        echo "Created QEMU-wrapped aapt2 at ${AAPT2_CUSTOM_DIR}/aapt2"
    fi
fi
