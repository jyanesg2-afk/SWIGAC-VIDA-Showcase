# QA — ejemplos de demostración / Demonstration examples

Los ejemplos siguientes se diseñaron exclusivamente para este showcase y no contienen código ni resultados históricos del sistema privado.

| ID | Escenario | Resultado esperado |
|---|---|---|
| DEMO-QA-01 | Validar entrada vigente ficticia | El primer ingreso se acepta y el estado cambia a utilizado |
| DEMO-QA-02 | Validar la misma entrada de nuevo | Se rechaza sin duplicar el ingreso |
| DEMO-QA-03 | Validar código desconocido | Se rechaza sin modificar el estado |
| DEMO-QA-04 | Registrar venta con existencias suficientes | Se descuenta la cantidad y aumenta el total de ventas |
| DEMO-QA-05 | Registrar venta superior a existencias | Se rechaza, el inventario y los totales no cambian |
| DEMO-QA-06 | Registrar cantidad inválida | Se rechaza sin modificar datos |
| DEMO-QA-07 | Reiniciar datos ficticios | Se recupera el estado inicial |

**Ejecución:** `node --test tests/*.test.cjs`.

La regla de ingreso de un solo uso también fue validada durante el proyecto académico original. Las pruebas de este repositorio son independientes y cubren solamente las reglas simuladas, no la seguridad o disponibilidad del sistema real.

## Checklist de publicación

- [x] No se copió el historial Git original.
- [x] No se copiaron recursos gráficos, capturas ni código privado.
- [x] Se utilizan únicamente datos sintéticos.
- [x] No hay conexiones con servicios externos.
- [ ] Revisar la descripción del proyecto y sus métricas antes de publicar.
- [ ] Autorizar por separado cualquier inclusión de material de la organización.
