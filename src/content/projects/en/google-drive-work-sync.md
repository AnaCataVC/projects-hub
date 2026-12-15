---
title: "Google Drive Work Sync"
icon: "/project-icons/google-drive-work-sync-icon.png"
description: "Native Windows 11 desktop application (WinUI 3 / .NET 9) that syncs work directories and AI agent context to Google Drive via native Rust engine with BLAKE3 SIMD and Google Apps Script."
lastUpdated: 2026-12-15
githubUrl: "https://github.com/AnaCataVC/google-drive-work-sync"
isLiveApp: false
technologies: ["C# 13", ".NET 9", "Rust", "WinUI 3", "Windows App SDK", "BLAKE3 SIMD", "P/Invoke FFI", "Google Apps Script", "xUnit"]
categories: ["Windows", "Productivity", "Developer Tools", "Automation"]
type: "desktop"
status: "Active"
problem: "Keeping work directories and AI agent context (CLAUDE.md, skills, memory files) synced to Google Drive without a heavyweight sync client, without re-uploading unchanged files, and without accidentally leaking secrets."
solution: "A WinUI 3 system tray app powered by a native Rust engine (FFI P/Invoke) that uploads only new or modified files to a self-hosted Google Apps Script Web App, using ultra-fast BLAKE3 SIMD hashing and Rayon multithreading before transferring, retrying transient failures with exponential backoff, supporting gitignore-style glob exclusions (`.syncignore`) and safe Restore from Drive, discovering AI agent context recursively (with collision-free Drive layout, nested repo backup, and persistent per-file exclusions), and running a three-tiered secret filter."
learnings:
  - "Batch Uploads & Orphan Reconciliation: Batch packaging for Claude context sync with live progress reporting, busy indicators for scans, and destructive action confirmations when purging duplicates or orphans in Google Drive."
  - "Crash-Safe Hash Index: The sync index is written to a temp file and swapped in atomically, so an interrupted run can never leave it empty."
  - "Three-Tiered Secret Filter: A filename blacklist, a regex scan of the first 64 KB for known token patterns (PAT, AWS, SSH), and a fail-closed sanitizer for MCP configuration files."
  - "Nested Repository & Worktree Detection: A BFS traversal that identifies git roots (both `.git` directories and linked worktree files) so tracked `CLAUDE.md` files are never misclassified as untracked scratch notes."
  - "No Silent Skips: Locked files or unlistable folders are reported as errors instead of counted as 'unchanged', so the 'Up to date' status can always be trusted."
  - "Native Rust Engine via FFI & BLAKE3 SIMD (v1.9.0): Integrated a native Rust cdylib crate with Rayon parallelism and SIMD-accelerated BLAKE3 hashing through a zero-allocation P/Invoke interop bridge, featuring transparent in-place hash index migration without re-uploading."
  - "Glob Exclusions & Safe Restore (v1.10.0): Pruned traversal via `.syncignore` rules and chunked Restore from Drive with atomic writes, path traversal rejection, and Windows Recycle Bin protection on overwrites."
  - "Collision-Free Layout & Nested Repo Backup (v1.12.0): Derives Drive paths from each Claude file's real location, backs up untracked Claude files inside nested git repositories, and persists per-file exclusions across rediscovery."
websiteUrl: "https://google-drive-work-sync.ana-catalina.com"
websiteActionText: "View Page"
product:
  tagline: "Back up work and AI sessions to Drive"
  intro: "A quiet tray app that syncs your changes to Drive, respects upload quotas, and strips private keys before anything leaves your computer."
  features:
    - icon: "ScanLine"
      title: "Metadata Fast-Path + BLAKE3 SIMD"
      text: "Checks modification timestamp and byte size first, computing a vector-accelerated BLAKE3 hash via native Rust engine only when metadata suggests real changes â€” unchanged files are never re-uploaded."
    - icon: "FolderTree"
      title: "AI Agent Context Discovery"
      text: "Breadth-first scans (levels 1-6) find CLAUDE.md files, agent skills, subagent prompts, memory files, hooks, and mods (~/.claude/mods/) across your workspaces automatically."
    - icon: "KeyRound"
      title: "Three-Tiered Secret Redaction"
      text: "A filename blacklist (.env, id_rsa), a 64 KB regex scan for token patterns, and a fail-closed MCP configuration sanitizer, all run before a file is staged for upload."
    - icon: "GitBranch"
      title: "Collision-Free Nested Repo Backup"
      text: "Backs up untracked Claude files even inside nested git repositories, deriving unique Drive paths from their real location and persisting per-file exclusions."
    - icon: "Clock"
      title: "Flexible Scheduler & Tray"
      text: "Configure background sync by weekday and run time, minimize to the system tray, and launch silently at logon."
    - icon: "ShieldCheck"
      title: "No Silent Skips"
      text: "Locked files and unlistable folders are reported as errors, with real-time scan and sync busy indicators, destructive action confirmations, and one-click retry with exponential backoff."
    - icon: "Filter"
      title: "Glob Exclusions & .syncignore"
      text: "Supports gitignore-style glob patterns globally and per folder via `.syncignore`, pruning excluded directories before scanning and suppressing false Drive orphans."
    - icon: "Download"
      title: "Safe Restore from Drive"
      text: "Lists and downloads backups in batches to original or alternate folders with atomic writes, Recycle Bin protection on overwrites, and hash index updates to prevent re-uploads."
  faq:
    - question: "Do I need the official Google Drive desktop client?"
      answer: "No. It connects directly to your own self-hosted Google Apps Script Web App and uploads only new or modified files in compact batches."
    - question: "How does it prevent private keys or tokens from leaking?"
      answer: "It runs a three-tier filter before any upload: a filename blacklist (.env, id_rsa), a 64 KB regex token scan, and a fail-closed MCP config sanitizer."
    - question: "Does it re-upload all my files on every sync run?"
      answer: "No. It checks file timestamp and size first, computing a BLAKE3 hash only when metadata changes and storing state in a crash-safe local index."
  platforms: ["Windows 11"]
  downloadUrl: "https://github.com/AnaCataVC/google-drive-work-sync/releases/latest"
  downloadLabel: "Download for Windows"
---

### Incremental Sync with Cryptographic Verification

**Google Drive Work Sync** pairs a metadata fast-path (timestamp and size) with ultra-fast **BLAKE3 SIMD** cryptographic verification via native Rust engine only when there are real signs of change, batching files into groups of up to 8 files or 9 MB to respect Google Apps Script's execution quotas.

*   **Crash-Safe Persistent Index:** Sync state is stored in `sync_hashes.json` via a temp-file write and atomic swap, preventing a corrupted index after an unexpected interruption.
*   **Transient Failure Recovery:** HTTP errors (429, 500, 503) are persisted and can be retried with a single click, re-hashing the current file before retrying.

### AI Agent Context Discovery & Security

*   **Git-Aware BFS Traversal:** Detects repository roots and linked worktrees to exclude them from the scan, and uses `git ls-files` to tell tracked documentation apart from untracked local scratch notes.
*   **Three-Layer Secret Redaction:** A known-filename filter, a regex scan for common token patterns, and an MCP configuration parser that fails closed on any doubt before the file is backed up.

> **Note**: The full source code, architectural decisions, and build instructions are available in the GitHub repository.
