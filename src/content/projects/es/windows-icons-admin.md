---
title: "Windows Icons Admin"
icon: "/project-icons/windows-icons-admin-icon.png"
description: "Utilidad de alto rendimiento para Windows 10 y 11 que automatiza la personalizaciÃ³n masiva de carpetas, aplicaciones y nodos del sistema, con motor de reglas, codificador PNG a ICO nativo y refresco instantÃ¡neo del shell."
lastUpdated: 2026-12-15
githubUrl: "https://github.com/AnaCataVC/windows-icons-admin"
websiteUrl: "https://windows-icons-admin.ana-catalina.com"
isLiveApp: false
technologies: ["C# 13", ".NET 9", "WinUI 3", "Windows App SDK", "Win32 P/Invoke", "xUnit", "Inno Setup"]
categories: ["Windows", "Herramientas", "PersonalizaciÃ³n", "WinUI 3"]
type: "desktop"
status: "Activo"
problem: "La personalizaciÃ³n de iconos de carpetas en Windows ha dependido histÃ³ricamente del diÃ¡logo manual carpeta por carpeta o de utilidades heredadas que corrompen archivos desktop.ini, carecen de historial reversible y obligan a reiniciar el Explorador de Windows perdiendo el estado de las ventanas abiertas."
solution: "Una aplicaciÃ³n moderna de escritorio en C# 13 y .NET 9 con interfaz Fluent (WinUI 3) desarrollada bajo estÃ¡ndares Cleanroom TDD. Integra motor de reglas con protecciÃ³n contra ReDoS, conversor PNG a ICO de 7 capas en memoria, inyecciÃ³n segura de desktop.ini con gestiÃ³n de atributos Win32 (ReadOnly/System), personalizaciÃ³n de nodos del Panel de NavegaciÃ³n de Windows 11 sin requerir elevaciÃ³n UAC, historial transaccional de deshacer y refresco en vivo con SHChangeNotify."
learnings:
  - "ProtecciÃ³n de Carpetas del Sistema y Shell Rollback (ADR-0002): ImplementaciÃ³n de SystemFolderGuard para salvaguardar rutas crÃ­ticas de Windows contra manipulaciÃ³n accidental de desktop.ini, complementado con transaccionalidad atÃ³mica y rollback seguro del shell."
  - "Atributo de Carpeta Win32 como Disparador del Shell: Windows Explorer ignora desktop.ini a menos que la carpeta tenga el atributo FILE_ATTRIBUTE_READONLY o FILE_ATTRIBUTE_SYSTEM. En directorios, este atributo no bloquea la escritura de archivos y actÃºa exclusivamente como seÃ±al interna para que el shell procese la personalizaciÃ³n."
  - "Refresco No Destructivo del Shell: Reiniciar explorer.exe destruye el estado de ventanas y la bandeja del sistema. Se logra un refresco instantÃ¡neo y limpio orquestando notificaciones Win32 duales: SHCNE_UPDATEITEM a nivel de ruta y SHCNE_ASSOCCHANGED para purgar la cachÃ© de iconos en memoria."
  - "ValidaciÃ³n de Integridad PNG contra Truncamiento: Los decodificadores estÃ¡ndar de imÃ¡genes procesan silenciosamente flujos PNG truncados sin bloque final IEND. Se implementÃ³ un parser de integridad por chunks para garantizar la validez binaria antes de codificar el archivo .ico."
  - "Desacoplamiento Estricto con Cleanroom TDD: La capa WindowsIconsAdmin.Core se diseÃ±Ã³ con cero dependencias de UI o APIs de Windows, congelando contratos formales y validando mediante pruebas unitarias independientes timeouts de expresiones regulares, concurrencia en disco, codificaciÃ³n binaria y asociaciones de registro del shell."
  - "Modos de Almacenamiento Central y PortÃ¡til: Soporte dual para almacenar iconos en un repositorio protegido en %LOCALAPPDATA% (manteniendo limpias las carpetas de usuario) o de forma portÃ¡til dentro del propio directorio para conservar los iconos en discos extraÃ­bles o unidades compartidas."
  - "Pipeline Masivo de Iconos de Apps y Accesos Directos (v1.1.0 / ADR-0004): Descubrimiento automÃ¡tico de aplicaciones instaladas, motor de estilizado determinista con previsualizaciÃ³n en vivo e inyecciÃ³n atÃ³mica en accesos directos del shell sin requerir elevaciÃ³n UAC."
websiteActionText: "Visitar Sitio"
product:
  tagline: "Orden y estilo para tus carpetas en Windows"
  intro: "Personaliza los iconos de tus carpetas con interfaz Fluent nativa, reglas automÃ¡ticas y conversiÃ³n de imÃ¡genes a ICO sin reiniciar el Explorador."
  features:
    - icon: "FolderTree"
      title: "PersonalizaciÃ³n Masiva"
      text: "Asigna iconos individuales o en lotes a mÃºltiples carpetas con vista previa interactiva, atajos de teclado (Ctrl+O, Ctrl+Z, Delete) y confirmaciÃ³n de seguridad en reglas."
    - icon: "Layers"
      title: "Codificador Nativo ICO de 7 Capas"
      text: "Genera binarios ICO con resoluciones desde 16x16 hasta 256x256 (capas BGRA DIB y compresiÃ³n PNG en 256px)."
    - icon: "SlidersHorizontal"
      title: "Motor de Reglas Inteligente"
      text: "Reglas automatizadas basadas en nombres (Contains, StartsWith, EndsWith, Regex) con protecciÃ³n contra ataques ReDoS."
    - icon: "RefreshCw"
      title: "Refresco Inmediato de Shell"
      text: "ActualizaciÃ³n en tiempo real vÃ­a SHChangeNotify de Win32 sin reiniciar explorer.exe ni cerrar tus ventanas abiertas."
    - icon: "Repeat"
      title: "Historial y Deshacer Transaccional"
      text: "Registro atÃ³mico de operaciones que permite restaurar iconos previos o el icono predeterminado con un solo clic."
    - icon: "HardDrive"
      title: "Almacenamiento Central y PortÃ¡til"
      text: "Elige entre almacenar iconos en %LOCALAPPDATA% o integrarlos directamente en carpetas portÃ¡tiles y unidades USB."
    - icon: "ShieldCheck"
      title: "InyecciÃ³n Segura de desktop.ini"
      text: "Preserva secciones preexistentes del usuario y gestiona atributos Win32 ReadOnly y System sin bloquear permisos."
    - icon: "MonitorCog"
      title: "Iconos del Sistema y Panel de NavegaciÃ³n"
      text: "Personaliza la Papelera de Reciclaje (vacÃ­a y llena), carpetas del sistema y nodos del Panel de NavegaciÃ³n de Windows 11 (Inicio, GalerÃ­a, Linux/WSL y OneDrive) sin requerir permisos de administrador."
    - icon: "Palette"
      title: "Estudio y Descubrimiento de Apps"
      text: "Inspecciona aplicaciones instaladas, estiliza iconos de accesos directos con superelipses y vista previa en vivo, y aplica cambios masivos de forma atÃ³mica."
  notice:
    title: "Seguridad y Rendimiento Nativo"
    text: "Windows Icons Admin se ejecuta 100% de forma local, no recopila datos de telemetrÃ­a y opera con permisos estÃ¡ndar de usuario para personalizar tus carpetas."
  catalog:
    title: "Capacidades de PersonalizaciÃ³n y Almacenamiento"
    items:
      - title: "PersonalizaciÃ³n por Lotes"
        description: "Aplica iconos a decenas de carpetas en segundos mediante selecciÃ³n mÃºltiple o escaneo recursivo."
        tags: ["Bulk Action", "FolderTree"]
      - title: "Reglas de Coincidencia"
        description: "Automatiza la identidad visual de proyectos de desarrollo, carpetas de clientes o librerÃ­as multimedia."
        tags: ["RuleEngine", "ReDoS Safe"]
      - title: "Modo Centralizado"
        description: "Consolida los archivos .ico en un almacÃ©n protegido en %LOCALAPPDATA% para evitar archivos sueltos en el directorio."
        tags: ["AppData", "Clean Folders"]
      - title: "Modo PortÃ¡til"
        description: "Incrusta los iconos como archivos ocultos dentro de la propia carpeta para conservar la personalizaciÃ³n en unidades USB."
        tags: ["Portable", "USB Drives"]
      - title: "Iconos del Sistema y NavegaciÃ³n"
        description: "Reemplaza iconos de la Papelera de Reciclaje, carpetas de Este equipo y nodos del Panel de NavegaciÃ³n de Windows 11 (Inicio, GalerÃ­a, Linux/WSL, OneDrive)."
        tags: ["Shell Icons", "Navigation Pane"]
  faq:
    - question: "Â¿Por quÃ© Windows no mostraba mis iconos personalizados con otras herramientas?"
      answer: "Windows Explorer requiere obligatoriamente que las carpetas tengan el atributo ReadOnly o System para procesar el archivo desktop.ini. Windows Icons Admin gestiona estos atributos automÃ¡ticamente sin restringir la escritura de tus archivos."
    - question: "Â¿Es necesario reiniciar el Explorador de Windows o el equipo?"
      answer: "No. La aplicaciÃ³n emite notificaciones nativas SHChangeNotify que invalidan la cachÃ© de iconos del shell al instante sin cerrar ventanas ni terminar explorer.exe."
    - question: "Â¿QuÃ© formatos y resoluciones de iconos genera?"
      answer: "Convierte cualquier imagen PNG a un binario .ico multi-resoluciÃ³n de 7 capas: 16x16, 24x24, 32x32, 48x48, 64x64, 128x128 (DIB sin compresiÃ³n BGRA) y 256x256 con compresiÃ³n PNG estÃ¡ndar."
    - question: "Â¿Puedo revertir los cambios si deseo volver al icono original?"
      answer: "SÃ­. Cada lote de cambios se almacena en un historial transaccional atÃ³mico que permite deshacer la personalizaciÃ³n y restaurar el estado original en cualquier momento."
  platforms: ["Windows 10 (1809+)", "Windows 11"]
  downloadUrl: "https://github.com/AnaCataVC/windows-icons-admin/releases/latest/download/WindowsIconsAdmin_Setup.exe"
  downloadLabel: "Descargar Instalador (.exe)"
---

### AutomatizaciÃ³n de Iconos y Arquitectura de Shell

**Windows Icons Admin** es una utilidad de personalizaciÃ³n del sistema para Windows 10 y 11 que moderniza la gestiÃ³n visual de directorios y accesos directos del shell:

*   **Motor de Reglas Automatizado:** Permite definir reglas declarativas (`Contains`, `StartsWith`, `EndsWith` y expresiones regulares seguras con timeouts contra ReDoS) para asociar iconos automÃ¡ticamente a Ã¡rboles de carpetas de desarrollo, librerÃ­as multimedia o repositorios.
*   **Codificador Nativo PNG a ICO Multi-Capa:** Motor de conversiÃ³n puro en memoria que genera binarios `.ico` de 7 resoluciones (16x16 hasta 256x256) cumpliendo con la especificaciÃ³n Win32 y validando la integridad de bloques PNG antes de la emisiÃ³n.
*   **GestiÃ³n Segura de `desktop.ini`:** Preserva secciones preexistentes y configura de forma transparente los atributos Win32 de directorio (`FILE_ATTRIBUTE_READONLY` / `FILE_ATTRIBUTE_SYSTEM`) indispensables para que el shell active la personalizaciÃ³n.

### MetodologÃ­a Cleanroom TDD y Control Transaccional

*   **Dominio Aislado con Contratos Formales:** La biblioteca central `WindowsIconsAdmin.Core` carece de dependencias externas o llamadas directas a UI. Sus especificaciones fueron congeladas en contratos formales y validadas con pruebas unitarias independientes ejecutadas en subsegundos.
*   **Historial de Deshacer AtÃ³mico:** AlmacÃ©n transaccional en disco con recuperaciÃ³n automÃ¡tica ante interrupciones, permitiendo revertir lotes completos de personalizaciÃ³n a su estado original.
*   **Refresco No Destructivo con `SHChangeNotify`:** OrquestaciÃ³n de eventos nativos de shell (`SHCNE_UPDATEITEM` y `SHCNE_ASSOCCHANGED`) para reflejar los cambios en el Explorador de inmediato sin reiniciar procesos del sistema ni alterar la barra de tareas.
