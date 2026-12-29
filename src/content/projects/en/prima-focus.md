---
title: "Prima Focus"
description: "Local-first native Android productivity application built with Kotlin Multiplatform, focused on productivity through a predictive priority system, Jetpack Glance widgets, and peer-to-peer sync via Google Nearby Connections."
lastUpdated: 2026-12-28
icon: "/project-icons/prima-focus-icon.png"
githubUrl: "https://github.com/AnaCataVC/prima-focus"
websiteUrl: "https://prima-focus.ana-catalina.com"
isLiveApp: false
technologies: ["Kotlin Multiplatform", "Jetpack Compose", "Jetpack Glance", "Room Database v6", "P2P Nearby Connections"]
categories: ["Productivity", "Mobile", "Android"]
type: "mobile"
status: "Active"
problem: "Analysis paralysis and lack of focus when facing long, overwhelming to-do lists, plus the friction of needing to open the app just to view or complete priority tasks."
solution: "A local-first native Android productivity suite featuring predictive 'Today Task' scoring, Room Database v6, Glance widgets, clock-drift resilient LWW resolution, and battery-safe peer-to-peer sync via Google Nearby Connections."
learnings:
  - "Room Database v6 Persistence & Clock Drift: Migration to Room v6 with automated 30-day tombstone garbage collection and clock-drift resilient LWW conflict resolution."
  - "Modular Kotlin Multiplatform Architecture: Shared domain core (:shared) with predictive priority scoring and deterministic conflict resolution, decoupled from the Android UI layer."
  - "Interactive Android Widgets: Home screen widgets built with Jetpack Glance supporting dynamic sizing, 1-tap task completion from the launcher, recurrence filters, and a dedicated oldest deferred task widget."
  - "Celebration Modal & Lightweight Canvas: Confetti celebration engine with configurable task-aging thresholds to gamify and encourage completing long-deferred tasks."
  - "Scope Discipline: Deprecated the Java/Swing desktop companion and its LAN sync protocol (embedded HTTP server, HMAC-SHA256 pairing) to refocus the codebase exclusively on native Android, removing over 2,400 lines of unused code."
  - "In-App Update Checker & Adaptive Icon (v2.3.1): GitHub Releases update checker dialog, privacy note, and kawaii pastel checkmark icon centered in the adaptive safe zone."
websiteActionText: "Visit Page"
product:
  tagline: "Focus on what matters, one task at a time"
  intro: "Helps you choose your top priority for the day and syncs directly between your phone and tablet — no accounts, cloud, or distractions."
  features:
    - icon: "Lock"
      title: "Local-First (Full Privacy)"
      text: "All your data lives exclusively on your device in Room Database v6 (SQLite). No cloud servers, no tracking."
    - icon: "Zap"
      title: "Unified Predictive Scoring"
      text: "A modular domain engine analyzes urgency, decay, and deadlines deterministically and reproducibly to pick your Today Task."
    - icon: "RadioTower"
      title: "Phone-to-Tablet Sync"
      text: "Connects your Android phone and tablet directly over Bluetooth and Wi-Fi Direct via Google Nearby Connections — no internet, no router."
    - icon: "ShieldCheck"
      title: "P2P Security & Auto-Timeout"
      text: "Battery protection with automatic shutdown after 45 seconds, a 5 MB per-packet safety limit, and an explicit Host / Client mode."
    - icon: "ClockAlert"
      title: "Clock-Drift Immunity"
      text: "Last-Write-Wins (LWW) resolution protected against clock drift through incremental logical versions and task non-regression."
    - icon: "LayoutGrid"
      title: "Widgets & Adaptive Layout"
      text: "Interactive Android widgets (Jetpack Glance) and a split view with an interactive calendar optimized for tablets."
  faq:
    - question: "Do I need an internet connection or an account to use it?"
      answer: "No. Prima Focus is 100% local-first: all your tasks and priorities live in a local SQLite database on your device, with no accounts or cloud servers."
    - question: "How do I sync tasks between my Android phone and tablet?"
      answer: "It connects directly peer-to-peer over Bluetooth and Wi-Fi Direct via Google Nearby Connections, with a 45-second auto-timeout to protect battery life."
    - question: "Can I view and complete tasks without opening the app?"
      answer: "Yes. Interactive home screen widgets let you see your top Today Task and check it off in a single tap right from your launcher."
  platforms: ["Android"]
  downloadUrl: "https://github.com/AnaCataVC/prima-focus/releases/latest"
  downloadLabel: "Download App (Android APK)"
---

### Modular KMP Architecture & Room v6 Persistence

**Prima Focus** is a local-first native Android productivity suite built with strict architectural boundaries:

*   **Shared Domain Core KMP (`:shared`):** Pure Kotlin domain module encapsulating predictive priority scoring and deterministic *Last-Write-Wins* (LWW) conflict resolution resilient to device clock drift.
*   **Native Android (`:app`) & Room v6:** Declarative **Jetpack Compose** UI with adaptive tablet layouts and relational persistence in Room v6 supporting soft-delete tombstones and automated 30-day cleanup.

### Peer-to-Peer Sync & Glance Widgets

*   **Nearby Connections P2P Sync:** Host/client mode selection via Google Nearby Connections for offline mobile-to-mobile sync, backed by a 45-second auto-timeout for battery conservation and a 5 MB payload limit.
*   **Jetpack Glance Widgets:** Interactive home screen widgets for instantaneous task completion at 1-tap directly from the launcher.

> **Note**: The full source code, multi-module KMP architecture, and official release packages are publicly available in the main repository under a Source-Available license.
