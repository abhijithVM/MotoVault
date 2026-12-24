package com.motovault

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.Button
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.mutableStateListOf
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp

data class GarageVehicle(
    val name: String,
    val registration: String,
    val details: String,
    val reminders: List<String>,
)

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                Surface(modifier = Modifier.fillMaxSize(), color = MaterialTheme.colorScheme.background) {
                    GarageHome()
                }
            }
        }
    }
}

@Composable
private fun GarageHome() {
    val vehicles = remember {
        mutableStateListOf(
            GarageVehicle(
                name = "Your first vehicle",
                registration = "Add registration number",
                details = "Make, model, year, and notes",
                reminders = listOf("Add RC details", "Add pollution certificate", "Add insurance expiry"),
            ),
        )
    }

    LazyColumn(
        modifier = Modifier.fillMaxSize().padding(horizontal = 20.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp),
    ) {
        item {
            Column(modifier = Modifier.padding(top = 28.dp)) {
                Text("MotoVault", style = MaterialTheme.typography.headlineMedium)
                Spacer(Modifier.height(4.dp))
                Text("Your garage, paperwork, and renewals in one place.", style = MaterialTheme.typography.bodyMedium)
            }
        }
        item {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically,
            ) {
                Text("My garage", style = MaterialTheme.typography.titleLarge)
                Button(onClick = {
                    vehicles += GarageVehicle("New vehicle", "Registration not added", "Add vehicle details", emptyList())
                }) { Text("Add vehicle") }
            }
        }
        items(vehicles) { vehicle -> VehicleCard(vehicle) }
        item {
            Text(
                "Keep a photo and key details for every car or bike. Add certificate expiry dates to get renewal reminders.",
                style = MaterialTheme.typography.bodySmall,
                modifier = Modifier.padding(bottom = 24.dp),
            )
        }
    }
}

@Composable
private fun VehicleCard(vehicle: GarageVehicle) {
    Card(
        modifier = Modifier.fillMaxWidth(),
        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceVariant),
    ) {
        Column(modifier = Modifier.padding(18.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
            Text("Vehicle photo", style = MaterialTheme.typography.labelLarge, color = MaterialTheme.colorScheme.primary)
            Text(vehicle.name, style = MaterialTheme.typography.titleMedium)
            Text(vehicle.registration, style = MaterialTheme.typography.bodyMedium)
            Text(vehicle.details, style = MaterialTheme.typography.bodySmall)
            if (vehicle.reminders.isNotEmpty()) {
                Text("Documents & reminders", style = MaterialTheme.typography.titleSmall)
                vehicle.reminders.forEach { reminder ->
                    Text("• $reminder", style = MaterialTheme.typography.bodyMedium)
                }
            }
            OutlinedButton(onClick = { }) { Text("View vehicle") }
        }
    }
}

