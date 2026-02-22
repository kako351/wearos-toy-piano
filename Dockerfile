FROM ubuntu:22.04

ENV DEBIAN_FRONTEND=noninteractive

# --- System dependencies ---
RUN apt-get update && apt-get install -y \
    curl \
    git \
    sudo \
    unzip \
    zip \
    wget \
    openjdk-17-jdk \
    android-tools-adb \
    usbutils \
    && rm -rf /var/lib/apt/lists/*

# --- Node.js (LTS) ---
RUN curl -fsSL https://deb.nodesource.com/setup_20.x | bash - \
    && apt-get install -y nodejs \
    && rm -rf /var/lib/apt/lists/*

# --- Claude Code ---
RUN npm install -g @anthropic-ai/claude-code

# --- Android SDK ---
ENV ANDROID_HOME=/opt/android-sdk
# Keep /usr/bin ahead of SDK platform-tools so arm64-compatible apt adb is used.
# The platform-tools adb binary can be x86_64-only and fail in arm64 devcontainers.
ENV PATH="/usr/bin:${ANDROID_HOME}/cmdline-tools/latest/bin:${ANDROID_HOME}/platform-tools:${PATH}"

RUN mkdir -p ${ANDROID_HOME}/cmdline-tools && \
    wget -q https://dl.google.com/android/repository/commandlinetools-linux-11076708_latest.zip -O /tmp/cmdline-tools.zip && \
    unzip -q /tmp/cmdline-tools.zip -d /tmp/cmdline-tools && \
    mv /tmp/cmdline-tools/cmdline-tools ${ANDROID_HOME}/cmdline-tools/latest && \
    rm /tmp/cmdline-tools.zip

RUN yes | sdkmanager --licenses && \
    sdkmanager \
        "platform-tools" \
        "platforms;android-34" \
        "build-tools;34.0.0"

# --- Non-root user for devcontainer ---
ARG USERNAME=vscode
ARG USER_UID=1000
ARG USER_GID=${USER_UID}

RUN groupadd --gid ${USER_GID} ${USERNAME} && \
    useradd --uid ${USER_UID} --gid ${USER_GID} -m ${USERNAME} && \
    echo "${USERNAME} ALL=(ALL) NOPASSWD:ALL" > /etc/sudoers.d/${USERNAME} && \
    chmod 0440 /etc/sudoers.d/${USERNAME}

# --- ADB server setup ---
# ADB uses TCP port 5037 internally
EXPOSE 5037

WORKDIR /app

CMD ["/bin/bash"]
