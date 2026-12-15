---
title: "AMI Claude Mods"
icon: "/project-icons/ami-claude-mods-icon.png"
description: "Suite de 7 mods modulares, paneles reactivos y function hooks para Claude Desktop y Claude Code CLI con integraciÃ³n opcional con Amiga IA. Incluye orquestaciÃ³n de planes, control de cuota y sesiÃ³n, medidores discretos, guarda Cleanroom e i18n."
lastUpdated: 2026-12-15
githubUrl: "https://github.com/AnaCataVC/ami-claude-mods"
websiteUrl: "https://ami-claude-mods.ana-catalina.com"
isLiveApp: false
technologies: ["Claude Desktop", "Claude Code CLI", "TypeScript 5.4+", "React / Ink JSX", "Reactive State Atoms", "EngineInterface ($)", "Cleanroom TDD", "claude-code/testing", "Amiga IA"]
categories: ["IA", "Agentes", "Developer Tools", "Productividad"]
type: "ai"
status: "En Desarrollo"
problem: "A medida que los agentes de codificaciÃ³n autÃ³nomos ejecutan flujos de trabajo extensos tanto en Claude Desktop como en la terminal con Claude Code CLI, surgen fricciones crÃ­ticas: saturaciÃ³n de la ventana de contexto por bÃºsquedas mecÃ¡nicas repetitivas, agotamiento prematuro de lÃ­mites de uso semanales sin dosificaciÃ³n, falta de seguimiento reactivo en tareas de planes largos, aislamiento TDD y falta de visibilidad de hooks."
solution: "Una suite de siete extensiones modulares (mods) y function hooks con soporte dual nativo (Claude Desktop y Claude Code CLI) e internacionalizaciÃ³n bilingÃ¼e (ES/EN) con integraciÃ³n opcional con Amiga IA. Incluye panel reactivo de progreso de planes (/plan-progress) con reconciliaciÃ³n de sesiones en 'orchestrate-plan', dosificaciÃ³n de cuota semanal (20% diario) en 'quota-pace', atribuciÃ³n de cuota por sesiÃ³n principal ('session-share'), inspecciÃ³n de hooks y capas de configuraciÃ³n ('hooks-viewer'), medidor discreto contra lecturas mecÃ¡nicas ('undelegated-reads'), bandeja inter-agente ('child-sessions') y guarda Cleanroom Doble Ciego para TDD ('cleanroom-guard')."
learnings:
  - "Interoperabilidad Dual de AnfitriÃ³n (Claude Desktop GUI y CLI): Los plugins resuelven su interfaz mediante '$.ui.resolve', operando idÃ©nticamente como paneles laterales nativos y medidores integrados en Claude Desktop o como interfaces de terminal en la CLI."
  - "ReconciliaciÃ³n Declarativa de Planes sin Mutaciones: 'orchestrate-plan' inspecciona el estado de tareas contra sesiones de agentes secundarias y PRs fusionados de manera no destructiva, evitando modificar el archivo plan.md en disco mientras mantiene el panel UI sincronizado."
  - "DosificaciÃ³n Local de LÃ­mites de Uso sin Llamadas de Red: 'quota-pace' modela el ritmo de consumo semanal (20% por dÃ­a hÃ¡bil) evaluando eventos nativos 'session.measure' en tiempo real, alertando de forma determinista sin sobrecargar la API."
  - "Medidores de Estado Silenciosos y ErgonomÃ­a del Prompt: ReducciÃ³n de ruido visual eliminando banners intrusivos sobre el prompt en 'undelegated-reads', manteniendo el medidor silencioso hasta alcanzar el umbral de advertencia (7/10)."
  - "Aislamiento Controlado por el AnfitriÃ³n frente a Runtime Node.js: Los plugins operan en un contenedor ESM aislado sin acceso arbitrario a require() ni fs; todo I/O fluye por el manejador EngineInterface ($), garantizando seguridad y consistencia multiplataforma en Windows, macOS y Linux."
  - "InternacionalizaciÃ³n Reactiva BilingÃ¼e (i18n): Todos los componentes UI, mensajes de error y textos de ayuda resuelven dinÃ¡micamente strings localizados en espaÃ±ol e inglÃ©s segÃºn la configuraciÃ³n del usuario."
  - "PolÃ­tica de Versionado 0.x (ADR / Versioning Policy): El repositorio se mantiene deliberadamente en la lÃ­nea 0.x como fuente viva de mods locales y personales, priorizando la iteraciÃ³n rÃ¡pida sobre la sobrecarga de compatibilidad hacia atrÃ¡s o ciclos de deprecaciÃ³n formales."
websiteActionText: "Ver PÃ¡gina"
product:
  tagline: "Mods reactivos para Claude Desktop y CLI"
  intro: "Suite de 7 mods para Claude Desktop y CLI: orquesta planes, dosifica cuotas y sesiÃ³n, inspecciona hooks y optimiza contexto con i18n."
  features:
    - icon: "Sliders"
      title: "InspecciÃ³n de Hooks y Ajustes"
      text: "Visualiza hooks activos, extensiones cargadas y capas de configuraciÃ³n en tiempo real desde un panel lateral reactivo mediante /hooks-panel con atajo de recarga rÃ¡pida."
    - icon: "ListTodo"
      title: "Progreso de Planes en Vivo"
      text: "Panel lateral reactivo que monitorea el avance de plan.md mediante /plan-progress, reconciliando tareas completadas y lanzando subagentes ejecutores sin tocar el archivo."
    - icon: "Gauge"
      title: "DosificaciÃ³n de Cuota Semanal"
      text: "Calcula el ritmo de uso laboral (20% por dÃ­a hÃ¡bil) sobre el lÃ­mite de 7 dÃ­as y emite avisos sutiles en la barra de estado antes de agotar la cuota de la cuenta."
    - icon: "PieChart"
      title: "AtribuciÃ³n de Cuota por SesiÃ³n"
      text: "Muestra quÃ© porcentaje de la cuota consumida de 5 horas y 7 dÃ­as corresponde a la sesiÃ³n principal activa, excluyendo sesiones anidadas o paralelas."
    - icon: "Cpu"
      title: "Medidor Silencioso de Contexto"
      text: "Contabiliza lecturas mecÃ¡nicas consecutivas en un medidor discreto de barra de estado sin saturar el prompt, alertando solo al entrar en zona de riesgo (7/10) para forzar la delegaciÃ³n."
    - icon: "MessagesSquare"
      title: "Bandeja Inter-Agente con Atajos"
      text: "Banda interactiva sobre el prompt que prioriza preguntas de subagentes en ejecuciÃ³n concurrente con atajos numÃ©ricos rÃ¡pidos (1-3) para responder o descartar."
    - icon: "ShieldAlert"
      title: "Aislamiento Cleanroom Doble Ciego"
      text: "Guarda estricta para TDD que bloquea el acceso de subagentes generadores de tests al cÃ³digo fuente de implementaciÃ³n para erradicar el sesgo de confirmaciÃ³n."
  platforms: ["Claude Desktop", "Claude Code CLI", "Windows", "macOS", "Linux"]
  downloadUrl: "https://github.com/AnaCataVC/ami-claude-mods"
  downloadLabel: "Ver Repositorio en GitHub"
  links:
    - label: "CatÃ¡logo de Mods"
      url: "#catalog"
    - label: "Inicio RÃ¡pido"
      url: "#quick-start"
  catalog:
    title: "CatÃ¡logo de Extensiones"
    items:
      - title: "hooks-viewer"
        description: "Panel lateral interactivo y comando /hooks-panel con atajo de recarga rÃ¡pida que lista todos los hooks y plugins configurados."
        tags: ["session.start", "command.run", "Side Pane", "Hotkeys"]
      - title: "orchestrate-plan"
        description: "Panel lateral en vivo (/plan-progress) que rastrea hitos de plan.md, reconcilia sesiones y lanza agentes ejecutores."
        tags: ["command.run", "Side Pane", "/plan-progress", "Orchestrator"]
      - title: "quota-pace"
        description: "Dosificador de ritmo semanal (20% por dÃ­a hÃ¡bil) con alertas deterministas en barra de estado y advertencias diarias."
        tags: ["session.measure", "Status Bar", "Rate Limiting", "Pacing"]
      - title: "session-share"
        description: "Medidor compacto (5hÂ·7d) en barra de estado que muestra el porcentaje session/total y glifos de alerta segÃºn riesgo."
        tags: ["session.measure", "turn.complete", "Status Bar", "Quota"]
      - title: "undelegated-reads"
        description: "Interruptor de seguridad y medidor silencioso en barra de estado que contabiliza lecturas mecÃ¡nicas sin invadir el prompt."
        tags: ["tool.call", "Status Bar", "Quiet Meter"]
      - title: "child-sessions"
        description: "BuzÃ³n de mensajerÃ­a entre agentes con atajos numÃ©ricos (1-3) para responder, ver o descartar al instante."
        tags: ["session.receive", "AbovePrompt", "Subagents", "Hotkeys"]
      - title: "cleanroom-guard"
        description: "Aislamiento estricto Cleanroom Doble Ciego para flujos TDD con agentes autÃ³nomos y notificaciones localizadas."
        tags: ["tool.call", "Cleanroom TDD", "Amiga IA"]
  codeSnippets:
    - title: "InstalaciÃ³n RÃ¡pida de Mods"
      language: "bash"
      code: "npm run install-mods"
    - title: "ConfiguraciÃ³n Persistente en Claude Desktop"
      language: "json"
      code: |
        // ~/.claude/settings.json
        {
          "CLAUDE_CODE_PLUGIN_DIRS": "~/.claude/mods/child-sessions:~/.claude/mods/cleanroom-guard:~/.claude/mods/hooks-viewer:~/.claude/mods/orchestrate-plan:~/.claude/mods/quota-pace:~/.claude/mods/session-share:~/.claude/mods/undelegated-reads"
        }
    - title: "Carga Ad-Hoc en Terminal CLI"
      language: "bash"
      code: "claude --plugin-dir mods/hooks-viewer --plugin-dir mods/orchestrate-plan"
    - title: "ValidaciÃ³n de Contratos y Tests"
      language: "bash"
      code: |
        claude plugin validate mods/hooks-viewer
        claude plugin test mods/hooks-viewer
  faq:
    - question: "Â¿CÃ³mo se integra con Claude Desktop frente a la terminal CLI?"
      answer: "ami-claude-mods es un compaÃ±ero de primera clase para la app Claude Desktop (pestaÃ±a Code): paneles laterales (Pane), banners interactivos y medidores se renderizan como controles grÃ¡ficos nativos. En la CLI de terminal, esos mismos componentes se adaptan fluidamente a Ink/ANSI sin requerir configuraciones separadas."
    - question: "Â¿Requiere modificar el binario de Claude Desktop o Claude Code?"
      answer: "No. Todos los mods se ejecutan en el sandbox aislado ECMAScript oficial compartido por Claude Desktop y Claude Code CLI, consumiendo exclusivamente la interfaz EngineInterface ($)."
    - question: "Â¿Es compatible con Windows, macOS y Linux?"
      answer: "SÃ­. Toda la resoluciÃ³n de variables de entorno, atajos de teclado y comandos de sistema estÃ¡ diseÃ±ada con soporte multiplataforma garantizado y verificado mediante pruebas unitarias."
---

### Extensiones de ProducciÃ³n y Guardas de Seguridad para Claude Desktop y Claude Code

**AMI Claude Mods** (`ami-claude-mods`) es una suite de siete herramientas modulares y function hooks desarrollada con soporte dual para **Claude Desktop** (pestaÃ±a Code integrada) y la CLI de **Claude Code** (Early Access 2.1+), con integraciÃ³n opcional lista para usar con el ecosistema agÃ©ntico de **Amiga IA** (`amiga-ia`) y soporte bilingÃ¼e completo (espaÃ±ol e inglÃ©s). DiseÃ±ada para desarrolladores y equipos que utilizan agentes de IA en flujos intensivos de codificaciÃ³n, la suite resuelve los problemas operativos y de seguridad mÃ¡s comunes al interactuar con el motor agÃ©ntico:

*   **InspecciÃ³n y DiagnÃ³stico del Motor (`hooks-viewer`):** Panel lateral reactivo y comando interactivo `/hooks-panel` que visualiza en tiempo real los hooks registrados, plugins activos y capas de configuraciÃ³n (`user`, `project`, `local`), con atajo de recarga rÃ¡pida (`r`) y foco automÃ¡tico.
*   **Seguimiento y OrquestaciÃ³n de Planes (`orchestrate-plan`):** Panel lateral interactivo `/plan-progress` que monitorea el avance de `plan.md`, reconciliando tareas completadas con sesiones concurrentes y PRs sin modificar destructivamente el archivo, ademÃ¡s de disparar subagentes ejecutores.
*   **DosificaciÃ³n y Ritmo de Cuota Semanal (`quota-pace`):** Medidor en barra de estado que modela el ritmo de consumo Ã³ptimo (20% por dÃ­a laboral) sobre el lÃ­mite semanal de tokens, alertando una vez al dÃ­a cuando la sesiÃ³n supera el umbral diario estimado.
*   **AtribuciÃ³n de Cuota por SesiÃ³n (`session-share`):** Indicador en barra de estado que calcula quÃ© porcentaje de tu cuota consumida de 5 horas y 7 dÃ­as se gastÃ³ en la sesiÃ³n principal actual, excluyendo sesiones anidadas o paralelas.
*   **Eficiencia de Contexto y Medidor Silencioso (`undelegated-reads`):** Medidor discreto en la barra de estado e interruptor de circuito (*circuit breaker*) que monitorea lecturas mecÃ¡nicas (`Read`, `Grep`, `Glob`) en el hilo principal sin saturar el prompt con banners, alertando solo al entrar en zona de riesgo (7/10) para forzar la delegaciÃ³n en subagentes exploradores.
*   **BuzÃ³n de MensajerÃ­a Inter-Agente con Atajos RÃ¡pidos (`child-sessions`):** Interfaz no bloqueante sobre el prompt que organiza preguntas y notificaciones prioritarias emitidas por subagentes en ejecuciÃ³n concurrente, con atajos numÃ©ricos (`1`-`3`) para responder o descartar al instante.
*   **Aislamiento Cleanroom Doble Ciego (`cleanroom-guard`):** Centinela de seguridad para metodologÃ­as TDD que bloquea el acceso de subagentes generadores de tests al cÃ³digo fuente de implementaciÃ³n (y viceversa), erradicando el sesgo de confirmaciÃ³n con mensajes localizados y trazabilidad estricta.

### Arquitectura de Interoperabilidad Dual y CatÃ¡logo Modular de Aprendizajes

Todos los componentes de la suite estÃ¡n desacoplados y se ejecutan dentro del sandbox ECMAScript de Claude:

*   **Paridad Dual de AnfitriÃ³n (Desktop GUI y CLI Terminal):** Los mods se integran de manera nativa tanto en la aplicaciÃ³n Claude Desktop como en la terminal CLI mediante la resoluciÃ³n declarativa de componentes (`$.ui.resolve`), adaptÃ¡ndose como paneles laterales (`Pane`), banners discretos y medidores de barra de estado.
*   **Sin ModificaciÃ³n de Binarios:** InteractÃºan con el ciclo de vida del agente suscribiÃ©ndose al bus de eventos nativo (`session.start`, `tool.call`, `command.run`, `session.end`) a travÃ©s de la interfaz oficial `EngineInterface` (`$`).
*   **GestiÃ³n de Estado Tipada y CatÃ¡logo de Aprendizajes:** La persistencia entre turnos se coordina mediante Ã¡tomos reactivos fuertemente tipados registrados en contratos TypeScript (`types/index.d.ts`). AdemÃ¡s, el proyecto cuenta con un catÃ¡logo modular de decisiones arquitectÃ³nicas y patrones en `docs/learning/`.
