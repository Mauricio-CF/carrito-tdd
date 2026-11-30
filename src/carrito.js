export class Carrito {
  constructor() {
    this.productos = [];
  }

  agregarProducto({ id, nombre, precio, cantidad }) {
    if (!Number.isInteger(cantidad) || cantidad <= 0) {
      throw new Error('La cantidad debe ser un entero positivo');
    }

    const existente = this.productos.find((p) => p.id === id);
    if (existente) {
      existente.cantidad += cantidad;
      return;
    }

    this.productos.push({ id, nombre, precio, cantidad });
  }

  obtenerProductos() {
    return this.productos;
  }
}