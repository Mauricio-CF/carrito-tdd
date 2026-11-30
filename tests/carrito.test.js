import { describe, it, expect } from 'vitest';
import { Carrito } from '../src/carrito.js';

describe('Carrito - RF-01 agregar productos', () => {
  it('C01: agrega un producto con ID, nombre, precio y cantidad', () => {
    const carrito = new Carrito();

    carrito.agregarProducto({ id: 'P1', nombre: 'Cuaderno', precio: 2.5, cantidad: 2 });

    expect(carrito.obtenerProductos()).toEqual([
      { id: 'P1', nombre: 'Cuaderno', precio: 2.5, cantidad: 2 },
    ]);
  });

  it('C02: suma la cantidad cuando se agrega dos veces el mismo ID', () => {
    const carrito = new Carrito();

    carrito.agregarProducto({ id: 'P1', nombre: 'Cuaderno', precio: 2.5, cantidad: 2 });
    carrito.agregarProducto({ id: 'P1', nombre: 'Cuaderno', precio: 2.5, cantidad: 3 });

    const productos = carrito.obtenerProductos();
    expect(productos).toHaveLength(1);
    expect(productos[0].cantidad).toBe(5);
  });

  it('C03: rechaza una cantidad igual a 0', () => {
    const carrito = new Carrito();

    expect(() =>
      carrito.agregarProducto({ id: 'P1', nombre: 'Cuaderno', precio: 2.5, cantidad: 0 })
    ).toThrow('La cantidad debe ser un entero positivo');
  });
});