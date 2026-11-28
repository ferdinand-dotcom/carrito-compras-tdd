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
}
