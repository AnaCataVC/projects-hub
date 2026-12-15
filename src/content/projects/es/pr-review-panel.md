---
title: "PR Review Panel"
description: "AplicaciÃ³n nativa de bandeja del sistema para Windows (WPF / .NET 9) que muestra en tiempo real los Pull Requests de GitHub que esperan tu revisiÃ³n o respuesta."
lastUpdated: 2026-12-15
icon: "/project-icons/pr-review-panel-icon.png"
githubUrl: "https://github.com/AnaCataVC/pr-review-panel"
websiteUrl: "https://pr-review-panel.ana-catalina.com"
isLiveApp: false
technologies: ["C# 13", ".NET 9", "WPF", "WinForms Tray", "GitHub GraphQL API", "GitHub CLI", "xUnit"]
categories: ["Windows", "Developer Tools", "Productividad", "GitHub"]
type: "desktop"
status: "En Desarrollo"
problem: "Perder el hilo de los Pull Requests donde eres revisora o de tus propios PRs con comentarios sin responder obliga a revisar GitHub manualmente, acumulando cuellos de botella en revisiones de cÃ³digo."
solution: "Una aplicaciÃ³n de escritorio ligera en la bandeja del sistema de Windows (.NET 9 / WPF) de solo lectura que consulta GitHub GraphQL usando el token de tu cuenta en GitHub CLI, clasifica por urgencia lo que espera por ti (Responder, Re-review, Revisar), agrupa tus PRs listos para mergear y notifica nuevos pendientes sin aprobar ni comentar nada por error."
learnings:
  - "ClasificaciÃ³n Determinista de Turnos en PRs: EvaluaciÃ³n de lÃ­neas de tiempo mediante GraphQL para distinguir si el Ãºltimo movimiento fue una solicitud de cambios, un hilo sin resolver o una nueva actualizaciÃ³n del autor tras tu revisiÃ³n."
  - "IntegraciÃ³n Multi-Cuenta con GitHub CLI: ObtenciÃ³n del token especÃ­fico para el login configurado desde `gh auth token`, operando correctamente aunque otra cuenta estÃ© activa en la terminal."
  - "Rendimiento GrÃ¡fico en WPF a Alto DPI: AdopciÃ³n del sistema de diseÃ±o Pastel-Tech en modo claro y oscuro omitiendo sombras de tarjeta por software para evitar bitmaps pesados en memoria."
  - "DetecciÃ³n AutomÃ¡tica de PRs en Pausa: Filtrado de borradores, prefijos WIP y etiquetas de retenciÃ³n (`on hold`, `blocked`, `do not review`) para mantener la cola enfocada en trabajo accionable."
websiteActionText: "Ver PÃ¡gina"
product:
  tagline: "Tus Pull Requests pendientes en tu bandeja"
  intro: "App de bandeja para Windows que muestra en tiempo real los Pull Requests que esperan tu revisiÃ³n o respuesta en GitHub, sin salir del escritorio."
  features:
    - icon: "GitPullRequest"
      title: "Cola Priorizada 'Te Toca'"
      text: "Ordena automÃ¡ticamente por urgencia tus PRs con comentarios por responder, re-reviews tras nuevos commits del autor y revisiones pendientes."
    - icon: "CheckCircle2"
      title: "PestaÃ±a Listos para Mergear"
      text: "ReÃºne en una vista dedicada tus Pull Requests aprobados, sin estado draft ni etiquetas de pausa, listos para integrarse."
    - icon: "Shield"
      title: "100% Solo Lectura y Seguro"
      text: "Nunca aprueba, comenta ni fusiona nada. Lee el estado directamente desde GitHub usando el token local de tu cuenta en GitHub CLI."
    - icon: "Bell"
      title: "Contador en Bandeja y Alertas"
      text: "Muestra en el Ã­cono de la bandeja cuÃ¡ntos PRs esperan por ti y lanza notificaciones nativas cuando aparece un nuevo pendiente."
    - icon: "UserCheck"
      title: "Soporte Multi-Cuenta y OrganizaciÃ³n"
      text: "Muestra el usuario @login activo en la cabecera y permite fijar cuenta o filtrar por organizaciÃ³n desde el diÃ¡logo de configuraciÃ³n."
    - icon: "Palette"
      title: "Pastel-Tech Claro y Oscuro"
      text: "Sigue el tema de Windows automÃ¡ticamente o permite fijar modo claro u oscuro desde el menÃº de bandeja, con inicio automÃ¡tico opcional."
  faq:
    - question: "Â¿Puede aprobar o comentar Pull Requests por accidente?"
      answer: "No. PR Review Panel es estrictamente de solo lectura: consulta el estado en GitHub y te permite copiar el enlace o abrir el PR en el navegador."
    - question: "Â¿CÃ³mo se autentica con mi cuenta de GitHub?"
      answer: "Solicita el token directamente a GitHub CLI (gh) para la cuenta configurada, por lo que funciona incluso si cambias de cuenta activa en tu terminal."
    - question: "Â¿QuÃ© requisitos necesita en Windows?"
      answer: "Requiere Windows 10 u 11 con .NET 9 Desktop Runtime y GitHub CLI (gh) autenticado."
  platforms: ["Windows 10", "Windows 11"]
  downloadUrl: "https://github.com/AnaCataVC/pr-review-panel/releases/latest"
  downloadLabel: "Descargar para Windows"
---

### MonitorizaciÃ³n de Pull Requests sin FricciÃ³n

**PR Review Panel** traslada la rutina de revisiÃ³n de Pull Requests a un panel ligero en la bandeja del sistema de Windows:

*   **Cuatro Vistas Enfocadas:** Separa claramente *Te toca* (Responder, Re-review, Revisar), *Como revisora*, *Mis PRs* y *Listos para mergear*, mostrando el estado global de revisiÃ³n y menÃº contextual con clic derecho para copiar enlace o abrir en GitHub.
*   **ConfiguraciÃ³n Simple y Arranque con Windows:** Permite elegir cuenta, organizaciÃ³n, intervalo de refresco (2 a 240 min), tema del sistema y arranque automÃ¡tico al iniciar sesiÃ³n desde el diÃ¡logo de configuraciÃ³n y el menÃº de bandeja, con instalador Inno Setup para Windows.

> **Nota**: Puedes explorar el cÃ³digo fuente, las pruebas unitarias y los binarios compilados en el repositorio de GitHub.
