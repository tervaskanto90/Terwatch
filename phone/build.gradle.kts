// App del teléfono: Mis caras, Ficha, Aplicando y Ajustes; manda las caras al reloj y se actualiza sola.
import java.util.Properties

plugins {
    alias(libs.plugins.android.application)
    alias(libs.plugins.kotlin.compose)
}

// Firma: la clave vive fuera del repo (~/.config/terwatch/firma/app.properties, ver docs/FIRMA.md). Sin ella, la
// compilación de release sale con la clave de depuración y publicar.sh la rechaza.
val firma = Properties().apply {
    val f = file("${System.getenv("TERWATCH_FIRMA") ?: System.getProperty("user.home") + "/.config/terwatch/firma"}/app.properties")
    if (f.exists() && findProperty("terwatch.sinFirma") != "true") f.inputStream().use { load(it) }
}

android {
    namespace = "org.duckdns.terwatch.phone"
    compileSdk { version = release(37) { minorApiLevel = 2 } }

    defaultConfig {
        applicationId = "org.duckdns.terwatch"
        minSdk = 33
        targetSdk = 37
        versionCode = (findProperty("terwatch.codigo") as String?)?.toInt() ?: 1
        versionName = (findProperty("terwatch.version") as String?) ?: "0.0.0-dev"
    }

    signingConfigs {
        if (firma.isNotEmpty()) {
            create("terwatch") {
                storeFile = file(firma.getProperty("archivo"))
                storePassword = firma.getProperty("clave")
                keyAlias = firma.getProperty("alias")
                keyPassword = firma.getProperty("clave")
            }
        }
    }

    buildTypes {
        release {
            isMinifyEnabled = true
            isShrinkResources = true
            proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"), "proguard-rules.pro")
            signingConfig = signingConfigs.findByName("terwatch") ?: signingConfigs.getByName("debug")
        }
    }

    buildFeatures { compose = true }
}

// Las caras (APK, token, ficha y previews) las arma scripts/compilar.sh en salida/assets/caras/ y van como assets.
val assetsCaras = rootProject.layout.projectDirectory.dir("salida/assets").asFile.apply { mkdirs() }
androidComponents {
    onVariants { it.sources.assets?.addStaticSourceDirectory(assetsCaras.path) }
}

dependencies {
    implementation(project(":marca"))
    implementation(project(":protocolo"))
    implementation(project(":actualizador"))
    implementation(libs.activity.compose)
    implementation(libs.core.ktx)
    implementation(libs.lifecycle.runtime.compose)
    implementation(libs.lifecycle.viewmodel.compose)
    implementation(libs.play.services.wearable)
    implementation(libs.coroutines.play.services)
    testImplementation(libs.junit)
}
