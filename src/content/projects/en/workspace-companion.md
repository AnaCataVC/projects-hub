---
title: "Workspace Companion"
description: "Ultra-lightweight native Windows system tray and Spotlight utility to manage Git Worktrees, decoupled IDE/terminal launchers, and 1-click GitHub CLI switching."
lastUpdated: 2026-12-15
icon: "/project-icons/workspace-companion-icon.png"
githubUrl: "https://github.com/AnaCataVC/workspace-companion"
websiteUrl: "https://workspace-companion.ana-catalina.com"
isLiveApp: false
technologies: ["Rust", "Tauri v2", "Svelte 5", "TypeScript", "Tailwind CSS", "Git Porcelain Protocol", "GitHub CLI"]
categories: ["Developer Tools", "Productivity", "Windows"]
type: "desktop"
status: "Active"
problem: "Workflow friction when managing parallel feature branches with Git Worktrees, safely cleaning up merged or orphaned worktree directories, and switching GitHub CLI account identities."
solution: "An ultra-lightweight Windows system tray micro-app (<40 MB RAM) with a Spotlight-style HUD featuring recursive Git worktree discovery, 1-click non-destructive sync to main (ADR-0007), an inline branch drawer, atomic bulk cleanup presets, independent IDE and terminal launchers, 1-click GitHub CLI account switching, and 1-click resolution for dirty or locked worktrees with Toast alerts."
learnings:
  - "Keyboard-First Navigation & View Parity: Complete keyboard-driven navigation without leaving the keys, synchronizing quick actions and functional parity across floating views."
  - "Non-Destructive Sync to Default Branch (ADR-0007): 1-click repository updates to main/master via safe fast-forward with pre-flight clean-state checks and an inline branch drawer."
  - "Decoupled IDE & Terminal Launchers (ADR-0004): Direct binary resolution for GUI editors (VS Code, Antigravity, Cursor, Windsurf) and consoles (Windows Terminal, Git Bash, AGY CLI) without flashing console prompts."
  - "Hardened Orphan Worktree Cleaner: Pruning algorithm with pre-flight dirty checks, root directory false-positive guards, and native Windows Toast notifications."
  - "Batch Git Branch Cleaner (ADR-0006): Multi-select local branch cleanup that distinguishes skipped safety guards from real git failures, surfacing merge and remote status directly in the worktree view."
  - "Dirty & Locked Worktree Resolution: 1-click Stash and double-confirmed Discard actions plus a Force Unlock & Remove path for worktrees left locked by external agent processes."
  - "Git Worktree Tree Management: Background Porcelain stream parsing with 1-click dock switching and swift GitHub CLI identity profiles."
  - "Ultra-Fast Reactive UI with Svelte 5 (Runes) and Tauri v2 with automatic taskbar anchoring and minimal working set memory."
  - "Batch Worktree Commit Metadata Optimization (v2.6.1): Bulk extraction of commit authors, dates, and subjects across all worktrees in a single git show -s invocation, removing repetitive subprocess overhead and clock-drift race conditions in tests."
  - "WebView2 Tray Suspension & Unified Ref Queries (v2.7.1): Suspending WebView2 when hidden in the tray, reading local gh hosts.yml directly, and batching scan events per animation frame."
websiteActionText: "Visit Page"
product:
  tagline: "Manage Git worktrees and GitHub accounts"
  intro: "A handy system tray panel to jump between branches using Git worktrees, clean up project folders, and switch GitHub accounts without terminal friction."
  features:
    - icon: "Terminal"
      title: "Zero Console Flickering"
      text: "Background Git and GitHub CLI executions run with low-level Win32 no-window flags, so you never see command prompt popups again."
    - icon: "UserCog"
      title: "1-Click GitHub Identity Switch"
      text: "Seamlessly toggle between personal and corporate GitHub CLI profiles. Automatic context detection matches the active folder to the right identity."
    - icon: "Trash2"
      title: "Safe Orphaned Worktree Cleaner"
      text: "Detect worktrees whose remote upstream branch has been deleted or merged. Equipped with mandatory pre-flight dirty checks to prevent accidental data loss."
    - icon: "Search"
      title: "Spotlight Floating Window"
      text: "Resides silently in the Windows system tray consuming under 40 MB RAM. Smoothly pops up adjacent to your taskbar when triggered and auto-hides when losing focus."
    - icon: "Code2"
      title: "Multi-Editor One-Click Launch"
      text: "Automatically detects installed IDEs including VS Code, Cursor, Windsurf, Neovim, and Windows Terminal. Open any worktree in your favorite editor in 1 click."
    - icon: "GitBranch"
      title: "Git Porcelain Protocol Parsing"
      text: "Deterministic parsing of machine-readable git worktree list output handles bare repos, locked states, and detached HEADs across all localized Git installations."
  faq:
    - question: "How does it prevent accidentally deleting uncommitted worktree changes?"
      answer: "Before removing any worktree or branch, it runs pre-flight dirty checks and offers one-click Stash or double-confirmed Discard actions."
    - question: "Which code editors and terminals can it launch?"
      answer: "It automatically resolves installed binaries for VS Code, Cursor, Windsurf, Antigravity, Windows Terminal, and Git Bash with zero console flickering."
    - question: "How does one-click GitHub account switching work?"
      answer: "It switches active GitHub CLI profiles directly from the system tray so you can toggle between personal and work accounts in a single click."
  platforms: ["Windows 11"]
  downloadUrl: "https://github.com/AnaCataVC/workspace-companion/releases/latest"
  downloadLabel: "Download for Windows"
---

### Rust & Tauri v2 Architecture with Svelte 5

**Workspace Companion** pairs **Rust's memory safety** and low-level OS capabilities with **Svelte 5 (Runes)** inside **Tauri v2**:

*   **Git Porcelain Engine in Rust:** High-speed parser consuming machine-readable `git worktree list --porcelain` streams across background worker threads with `CREATE_NO_WINDOW` flags, preventing console flashes on Windows.
*   **Spotlight Floating Utility & System Tray:** Fast keyboard-driven HUD anchored dynamically to the Windows Taskbar Notification Area with an ultra-low working set under **40 MB RAM**.

### Decoupled Launchers & Hardened Orphan Pruning

*   **Dual IDE & Terminal Launchers (ADR-0004):** 1-click launching for preferred code editors (VS Code, Antigravity IDE, Cursor) and developer consoles with direct executable resolution and swift GitHub CLI identity switching (`gh auth switch`).
*   **Orphan Cleaner & Toast Notifications:** Automatic discovery of deleted upstream branches with *dirty check* guards, root worktree isolation, and native Windows Toast notifications.

### Batch Branch Cleaner & Worktree Conflict Resolution

*   **Batch Branch Cleaner (ADR-0006):** Multi-select local branch cleanup that distinguishes skipped safety guards from real git failures, with per-branch merge and remote status exposed directly in the worktree list.
*   **Dirty & Locked Worktree Resolution:** 1-click Stash and double-confirmed Discard actions in the branch switcher, plus a Force Unlock & Remove path in the batch-delete flow for worktrees left locked by external agent processes.

> **Note**: You can explore the source code, review Architectural Decision Records (ADRs), and compile the Windows desktop binary from the GitHub repository.
