const ERROR_CANTIDAD = 'La cantidad debe ser un entero positivo';

function validarCantidad(cantidad) {
  if (!Number.isInteger(cantidad) || cantidad <= 0) {
    throw new Error(ERROR_CANTIDAD);
  }
}

export class Carrito {
  #productos = [];

  agregarProducto({ id, nombre, precio, cantidad }) {
    validarCantidad(cantidad);

    const existente = this.#buscarPorId(id);
    if (existente) {
      existente.cantidad += cantidad;
      return;
    }

    this.#productos.push({ id, nombre, precio, cantidad });
  }

  obtenerProductos() {
    return this.#productos.map((producto) => ({ ...producto }));
  }

  #buscarPorId(id) {
    return this.#productos.find((producto) => producto.id === id);
  }
}