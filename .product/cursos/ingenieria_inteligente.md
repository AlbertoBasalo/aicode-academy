---
title: "Ingeniería Inteligente"
subtitle: "Diseña sistemas que coordinan agentes y verifican su trabajo"
slug: "ingenieria_inteligente"
description: "Para profesionales que ya desarrollan software con IA en proyectos reales. Aprende a delegar tareas en agentes, automatizar controles de calidad y decidir cuándo el sistema debe detenerse y pedir revisión humana."
category: "Programación"
level: "Avanzado"
duration: "video 8h - directo 24h"
instructor: "Alberto Basalo"
tags: ["Agents", "Skills", "Specs", "Context", "Harness", "Orchestration", "Loops", "Graphs"]
featured: true
group: "avanzado"
order: 8
---

## ¿Qué puede decidir un agente sin consultarte?

Ya trabajas con IA y revisas los cambios que propone. Ahora vas a diseñar **cómo se reparte, se comprueba y se supervisa el trabajo** cuando intervienen varios agentes.

Por ejemplo, al modernizar una aplicación, un agente puede localizar dependencias y otro proponer cambios. Tú defines qué pruebas deben pasar, qué archivos quedan fuera de su alcance y qué fallos requieren intervención humana.

## AI tooling y development stacks

Este curso está pensado para ser impartido y usado con cualquier herramienta de desarrollo con IA integrada. En concreto se ha probado con los IDEs `Antigravity`, `Cursor` y `VSCode` y con los arneses `ClaudeCode`, `Codex` y `Copilot`.

Las demos y prácticas pueden adaptarse y desarrollarse para cualquier stack sobre los siguientes lenguajes : `C#`, `Java`, `JavaScript`, `TypeScript`.

---

## Objetivos del curso

Al finalizar la formación, el alumno será capaz de:

- Retirarse del bucle por etapas, sin perder el control ni la calidad.
- Adelantar el control: specs, tests y quality gates que verifican sin ti.
- Domar código _legacy_ con agentes y la red de seguridad de los tests.
- Construir el _harness_ del proyecto: hooks, custom-tools, MCPs y límites de autonomía.
- Crear agentes de dominio que aprenden de cada tarea.
- Orquestar agentes y componer grafos de trabajo determinista y agéntico.
- **Construir el sistema que construye el producto, cada vez más lejos del teclado.**

## A quién va dirigido

**Se requiere experiencia profesional en desarrollo de software y uso habitual de IA en proyectos reales.** Debes saber dar contexto a un asistente, trabajar con especificaciones y revisar código y pruebas.

Si estás empezando, consulta [Programación Inteligente](/cursos/programacion_inteligente/).

> Los ejemplos y materiales estarán en inglés.

---

# Temario

El recorrido conecta especificaciones, pruebas, modernización y agentes en un mismo flujo de desarrollo. En cada etapa decidirás qué delegar y cómo medir el resultado.

## I - Human In The Loop

### 1 - Del trabajo asistido a la delegación

- **1.1 Analizar el flujo actual** — identificar dónde se repiten decisiones y dónde hace falta criterio humano.
- **1.2 Delimitar la autonomía** — clasificar tareas según su riesgo, alcance y reversibilidad.
- **1.3 Definir la delegación** — asignar responsabilidades, permisos y puntos de aprobación para cada tarea.

---

## II - Human On The Loop

### 2 - Especificaciones ejecutables y controles de calidad

- **2.1 Criterios verificables** — convertir los criterios de aceptación en pruebas automáticas.
- **2.2 Quality gates** — integrar pruebas y análisis en el flujo de entrega para bloquear cambios que incumplen los criterios.
- **2.3 Gestión de fallos** — decidir cuándo reintentar, revertir un cambio o solicitar revisión humana.

### 3 - Legacy Refactoring
Comprensión, mantenimiento y evolución de sistemas legacy.
- **3.1 Exploring the Legacy** — recorrer el árbol para extraer conocimiento.
- **3.2 Change/Amend Triage** — controlar y facilitar el cambio funcional.
- **3.3 Structural Refactoring** — planificar y documentar cambios profundos.

### 4 - Harness Engineering
Conectar los agentes al entorno industrial del proyecto con puntos de control deterministas.
- **4.1 Hooks & Control Points** — acciones deterministas en el ciclo agente-modelo.
- **4.2 Custom Tools & MCP Integration** — scripts y herramientas deterministas generados por IA.
- **4.3 Sandboxing & Permissions** — límites de autonomía: qué puede tocar el agente y qué no.

---

## III - Away From Keyboard

> No construyas el producto: construye el sistema que construye el producto.

### 5 - Custom Agents
Agentes especializados que conocen tu dominio y aprenden de cada tarea.
- **5.1 Subagents & Roles** — roles, herramientas y configuración de agentes secundarios.
- **5.2 Domain-Specific Agents** — agentes a medida para tus problemas y tu negocio.
- **5.3 Learning Agents** — actuar, aprender, reutilizar: skills que se actualizan con la experiencia.

### 6 - Agent Orchestration
Orquestación de agentes con contextos independientes para escalar tareas complejas.
- **6.1 The Session Window Problem** — por qué repartir antes de agotar el contexto de la sesión.
- **6.2 Sequential vs Parallel** — modelos de coordinación y reparto de trabajos complejos.
- **6.3 Context Sharing** — enjambres de agentes con un objetivo común.

### 7 - Agent Graphs
Del pipeline lineal al grafo: componer pasos deterministas con pasos agénticos.
- **7.1 From Pipelines to Graphs** — ramas, decisiones y puntos de retorno en el flujo de trabajo.
- **7.2 Agentic Developer Workflows** — código determinista que invoca agentes para automatización compleja.
- **7.3 Checkpoints & Observability** — estado persistente, rastro auditable y reanudación tras fallo.

### 8 - Loop Engineering
Loops autónomos con criterio de parada, métricas y confianza ganada.
- **8.1 Autonomous Loops** — el bucle que se corrige y avanza solo, con control determinista de cada vuelta.
- **8.2 Stop Conditions & Metrics** — triage y métricas agénticas para saber cuándo parar y cuánto mejoras.
- **8.3 Away From Keyboard** — spec-chaining: confiar más en la IA requiere comprobar más.

---

## Resultado del curso

Sabrás diseñar un flujo en el que varios agentes colaboran sobre un proyecto real, las pruebas condicionan cada avance y el equipo puede auditar las decisiones, intervenir y reanudar el trabajo tras un fallo. Medirás el tiempo de entrega, los fallos y las intervenciones humanas para decidir si conviene ampliar la autonomía.
