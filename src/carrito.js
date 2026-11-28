export class Carrito {
  constructor() {
    this.productos = [];
  }

  agregarProducto(producto) {
    if (!Number.isFinite(producto.precio) || producto.precio < 0) {
      throw new Error('Precio invalido');
    }

    if (!Number.isInteger(producto.cantidad) || producto.cantidad <= 0) {
      throw new Error('Cantidad invalida');
    }

    this.productos.push({ ...producto });
  }
}
