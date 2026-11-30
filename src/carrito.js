const PORCENTAJE_MAXIMO = 100;
const ERROR_ID = 'El ID del producto es obligatorio';
const ERROR_NOMBRE = 'El nombre del producto es obligatorio';
const ERROR_PRECIO = 'El precio debe ser un número mayor o igual a 0';
const ERROR_CANTIDAD = 'La cantidad debe ser un entero positivo';
const ERROR_DESCUENTO = 'El descuento debe ser un número entre 0 y 100';

function mensajeProductoInexistente(id) {
  return `El producto con ID ${id} no existe en el carrito`;
}

function validarTextoObligatorio(valor, mensaje) {
  if (typeof valor !== 'string' || valor.trim() === '') {
    throw new Error(mensaje);
  }
}

function validarPrecio(precio) {
  if (!Number.isFinite(precio) || precio < 0) {
    throw new Error(ERROR_PRECIO);
  }
}

function validarCantidad(cantidad) {
  if (!Number.isInteger(cantidad) || cantidad <= 0) {
    throw new Error(ERROR_CANTIDAD);
  }
}

function validarDescuento(porcentaje) {
  if (!Number.isFinite(porcentaje) || porcentaje < 0 || porcentaje > PORCENTAJE_MAXIMO) {
    throw new Error(ERROR_DESCUENTO);
  }
}

function validarProducto({ id, nombre, precio, cantidad }) {
  validarTextoObligatorio(id, ERROR_ID);
  validarTextoObligatorio(nombre, ERROR_NOMBRE);
  validarPrecio(precio);
  validarCantidad(cantidad);
}

function calcularImporteLinea({ precio, cantidad }) {
  return precio * cantidad;
}

export class Carrito {
  #productos = [];
  #descuento = 0;

  agregarProducto({ id, nombre, precio, cantidad }) {
    validarProducto({ id, nombre, precio, cantidad });

    const existente = this.#buscarPorId(id);
    if (existente) {
      existente.cantidad += cantidad;
      return;
    }

    this.#productos.push({ id, nombre, precio, cantidad });
  }

  actualizarCantidad(id, cantidad) {
    validarCantidad(cantidad);

    const producto = this.#buscarPorId(id);
    if (!producto) {
      throw new Error(mensajeProductoInexistente(id));
    }
    producto.cantidad = cantidad;
  }

  eliminarProducto(id) {
    const indice = this.#buscarIndicePorId(id);
    if (indice === -1) {
      throw new Error(mensajeProductoInexistente(id));
    }
    this.#productos.splice(indice, 1);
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
    validarDescuento(porcentaje);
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

  #buscarIndicePorId(id) {
    return this.#productos.findIndex((producto) => producto.id === id);
  }
}