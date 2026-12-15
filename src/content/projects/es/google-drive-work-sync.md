---
title: "Google Drive Work Sync"
icon: "/project-icons/google-drive-work-sync-icon.png"
description: "AplicaciÃ³n de escritorio nativa para Windows 11 (WinUI 3 / .NET 9) que sincroniza carpetas de trabajo y contexto de agentes IA hacia Google Drive mediante motor nativo Rust con BLAKE3 SIMD y Google Apps Script."
lastUpdated: 2026-12-15
githubUrl: "https://github.com/AnaCataVC/google-drive-work-sync"
isLiveApp: false
technologies: ["C# 13", ".NET 9", "Rust", "WinUI 3", "Windows App SDK", "BLAKE3 SIMD", "P/Invoke FFI", "Google Apps Script", "xUnit"]
categories: ["Windows", "Productividad", "Herramientas de Desarrollador", "AutomatizaciÃ³n"]
type: "desktop"
status: "Activo"
problem: "Mantener sincronizadas carpetas de trabajo y el contexto de agentes IA (CLAUDE.md, skills, memorias) hacia Google Drive sin depender de clientes de sincronizaciÃ³n pesados ni de subir archivos sin cambios reales, evitando ademÃ¡s fugas accidentales de secretos."
solution: "Una app de bandeja del sistema en WinUI 3 con motor nativo en Rust (FFI P/Invoke) que sube solo archivos nuevos o modificados a un Google Apps Script Web App propio, usando hashing ultraveloz BLAKE3 SIMD y Rayon multihilo antes de transferir, con reintentos con backoff exponencial, exclusiones glob estilo gitignore (`.syncignore`), restauraciÃ³n segura desde Drive, descubrimiento recursivo de contexto IA (con layout sin colisiones en Drive, respaldo en repositorios anidados y exclusiones persistentes por archivo) y filtro de secretos en tres capas."
learnings:
  - "Subida en Lotes y ReconciliaciÃ³n de HuÃ©rfanos: Empaquetado en lotes para sincronizaciÃ³n de contexto de Claude con progreso en vivo, indicadores de escaneo y confirmaciÃ³n de acciones destructivas al limpiar duplicados o huÃ©rfanos en Google Drive."
  - "Ãndice de Hashes a Prueba de CaÃ­das: Escritura del Ã­ndice de sincronizaciÃ³n en un archivo temporal con swap atÃ³mico, para que una ejecuciÃ³n interrumpida nunca lo deje vacÃ­o."
  - "Filtro de Secretos en Tres Capas: Lista negra de nombres de archivo, escaneo por regex de los primeros 64 KB en busca de tokens (PAT, AWS, SSH) y un sanitizador que falla cerrado al parsear configuraciones MCP."
  - "DetecciÃ³n de Repositorios y Worktrees Anidados: Recorrido BFS que identifica raÃ­ces de git (`.git` como carpeta o como archivo de worktree) para no reclasificar `CLAUDE.md` versionados como notas sueltas."
  - "Sin Omisiones Silenciosas: Archivos bloqueados o carpetas no listables se reportan como error en vez de contarse como 'sin cambios', para que el estado 'Al dÃ­a' sea siempre confiable."
  - "Motor Nativo Rust vÃ­a FFI y BLAKE3 SIMD (v1.9.0): IntegraciÃ³n de un motor cdylib en Rust con Rayon y hashing BLAKE3 vectorizado mediante un puente P/Invoke de cero asignaciones, con migraciÃ³n transparente in-place del Ã­ndice de hashes sin re-subidas a la red."
  - "Exclusiones Glob y RestauraciÃ³n Segura (v1.10.0): Poda de recorrido con reglas `.syncignore` y restauraciÃ³n en lotes desde Drive con escritura atÃ³mica, rechazo de path traversal y respaldo previo en la Papelera de Reciclaje de Windows."
  - "Layout sin Colisiones y Respaldo en Repos Anidados (v1.12.0): DerivaciÃ³n de rutas en Drive desde la ubicaciÃ³n real de cada archivo Claude, respaldo de archivos no trackeados dentro de repositorios git anidados y persistencia de exclusiones individuales entre re-escaneos."
websiteUrl: "https://google-drive-work-sync.ana-catalina.com"
websiteActionText: "Ver PÃ¡gina"
product:
  tagline: "Respalda proyectos e IA en Google Drive"
  intro: "App en la bandeja del sistema que sube solo tus cambios a Drive, cuida tus cuotas de transferencia y filtra claves privadas antes de que salgan de tu PC."
  features:
    - icon: "ScanLine"
      title: "Fast-Path de Metadatos + BLAKE3 SIMD"
      text: "Revisa primero la fecha de modificaciÃ³n y el tamaÃ±o, calculando un hash BLAKE3 ultrarrÃ¡pido con motor nativo Rust vectorizado solo cuando hay cambios reales â€” los archivos intactos nunca se vuelven a subir."
    - icon: "FolderTree"
      title: "Descubrimiento de Contexto de Agentes IA"
      text: "Escaneos en anchura (niveles 1-6) que encuentran archivos CLAUDE.md, skills de agentes, prompts de subagentes, memorias, hooks y mods (~/.claude/mods/) en tus carpetas de trabajo, de forma automÃ¡tica."
    - icon: "KeyRound"
      title: "RedacciÃ³n de Secretos en Tres Capas"
      text: "Una lista negra de nombres de archivo (.env, id_rsa), un escaneo regex de 64 KB en busca de patrones de tokens y un sanitizador de configuraciones MCP que falla cerrado, todo antes de que un archivo se prepare para subir."
    - icon: "GitBranch"
      title: "Respaldo en Repos Anidados sin Colisiones"
      text: "Respalda archivos de Claude no trackeados incluso dentro de repositorios git anidados, derivando rutas Ãºnicas en Drive desde su ubicaciÃ³n real y persistiendo exclusiones por archivo."
    - icon: "Clock"
      title: "Programador Flexible y Bandeja del Sistema"
      text: "Configura la sincronizaciÃ³n en segundo plano por dÃ­a y hora, minimiza a la bandeja del sistema y arranca en silencio al iniciar sesiÃ³n."
    - icon: "ShieldCheck"
      title: "Sin Omisiones Silenciosas"
      text: "Los archivos bloqueados y carpetas no listables se reportan como error, con indicadores de escaneo y sincronizaciÃ³n en tiempo real, confirmaciÃ³n en acciones destructivas y reintento en un clic con backoff exponencial."
    - icon: "Filter"
      title: "Exclusiones Glob y .syncignore"
      text: "Soporta patrones estilo gitignore globales y por carpeta mediante `.syncignore`, podando directorios excluidos antes de escanear y evitando que aparezcan como huÃ©rfanos."
    - icon: "Download"
      title: "RestauraciÃ³n Segura desde Drive"
      text: "Lista y descarga respaldos en lotes hacia su carpeta original o una alternativa con escritura atÃ³mica, envÃ­o a la Papelera al sobrescribir y registro en el Ã­ndice para evitar re-subidas."
  faq:
    - question: "Â¿Necesito instalar el cliente oficial de Google Drive?"
      answer: "No. Se conecta directamente a tu propio Google Apps Script Web App y sube en lotes solo los archivos nuevos o modificados."
    - question: "Â¿CÃ³mo evita que se suban claves privadas o tokens por error?"
      answer: "Aplica un filtro en tres capas: bloquea archivos sensibles (.env, id_rsa), escanea los primeros 64 KB en busca de tokens y sanea configuraciones MCP antes de subir nada."
    - question: "Â¿Vuelve a subir todos mis archivos en cada sincronizaciÃ³n?"
      answer: "No. Revisa primero la fecha de modificaciÃ³n y el tamaÃ±o, y calcula el hash BLAKE3 solo cuando hay cambios reales, guardando un Ã­ndice local a prueba de fallos."
  platforms: ["Windows 11"]
  downloadUrl: "https://github.com/AnaCataVC/google-drive-work-sync/releases/latest"
  downloadLabel: "Descargar para Windows"
---

### SincronizaciÃ³n Incremental con VerificaciÃ³n CriptogrÃ¡fica

**Google Drive Work Sync** combina un fast-path de metadatos (timestamp y tamaÃ±o) con verificaciÃ³n criptogrÃ¡fica ultraveloz **BLAKE3 SIMD** mediante motor nativo en Rust solo cuando hay indicios reales de cambio, empaquetando los archivos en lotes de hasta 8 archivos o 9 MB para respetar las cuotas de ejecuciÃ³n de Google Apps Script.

*   **Ãndice Persistente y Crash-Safe:** El estado de sincronizaciÃ³n se guarda en `sync_hashes.json` mediante escritura a archivo temporal y reemplazo atÃ³mico, evitando Ã­ndices corruptos ante un corte inesperado.
*   **RecuperaciÃ³n ante Fallos Transitorios:** Los errores HTTP (429, 500, 503) se persisten y pueden reintentarse en un clic, recalculando el hash del archivo actual antes de reintentar.

### Descubrimiento de Contexto de Agentes IA y Seguridad

*   **Traversal BFS Consciente de Git:** Detecta raÃ­ces de repositorios y worktrees vinculados para excluirlos del escaneo, y usa `git ls-files` para distinguir documentaciÃ³n versionada de notas locales sin trackear.
*   **RedacciÃ³n de Secretos en Tres Niveles:** Filtro de nombres de archivo conocidos, escaneo regex de tokens comunes y un parser de configuraciones MCP que falla cerrado ante cualquier duda, antes de respaldar el archivo.

> **Nota**: El cÃ³digo fuente completo, las decisiones de arquitectura y las instrucciones de compilaciÃ³n estÃ¡n disponibles en el repositorio de GitHub.
