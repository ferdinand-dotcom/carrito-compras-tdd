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

function validarDescuento(descuento) {
  if (!Number.isFinite(descuento) || descuento < 0 || descuento > 100) {
    throw new Error('Descuento invalido');
  }
}

function redondearMoneda(valor) {
  return Math.round(valor * 100) / 100;
}

export class Carrito {
  constructor() {
    this.productos = [];
  }

  agregarProducto(producto) {
    if (typeof producto.id !== 'string' || producto.id.trim() === '') {
      throw new Error('ID invalido');
    }

    if (typeof producto.nombre !== 'string' || producto.nombre.trim() === '') {
      throw new Error('Nombre invalido');
    }

    if (this.productos.some(p => p.id === producto.id)) {
      throw new Error('ID duplicado');
    }

    validarPrecio(producto.precio);
    validarCantidad(producto.cantidad);
    this.productos.push({ ...producto });
  }

  calcularSubtotal() {
    const subtotal = this.productos.reduce(
      (suma, producto) => suma + producto.precio * producto.cantidad,
      0
    );

    return redondearMoneda(subtotal);
  }

  calcularTotal(descuento = 0) {
    validarDescuento(descuento);
    const total = this.calcularSubtotal() * (1 - descuento / 100);
    return redondearMoneda(total);
  }

  #buscarIndice(id) {
    const indice = this.productos.findIndex(p => p.id === id);

    if (indice === -1) {
      throw new Error('Producto no encontrado');
    }

    return indice;
  }

  actualizarCantidad(id, cantidad) {
    validarCantidad(cantidad);
    const indice = this.#buscarIndice(id);
    this.productos[indice].cantidad = cantidad;
  }

  eliminarProducto(id) {
    const indice = this.#buscarIndice(id);
    this.productos.splice(indice, 1);
  }
}
