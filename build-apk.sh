#!/usr/bin/env bash
set -euo pipefail

# Zero-dependency fast Android APK builder using Android SDK build-tools
ANDROID_HOME="${ANDROID_HOME:-/opt/android-sdk}"
BUILD_TOOLS="${BUILD_TOOLS:-$(ls -1d "$ANDROID_HOME/build-tools"/* | sort -V | tail -n1)}"
PLATFORM_JAR="${PLATFORM_JAR:-$(ls -1d "$ANDROID_HOME/platforms"/android-* | sort -V | tail -n1)/android.jar}"

OUT="build/apk-out"
rm -rf "$OUT"
mkdir -p "$OUT/compiled" "$OUT/gen" "$OUT/classes" "$OUT/dex"

# Inject package attribute for standalone aapt2 while keeping AndroidManifest.xml clean for AGP
sed 's/<manifest /<manifest package="com.anitoono.purplegalaxy" /' app/src/main/AndroidManifest.xml > "$OUT/AndroidManifest.xml"

"$BUILD_TOOLS/aapt2" compile --dir app/src/main/res -o "$OUT/compiled"
"$BUILD_TOOLS/aapt2" link -I "$PLATFORM_JAR" \
  --manifest "$OUT/AndroidManifest.xml" \
  --min-sdk-version 26 --target-sdk-version 35 \
  --version-code 1 --version-name "1.0.0" \
  --java "$OUT/gen" \
  -o "$OUT/base.apk" \
  -A app/src/main/assets \
  "$OUT"/compiled/*.flat

javac --release 17 -cp "$PLATFORM_JAR" -d "$OUT/classes" \
  "$OUT/gen/com/anitoono/purplegalaxy/R.java" \
  app/src/main/java/com/anitoono/purplegalaxy/MainActivity.java

"$BUILD_TOOLS/d8" --lib "$PLATFORM_JAR" --min-api 26 --output "$OUT/dex" $(find "$OUT/classes" -name '*.class')

cp "$OUT/base.apk" "$OUT/unaligned.apk"
zip -qj "$OUT/unaligned.apk" "$OUT/dex/classes.dex"
"$BUILD_TOOLS/zipalign" -f 4 "$OUT/unaligned.apk" "$OUT/aligned.apk"

KEYSTORE="$OUT/debug.keystore"
keytool -genkeypair -keystore "$KEYSTORE" -storepass android \
  -alias androiddebugkey -keypass android -keyalg RSA -keysize 2048 \
  -validity 10000 -dname "CN=Android Debug,O=Android,C=US" >/dev/null 2>&1

mkdir -p build/outputs
"$BUILD_TOOLS/apksigner" sign --ks "$KEYSTORE" --ks-pass pass:android --key-pass pass:android \
  --out build/outputs/PurpleGalaxy.apk "$OUT/aligned.apk"
"$BUILD_TOOLS/apksigner" verify build/outputs/PurpleGalaxy.apk

echo "Built and signed: build/outputs/PurpleGalaxy.apk"
ls -lh build/outputs/PurpleGalaxy.apk
