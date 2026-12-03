# Villife для Android

Обёртка над веб-плеером https://web.villife.org (WebView), фоновое воспроизведение, иконка Villife.

## Как получить APK

**Вариант 1 — GitHub Actions (без установки чего-либо):**
1. Создайте репозиторий на GitHub и загрузите в него содержимое этой папки.
2. Откройте вкладку Actions → Build APK → Run workflow.
3. Через пару минут скачайте артефакт `Villife-apk` (внутри `app-debug.apk`).

**Вариант 2 — Android Studio:** File → Open → эта папка → Build → Build APK(s).

**Вариант 3 — командная строка** (нужны JDK 17, Android SDK, Gradle 8.7): `gradle assembleDebug`.
APK: `app/build/outputs/apk/debug/app-debug.apk`.
