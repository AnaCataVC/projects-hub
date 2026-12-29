---
title: "Prima Focus"
description: "Aplicación nativa de Android local-first construida con Kotlin Multiplatform, enfocada en la productividad mediante un sistema predictivo de prioridades, widgets con Jetpack Glance y sincronización P2P mediante Google Nearby Connections."
lastUpdated: 2026-12-28
icon: "/project-icons/prima-focus-icon.png"
githubUrl: "https://github.com/AnaCataVC/prima-focus"
websiteUrl: "https://prima-focus.ana-catalina.com"
isLiveApp: false
technologies: ["Kotlin Multiplatform", "Jetpack Compose", "Jetpack Glance", "Room Database v6", "P2P Nearby Connections"]
categories: ["Productividad", "Mobile", "Android"]
type: "mobile"
status: "Activo"
problem: "La parálisis por análisis y la falta de concentración al enfrentarse a listas de tareas largas y abrumadoras, sumada a la fricción de tener que abrir la app para consultar o completar tareas prioritarias."
solution: "Una suite de productividad local-first para Android nativo con motor predictivo de 'Tarea de Hoy', base de datos Room v6, widgets Glance, resolución LWW inmune a clock drift y sincronización P2P segura para batería mediante Google Nearby Connections."
learnings:
  - "Persistencia en Room Database v6 y Clock Drift: Migración a Room v6 con purga automática de lápidas (tombstones) y resolución LWW basada en versiones lógicas monótonas."
  - "Arquitectura Modular Kotlin Multiplatform: Dominio compartido (:shared) con motor predictivo de prioridades y resolución de conflictos determinista, desacoplado de la capa de UI de Android."
  - "Widgets Interactivos con Jetpack Glance: Widgets de inicio para visualizar y completar tareas prioritarias en 1 toque directo desde el launcher, con filtros de recurrencia y widget dedicado a tareas postergadas antiguas."
  - "Celebración de Tareas Antiguas y Motor Canvas: Modal de celebración con motor de confetti ligero y umbrales configurables de envejecimiento para incentivar el cierre de tareas postergadas."
  - "Disciplina de Alcance: Se dio de baja el cliente de escritorio en Java/Swing y su protocolo de sincronización LAN (servidor HTTP embebido, emparejamiento HMAC-SHA256) para enfocar el código exclusivamente en Android nativo, eliminando más de 2.400 líneas sin uso."
  - "Verificador de Actualizaciones In-App e Icono Adaptativo (v2.3.1): Diálogo de actualizaciones desde GitHub Releases, nota de privacidad e icono pastel centrado en la zona segura adaptativa."
websiteActionText: "Ver Página"
product:
  tagline: "Enfócate en lo importante, una tarea a la vez"
  intro: "Te ayuda a elegir tu prioridad del día y sincroniza tu teléfono con tu tablet de forma directa, sin cuentas, nube ni distracciones."
  features:
    - icon: "Lock"
      title: "Local-First (Privacidad Total)"
      text: "Toda tu información vive exclusivamente en tu dispositivo en Room Database v6 (SQLite). Sin servidores en la nube ni rastreo."
    - icon: "Zap"
      title: "Puntuación Predictiva Unificada"
      text: "Motor de dominio modular que analiza urgencias, decaimiento y plazos de forma determinista y reproducible para elegir tu Tarea de Hoy."
    - icon: "RadioTower"
      title: "Sincronización Móvil a Tablet"
      text: "Conecta directamente tu teléfono y tableta Android mediante Bluetooth y Wi-Fi Direct con Google Nearby Connections, sin internet ni router."
    - icon: "ShieldCheck"
      title: "Seguridad y Auto-Timeout P2P"
      text: "Protección de batería con apagado automático a los 45 segundos, límite de seguridad de 5 MB por paquete y modo explícito Anfitrión / Cliente."
    - icon: "ClockAlert"
      title: "Inmunidad a Desfase de Reloj"
      text: "Resolución Last-Write-Wins (LWW) protegida contra desfases de reloj mediante versiones lógicas incrementales y no-regresión de tareas."
    - icon: "LayoutGrid"
      title: "Widgets & Diseño Adaptativo"
      text: "Widgets interactivos para Android (Jetpack Glance) y vista dividida con calendario interactivo optimizado para tabletas."
  faq:
    - question: "¿Necesito conexión a internet o una cuenta para usarla?"
      answer: "No. Prima Focus es 100% local-first: todas tus tareas y prioridades se guardan en una base de datos SQLite en tu dispositivo, sin cuentas ni servidores."
    - question: "¿Cómo sincronizo mis tareas entre el teléfono y la tablet?"
      answer: "Usa conexión directa P2P por Bluetooth y Wi-Fi Direct con Google Nearby Connections, con apagado automático a los 45 segundos para cuidar tu batería."
    - question: "¿Puedo completar tareas sin abrir la aplicación?"
      answer: "Sí. Incluye widgets interactivos para la pantalla de inicio que te permiten ver tu Tarea de Hoy y marcarla como completada con un solo toque."
  platforms: ["Android"]
  downloadUrl: "https://github.com/AnaCataVC/prima-focus/releases/latest"
  downloadLabel: "Descargar App (Android APK)"
---

### Arquitectura KMP y Persistencia Room v6

**Prima Focus** es una suite de productividad local-first para Android nativo construida con estricta separación de responsabilidades:

*   **Núcleo Compartido KMP (`:shared`):** Capa de dominio en Kotlin puro con motor predictivo de prioridades y resolución determinista *Last-Write-Wins* (LWW) inmune a desfases de reloj (*clock drift*).
*   **Android Nativo (`:app`) & Room v6:** Interfaz en **Jetpack Compose** adaptativa para tablets y persistencia relacional en Room v6 con soporte de lápidas (*tombstones*) y purga automática a los 30 días.

### Sincronización P2P y Widgets Glance

*   **Sincronización P2P con Nearby Connections:** Selección de modo anfitrión/cliente mediante Google Nearby Connections para sincronización móvil-a-móvil sin conexión, con temporizador de desconexión automática a los 45 segundos y límite de 5 MB por transferencia.
*   **Widgets con Jetpack Glance:** Widgets interactivos de inicio para completar tareas prioritarias en 1 toque directo desde el launcher.

> **Nota**: El código fuente completo, la arquitectura modular KMP y las versiones oficiales compiladas están disponibles públicamente en el repositorio principal bajo licencia *Source-Available*.
