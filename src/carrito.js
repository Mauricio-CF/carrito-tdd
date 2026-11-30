const PORCENTAJE_MAXIMO = 100;
const ERROR_CANTIDAD = 'La cantidad debe ser un entero positivo';
const ERROR_DESCUENTO = 'El descuento debe ser un número entre 0 y 100';

function validarCantidad(cantidad) {
  if (!Number.isInteger(cantidad) || cantidad <= 0) {
    throw new Error(ERROR_CANTIDAD);
  }
}

function calcularImporteLinea({ precio, cantidad }) {
  return precio * cantidad;
}

export class Carrito {
  #productos = [];
  #descuento = 0;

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

  calcularSubtotal() {
    return this.#productos.reduce(
      (suma, producto) => suma + calcularImporteLinea(producto),
      0
    );
  }

  aplicarDescuento(porcentaje) {
    if (porcentaje > PORCENTAJE_MAXIMO) {
      throw new Error(ERROR_DESCUENTO);
    }
    this.#descuento = porcentaje;
  }

  calcularTotal() {
    const subtotal = this.calcularSubtotal();
    return subtotal - this.#calcularMontoDescuento(subtotal);
  }

  #calcularMontoDescuento(subtotal) {
    return (subtotal * this.#descuento) / PORCENTAJE_MAXIMO;
  }

  #buscarPorId(id) {
    return this.#productos.find((producto) => producto.id === id);
  }
}