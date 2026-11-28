function validarPrecio(precio) {
  if (!Number.isFinite(precio) || precio < 0) {
    throw new Error('Precio invalido');
  }
}

function validarCantidad(cantidad) {
  if (!Number.isInteger(cantidad) || cantidad <= 0) {
    throw new Error('Cantidad invalida');
  }
}

export class Carrito {
  constructor() {
    this.productos = [];
  }

  agregarProducto(producto) {
    validarPrecio(producto.precio);
    validarCantidad(producto.cantidad);
    this.productos.push({ ...producto });
  }

  calcularSubtotal() {
    const subtotal = this.productos.reduce(
      (suma, producto) => suma + producto.precio * producto.cantidad,
      0
    );

    return Math.round(subtotal * 100) / 100;
  }

  calcularTotal(descuento = 0) {
    if (!Number.isFinite(descuento) || descuento < 0 || descuento > 100) {
      throw new Error('Descuento invalido');
    }

    const total = this.calcularSubtotal() * (1 - descuento / 100);
    return Math.round(total * 100) / 100;
  }
}
