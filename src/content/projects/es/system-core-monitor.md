---
title: "System Core Monitor"
icon: "/project-icons/system-core-monitor-icon.png"
description: "Panel interactivo de telemetrÃ­a HUD y suite de control de rendimiento para Windows en C# nativo (.NET WPF/XAML) en un Ãºnico ejecutable standalone de 585 KB sin dependencias externas."
lastUpdated: 2026-12-15
githubUrl: "https://github.com/AnaCataVC/system-core-monitor"
websiteUrl: "https://system-core-monitor.ana-catalina.com"
isLiveApp: false
technologies: ["C# 13", ".NET 9", "WPF", "XAML", "Win32 P/Invoke", "PowrProf.dll", "ntdll Kernel API", "AI & MCP Process Monitor"]
categories: ["Windows", "Rendimiento", "Herramientas", "TelemetrÃ­a"]
type: "desktop"
status: "Activo"
problem: "Monitores de recursos tradicionales pesados (basados en frameworks web/Electron o scripts interpretados) que consumen memoria RAM excesiva, provocan latencia en la interfaz y suelen disparar falsos positivos heurÃ­sticos en antivirus."
solution: "Un panel de telemetrÃ­a HUD y centro de comandos en C# nativo (.NET WPF/XAML) de solo 585 KB que combina mÃ©tricas P/Invoke de submilisegundo, monitor de sesiones de Agentes IA y servidores MCP, terminaciÃ³n de procesos en Ã¡rbol inverso, congelaciÃ³n con NtSuspendProcess y planes de energÃ­a en 1 clic."
learnings:
  - "Monitor de Agentes IA & MCP: TelemetrÃ­a en tiempo real de sesiones CLI (claude, gemini, cursor, antigravity) y servidores MCP con Reverse Tree Kill para evitar procesos huÃ©rfanos."
  - "Rastreo de Linaje de Agentes y EscÃ¡ner de Residuos: AgentLineageTracker agrupa sesiones huÃ©rfanas por su proceso padre finalizado, mientras AiAgentLeftoverScanner realiza un barrido de disco completo en busca de worktrees de git colgantes, directorios scratch obsoletos y logs huÃ©rfanos dejados por sesiones de agentes IA."
  - "DetecciÃ³n de Procesos Desbocados: HeurÃ­stica de CPU sostenida que advierte proactivamente sobre tareas descontroladas en segundo plano antes de requerir intervenciÃ³n manual con NtSuspendProcess."
  - "Control de Procesos a Nivel de Kernel: CongelaciÃ³n y reanudaciÃ³n segura de procesos desbocados con ntdll.dll (NtSuspendProcess / NtResumeProcess) y cierre elegante en dos fases."
  - "ConmutaciÃ³n EnergÃ©tica con PowrProf.dll: Alternancia instantÃ¡nea de perfiles de energÃ­a (PowerSetActiveScheme) combinada con recorte seguro de pÃ¡ginas de memoria inactivas (EmptyWorkingSet)."
  - "Limpiador Seguro Multizona: Purga higiÃ©nica de archivos temporales del sistema protegida contra enlaces simbÃ³licos (NTFS Junctions) y validaciÃ³n de marcas temporales duales."
  - "Usabilidad y LocalizaciÃ³n ES/EN (v3.8.0): Cobertura bilingÃ¼e completa en vistas y detalles de procesos, exportaciÃ³n de snapshots del dashboard, filtros de bÃºsqueda, confirmaciones de seguridad y ajustes de inicio/ventana."
  - "Almacenamiento, Docker/WSL y ModernDialog (v3.9.1): Vista de almacenamiento con KPIs, FolderSizeScanner bajo demanda (top-10), acciones de Docker prune y compactaciÃ³n VHDX con PowerShell 7+, y diÃ¡logos sin bordes adaptados al tema."
websiteActionText: "Visitar Sitio"
product:
  tagline: "El pulso de tu PC y sesiones IA al instante"
  intro: "Revisa el uso de CPU y memoria, supervisa tus sesiones de Claude y Gemini, y limpia archivos temporales o tareas colgadas desde una app rÃ¡pida y ligera."
  features:
    - icon: "Cpu"
      title: "TelemetrÃ­a Win32 P/Invoke"
      text: "CÃ¡lculos delta de alta precisiÃ³n con GetSystemTimes y GlobalMemoryStatusEx estructurado por referencia, sin presiÃ³n sobre el Garbage Collector."
    - icon: "Bot"
      title: "Agentes IA & Servidores MCP"
      text: "Observabilidad en tiempo real de Claude Code CLI, Gemini y servidores MCP compilados (Go, Rust, Node, Python) con telemetrÃ­a de CPU y RAM dedicada."
    - icon: "FileClock"
      title: "Mantenimiento de Transcripts IA"
      text: "Escaneo y depuraciÃ³n inteligente de historiales .jsonl (>7 dÃ­as) con ventana de gracia inviolable de 24h y protecciÃ³n de archivos de configuraciÃ³n."
    - icon: "PowerOff"
      title: "Conmutador de EnergÃ­a Win32"
      text: "Cambio instantÃ¡neo de planes de energÃ­a (Equilibrado, Alto Rendimiento, Ahorro) en 0.01 ms con PowrProf.dll, sin requerir permisos de Administrador."
    - icon: "Trash2"
      title: "Limpiador Temp & RAM Optimizer"
      text: "Limpieza multizona de archivos temporales antiguos (>24h), vaciado de pÃ¡ginas en desuso con EmptyWorkingSet y podado de cachÃ©s de compilaciÃ³n."
    - icon: "Gauge"
      title: "Centro de Mando en 1 Clic"
      text: "Modo Turbo, vaciado de cachÃ© DNS, suspensiÃ³n/reanudaciÃ³n de procesos desbocados y rescate de aplicaciones colgadas, todo con llamadas nativas al kernel."
    - icon: "MonitorSmartphone"
      title: "Aceleradores GPU & NPU"
      text: "DetecciÃ³n de hardware grÃ¡fico DirectX DXGI y coprocesadores neuronales NPU de IA mediante llamadas nativas SetupAPI."
    - icon: "ScanEye"
      title: "Inspector 360Â° y Guarda PID"
      text: "Cierre elegante en dos fases (WM_CLOSE), terminaciÃ³n de Ã¡rboles en orden inverso y protecciÃ³n contra reciclaje de PID de Windows."
    - icon: "LayoutGrid"
      title: "ErgonomÃ­a Visual Bento"
      text: "TipografÃ­a ampliada a 14-16px, iconos vectoriales nÃ­tidos de 20x20, panel de navegaciÃ³n de 240px y 4 temas dinÃ¡micos en XAML."
  notice:
    title: "GarantÃ­a de Seguridad y Privacidad"
    text: "System Core Monitor no recopila datos personales, no envÃ­a telemetrÃ­a externa a servidores remotos y no instala servicios ocultos. CÃ³digo 100% auditable y transparente."
  catalog:
    title: "GuÃ­a de Botones de AcciÃ³n y Control Nativo"
    items:
      - title: "ðŸš€ Modo Turbo"
        description: "Conmuta el plan de energÃ­a a Alto Rendimiento (desestaciona nÃºcleos de CPU) y purga agresivamente la memoria RAM fÃ­sica en procesos de usuario."
        tags: ["PowrProf.dll", "EmptyWorkingSet"]
      - title: "ðŸŒ Vaciar DNS"
        description: "Purga instantÃ¡neamente la cachÃ© de nombres DNS del sistema operativo en 0.01 ms para solucionar errores de red y webs no disponibles."
        tags: ["dnsapi.dll", "DnsFlushResolverCache"]
      - title: "ðŸ§¹ Limpiar Temporales"
        description: "Purga archivos residuales en %TEMP%, Windows\\Temp y WinSxS (>24h). Blindado contra escape de Junctions NTFS y guarda de doble timestamp."
        tags: ["Multizone SafeTempCleaner"]
      - title: "ðŸ—„ï¸ Transcripts IA"
        description: "Escanea y libera cientos de megabytes de historiales inactivos de Claude Code y Gemini conservando Ã­ntegras tus sesiones de trabajo activas."
        tags: ["AiTranscriptCleaner", "Retention"]
      - title: "â¸ï¸ Suspender y Reanudar"
        description: "Congela procesos desbocados bajando su consumo a 0% CPU sin cerrarlos ni perder informaciÃ³n, con reactivaciÃ³n instantÃ¡nea."
        tags: ["ntdll.dll", "NtSuspendProcess"]
      - title: "âš¡ Rescate de Procesos"
        description: "DetecciÃ³n de aplicaciones colgadas (IsResponding == false) con solicitud de cierre elegante y terminaciÃ³n segura de subprocesos huÃ©rfanos."
        tags: ["Graceful Close", "Tree Terminate"]
  screenshots:
    - src: "/product-screenshots/system-core-monitor/dashboard.png"
      alt: "Dashboard de System Core Monitor mostrando telemetrÃ­a de CPU y RAM, sesiones activas de Claude Code y Gemini, y mantenimiento de transcripts IA"
  faq:
    - question: "Â¿Requiere privilegios de Administrador (UAC) para funcionar?"
      answer: "No. Toda la telemetrÃ­a de CPU, RAM, discos, red, conmutaciÃ³n de planes de energÃ­a, agentes IA y limpieza de archivos temporales opera con permisos normales de usuario estÃ¡ndar."
    - question: "Â¿Por quÃ© el ejecutable es tan ligero (617 KB)?"
      answer: "A diferencia de monitores construidos con Electron que empaquetan Chromium y Node (>150 MB), System Core Monitor estÃ¡ compilado en C# nativo sobre .NET 9 con cero dependencias externas de terceros."
    - question: "Â¿CÃ³mo detecta los agentes IA y servidores MCP?"
      answer: "Examina los Ã¡rboles de procesos nativos de Toolhelp32 identificando ejecutables de Claude CLI, Gemini y servidores MCP (Go, Rust, Node, Python), calculando su consumo de recursos agregado."
    - question: "Â¿Es seguro el limpiador de transcripts IA?"
      answer: "SÃ­. Aplica una ventana de gracia inviolable de 24 horas para nunca tocar sesiones recientes, verifica que el PID no estÃ© activo y protege listas negras de configuraciÃ³n (CLAUDE.md, GEMINI.md, settings.json)."
  platforms: ["Windows 10 (1809+)", "Windows 11"]
  downloadUrl: "https://github.com/AnaCataVC/system-core-monitor/releases/latest/download/SystemCoreMonitor-Setup.exe"
  downloadLabel: "Descargar Instalador (.exe)"
---

### Arquitectura Nativa Win32 y Sesiones de Agentes IA

**System Core Monitor** es un centro de comandos de alto rendimiento compactado en un Ãºnico ejecutable *standalone* de **585 KB** con cero dependencias externas:

*   **P/Invoke y TelemetrÃ­a HUD (<0.01 ms):** Consulta de contadores de hardware y red mediante llamadas directas a APIs nativas de Win32, sin la latencia de WMI ni runtimes externos.
*   **Monitor de Agentes IA & Servidores MCP:** DetecciÃ³n en vivo de sesiones de desarrollo (`claude.exe`, `gemini.exe`, `cursor.exe`, `antigravity.exe`) y subprocesos MCP, con terminaciÃ³n jerÃ¡rquica en Ã¡rbol inverso (*Reverse Topological Tree Kill*) que elimina procesos huÃ©rfanos en segundo plano.
*   **Linaje de Agentes y EscÃ¡ner de Residuos:** `AgentLineageTracker` agrupa sesiones huÃ©rfanas por su proceso padre finalizado, y `AiAgentLeftoverScanner` ejecuta un barrido de disco completo en busca de worktrees de git colgantes, directorios scratch obsoletos y logs huÃ©rfanos.

### Control a Nivel de Kernel y OptimizaciÃ³n

*   **Control de Procesos en Kernel (`ntdll.dll`):** SuspensiÃ³n y reactivaciÃ³n instantÃ¡nea de hilos con `NtSuspendProcess` y `NtResumeProcess` para congelar tareas intensivas sin perder datos, junto a un protocolo de cierre elegante en dos fases con detecciÃ³n de System Tray.
*   **Centro de Comandos en 1 Clic:** ConmutaciÃ³n de esquemas de energÃ­a mediante `PowrProf.dll`, modo Turbo con recorte de memoria RAM (`EmptyWorkingSet`), vaciado de cachÃ© DNS y limpiador multizona inmune a *Junctions* de NTFS.
*   **Almacenamiento y Mantenimiento Docker/WSL:** EscÃ¡ner de carpetas bajo demanda (`FolderSizeScanner`), limpieza de Docker Desktop con detecciÃ³n de estado, compactaciÃ³n VHDX de WSL mediante `pwsh.exe` y diÃ¡logos `ModernDialog` adaptados al tema.

> **Nota**: Puedes descargar el ejecutable standalone `.exe` directamente desde la secciÃ³n de Releases en GitHub sin necesidad de instaladores.
