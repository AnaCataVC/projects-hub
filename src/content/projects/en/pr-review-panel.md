---
title: "PR Review Panel"
description: "Native Windows system tray application (WPF / .NET 9) that tracks GitHub pull requests waiting on your review or reply in real time."
lastUpdated: 2026-12-28
icon: "/project-icons/pr-review-panel-icon.png"
githubUrl: "https://github.com/AnaCataVC/pr-review-panel"
websiteUrl: "https://pr-review-panel.ana-catalina.com"
isLiveApp: false
technologies: ["C# 13", ".NET 9", "WPF", "WinForms Tray", "GitHub GraphQL API", "GitHub CLI", "xUnit"]
categories: ["Windows", "Developer Tools", "Productivity", "GitHub"]
type: "desktop"
status: "In Development"
problem: "Losing track of pull requests awaiting your review or your own PRs with unanswered comments forces repetitive manual checks on GitHub, slowing down code review turnaround."
solution: "A lightweight, strictly read-only Windows system tray app (.NET 9 / WPF) that queries GitHub GraphQL via your local GitHub CLI token, ranks action items by urgency (Reply, Re-review, Review), groups approved PRs ready to merge, and notifies you of new arrivals without ever mutating anything."
learnings:
  - "Deterministic PR Turn Classification: Evaluating GraphQL timelines to tell whether the latest activity is a change request, an unresolved thread, or an author push/reply after your review."
  - "Multi-Account GitHub CLI Integration: Requesting the token for the configured login via `gh auth token` so tracking stays pinned even when another account is active in the terminal."
  - "High-DPI WPF Memory Discipline: Implementing the Pastel-Tech light and dark themes while intentionally omitting software drop shadows to avoid heavy per-card bitmap allocations."
  - "Automatic Hold Detection: Filtering drafts, WIP prefixes, and hold labels (`on hold`, `blocked`, `do not review`) so queues stay focused on actionable reviews."
  - "Accent Palettes & Explicit Settings Button: Configurable accent palettes with separate custom colors for light and dark modes, keeping WPF contrast consistent."
websiteActionText: "Visit Page"
product:
  tagline: "Pending GitHub PRs in your tray"
  intro: "Lightweight Windows tray app that tracks GitHub pull requests waiting on your review or reply in real time, right from your desktop."
  features:
    - icon: "GitPullRequest"
      title: "Prioritized 'Your Turn' Queue"
      text: "Automatically ranks PRs needing your reply, re-reviews after new author commits, and pending review requests from most urgent down."
    - icon: "CheckCircle2"
      title: "Ready-to-Merge Tab"
      text: "Collects your open, approved, non-draft, and non-hold pull requests in one dedicated view so nothing approved sits idle."
    - icon: "Shield"
      title: "100% Read-Only & Safe"
      text: "Never approves, comments, or merges anything. Reads status directly from GitHub using your local GitHub CLI account token."
    - icon: "Bell"
      title: "Tray Counter & Notifications"
      text: "Displays the count of PRs waiting on you right in the system tray icon and sends a native toast notification when a new one arrives."
    - icon: "UserCheck"
      title: "Multi-Account & Org Filtering"
      text: "Shows the active @login badge in the header and lets you pin an account or filter by organization from the settings dialog."
    - icon: "Palette"
      title: "Pastel-Tech Light & Dark"
      text: "Follows your Windows theme automatically or lets you pick light/dark mode, accent palettes, and separate custom colors from the settings button."
  faq:
    - question: "Can it accidentally approve, comment on, or merge a PR?"
      answer: "No. PR Review Panel is strictly read-only: it fetches status from GitHub and lets you copy links or open PRs in your browser."
    - question: "How does it authenticate with my GitHub account?"
      answer: "It asks GitHub CLI (gh) for the configured account's token, so it keeps tracking the right account even if another one is active in your shell."
    - question: "What does it require on Windows?"
      answer: "Windows 10 or 11 with the .NET 9 Desktop Runtime and an authenticated GitHub CLI (gh) installation."
  platforms: ["Windows 10", "Windows 11"]
  downloadUrl: "https://github.com/AnaCataVC/pr-review-panel/releases/latest"
  downloadLabel: "Download for Windows"
---

### Frictionless Pull Request Tracking

**PR Review Panel** brings your GitHub pull request review routine into a lightweight Windows system tray panel:

*   **Four Focused Tabs:** Separates *Your Turn* (Reply, Re-review, Review), *As Reviewer*, *My PRs*, and *Ready to Merge*, with overall review status badges and right-click context actions to copy links or open in GitHub.
*   **Simple Settings & Sign-In Startup:** Configure account, organization scope, refresh interval (2–240 min), system theme, and Windows sign-in startup from the settings dialog and tray menu, packaged with an Inno Setup Windows installer.

> **Note**: Full source code, unit tests, and compiled releases are available in the GitHub repository.
