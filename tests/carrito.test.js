import { describe, it, expect, beforeEach } from 'vitest';
import { Carrito } from '../src/carrito.js';

describe('RF-01 y RF-05: agregar productos', () => {
  let carrito;

  beforeEach(() => {
    carrito = new Carrito();
  });

  it('CP-01: agrega un producto valido', () => {
    const producto = {
      id: 'P01',
      nombre: 'Teclado',
      precio: 25,
      cantidad: 2
    };

    carrito.agregarProducto(producto);
    expect(carrito.productos).toEqual([producto]);
  });

  it('CP-02: acepta un precio igual a cero', () => {
    carrito.agregarProducto({
      id: 'P02', nombre: 'Regalo',
      precio: 0, cantidad: 1
    });

    expect(carrito.productos).toHaveLength(1);
  });

  it('CP-03: rechaza precios negativos', () => {
    expect(() => carrito.agregarProducto({
      id: 'P03', nombre: 'Mouse',
      precio: -10, cantidad: 1
    })).toThrow('Precio invalido');
  });

  it.each([0, -1, 1.5])(
    'CP-04: rechaza cantidad invalida %s',
    (cantidad) => {
      expect(() => carrito.agregarProducto({
        id: 'P04', nombre: 'Monitor',
        precio: 100, cantidad
      })).toThrow('Cantidad invalida');
    }
  );
});
