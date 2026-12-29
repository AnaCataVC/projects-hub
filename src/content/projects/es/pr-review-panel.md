---
title: "PR Review Panel"
description: "Aplicación nativa de bandeja del sistema para Windows (WPF / .NET 9) que muestra en tiempo real los Pull Requests de GitHub que esperan tu revisión o respuesta."
lastUpdated: 2026-12-28
icon: "/project-icons/pr-review-panel-icon.png"
githubUrl: "https://github.com/AnaCataVC/pr-review-panel"
websiteUrl: "https://pr-review-panel.ana-catalina.com"
isLiveApp: false
technologies: ["C# 13", ".NET 9", "WPF", "WinForms Tray", "GitHub GraphQL API", "GitHub CLI", "xUnit"]
categories: ["Windows", "Developer Tools", "Productividad", "GitHub"]
type: "desktop"
status: "En Desarrollo"
problem: "Perder el hilo de los Pull Requests donde eres revisora o de tus propios PRs con comentarios sin responder obliga a revisar GitHub manualmente, acumulando cuellos de botella en revisiones de código."
solution: "Una aplicación de escritorio ligera en la bandeja del sistema de Windows (.NET 9 / WPF) de solo lectura que consulta GitHub GraphQL usando el token de tu cuenta en GitHub CLI, clasifica por urgencia lo que espera por ti (Responder, Re-review, Revisar), agrupa tus PRs listos para mergear y notifica nuevos pendientes sin aprobar ni comentar nada por error."
learnings:
  - "Clasificación Determinista de Turnos en PRs: Evaluación de líneas de tiempo mediante GraphQL para distinguir si el último movimiento fue una solicitud de cambios, un hilo sin resolver o una nueva actualización del autor tras tu revisión."
  - "Integración Multi-Cuenta con GitHub CLI: Obtención del token específico para el login configurado desde `gh auth token`, operando correctamente aunque otra cuenta esté activa en la terminal."
  - "Rendimiento Gráfico en WPF a Alto DPI: Adopción del sistema de diseño Pastel-Tech en modo claro y oscuro omitiendo sombras de tarjeta por software para evitar bitmaps pesados en memoria."
  - "Detección Automática de PRs en Pausa: Filtrado de borradores, prefijos WIP y etiquetas de retención (`on hold`, `blocked`, `do not review`) para mantener la cola enfocada en trabajo accionable."
  - "Paletas de Acento y Botón de Ajustes Explícito: Selector de temas con colores personalizados separados para modo claro y oscuro, manteniendo legibilidad y consistencia en WPF."
websiteActionText: "Ver Página"
product:
  tagline: "Tus Pull Requests pendientes en tu bandeja"
  intro: "App de bandeja para Windows que muestra en tiempo real los Pull Requests que esperan tu revisión o respuesta en GitHub, sin salir del escritorio."
  features:
    - icon: "GitPullRequest"
      title: "Cola Priorizada 'Te Toca'"
      text: "Ordena automáticamente por urgencia tus PRs con comentarios por responder, re-reviews tras nuevos commits del autor y revisiones pendientes."
    - icon: "CheckCircle2"
      title: "Pestaña Listos para Mergear"
      text: "Reúne en una vista dedicada tus Pull Requests aprobados, sin estado draft ni etiquetas de pausa, listos para integrarse."
    - icon: "Shield"
      title: "100% Solo Lectura y Seguro"
      text: "Nunca aprueba, comenta ni fusiona nada. Lee el estado directamente desde GitHub usando el token local de tu cuenta en GitHub CLI."
    - icon: "Bell"
      title: "Contador en Bandeja y Alertas"
      text: "Muestra en el ícono de la bandeja cuántos PRs esperan por ti y lanza notificaciones nativas cuando aparece un nuevo pendiente."
    - icon: "UserCheck"
      title: "Soporte Multi-Cuenta y Organización"
      text: "Muestra el usuario @login activo en la cabecera y permite fijar cuenta o filtrar por organización desde el diálogo de configuración."
    - icon: "Palette"
      title: "Pastel-Tech Claro y Oscuro"
      text: "Sigue el tema de Windows automáticamente o permite fijar modo claro/oscuro, paletas de acento y colores personalizados independientes desde el botón de ajustes."
  faq:
    - question: "¿Puede aprobar o comentar Pull Requests por accidente?"
      answer: "No. PR Review Panel es estrictamente de solo lectura: consulta el estado en GitHub y te permite copiar el enlace o abrir el PR en el navegador."
    - question: "¿Cómo se autentica con mi cuenta de GitHub?"
      answer: "Solicita el token directamente a GitHub CLI (gh) para la cuenta configurada, por lo que funciona incluso si cambias de cuenta activa en tu terminal."
    - question: "¿Qué requisitos necesita en Windows?"
      answer: "Requiere Windows 10 u 11 con .NET 9 Desktop Runtime y GitHub CLI (gh) autenticado."
  platforms: ["Windows 10", "Windows 11"]
  downloadUrl: "https://github.com/AnaCataVC/pr-review-panel/releases/latest"
  downloadLabel: "Descargar para Windows"
---

### Monitorización de Pull Requests sin Fricción

**PR Review Panel** traslada la rutina de revisión de Pull Requests a un panel ligero en la bandeja del sistema de Windows:

*   **Cuatro Vistas Enfocadas:** Separa claramente *Te toca* (Responder, Re-review, Revisar), *Como revisora*, *Mis PRs* y *Listos para mergear*, mostrando el estado global de revisión y menú contextual con clic derecho para copiar enlace o abrir en GitHub.
*   **Configuración Simple y Arranque con Windows:** Permite elegir cuenta, organización, intervalo de refresco (2 a 240 min), tema del sistema y arranque automático al iniciar sesión desde el diálogo de configuración y el menú de bandeja, con instalador Inno Setup para Windows.

> **Nota**: Puedes explorar el código fuente, las pruebas unitarias y los binarios compilados en el repositorio de GitHub.
