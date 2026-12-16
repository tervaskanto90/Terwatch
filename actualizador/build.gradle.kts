// Autoactualización (como terflix-actualizador): version.json por HTTPS, verificación y PackageInstaller.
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
    implementation(libs.work.runtime)
    testImplementation(libs.junit)
}
