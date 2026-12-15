---
title: "Smart Calendar Manager"
icon: "/project-icons/smart-calendar-manager-icon.png"
description: "AplicaciÃ³n de escritorio nativa para Windows 11 (WinUI 3 / .NET 9) que une agendas laboral y personal vÃ­a feeds iCal secretos, bloquea disponibilidad sin OAuth y automatiza la preparaciÃ³n de videollamadas."
lastUpdated: 2026-12-15
githubUrl: "https://github.com/AnaCataVC/smart-calendar-manager"
isLiveApp: false
technologies: ["C# 13", ".NET 9", "WinUI 3", "Windows App SDK", "CommunityToolkit.Mvvm", "RFC 5545 iCalendar", "Google Apps Script", "xUnit"]
categories: ["Windows", "Productividad", "Herramientas de Desarrollador", "AutomatizaciÃ³n"]
type: "desktop"
status: "Activo"
problem: "Unificar la agenda personal y la laboral cuando el Workspace corporativo bloquea apps OAuth de terceros, sin exponer eventos personales al calendario del trabajo y sin perder tiempo preparando manualmente cada videollamada."
solution: "Una app de bandeja del sistema que lee feeds iCal secretos (RFC 5545) laborales y personales sin OAuth, genera un Google Apps Script que corre en la cuenta laboral para bloquear la disponibilidad personal con total privacidad ('ðŸ”’ Ocupada'), detecta reuniones con enlace de videollamada para alertar y abrir herramientas de notas minutos antes, y permite programar lanzamientos de apps o URIs por dÃ­a y hora sin sintaxis cron."
learnings:
  - "ConfiguraciÃ³n de Auto-Arranque en Windows 11: IntegraciÃ³n de `StartupHelper` para registro en el inicio de sesiÃ³n del sistema operativo acoplado al ciclo de vida en la bandeja del sistema."
  - "Bloqueo de Disponibilidad vÃ­a Apps Script de Primera Parte: GeneraciÃ³n de un script que corre en la cuenta laboral con los feeds personales embebidos, sorteando restricciones OAuth del Workspace sin exponer el detalle de los eventos."
  - "Parser iCalendar RFC 5545 sin Dependencias: ResoluciÃ³n de recurrencias (RRULE), plegado de lÃ­neas y zonas horarias (IANA vs Windows TimeZoneInfo) escrita desde cero."
  - "Tolerancia a Fallos por Feed: La agenda combina mÃºltiples feeds iCal y un feed caÃ­do nunca oculta los demÃ¡s."
  - "Lanzador Cron Visual con MÃ¡scaras de Bits: SelecciÃ³n de dÃ­as de la semana mediante `DayOfWeekFlags` y evaluaciÃ³n por `System.Threading.Timer` con 0% de CPU en reposo."
websiteUrl: "https://smart-calendar-manager.ana-catalina.com"
websiteActionText: "Ver PÃ¡gina"
product:
  tagline: "Une tu agenda laboral y personal"
  intro: "Bloquea tus horas personales en el calendario del trabajo, revisa todas tus reuniones en un solo lugar y prepara tus llamadas con total privacidad."
  features:
    - icon: "CalendarCheck2"
      title: "Varios Feeds iCal, Sin OAuth"
      text: "Agrega un feed iCal secreto laboral (RFC 5545) y los personales que quieras. La agenda las combina por hora y etiqueta cada evento; si un feed falla, los demÃ¡s se siguen mostrando."
    - icon: "Lock"
      title: "Bloqueo Privado de Disponibilidad (Apps Script)"
      text: "Un asistente genera un Google Apps Script con tus feeds personales incluidos. Corre en la cuenta laboral y crea bloqueos privados \"Ocupada\" â€” funciona aunque el Workspace bloquee apps OAuth de terceros. Los eventos recurrentes no se expanden."
    - icon: "Video"
      title: "AutomatizaciÃ³n Pre-ReuniÃ³n de PrecisiÃ³n"
      text: "Alertas antes de reuniones elegibles â€” 5 minutos por defecto, configurable de 0 a 60 â€” que abren Granola, con alcance solo laboral o todos los feeds. Omite automÃ¡ticamente eventos cancelados, reprogramados o rechazados."
    - icon: "AlarmClock"
      title: "Lanzador Visual Tipo Cron"
      text: "Selectores de dÃ­a en pÃ­ldoras, un selector de hora, y cualquier destino â€” ejecutables, esquemas URI personalizados (slack://, spotify://) o URLs. Cero consumo de CPU en reposo."
    - icon: "MonitorCog"
      title: "Fluent Design y Bandeja del Sistema"
      text: "Fondo Mica nativo de Windows 11, tarjetas Fluent modernas, y minimizaciÃ³n a la bandeja con acciones de menÃº contextual."
    - icon: "Repeat"
      title: "Parser RFC 5545 Sin Dependencias"
      text: "Un motor de calendario escrito desde cero: plegado de lÃ­neas, resoluciÃ³n de recurrencia (RRULE), y manejo de zonas horarias IANA/Windows, mÃ¡s detecciÃ³n de enlaces de reuniÃ³n para Meet, Zoom, Teams y Webex."
  faq:
    - question: "Â¿Funciona si mi empresa bloquea aplicaciones OAuth de terceros?"
      answer: "SÃ­. Lee tus calendarios mediante enlaces iCal secretos y genera un Google Apps Script que corre en tu propia cuenta laboral sin pedir permisos OAuth."
    - question: "Â¿Mis compaÃ±eros de trabajo verÃ¡n los detalles de mis eventos personales?"
      answer: "No. El script crea bloques privados con el tÃ­tulo 'Ocupada' en tu calendario laboral, ocultando por completo el nombre, lugar y descripciÃ³n real."
    - question: "Â¿CÃ³mo me ayuda a preparar mis videollamadas a tiempo?"
      answer: "Detecta enlaces de Meet, Zoom, Teams o Webex en tus eventos y te avisa minutos antes, abriendo automÃ¡ticamente tus herramientas de notas y la llamada."
  platforms: ["Windows 11"]
  downloadUrl: "https://github.com/AnaCataVC/smart-calendar-manager/releases/latest"
  downloadLabel: "Descargar para Windows"
---

### UnificaciÃ³n de Agendas sin OAuth

**Smart Calendar Manager** lee cualquier calendario mediante **feeds iCal secretos (RFC 5545)** â€” uno laboral y cualquier cantidad de personales â€” sin necesidad de flujos OAuth, combinÃ¡ndolos en una agenda diaria con detecciÃ³n de videollamadas (Google Meet, Zoom, Microsoft Teams, Webex).

*   **Bloqueo de Privacidad vÃ­a Apps Script:** Un asistente genera un Google Apps Script con los feeds personales embebidos que corre directamente en la cuenta laboral, creando bloqueos de disponibilidad ("ðŸ”’ Ocupada") sin exponer el contenido de los eventos personales.
*   **Motor iCalendar Propio:** Parser RFC 5545 sin dependencias externas con soporte de recurrencias (RRULE), plegado de lÃ­neas y resoluciÃ³n de zonas horarias IANA/Windows.

### AutomatizaciÃ³n Pre-ReuniÃ³n y Lanzador Programado

*   **PreparaciÃ³n AutomÃ¡tica de Videollamadas:** Alertas configurables antes de reuniones con enlace de video que abren herramientas como Granola junto con el enlace de la reuniÃ³n, con un banner descartable que recuerda las reuniones ignoradas entre sesiones.
*   **Lanzador Visual tipo Cron:** SelecciÃ³n de dÃ­as con mÃ¡scaras de bits (`DayOfWeekFlags`) y evaluaciÃ³n por `System.Threading.Timer`, soportando ejecutables, esquemas de URI personalizados (`slack://`, `spotify://`) y URLs.

> **Nota**: El cÃ³digo fuente completo, la configuraciÃ³n del Apps Script y las instrucciones de compilaciÃ³n estÃ¡n disponibles en el repositorio de GitHub.
