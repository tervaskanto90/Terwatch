pluginManagement {
    repositories {
        google {
            content {
                includeGroupByRegex("com\\.android.*")
                includeGroupByRegex("com\\.google.*")
                includeGroupByRegex("androidx.*")
            }
        }
        mavenCentral()
        gradlePluginPortal()
    }
}
dependencyResolutionManagement {
    repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)
    repositories {
        google()
        mavenCentral()
    }
}

rootProject.name = "terwatch"

include(":marca", ":protocolo", ":actualizador", ":wear", ":phone")

// Cada carpeta de faces/ con una ficha.json es una cara con su propio APK (faces/_plantilla es la plantilla).
file("faces").listFiles()
    ?.filter { it.isDirectory && !it.name.startsWith("_") && File(it, "ficha.json").exists() }
    ?.sortedBy { it.name }
    ?.forEach { include(":faces:${it.name}") }
