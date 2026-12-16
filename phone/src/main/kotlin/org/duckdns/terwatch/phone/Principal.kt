package org.duckdns.terwatch.phone

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import org.duckdns.terwatch.marca.NombreTerwatch
import org.duckdns.terwatch.marca.Simbolo
import org.duckdns.terwatch.marca.TerColor
import org.duckdns.terwatch.marca.TerEspacio
import org.duckdns.terwatch.marca.TerTheme

class Principal : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        enableEdgeToEdge()
        super.onCreate(savedInstanceState)
        setContent {
            TerTheme {
                Column(
                    Modifier.fillMaxSize().background(TerColor.fondo),
                    verticalArrangement = Arrangement.spacedBy(TerEspacio.e4, Alignment.CenterVertically),
                    horizontalAlignment = Alignment.CenterHorizontally,
                ) {
                    Simbolo()
                    NombreTerwatch()
                }
            }
        }
    }
}
