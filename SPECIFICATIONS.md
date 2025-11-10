# SPECIFICATIONS - Task Manager MVP (DevPro Bolivia)

## Objetivo
Documento fuente de verdad (single source of truth) para que un agente de IA y desarrolladores generen y verifiquen el MVP: un gestor de tareas simple (similar a Trello a nivel básico).

## Qué es "Spec-driven development with AI"
- Definición: un enfoque donde las especificaciones detalladas (contratos API, modelos de datos, criterios de aceptación) son la entrada primaria para un agente de IA que genera código, pruebas y documentación. El desarrollador valida y refina el resultado.
- Diferencias: a diferencia del desarrollo tradicional (donde el código guía la documentación), aquí la especificación es la fuente única; el agente de IA produce artefactos que deben cumplir exactamente las reglas del spec. Esto aumenta trazabilidad y reproducibilidad.

## Alcance del MVP
- Crear tareas: POST /tasks
- Listar tareas: GET /tasks
- Actualizar estado de tarea: PATCH /tasks/:id/status

## Requerimientos funcionales
1. Crear una nueva tarea con: `title`, `description` y estado inicial `pending`.
2. Listar todas las tareas.
3. Actualizar el estado de una tarea a `in-progress` o `completed`.

## Requerimientos no-funcionales y técnicos (de obligado cumplimiento)
- Lenguaje: TypeScript
- Backend: Node.js + Express
- Asincronía: Uso de Promises y async/await en todo el stack asíncrono.
- API: RESTful, endpoints claros, respuestas JSON y códigos HTTP correctos.
- Arquitectura: patrón MVC ligero con capas: controllers -> services -> repositories. Aplicar Single Responsibility.
- Datos: implementación simple NoSQL basada en archivo JSON (`data/tasks.json`) con abstracción en repository. Esto permite cambiar a DB real (SQLite/Mongo) sin cambios en controllers.
- Seguridad: sanitizar entradas; dejar placeholders e interfaces para autenticación (middleware) y autorización.

## Modelo de datos (Task)
- id: string (UUID)
- title: string (no vacío)
- description?: string
- status: 'pending' | 'in-progress' | 'completed'
- createdAt: ISO timestamp
- updatedAt?: ISO timestamp
- dueDate?: ISO timestamp (fecha y hora asignada a la tarea)

## Contratos API

1) Crear tarea
- POST /tasks
- Body JSON: { "title": string, "description"?: string }
- Response 201: { "id": string, "title":..., "status":"pending", ... }
- Errors: 400 para validación.

Nota: POST /tasks puede aceptar un campo opcional `dueDate` con formato ISO o una cadena compatible con `new Date()` (el backend convertirá a ISO). Ejemplo: { "title":"T1", "dueDate":"2025-11-09T15:30" }

2) Listar tareas
- GET /tasks
- Response 200: [ {Task}, ... ]

3) Actualizar estado
- PATCH /tasks/:id/status
- Body JSON: { "status": "pending"|"in-progress"|"completed" }
- Response 200: tarea actualizada
- Errors: 400 validación, 404 no encontrada

## Criterios de aceptación (tests/manual)
- Crear una tarea retorna 201 y status `pending`.
- Listar devuelve la tarea creada.
- Cambiar estado a `in-progress` actualiza `updatedAt`.

## Seguridad y buenas prácticas
- Validar y sanitizar inputs en controllers y servicios.
- Insertar placeholder middleware `authMiddleware` en las rutas para futura autenticación.
- Responder con códigos HTTP apropiados.

## Estándares de estilo y herramientas
- TypeScript estricto (preferible), ESLint (opcional), Prettier (opcional).
- Scripts npm: `dev` para desarrollo con ts-node-dev, `build` para compilar.

## Instrucciones para el agente IA
- Seguir el spec textual como única fuente de verdad.
- Generar el backend en TypeScript usando patrón MVC: controllers, services, repositories.
- Requerir uso explícito de async/await en operaciones I/O.
- No usar código global mutable fuera de clases; encapsular en repositorios.
- Implementar una capa de persistencia simple sobre `data/tasks.json` y exponer métodos async: getAll, getById, create, update.

## Extensiones futuras (no requeridas para MVP)
- Integración con base de datos SQL/NoSQL real.
- Autenticación JWT y roles.
- Frontend SPA completa (React/Vue) con drag & drop para columnas.

---
Fecha: 2025-11-09
