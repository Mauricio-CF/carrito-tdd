# Carrito de compras con TDD

Módulo JavaScript de un carrito de compras desarrollado con desarrollo dirigido por pruebas (TDD), usando Vitest para las pruebas y GitHub Actions para la integración continua.

![CI](https://github.com/Mauricio-CF/carrito-tdd/actions/workflows/ci.yml/badge.svg)

## Requisitos funcionales

| ID | Descripción |
|---|---|
| RF-01 | Agregar productos con ID, nombre, precio y cantidad positiva |
| RF-02 | Calcular subtotal y total |
| RF-03 | Aplicar un descuento válido de 0 a 100 %, sin totales negativos |
| RF-04 | Actualizar cantidades y eliminar productos |
| RF-05 | Rechazar precios negativos, cantidades inválidas y descuentos fuera de rango con errores claros |

## Estructura del proyecto

```
carrito-tdd/
├── .github/workflows/ci.yml   # integración continua
├── docs/casos-de-prueba.md    # tabla de casos por requisito
├── src/carrito.js             # clase Carrito
├── tests/carrito.test.js      # pruebas con Vitest
├── vitest.config.js           # configuración de cobertura
└── package.json
```

## Requisitos previos

- Node.js 20 o superior
- npm
- Git

## Instalación desde cero

```bash
git clone https://github.com/Mauricio-CF/carrito-tdd.git
cd carrito-tdd
npm install
```

## Uso

```javascript
import { Carrito } from './src/carrito.js';

const carrito = new Carrito();
carrito.agregarProducto({ id: 'P1', nombre: 'Cuaderno', precio: 2.5, cantidad: 2 });
carrito.aplicarDescuento(10);
console.log(carrito.calcularTotal()); // 4.5
```

Métodos disponibles: `agregarProducto`, `actualizarCantidad`, `eliminarProducto`, `obtenerProductos`, `calcularSubtotal`, `aplicarDescuento` y `calcularTotal`.

## Pruebas y cobertura

```bash
npm test             # ejecuta todas las pruebas una vez
npm run coverage     # ejecuta las pruebas y muestra la cobertura
```

El reporte HTML de cobertura se genera en la carpeta `coverage/`, que no se sube al repositorio.

## Integración continua

El workflow `.github/workflows/ci.yml` se ejecuta en cada `push` y en cada `pull_request`: instala las dependencias con `npm ci`, ejecuta `npm test` y mide la cobertura con `npm run coverage`.

## Historial TDD

El historial de commits muestra el ciclo en orden, con estos prefijos:

- `test(...)`: fase RED, pruebas que fallan.
- `feat(...)`: fase GREEN, código mínimo para que pasen.
- `refactor(...)`: fase REFACTOR, mejora sin cambiar el comportamiento.

Se completaron tres ciclos (RF-01, RF-02 con RF-03, y RF-04) y una ampliación de casos negativos de RF-05. Para verlo:

```bash
git log --oneline
```