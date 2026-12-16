// Autoactualización (como terflix-actualizador): verificar e instalar la versión nueva con PackageInstaller.
plugins {
    alias(libs.plugins.android.library)
}

android {
    namespace = "org.duckdns.terwatch.actualizador"
    compileSdk { version = release(37) { minorApiLevel = 2 } }
    defaultConfig { minSdk = 33 }
}

dependencies {
    implementation(libs.core.ktx)
    implementation(libs.coroutines.android)
    testImplementation(libs.junit)
    testImplementation(libs.org.json)
}
