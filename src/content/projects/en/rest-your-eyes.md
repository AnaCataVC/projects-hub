---
title: "Rest Your Eyes"
description: "Native Android application designed to prevent eye strain caused by prolonged mobile device usage."
lastUpdated: 2026-12-28
icon: "/project-icons/rest-your-eyes-icon.png"
githubUrl: "https://github.com/AnaCataVC/rest-your-eyes"
websiteUrl: "https://rest-your-eyes.ana-catalina.com"
isLiveApp: false
technologies: ["Kotlin", "Jetpack Compose", "Foreground Services", "Broadcast Receivers", "Jetpack DataStore", "Habit Analytics", "MVVM"]
categories: ["Mobile", "Health", "Android"]
type: "mobile"
status: "Active"
problem: "Eye strain from prolonged, continuous mobile screen use, with no built-in way to track real screen-on time or receive proactive rest reminders — and Android 14+'s stricter background service restrictions make naive polling solutions unreliable."
solution: "A native Android app that enforces the 20-20-20 rule by tracking real screen-on time via a Foreground Service and BroadcastReceivers (ACTION_SCREEN_ON/OFF), pausing automatically when the device is locked to avoid battery drain. It overlays a gentle SYSTEM_ALERT_WINDOW reminder with customizable alerts, declares the Android 14+ `health` foreground service type, and incorporates visual break adherence analytics with a 7-day rolling window and 180-day historical retention."
learnings:
  - "Building an app capable of tracking real device usage (screen on/off time)."
  - "Visual Break Adherence Architecture & 180-Day Retention: Engineered StatsRepository backed by Jetpack DataStore featuring a dynamic 7-day rolling window to prevent artificial Monday morning resets and an atomic barrier against duplicate event logging."
  - "Using Foreground Services and Broadcast Receivers in Android for background monitoring."
  - "Implementing system-level overlay notifications (SYSTEM_ALERT_WINDOW) to proactively interact with the user."
  - "In-App Update Checker & Refreshed Icon (v1.4.0): GitHub Releases update checker dialog with documented privacy note and refreshed kawaii pastel app icon."
websiteActionText: "Visit Page"
product:
  tagline: "Give your eyes a breather while you work"
  intro: "Practice the 20-20-20 rule with reminders that only count when you're actually using your device, adapting smoothly to your daily rhythm."
  features:
    - icon: "Timer"
      title: "Customizable Intervals"
      text: "Adjust the warning time and rest duration. By default, rest 20 seconds every 20 minutes."
    - icon: "TrendingUp"
      title: "Visual Break Adherence Analytics"
      text: "Track completed vs. skipped breaks across a 7-day rolling window and 180-day trend with empathetic non-punitive microcopy."
    - icon: "Vibrate"
      title: "Notifications & Vibration"
      text: "Get discreet, interactive alerts with vibration support and auto-dismiss, so you don't lose focus."
    - icon: "Smartphone"
      title: "On-Screen Overlay"
      text: "Appears over other apps to remind you to rest, positively nudging you to take care of your eyes."
  screenshots:
    - src: "/product-screenshots/rest-your-eyes/mobile.jpeg"
      alt: "Screenshot of Rest Your Eyes on an Android device"
  faq:
    - question: "Does the timer keep running when my screen is turned off?"
      answer: "No. It only counts active screen-on time and pauses automatically as soon as you lock your phone, avoiding any idle battery drain."
    - question: "Can I customize the work and rest intervals?"
      answer: "Yes. It defaults to the 20-20-20 rule (20 seconds of rest every 20 minutes), and you can adjust both durations to fit your routine."
    - question: "How does it remind me when it's time for an eye break?"
      answer: "It displays a gentle translucent overlay over your current app with optional sound or vibration, and tracks your weekly break adherence."
  platforms: ["Android"]
  downloadUrl: "https://github.com/AnaCataVC/rest-your-eyes/releases/latest"
  downloadLabel: "Download APK"
---

### Background Architecture & Screen Time Tracking

**Rest Your Eyes** enforces the **20-20-20 optical rule** (rest eyes for 20 seconds every 20 minutes of continuous screen use) via a high-efficiency native Android background service:

*   **Foreground Service & BroadcastReceivers:** Real-time state tracking listening to `ACTION_SCREEN_ON` and `ACTION_SCREEN_OFF` events to aggregate only genuine active screen-on time.
*   **Proactive Overlays (`SYSTEM_ALERT_WINDOW`):** Renders a gentle, translucent Jetpack Compose overlay prompting eye relaxation without forcibly crashing active tasks.
*   **Visual Adherence Analytics & Habit Tracking:** Real-time tracking powered by `StatsRepository` over Jetpack DataStore calculating completed vs. skipped breaks across a rolling 7-day window and 180-day historical trend with empathetic microcopy.

### Battery & Resource Optimization

*   **Zero Battery Drain when Locked:** The timer automatically pauses when the device is locked or asleep, avoiding CPU WakeLocks and preserving battery longevity.
*   **Android 14+ Compliance (`FOREGROUND_SERVICE_HEALTH`):** The Foreground Service explicitly declares the `health` service type, satisfying Android 14+'s stricter background process restrictions and preventing the OS from killing the monitor during active sessions.
