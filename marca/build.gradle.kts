// Marca Ter para Compose: tokens (Tokens.kt, un solo archivo para compartir con otras apps Ter), TerTheme, Archivo,
// íconos Lucide y componentes (botones, kicker, regla, progreso, preview redondo, símbolo).
plugins {
    alias(libs.plugins.android.library)
    alias(libs.plugins.kotlin.compose)
}

android {
    namespace = "org.duckdns.terwatch.marca"
    compileSdk { version = release(37) { minorApiLevel = 2 } }
    defaultConfig { minSdk = 33 }
}

dependencies {
    api(platform(libs.compose.bom))
    api(libs.compose.foundation)
    api(libs.compose.ui)
    api(libs.compose.ui.tooling.preview)
    debugImplementation(libs.compose.ui.tooling)
}
