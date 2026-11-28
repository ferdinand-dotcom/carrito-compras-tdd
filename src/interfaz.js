import { Carrito } from './carrito.js';
import './estilos.css';

const carrito = new Carrito();
let descuento = 0;

const obtener = id => document.getElementById(id);

const moneda = valor => new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD'
}).format(valor);

function mostrarMensaje(texto, error = false) {
  obtener('mensaje').textContent = texto;
  obtener('mensaje').style.color = error ? '#f87171' : '#34d399';
}

function ejecutar(accion, mensaje) {
  try {
    accion();
    renderizar();
    mostrarMensaje(mensaje);
    return true;
  } catch (error) {
    mostrarMensaje(error.message, true);
    return false;
  }
}

function renderizar() {
  const lista = obtener('lista');
  lista.replaceChildren();

  carrito.productos.forEach(producto => {
    const fila = document.createElement('tr');

    function celda(valor) {
      const td = document.createElement('td');
      td.textContent = valor;
      fila.appendChild(td);
      return td;
    }

    celda(producto.id);
    celda(producto.nombre);
    celda(moneda(producto.precio));

    const cantidad = document.createElement('input');
    cantidad.type = 'number';
    cantidad.step = 'any';
    cantidad.value = producto.cantidad;
    cantidad.setAttribute('aria-label', 'Cantidad de ' + producto.nombre);

    celda('').appendChild(cantidad);
    celda(moneda(producto.precio * producto.cantidad));

    const acciones = celda('');

    const actualizar = document.createElement('button');
    actualizar.textContent = 'Actualizar';

    actualizar.addEventListener('click', () => {
      ejecutar(() => {
        carrito.actualizarCantidad(producto.id, cantidad.valueAsNumber);
      }, 'Cantidad actualizada');
    });

    const eliminar = document.createElement('button');
    eliminar.textContent = 'Eliminar';
    eliminar.className = 'eliminar';

    eliminar.addEventListener('click', () => {
      ejecutar(() => {
        carrito.eliminarProducto(producto.id);
      }, 'Producto eliminado');
    });

    acciones.append(actualizar, eliminar);
    lista.appendChild(fila);
  });

  obtener('vacio').hidden = carrito.productos.length > 0;
  obtener('subtotal').textContent = moneda(carrito.calcularSubtotal());
  obtener('total').textContent = moneda(carrito.calcularTotal(descuento));
}

obtener('formulario').addEventListener('submit', evento => {
  evento.preventDefault();

  const agregado = ejecutar(() => {
    carrito.agregarProducto({
      id: obtener('id').value.trim(),
      nombre: obtener('nombre').value.trim(),
      precio: obtener('precio').valueAsNumber,
      cantidad: obtener('cantidad').valueAsNumber
    });
  }, 'Producto agregado correctamente');

  if (agregado) {
    evento.target.reset();
  }
});

obtener('aplicar').addEventListener('click', () => {
  ejecutar(() => {
    const nuevo = obtener('descuento').valueAsNumber;
    carrito.calcularTotal(nuevo);
    descuento = nuevo;
  }, 'Descuento aplicado correctamente');
});

renderizar();
