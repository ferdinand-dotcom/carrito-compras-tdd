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

describe('RF-02, RF-03 y RF-05: calculos y descuentos', () => {
  let carrito;

  beforeEach(() => {
    carrito = new Carrito();
    carrito.agregarProducto({
      id: 'P01', nombre: 'Teclado',
      precio: 25, cantidad: 2
    });
    carrito.agregarProducto({
      id: 'P02', nombre: 'Mouse',
      precio: 10, cantidad: 3
    });
  });

  it('CP-05: calcula el subtotal de varios productos', () => {
    expect(carrito.calcularSubtotal()).toBe(80);
  });

  it('CP-06: calcula el subtotal de un carrito vacio', () => {
    expect(new Carrito().calcularSubtotal()).toBe(0);
  });

  it('CP-07: calcula el total sin descuento', () => {
    expect(carrito.calcularTotal()).toBe(80);
  });

  it('CP-08: aplica un descuento del 25 por ciento', () => {
    expect(carrito.calcularTotal(25)).toBe(60);
  });

  it('CP-09: acepta un descuento del 0 por ciento', () => {
    expect(carrito.calcularTotal(0)).toBe(80);
  });

  it('CP-10: acepta un descuento del 100 por ciento', () => {
    expect(carrito.calcularTotal(100)).toBe(0);
  });

  it.each([-1, 101])(
    'CP-11: rechaza descuento fuera de rango %s',
    (descuento) => {
      expect(() => carrito.calcularTotal(descuento))
        .toThrow('Descuento invalido');
    }
  );

  it('CP-12: redondea correctamente valores monetarios', () => {
    const nuevo = new Carrito();
    nuevo.agregarProducto({
      id: 'P03', nombre: 'Cable',
      precio: 0.1, cantidad: 3
    });
    expect(nuevo.calcularSubtotal()).toBe(0.3);
  });
});
