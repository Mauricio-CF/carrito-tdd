# Casos de prueba del carrito de compras

## Mensajes de error definidos

| Situación | Mensaje |
|---|---|
| ID vacío | El ID del producto es obligatorio |
| Nombre vacío | El nombre del producto es obligatorio |
| Precio inválido | El precio debe ser un número mayor o igual a 0 |
| Cantidad inválida | La cantidad debe ser un entero positivo |
| Descuento inválido | El descuento debe ser un número entre 0 y 100 |
| Producto inexistente | El producto con ID {id} no existe en el carrito |

## Casos por requisito

| ID | Req. | Tipo | Entrada | Resultado esperado |
|---|---|---|---|---|
| C01 | RF-01 | Normal | Agregar {id: "P1", nombre: "Cuaderno", precio: 2.5, cantidad: 2} | El carrito tiene 1 producto con esos datos |
| C02 | RF-01 | Borde | Agregar dos veces el mismo ID (cantidades 2 y 3) | Una sola línea con cantidad 5 |
| C03 | RF-01 | Inválido | Agregar con cantidad 0 | Error: La cantidad debe ser un entero positivo |
| C04 | RF-02 | Normal | 2 × 2.50 y 1 × 10.00 en el carrito | Subtotal 15 y total 15 |
| C05 | RF-02 | Borde | Carrito vacío | Subtotal 0 y total 0 |
| C06 | RF-03 | Normal | Subtotal 100 y descuento 10 | Total 90 |
| C07 | RF-03 | Borde | Subtotal 100 y descuento 100 | Total 0 (nunca negativo) |
| C08 | RF-03 | Inválido | Aplicar descuento 101 | Error: El descuento debe ser un número entre 0 y 100 |
| C09 | RF-04 | Normal | Actualizar la cantidad de P1 de 2 a 5 | La cantidad es 5 y el subtotal se recalcula |
| C10 | RF-04 | Borde | Eliminar el único producto del carrito | Carrito vacío con total 0 |
| C11 | RF-04 | Inválido | Eliminar un ID inexistente | Error: El producto con ID {id} no existe en el carrito |
| C12 | RF-05 | Inválido | Agregar con precio -5 | Error: El precio debe ser un número mayor o igual a 0 |
| C13 | RF-05 | Inválido | Agregar con cantidad -3 | Error: La cantidad debe ser un entero positivo |
| C14 | RF-05 | Inválido | Aplicar descuento -1 | Error: El descuento debe ser un número entre 0 y 100 |
| C15 | RF-05 | Borde | Agregar un producto con precio 0 | Se acepta el producto |

## Casos ampliados en la Fase C

| ID | Req. | Tipo | Entrada | Resultado esperado |
|---|---|---|---|---|
| C16 | RF-05 | Inválido | Agregar con precio "abc" | Error: El precio debe ser un número mayor o igual a 0 |
| C17 | RF-05 | Inválido | Agregar con cantidad 1.5 | Error: La cantidad debe ser un entero positivo |
| C18 | RF-05 | Inválido | Agregar con cantidad "2" (texto) | Error: La cantidad debe ser un entero positivo |
| C19 | RF-05 | Inválido | Agregar con ID vacío | Error: El ID del producto es obligatorio |
| C20 | RF-05 | Inválido | Agregar con nombre vacío | Error: El nombre del producto es obligatorio |
| C21 | RF-05 | Inválido | Aplicar descuento "abc" | Error: El descuento debe ser un número entre 0 y 100 |
| C22 | RF-04 | Inválido | Actualizar la cantidad de un ID inexistente | Error: El producto con ID {id} no existe en el carrito |
| C23 | RF-04 | Inválido | Actualizar la cantidad de P1 a 0 | Error: La cantidad debe ser un entero positivo |