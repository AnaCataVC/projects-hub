---
title: "One UI Extra Widgets"
description: "Native suite of fourteen Android home screen & FlexWindow widgets styled after Samsung One UI, built in Kotlin with Jetpack Glance, Jetpack Compose, offline astronomical ephemeris, and 5G NR / Wi-Fi 6 telemetry."
lastUpdated: 2026-12-28
icon: "/project-icons/one-ui-extra-widgets-icon.png"
githubUrl: "https://github.com/AnaCataVC/one-ui-extra-widgets"
websiteUrl: "https://one-ui-extra-widgets.ana-catalina.com"
isLiveApp: false
technologies: ["Kotlin", "Jetpack Glance", "Jetpack Compose", "Material 3", "WorkManager", "DataStore", "Astronomy Engine", "Open-Meteo API"]
categories: ["Android", "Mobile", "Widgets", "One UI"]
type: "mobile"
status: "In Development"
problem: "Stock Samsung Galaxy home screen widgets lack specialized tools with authentic One UI styling — such as air quality with lunar phases, offline astrology, interactive retro music players, battery thermal health, and detailed 5G/Wi-Fi metrics — without cloud accounts or battery drain."
solution: "A modular suite of fourteen Jetpack Glance widgets (including native Galaxy Z Flip FlexWindow support and a combined weather overview card) and Jetpack Compose detail screens built around Samsung One UI design tokens (26dp squircle radii and adaptive day/night translucent surfaces), combining keyless Open-Meteo data, 100% offline astronomical computation, MediaSession bridging with a Play app picker, and native network and battery telemetry."
learnings:
  - "Jetpack Glance + Custom Canvas: Rendering crisp bitmaps for the lunar phase sphere, interactive iPod Classic Click Wheel, and rotating Cassette Walkman reels with VU LED meter and J-card within RemoteViews constraints."
  - "100% Offline Astronomical Ephemeris: Integrating Astronomy Engine to compute geocentric ecliptic longitudes, lunar transits, and planetary retrograde or shadow states with zero network calls."
  - "Universal MediaSession Bridge: Real-time playback synchronization via NotificationListenerService compatible with Spotify, YouTube Music, Apple Music, Samsung Music, and Tidal, with a default music app picker for Play."
  - "Rootless 5G NR & Wi-Fi 6 Telemetry: Extracting cellular RSRP in dBm, Wi-Fi link speed in Mbps, frequency band, and RSSI using standard TelephonyManager and ConnectivityManager APIs."
  - "Dynamic Bilingual Localization (ES/EN): Instant in-app language switching powered by AppCompatDelegate.setApplicationLocales and Android 14+ LocaleConfig."
  - "In-App Update Checker & FlexWindow Slots (v0.11.0): GitHub Releases update checker dialog, refreshed kawaii pastel icon, and default 2x2 and 4x2 FlexWindow slot sizing."
websiteActionText: "Visit Page"
product:
  tagline: "One UI widgets for your Galaxy"
  intro: "Fourteen lightweight Android widgets styled for Samsung One UI: weather overview, offline astrology, four retro players, and 5G/Wi-Fi 6 telemetry."
  features:
    - icon: "CloudSun"
      title: "Weather Pro, AQI & Moon Phase"
      text: "Hourly rain probability, European Air Quality Index (AQI), PM2.5/PM10 particulates, UV index, and lunar phase powered by keyless Open-Meteo APIs."
    - icon: "Sparkles"
      title: "100% Offline Astrology"
      text: "Computes Sun sign, daily Moon transit, lunar illumination, and direct or retrograde planetary states locally on-device with zero internet calls."
    - icon: "Disc3"
      title: "Four Retro Music Players"
      text: "Pick between iPod Classic, 2000s USB MP3, Discman, or redesigned Cassette Walkman, synced live with your active player and Play app picker."
    - icon: "Wifi"
      title: "5G NR & Wi-Fi 6 Network Monitor"
      text: "Displays cellular generation, carrier, RSRP signal power in dBm, Wi-Fi link speed in Mbps, 5 GHz / 2.4 GHz band, and RSSI in real time."
    - icon: "Languages"
      title: "Automatic Bilingual Support (ES / EN)"
      text: "Follows your system language automatically or lets you switch between English and Spanish instantly from the companion app."
    - icon: "BatteryCharging"
      title: "Lightweight & Account-Free"
      text: "Built with standard Android Jetpack and WorkManager APIs — no root, no hidden telemetry, and minimal battery impact."
  screenshots:
    - src: "/product-screenshots/one-ui-extra-widgets/ipod-classic.png"
      alt: "iPod Classic widget with interactive Click Wheel and media controls"
    - src: "/product-screenshots/one-ui-extra-widgets/discman.png"
      alt: "Circular portable CD Discman widget with backlit LCD display"
    - src: "/product-screenshots/one-ui-extra-widgets/retro-mp3.png"
      alt: "2000s USB MP3 stick player widget with equalizer"
    - src: "/product-screenshots/one-ui-extra-widgets/air-quality.png"
      alt: "European Air Quality Index (AQI) and PM2.5/PM10 particulate widget"
    - src: "/product-screenshots/one-ui-extra-widgets/rain-probability.png"
      alt: "Rain Probability widget with 6-hour forecast window and cloud cover"
    - src: "/product-screenshots/one-ui-extra-widgets/uv-index.png"
      alt: "Solar UV Index widget with protection level and cloud cover"
    - src: "/product-screenshots/one-ui-extra-widgets/solar-day.png"
      alt: "Solar Day widget displaying sunrise, sunset, and golden hour times"
    - src: "/product-screenshots/one-ui-extra-widgets/moon-phase.png"
      alt: "Scientific Moon Phase widget showing illumination percentage, synodic age, and elongation"
    - src: "/product-screenshots/one-ui-extra-widgets/night-sky.png"
      alt: "Night Sky widget showing visibility score, visible planets, and cloud/moon coverage"
    - src: "/product-screenshots/one-ui-extra-widgets/astrology.png"
      alt: "Offline Astrology widget displaying Sun sign, Moon transit, and retrograde planets"
    - src: "/product-screenshots/one-ui-extra-widgets/thermal-health.png"
      alt: "Battery Thermal Health widget showing temperature, voltage, current, and wattage"
    - src: "/product-screenshots/one-ui-extra-widgets/network-quality.png"
      alt: "4G LTE / 5G and Wi-Fi Network Quality widget showing dBm signal strength and link speed"
  faq:
    - question: "Does it only work on Samsung Galaxy phones?"
      answer: "It is crafted around Samsung One UI design tokens, but it relies on standard Android Jetpack APIs and runs on any device running Android 8.0 or newer."
    - question: "Do I need root access or API keys for weather and astrology?"
      answer: "No. Weather data comes from the free, keyless Open-Meteo API, and astrology calculations run 100% offline on your device."
    - question: "Which music apps are supported by the retro player widgets?"
      answer: "They sync automatically via Android MediaSession with Spotify, YouTube Music, Apple Music, Samsung Music, Tidal, and most other media players."
  platforms: ["Android 8.0–16", "Samsung One UI 8.5", "Galaxy Z Flip FlexWindow"]
  downloadUrl: "https://github.com/AnaCataVC/one-ui-extra-widgets/releases/latest"
  downloadLabel: "Download APK (Android)"
---

### Samsung One UI-Styled Widget Suite

**One UI Extra Widgets** expands the Android home screen and Galaxy Z Flip **FlexWindow** cover screen with fourteen widgets crafted around **Samsung One UI** design tokens (`26dp` corner radii, adaptive day/night translucent surfaces, and ergonomic headers), paired with **Jetpack Compose** and **Material 3** detail screens.

*   **Weather, Solar & Air Quality:** Real-time Open-Meteo forecasts (rain probability, European AQI, PM2.5/PM10, UV index, and night sky) alongside offline lunar phase and solar arc renderers.
*   **Offline Astrology Engine:** Local ephemeris computation with `Astronomy Engine` for Sun sign, Moon zodiac transit, and retrograde/shadow detection.
*   **Retro Music Players & Hardware Diagnostics:** Four classic player styles (*iPod Classic*, *MP3 LCD*, *Discman*, and *Cassette Walkman*) bridged via `MediaSession` with a Play app picker, plus live 5G NR / Wi-Fi 6 signal and battery thermal health monitors.

> **Note**: Full source code, architectural research, and official APK releases are publicly available in the GitHub repository under the MIT license.
