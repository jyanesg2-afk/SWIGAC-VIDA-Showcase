# SWIGAC VIDA — Portfolio showcase

[Español](#español) · [English](#english)

> **Demostración independiente / Independent demonstration.** Datos totalmente ficticios. No contiene código, bases de datos, credenciales, activos gráficos ni historial del sistema privado.

## Español

SWIGAC VIDA (Sistema Web Integral de Gestión Administrativa y Comercial) fue un proyecto de práctica profesional de Ingeniería en Sistemas desarrollado por Johaho Marco Yanes García durante 2026. El sistema integró procesos administrativos y comerciales, como ventas, caja, inventario, eventos, control de entradas, catálogo y reportes.

### Mi contribución

- Levantamiento de requerimientos y modelado de procesos.
- Diseño de prototipos y de un modelo relacional PostgreSQL.
- Desarrollo de módulos web de ventas, caja, inventario y eventos.
- Integración de APIs y almacenamiento de archivos a nivel de aplicación.
- Definición de permisos, validación de reglas de negocio, pruebas funcionales y documentación técnica.

### Tecnologías del proyecto original

Next.js, React, TypeScript, Node.js, PostgreSQL, APIs REST, Vitest, Playwright y Git. La arquitectura incluye almacenamiento de objetos y despliegue web. Los detalles operativos se mantienen privados.

### Resultados académicos documentados

| Indicador | Resultado |
| --- | --- |
| Horas de práctica registradas | 1,057 |
| Pantallas del prototipo | 127 |
| Tablas del modelo relacional | 41 |
| Casos funcionales definidos en PG2 | 13 |
| Verificaciones aprobadas en la evaluación PG2 | 18/18 |

Los indicadores corresponden al alcance académico documentado, no son métricas en tiempo real ni una auditoría integral del sistema.

### Exploración interactiva

Abre `demo/index.html` desde un servidor estático. Esta reconstrucción simplificada muestra tres reglas de negocio con datos ficticios:

- Control de entradas de un solo uso: aceptar el primer ingreso y rechazar el segundo.
- Venta de productos: descontar el inventario y rechazar una cantidad superior a las existencias.
- Reporte de actividad: mostrar los movimientos de la sesión de demostración.

La demostración no se conecta a producción y no implementa autenticación, pagos reales ni persistencia remota. El código es nuevo; no es el código original. Los ejemplos de prueba se ejecutan con Node.js, independientemente del stack utilizado en el proyecto original.

**Ejecutar desde el directorio raíz:**

```bash
python -m http.server 8080
# Abrir http://localhost:8080/demo/
node --test tests/*.test.cjs
```

Consulta [el diagrama conceptual](docs/arquitectura.md) y [las pruebas de demostración](docs/qa.md).

## English

SWIGAC VIDA (Integrated Web System for Administrative and Commercial Management) was a 2026 systems engineering internship project by Johaho Marco Yanes García. The original web application integrated administrative and commercial workflows such as sales, point of sale, inventory, events, admission control, catalog management and reporting.

### My contribution

- Requirements gathering and process modeling.
- Interface prototyping and PostgreSQL relational data modeling.
- Web module development for sales, point of sale, inventory and events.
- API and object-storage integration at the application level.
- Access-control design, business-rule validation, functional testing and technical documentation.

### Original project technology

Next.js, React, TypeScript, Node.js, PostgreSQL, REST APIs, Vitest, Playwright and Git. The architecture includes object storage and web deployment. Operational details remain private.

### Documented academic results

| Metric | Result |
| --- | --- |
| Recorded internship hours | 1,057 |
| Prototype screens | 127 |
| Relational model tables | 41 |
| Functional cases defined for PG2 | 13 |
| Checks passed in the PG2 evaluation | 18/18 |

These metrics reflect the documented academic evaluation scope, not a live production metric or a full security audit.

### Interactive exploration

Run a local static server and open `demo/index.html`. This simplified, independently written demonstration uses fictional data to illustrate one-use admissions, inventory constraints during a sale and activity reporting.

It does not connect to the original system and does not implement authentication, real payments or remote persistence. Node.js tests validate the demonstration's business rules; they are not the original project's test suite.

```bash
python -m http.server 8080
# Open http://localhost:8080/demo/
node --test tests/*.test.cjs
```

See the [conceptual architecture](docs/arquitectura.md) and [demonstration QA examples](docs/qa.md).

## Privacidad / Privacy

No client records, real sales, real ticket identifiers, private source code, environment variables, credentials, production routes, customer logos or original screenshots are included. Review and authorize any future addition of original materials before making them public.
