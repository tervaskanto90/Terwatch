# Herramientas para compilar y firmar Terwatch en la PC sin instalar nada (como TerFlix): Java 21 y el SDK de Android.
# La arma scripts/docker.sh la primera vez que hace falta (docker build -t terwatch-herramientas:1 scripts/docker).
ARG BASE=mcr.microsoft.com/openjdk/jdk:21-ubuntu@sha256:5e38a0bbe673e52a1d729aee1c99d1aef18de231a53113ba26d93c5eba371ef1
FROM ${BASE}
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates curl unzip git python3 openssl \
 && rm -rf /var/lib/apt/lists/*
ENV ANDROID_HOME=/opt/android-sdk
RUN curl -fsSL -o /tmp/clt.zip https://dl.google.com/android/repository/commandlinetools-linux-17093898_latest.zip \
 && echo "c71a5ad028f8cd0ed744b0876beb0007f93d082a7ba3e215685bb2b6420da9d3  /tmp/clt.zip" | sha256sum -c - \
 && mkdir -p "$ANDROID_HOME/cmdline-tools" && unzip -q /tmp/clt.zip -d "$ANDROID_HOME/cmdline-tools" \
 && mv "$ANDROID_HOME/cmdline-tools/cmdline-tools" "$ANDROID_HOME/cmdline-tools/latest" && rm /tmp/clt.zip \
 && yes | "$ANDROID_HOME/cmdline-tools/latest/bin/sdkmanager" --licenses > /dev/null \
 && "$ANDROID_HOME/cmdline-tools/latest/bin/sdkmanager" "platforms;android-37.2" "build-tools;37.0.0" "build-tools;36.0.0" "platform-tools" > /dev/null \
 && chmod -R a+rX "$ANDROID_HOME"
ENV PATH="$ANDROID_HOME/build-tools/37.0.0:$PATH"
