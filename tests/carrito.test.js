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
describe('Carrito - RF-02 subtotal y total', () => {
  it('C04: calcula el subtotal y el total de varios productos', () => {
    const carrito = new Carrito();

    carrito.agregarProducto({ id: 'P1', nombre: 'Cuaderno', precio: 2.5, cantidad: 2 });
    carrito.agregarProducto({ id: 'P2', nombre: 'Mochila', precio: 10, cantidad: 1 });

    expect(carrito.calcularSubtotal()).toBe(15);
    expect(carrito.calcularTotal()).toBe(15);
  });

  it('C05: devuelve 0 en subtotal y total cuando el carrito está vacío', () => {
    const carrito = new Carrito();

    expect(carrito.calcularSubtotal()).toBe(0);
    expect(carrito.calcularTotal()).toBe(0);
  });
});

describe('Carrito - RF-03 descuento', () => {
  it('C06: aplica un descuento del 10 % sobre un subtotal de 100', () => {
    const carrito = new Carrito();
    carrito.agregarProducto({ id: 'P1', nombre: 'Teclado', precio: 100, cantidad: 1 });

    carrito.aplicarDescuento(10);

    expect(carrito.calcularTotal()).toBe(90);
  });

  it('C07: con descuento del 100 % el total es 0 y nunca negativo', () => {
    const carrito = new Carrito();
    carrito.agregarProducto({ id: 'P1', nombre: 'Teclado', precio: 100, cantidad: 1 });

    carrito.aplicarDescuento(100);

    expect(carrito.calcularTotal()).toBe(0);
  });

  it('C08: rechaza un descuento mayor a 100', () => {
    const carrito = new Carrito();

    expect(() => carrito.aplicarDescuento(101)).toThrow(
      'El descuento debe ser un número entre 0 y 100'
    );
  });
});
describe('Carrito - RF-04 actualizar y eliminar productos', () => {
  it('C09: actualiza la cantidad de un producto y recalcula el subtotal', () => {
    const carrito = new Carrito();
    carrito.agregarProducto({ id: 'P1', nombre: 'Cuaderno', precio: 2.5, cantidad: 2 });

    carrito.actualizarCantidad('P1', 5);

    expect(carrito.obtenerProductos()[0].cantidad).toBe(5);
    expect(carrito.calcularSubtotal()).toBe(12.5);
  });

  it('C10: eliminar el único producto deja el carrito vacío con total 0', () => {
    const carrito = new Carrito();
    carrito.agregarProducto({ id: 'P1', nombre: 'Cuaderno', precio: 2.5, cantidad: 2 });

    carrito.eliminarProducto('P1');

    expect(carrito.obtenerProductos()).toEqual([]);
    expect(carrito.calcularTotal()).toBe(0);
  });

  it('C11: rechaza eliminar un ID que no existe', () => {
    const carrito = new Carrito();

    expect(() => carrito.eliminarProducto('P9')).toThrow(
      'El producto con ID P9 no existe en el carrito'
    );
  });
});