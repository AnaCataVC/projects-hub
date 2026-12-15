---
title: "Smart Calendar Manager"
icon: "/project-icons/smart-calendar-manager-icon.png"
description: "Native Windows 11 desktop application (WinUI 3 / .NET 9) that bridges personal and work schedules through secret iCal feeds, blocks availability without OAuth, and automates video meeting preparation."
lastUpdated: 2026-12-15
githubUrl: "https://github.com/AnaCataVC/smart-calendar-manager"
isLiveApp: false
technologies: ["C# 13", ".NET 9", "WinUI 3", "Windows App SDK", "CommunityToolkit.Mvvm", "RFC 5545 iCalendar", "Google Apps Script", "xUnit"]
categories: ["Windows", "Productivity", "Developer Tools", "Automation"]
type: "desktop"
status: "Active"
problem: "Merging a personal and a work calendar when the corporate Workspace blocks third-party OAuth apps, without exposing personal event details on the work calendar and without manually prepping for every video call."
solution: "A system tray app that reads secret work and personal iCal feeds (RFC 5545) with no OAuth required, generates a Google Apps Script that runs in the work account to block personal availability with full privacy ('ðŸ”’ Busy'), detects meetings with a video link to alert and open note-taking tools minutes before, and lets the user schedule app or URI launches by weekday and time with no cron syntax."
learnings:
  - "Windows 11 Auto-Launch Integration: Native `StartupHelper` registration on user log-in paired with system tray lifecycle management."
  - "First-Party Apps Script Availability Blocking: Generating a script that runs in the work account with the personal feeds embedded, working around Workspace OAuth restrictions without exposing event details."
  - "Dependency-Free RFC 5545 iCalendar Parser: Recurrence resolution (RRULE), line folding, and timezone handling (IANA vs Windows TimeZoneInfo) written from scratch."
  - "Per-Feed Fault Tolerance: The agenda merges multiple iCal feeds, and one failing feed never hides the others."
  - "Visual Cron Launcher with Bitmasks: Weekday selection via `DayOfWeekFlags` evaluated through `System.Threading.Timer` with zero CPU overhead when idle."
websiteUrl: "https://smart-calendar-manager.ana-catalina.com"
websiteActionText: "View Page"
product:
  tagline: "Sync work and personal calendars"
  intro: "Block personal time on your work calendar so you aren't double-booked, view all meetings in one place, and prep calls without sharing private details."
  features:
    - icon: "CalendarCheck2"
      title: "Multiple iCal Feeds, No OAuth"
      text: "Add one work secret iCal (RFC 5545) feed and any number of personal ones. The agenda merges them by time and tags each event; one failing feed never hides the others."
    - icon: "Lock"
      title: "Private Availability Blocking (Apps Script)"
      text: "A setup wizard generates a Google Apps Script with your personal feeds embedded. It runs in the work account and creates private \"Busy\" blocks â€” works even where Workspace blocks third-party OAuth apps. Recurring events are not expanded."
    - icon: "Video"
      title: "Precision Pre-Meeting Automation"
      text: "Alerts before qualifying meetings â€” 5 minutes by default, configurable from 0 to 60 â€” and opens Granola, scoped to work feeds only or all feeds. Automatically suppresses cancelled, rescheduled, or declined events."
    - icon: "AlarmClock"
      title: "Visual Cron-Style Launcher"
      text: "Weekday pill selectors, a time picker, and any destination target â€” executables, custom URI schemes (slack://, spotify://) or web URLs. Zero CPU overhead when idle."
    - icon: "MonitorCog"
      title: "Fluent Design & System Tray"
      text: "Native Windows 11 Mica backdrop, modern Fluent cards, and minimize-to-tray with context flyout actions."
    - icon: "Repeat"
      title: "Dependency-Free RFC 5545 Parser"
      text: "A calendar engine written from scratch: line folding, recurrence resolution (RRULE), and IANA/Windows timezone handling, plus meeting link detection for Meet, Zoom, Teams and Webex."
  faq:
    - question: "Does it work if my company blocks third-party OAuth apps?"
      answer: "Yes. It reads schedules through secret iCal feeds and generates a first-party Google Apps Script that runs inside your work account without OAuth."
    - question: "Can coworkers see the details of my personal appointments?"
      answer: "No. The script creates private 'Busy' blocks on your work calendar, keeping the title, location, and description of personal events completely hidden."
    - question: "How does pre-meeting automation prepare my video calls?"
      answer: "It detects Meet, Zoom, Teams, or Webex links in upcoming events and alerts you minutes before start time, opening your note tools and call link."
  platforms: ["Windows 11"]
  downloadUrl: "https://github.com/AnaCataVC/smart-calendar-manager/releases/latest"
  downloadLabel: "Download for Windows"
---

### Calendar Unification Without OAuth

**Smart Calendar Manager** reads any calendar through **secret iCal feeds (RFC 5545)** â€” one work feed plus any number of personal ones â€” with no OAuth flow required, merging them into a daily agenda with video meeting detection (Google Meet, Zoom, Microsoft Teams, Webex).

*   **Privacy Blocking via Apps Script:** A setup wizard generates a Google Apps Script with the personal feeds embedded that runs directly in the work account, creating availability blocks ("ðŸ”’ Busy") without exposing personal event details.
*   **Custom iCalendar Engine:** A dependency-free RFC 5545 parser supporting recurrence (RRULE), line folding, and IANA/Windows timezone resolution.

### Pre-Meeting Automation & Scheduled Launcher

*   **Automatic Video Meeting Prep:** Configurable alerts before meetings with a video link that open tools like Granola alongside the meeting link, with a dismissible banner remembering discarded meetings across sessions.
*   **Visual Cron-Style Launcher:** Weekday selection via bitmasks (`DayOfWeekFlags`) evaluated with `System.Threading.Timer`, supporting executables, custom URI protocol schemes (`slack://`, `spotify://`), and web URLs.

> **Note**: The full source code, Apps Script setup, and build instructions are available in the GitHub repository.
