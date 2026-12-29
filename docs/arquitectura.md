# Arquitectura conceptual / Conceptual architecture

El siguiente diagrama describe responsabilidades a alto nivel, no topología de infraestructura ni configuración de producción.

```mermaid
flowchart TB
    UI["Interfaz web / Web UI"]
    APP["Lógica de aplicación / Application logic"]
    RULES["Reglas y permisos / Business rules"]
    DB["Base relacional / Relational database"]
    STORE["Almacenamiento de objetos / Object storage"]
    QA["Pruebas / Quality assurance"]
    UI --> APP
    APP --> RULES
    RULES --> DB
    APP --> STORE
    QA -.-> UI
    QA -.-> RULES
```

## Alcance de la demostración

La interfaz recreada es una muestra estática independiente, con lógica de dominio pura y datos de ejemplo en memoria. No replica el esquema real de 41 tablas ni requiere PostgreSQL. Las operaciones se reinician al recargar o mediante el botón de reinicio. No hay acceso a ningún servicio externo.

## Original vs. showcase

| Área | Proyecto original | Showcase |
|---|---|---|
| UI | Next.js + React | HTML, CSS y JavaScript |
| Datos | PostgreSQL | Fixtures sintéticos en memoria |
| Reglas | Aplicación real con controles de acceso | Simulación aislada de reglas |
| QA | Vitest, Playwright, evaluación PG2 | Node.js test runner |
| Infraestructura | Privada | Servidor estático local |
