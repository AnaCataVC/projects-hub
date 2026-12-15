---
title: "Screen Health Guardian"
icon: "/project-icons/screen-health-guardian-icon.png"
description: "AplicaciÃ³n de escritorio nativa y ultraligera para Windows que promueve la salud visual y postural monitoreando la actividad real del usuario con soporte multimonitor."
lastUpdated: 2026-12-15
githubUrl: "https://github.com/AnaCataVC/screen-health-guardian"
websiteUrl: "https://screen-health-guardian.ana-catalina.com"
isLiveApp: false
technologies: ["C#", ".NET 9", "WPF", "XAML", "Win32 API", "Multi-Monitor", "Habit Tracking", "Fluent Design"]
categories: ["Salud", "Windows", "Productividad"]
type: "desktop"
status: "Activo"
problem: "Fatiga visual y sobrecarga postural tras largas horas continuas frente a la pantalla, sumado a las limitaciones de herramientas empaquetadas en Python (PyInstaller) que generaban falsos positivos en antivirus y falta de cobertura multimonitor."
solution: "Una aplicaciÃ³n de escritorio nativa en C# y .NET 9 con WPF y aceleraciÃ³n por GPU que actÃºa como un servicio ultraligero en la bandeja del sistema (12â€“16 MB RAM, <0.1% CPU), detecta inactividad con Win32 GetLastInputInfo, proyecta overlays translÃºcidos multimonitor para descansos visuales (regla 20-20-20) y postura, y ofrece mÃ©tricas de adherencia con retenciÃ³n de 6 meses."
learnings:
  - "Soporte Multimonitor y ComposiciÃ³n DWM: ProyecciÃ³n sincronizada y configurable de ventanas de alerta traslÃºcidas en todas las pantallas activas con escalado DPI mixto independiente."
  - "Seguimiento de Adherencia y Ventana Rodante de 6 Meses: ImplementaciÃ³n de StatsService con agregaciÃ³n atÃ³mica de descansos respetados, pospuestos y saltados, persistencia en JSON y visualizaciÃ³n con barras de ratio apiladas."
  - "EvoluciÃ³n ArquitectÃ³nica (Python âž¡ï¸ C# / .NET): EliminaciÃ³n total de falsos positivos en Windows Defender al reemplazar PyInstaller con ejecutables nativos compilados en .NET 9."
  - "OptimizaciÃ³n de Recursos en Daemons Residentes: ReducciÃ³n del uso continuo de RAM de ~50 MB a solo 12â€“16 MB y reducciÃ³n del consumo de CPU por debajo del 0.1% mediante DispatcherTimer nativo sin contenciÃ³n de GIL."
  - "IntegraciÃ³n Nativa con el Sistema Operativo: SustituciÃ³n de locks por sockets TCP por un System.Threading.Mutex nativo de Win32 y desacoplamiento del System Tray mediante H.NotifyIcon.Wpf."
websiteActionText: "Visitar Sitio"
product:
  tagline: "Cuida tu vista y postura frente al PC"
  intro: "Te avisa cuÃ¡ndo descansar la vista o estirarte en el PC, contando solo cuando usas el teclado o el mouse y pausÃ¡ndose si te alejas."
  features:
    - icon: "Eye"
      title: "Descanso Visual"
      text: "Sigue la regla 20-20-20. Cada 20 minutos de trabajo activo, te recordamos mirar a 6 metros (20 pies) de distancia durante 20 segundos para relajar tu vista."
    - icon: "Armchair"
      title: "Control de Postura"
      text: "Evita los dolores de espalda. Recibe alertas no intrusivas cada 45 minutos para corregir tu postura, estirarte y asegurarte de mantener la espalda recta."
    - icon: "Activity"
      title: "DetecciÃ³n Inteligente"
      text: "Solo se cuenta el tiempo de actividad real (teclado o mouse mediante Win32). Si te levantas de tu escritorio, los contadores se pausan de forma automÃ¡tica sin consumir CPU."
    - icon: "TrendingUp"
      title: "Registro de HÃ¡bitos y EstadÃ­sticas"
      text: "Cuenta regresiva guiada de 20 segundos con estadÃ­sticas semanales vs. histÃ³ricas de pausas respetadas y saltadas, con retenciÃ³n rodante de 6 meses."
    - icon: "SlidersHorizontal"
      title: "Totalmente Configurable"
      text: "Ventana de preferencias rediseÃ±ada con pestaÃ±as segmentadas para personalizar intervalos, sonidos, inicio con Windows y mÃ©tricas."
  faq:
    - question: "Â¿Consume mucha memoria RAM o procesador en segundo plano?"
      answer: "No. Es una app nativa en .NET 9 que vive en la bandeja del sistema usando entre 12 y 16 MB de RAM y menos del 0.1% de CPU."
    - question: "Â¿QuÃ© pasa si me levanto del escritorio y dejo el PC encendido?"
      answer: "Detecta automÃ¡ticamente cuando dejas de usar el teclado o el mouse y pausa los contadores para no interrumpirte apenas regreses."
    - question: "Â¿Funciona si trabajo con dos o mÃ¡s monitores conectados?"
      answer: "SÃ­. Proyecta el recordatorio visual de forma sincronizada en todas tus pantallas activas, respetando la escala y resoluciÃ³n de cada una."
  platforms: ["Windows 10", "Windows 11"]
  downloadUrl: "https://github.com/AnaCataVC/screen-health-guardian/releases/latest"
  downloadLabel: "Descargar Instalador (.exe)"
---

### Arquitectura Nativa de Escritorio (.NET 9 / WPF)

**Screen Health Guardian** fue reescrito desde cero en C# y .NET 9 tras superar las limitaciones de consumo y falsos positivos heurÃ­sticos asociados a empaquetadores como PyInstaller:

*   **Daemon Ultraligero en System Tray:** Opera en segundo plano con una huella de memoria de **12â€“16 MB de RAM** y menos del **0.1% de CPU**, utilizando `H.NotifyIcon.Wpf` y un mutex global de Win32 para ejecuciÃ³n de instancia Ãºnica.
*   **DetecciÃ³n de Inactividad con Win32:** Llamada P/Invoke a `GetLastInputInfo` para pausar contadores automÃ¡ticamente si el usuario se retira del escritorio, asegurando que solo se contabilice el tiempo de exposiciÃ³n visual activa.

### Soporte Multimonitor, HÃ¡bitos y ComposiciÃ³n DWM

*   **Overlays TranslÃºcidos con AceleraciÃ³n GPU:** Renderizado simultÃ¡neo de alertas visuales sincronizadas en todas las pantallas detectadas mediante `Screen.AllScreens`, adaptÃ¡ndose a configuraciones de DPI mixto y orientaciÃ³n vertical/horizontal.
*   **MÃ©tricas de Cumplimiento y Ventana Rodante de 6 Meses:** Registro automÃ¡tico de pausas respetadas, pospuestas y saltadas mediante `StatsService`, visualizando el ratio semanal vs. histÃ³rico en barras de adherencia y una ventana de ajustes reorganizada en pestaÃ±as segmentadas.
*   **EvoluciÃ³n ArquitectÃ³nica Python â†’ C#/.NET:** La migraciÃ³n desde un prototipo PyInstaller eliminÃ³ completamente los falsos positivos en Windows Defender, redujo la huella de RAM de ~50 MB a 12â€“16 MB y eliminÃ³ la contenciÃ³n del GIL en bucles de temporizador de alta frecuencia.

> **Nota**: Puedes descargar el instalador standalone `.exe` o el binario sin dependencias directamente desde la secciÃ³n de Releases en GitHub.
