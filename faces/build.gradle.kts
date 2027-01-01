// Configuración común de las caras: WFF puro (XML y recursos, sin código), un APK por cara.
// Cada cara vive en faces/<id>/ con su ficha.json (nombre, descripción, estilo, acento, versión) y src/main/.
// Paquete: org.duckdns.terwatch.watchfacepush.<id> (lo exige Watch Face Push). Firma: clave propia de las caras
// (~/.config/terwatch/firma/caras.properties, docs/FIRMA.md); sin ella sale con la de depuración, sólo para probar.
import com.android.build.api.dsl.ApplicationExtension
import groovy.json.JsonSlurper
import java.util.Properties

val firmaCaras = Properties().apply {
    val f = file("${System.getenv("TERWATCH_FIRMA") ?: System.getProperty("user.home") + "/.config/terwatch/firma"}/caras.properties")
    if (f.exists() && findProperty("terwatch.sinFirma") != "true") f.inputStream().use { load(it) }
}

subprojects {
    apply(plugin = "com.android.application")
    @Suppress("UNCHECKED_CAST")
    val ficha = JsonSlurper().parse(file("ficha.json")) as Map<String, Any>
    require(name.matches(Regex("[a-z][a-z0-9]*"))) { "La carpeta de una cara va en minúsculas y sin espacios: $name" }
    require(ficha["id"] == name) { "faces/$name/ficha.json: el id tiene que ser \"$name\"" }

    extensions.configure<ApplicationExtension> {
        namespace = "org.duckdns.terwatch.watchfacepush.$name"
        compileSdk { version = release(37) { minorApiLevel = 2 } }
        enableKotlin = false

        defaultConfig {
            applicationId = "org.duckdns.terwatch.watchfacepush.$name"
            minSdk = 36 // WFF 4 (Wear OS 6)
            targetSdk = 36
            versionCode = (ficha["version"] as Number).toInt()
            versionName = ficha["versionNombre"].toString()
            resValue("string", "nombre_cara", ficha["nombre"].toString())
        }

        buildFeatures { resValues = true }

        // La misma cara tiene que dar siempre el mismo archivo, byte a byte: el teléfono guarda las que ya bajó y las
        // reconoce por su SHA-256. Por eso van sin la lista de dependencias (va cifrada, distinta cada vez) y, abajo,
        // sin el commit.
        dependenciesInfo { includeInApk = false; includeInBundle = false }

        signingConfigs {
            if (firmaCaras.isNotEmpty()) {
                create("caras") {
                    storeFile = file(firmaCaras.getProperty("archivo"))
                    storePassword = firmaCaras.getProperty("clave")
                    keyAlias = firmaCaras.getProperty("alias")
                    keyPassword = firmaCaras.getProperty("clave")
                }
            }
        }

        buildTypes {
            release {
                // Sin código: R8 no deja dex. No se recortan recursos (la cara es sólo recursos).
                isMinifyEnabled = true
                isShrinkResources = false
                vcsInfo.include = false
                signingConfig = signingConfigs.findByName("caras") ?: signingConfigs.getByName("debug")
            }
            debug { isMinifyEnabled = true }
        }
    }
}
