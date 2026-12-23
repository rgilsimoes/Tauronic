#!/bin/sh

export ANDROID_HOME="${ANDROID_HOME:-${ANDROID_SDK_ROOT:-$HOME/Library/Android/sdk}}"
export NDK_HOME="${NDK_HOME:-$ANDROID_HOME/ndk/27.0.11902837}"
export PATH="$ANDROID_HOME/tools:$ANDROID_HOME/platform-tools:$PATH:$NDK_HOME"

exec pnpm exec tauri android dev "$@"
