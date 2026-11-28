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

describe('RF-04 y RF-05: actualizar y eliminar productos', () => {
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

  it('CP-13: actualiza la cantidad de un producto', () => {
    carrito.actualizarCantidad('P01', 4);
    expect(carrito.productos[0].cantidad).toBe(4);
    expect(carrito.calcularSubtotal()).toBe(130);
  });

  it('CP-14: acepta la cantidad minima de una unidad', () => {
    carrito.actualizarCantidad('P01', 1);
    expect(carrito.productos[0].cantidad).toBe(1);
  });

  it.each([0, -2, 1.5])(
    'CP-15: rechaza actualizacion con cantidad invalida %s',
    (cantidad) => {
      expect(() => carrito.actualizarCantidad('P01', cantidad))
        .toThrow('Cantidad invalida');
      expect(carrito.productos[0].cantidad).toBe(2);
    }
  );

  it('CP-16: rechaza actualizar un producto inexistente', () => {
    expect(() => carrito.actualizarCantidad('P99', 2))
      .toThrow('Producto no encontrado');
  });

  it('CP-17: elimina un producto existente', () => {
    carrito.eliminarProducto('P01');
    expect(carrito.productos).toHaveLength(1);
    expect(carrito.productos[0].id).toBe('P02');
    expect(carrito.calcularSubtotal()).toBe(30);
  });

  it('CP-18: elimina todos los productos', () => {
    carrito.eliminarProducto('P01');
    carrito.eliminarProducto('P02');
    expect(carrito.productos).toHaveLength(0);
    expect(carrito.calcularTotal()).toBe(0);
  });

  it('CP-19: rechaza eliminar un producto inexistente', () => {
    expect(() => carrito.eliminarProducto('P99'))
      .toThrow('Producto no encontrado');
    expect(carrito.productos).toHaveLength(2);
  });
});

describe('Fase C: pruebas negativas adicionales', () => {
  let carrito;

  beforeEach(() => {
    carrito = new Carrito();
  });

  it.each([NaN, Infinity, -Infinity, '25', null, undefined])(
    'CP-20: rechaza precio no valido %s',
    (precio) => {
      expect(() => carrito.agregarProducto({
        id: 'P01', nombre: 'Teclado', precio, cantidad: 1
      })).toThrow('Precio invalido');
      expect(carrito.productos).toHaveLength(0);
    }
  );

  it.each([NaN, Infinity, '2', null, undefined])(
    'CP-21: rechaza cantidad no valida %s',
    (cantidad) => {
      expect(() => carrito.agregarProducto({
        id: 'P01', nombre: 'Teclado', precio: 25, cantidad
      })).toThrow('Cantidad invalida');
    }
  );

  it.each([NaN, Infinity, -Infinity, '25', null])(
    'CP-22: rechaza descuento no valido %s',
    (descuento) => {
      expect(() => carrito.calcularTotal(descuento))
        .toThrow('Descuento invalido');
    }
  );

  it('CP-23: calcula un descuento decimal', () => {
    carrito.agregarProducto({
      id: 'P01', nombre: 'Teclado', precio: 80, cantidad: 1
    });
    expect(carrito.calcularTotal(12.5)).toBe(70);
  });

  it('CP-24: conserva los datos originales del producto', () => {
    const producto = {
      id: 'P01', nombre: 'Teclado', precio: 25, cantidad: 2
    };

    carrito.agregarProducto(producto);
    producto.cantidad = 99;

    expect(carrito.productos[0].cantidad).toBe(2);
  });
});

describe('RF-01: integridad de identificacion', () => {
  let carrito;

  beforeEach(() => {
    carrito = new Carrito();
  });

  it.each(['', '   ', null, undefined])(
    'CP-25: rechaza identificador invalido %s',
    (id) => {
      expect(() => carrito.agregarProducto({
        id, nombre: 'Teclado', precio: 25, cantidad: 1
      })).toThrow('ID invalido');
    }
  );

  it.each(['', '   ', null, undefined])(
    'CP-26: rechaza nombre invalido %s',
    (nombre) => {
      expect(() => carrito.agregarProducto({
        id: 'P01', nombre, precio: 25, cantidad: 1
      })).toThrow('Nombre invalido');
    }
  );

  it('CP-27: rechaza identificadores duplicados', () => {
    const producto = {
      id: 'P01', nombre: 'Teclado', precio: 25, cantidad: 1
    };

    carrito.agregarProducto(producto);

    expect(() => carrito.agregarProducto(producto))
      .toThrow('ID duplicado');

    expect(carrito.productos).toHaveLength(1);
  });
});
