package org.duckdns.terwatch.phone

import android.app.job.JobParameters
import android.app.job.JobService
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.Job
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.launch

/** La revisión en segundo plano (cada 15 min, y a los 3 s de dejar de usar la app). */
class TrabajoSegundoPlano : JobService() {
    private val alcance = CoroutineScope(SupervisorJob() + Dispatchers.IO)
    private var trabajo: Job? = null

    override fun onStartJob(params: JobParameters): Boolean {
        trabajo = alcance.launch {
            try {
                Sincronizacion.correr(this@TrabajoSegundoPlano, enPrimerPlano = false)
            } finally {
                jobFinished(params, false)
            }
        }
        return true
    }

    override fun onStopJob(params: JobParameters): Boolean {
        trabajo?.cancel()
        return true
    }
}
