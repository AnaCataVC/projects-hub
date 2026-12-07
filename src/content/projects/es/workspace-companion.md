---
title: "Workspace Companion"
description: "Micro-herramienta flotante nativa para Windows (System Tray y Spotlight) para gestionar Git Worktrees, lanzadores desacoplados de IDEs y terminales, y alternancia de cuentas de GitHub CLI en 1 clic."
lastUpdated: 2026-12-07
icon: "/project-icons/workspace-companion-icon.png"
githubUrl: "https://github.com/AnaCataVC/workspace-companion"
websiteUrl: "https://workspace-companion.ana-catalina.com"
isLiveApp: false
technologies: ["Rust", "Tauri v2", "Svelte 5", "TypeScript", "Tailwind CSS", "Git Porcelain Protocol", "GitHub CLI"]
categories: ["Developer Tools", "Productividad", "Windows"]
type: "desktop"
status: "Activo"
problem: "Fricción constante al trabajar con múltiples ramas en paralelo con Git Worktrees, limpiar carpetas huérfanos sin perder cambios y cambiar de identidad en GitHub CLI entre cuentas personales y corporativas."
solution: "Una micro-aplicación de escritorio residente en el System Tray (<40 MB RAM) con ventana Spotlight que ofrece descubrimiento recursivo de Git worktrees, sincronización no destructiva en 1 clic a la rama principal (ADR-0007), cajón de ramas en línea, presets de limpieza atómica rápida, lanzadores independientes para IDEs y terminales, conmutación de cuentas GitHub CLI en 1 clic, y resolución en 1 clic de worktrees sucios o bloqueados con notificaciones Toast."
learnings:
  - "Navegación Keyboard-First y Paridad de Vistas: Control completo por atajos de teclado sin despegar las manos del teclado, sincronizando acciones rápidas y paridad funcional entre vistas flotantes."
  - "Sincronización No Destructiva a Rama Principal (ADR-0007): Actualización de repositorios en 1 clic hacia main/master mediante fast-forward seguro con verificación previa de estado limpio y cajón de ramas en línea."
  - "Lanzadores Duales Independientes (ADR-0004): Resolución directa de ejecutables GUI (VS Code, Antigravity, Cursor, Windsurf) y consolas (Windows Terminal, Git Bash, AGY CLI) sin ventanas parpadeantes."
  - "Limpiador Seguro de Worktrees Huérfanos: Algoritmo de poda con pre-flight dirty checks, prevención de falsos positivos en el worktree raíz y notificaciones Toast nativas de Windows."
  - "Limpiador Masivo de Ramas Git (ADR-0006): Limpieza de ramas locales con selección múltiple que distingue guardas de seguridad omitidas de fallos reales de git, mostrando el estado de merge y remoto directamente en la vista de worktrees."
  - "Resolución de Worktrees Sucios y Bloqueados: Acciones de Stash en 1 clic y Descarte con doble confirmación, además de un flujo de Forzar Desbloqueo y Eliminar para worktrees bloqueados por procesos de agentes externos."
  - "Gestión de Git Worktrees en Árbol: Parser de protocolo Porcelain en hilos secundarios con dock a 1 clic para alternar ramas y conmutación de cuentas GitHub CLI."
  - "Interfaces Reactivas Ultraligeras con Svelte 5 (Runes) y Tauri v2 con anclaje dinámico a la barra de tareas y memoria inferior a 35 MB."
  - "Optimización de Metadatos de Commits en Lote (v2.6.1): Extracción masiva de autores, fechas y mensajes de commits para todos los worktrees en una única invocación de git show -s, evitando el overhead de subprocesos repetitivos y eliminando desincronizaciones de reloj."
  - "Suspensión de WebView2 y Consultas Unificadas (v2.7.1): Suspensión automática de WebView2 en segundo plano, lectura directa de gh hosts.yml local y agrupación por fotograma de eventos de escaneo."
websiteActionText: "Ver Página"
product:
  tagline: "Gestiona Git worktrees y cuentas de GitHub"
  intro: "Un panel en la bandeja del sistema para saltar entre ramas con Git worktrees, limpiar carpetas de proyectos y alternar cuentas de GitHub en un clic."
  features:
    - icon: "Terminal"
      title: "Cero Parpadeo de Consola"
      text: "Las ejecuciones de Git y GitHub CLI en segundo plano corren con flags Win32 de bajo nivel que evitan ventanas emergentes, para que nunca más veas una consola parpadear."
    - icon: "UserCog"
      title: "Cambio de Identidad GitHub en 1 Clic"
      text: "Alterna sin fricción entre perfiles personales y corporativos de GitHub CLI. La detección automática de contexto asocia la carpeta activa con la identidad correcta."
    - icon: "Trash2"
      title: "Limpiador Seguro de Worktrees Huérfanos"
      text: "Detecta worktrees cuya rama remota fue eliminada o mergeada. Incluye verificaciones obligatorias de estado sucio antes de actuar, para evitar pérdida accidental de datos."
    - icon: "Search"
      title: "Ventana Flotante Spotlight"
      text: "Vive silenciosamente en la bandeja del sistema de Windows consumiendo menos de 40 MB de RAM. Aparece junto a la barra de tareas al activarse y se oculta sola al perder el foco."
    - icon: "Code2"
      title: "Lanzamiento Multi-Editor en 1 Clic"
      text: "Detecta automáticamente IDEs instalados como VS Code, Cursor, Windsurf, Neovim y Windows Terminal. Abre cualquier worktree en tu editor favorito con un clic."
    - icon: "GitBranch"
      title: "Parsing del Protocolo Git Porcelain"
      text: "El parsing determinista de la salida legible por máquina de git worktree list maneja repos bare, estados bloqueados y HEADs desacoplados en cualquier instalación de Git localizada."
  faq:
    - question: "¿Cómo evita borrar por accidente cambios sin guardar en un worktree?"
      answer: "Antes de eliminar cualquier carpeta o rama, verifica si hay archivos modificados o sin seguimiento y ofrece guardarlos en Stash o confirmar el descarte."
    - question: "¿Qué editores y terminales puede abrir directamente?"
      answer: "Detecta ejecutables instalados como VS Code, Cursor, Windsurf, Antigravity, Windows Terminal y Git Bash, abriéndolos sin parpadeos de consola."
    - question: "¿Cómo funciona el cambio rápido de cuenta de GitHub?"
      answer: "Ejecuta la alternancia de perfil en GitHub CLI con un solo clic desde la bandeja del sistema para cambiar al instante entre tu cuenta personal y la del trabajo."
  platforms: ["Windows 11"]
  downloadUrl: "https://github.com/AnaCataVC/workspace-companion/releases/latest"
  downloadLabel: "Descargar para Windows"
---

### Arquitectura Rust & Tauri v2 con Svelte 5

**Workspace Companion** combina la seguridad de memoria de **Rust** con la reactividad de **Svelte 5 (Runes)** sobre **Tauri v2**:

*   **Motor Git Porcelain en Rust:** Parser de salida estructurada (`git worktree list --porcelain`) que ejecuta comandos asíncronos en subprocesos con el flag `CREATE_NO_WINDOW`, eliminando cualquier parpadeo de consolas en Windows.
*   **Ventana Flotante Spotlight & System Tray:** Interfaz con atajo global anclada al área de notificación de la barra de tareas, con un consumo ligero inferior a **40 MB de RAM**.

### Lanzadores Duales y Poda Segura de Worktrees

*   **Lanzadores Desacoplados de IDE y Terminal (ADR-0004):** Lanzamiento en 1 clic de editores (VS Code, Antigravity IDE, Cursor) y consolas de desarrollo con resolución directa de binarios y conmutación ágil de identidades en GitHub CLI (`gh auth switch`).
*   **Poda de Huérfanos y Notificaciones Toast:** Detección de ramas remotas eliminadas con salvaguarda *dirty check*, prevención estricta de falsos positivos en la raíz del repositorio y alertas Toast nativas del sistema.

### Limpiador Masivo de Ramas y Resolución de Conflictos en Worktrees

*   **Limpiador Masivo de Ramas (ADR-0006):** Limpieza de ramas locales con selección múltiple que distingue guardas de seguridad omitidas de fallos reales de git, con estado de merge y remoto expuesto directamente en la lista de worktrees.
*   **Resolución de Worktrees Sucios y Bloqueados:** Acciones de Stash en 1 clic y Descarte con doble confirmación en el selector de ramas, más un flujo de Forzar Desbloqueo y Eliminar en el borrado masivo para worktrees bloqueados por procesos de agentes externos.

> **Nota**: Puedes explorar el código fuente, consultar las Decisiones de Arquitectura (ADRs) y compilar la aplicación para Windows desde el repositorio en GitHub.
