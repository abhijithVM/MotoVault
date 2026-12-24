# MotoVault

MotoVault is an Android garage app written in Kotlin. It helps keep vehicle details, photos, registration and pollution certificates, insurance information, and renewal reminders together.

## Project

- **Platform:** Android
- **Language:** Kotlin
- **UI:** Jetpack Compose
- **Application ID:** `com.motovault`

## Open and run

Open this folder in the latest stable Android Studio, let Gradle sync, then run the `app` configuration on an emulator or Android device. Android SDK configuration is managed by Android Studio; `local.properties` is intentionally ignored.

## Initial scope

- Garage overview with a list of vehicles
- Vehicle profile fields for make, model, year, registration number, and notes
- Vehicle photo support
- Document records for RC, pollution test certificate, and insurance
- Expiry dates and renewal reminders

The current app is a UI and data-model starting point. Persistent storage, document/photo selection, and scheduled notifications are the next implementation steps.

