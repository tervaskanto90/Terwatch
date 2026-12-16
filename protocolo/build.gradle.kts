// Lo que comparten teléfono y reloj: rutas y mensajes del Wearable Data Layer.
plugins {
    alias(libs.plugins.android.library)
}

android {
    namespace = "org.duckdns.terwatch.protocolo"
    compileSdk { version = release(37) { minorApiLevel = 2 } }
    defaultConfig { minSdk = 33 }
}

dependencies {
    testImplementation(libs.junit)
    testImplementation(libs.org.json) // en las pruebas fuera de Android, org.json real
}
