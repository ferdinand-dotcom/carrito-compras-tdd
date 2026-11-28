# Carrito de compras - TDD

Proyecto academico de Verificacion y Validacion de Software.
Unidad 3: Desarrollo dirigido por pruebas.

## Autor

Nelson Coque

## Tecnologias

- Node.js 22.14.0
- JavaScript
- Vitest 5.1.2
- V8 Coverage
- Git y GitHub Actions

## Requisitos funcionales

| Codigo | Descripcion |
|--------|-------------|
| RF-01 | Agregar productos con ID, nombre, precio y cantidad. |
| RF-02 | Calcular subtotal y total. |
| RF-03 | Aplicar descuentos entre 0 y 100%. |
| RF-04 | Actualizar cantidades y eliminar productos. |
| RF-05 | Rechazar entradas invalidas con errores claros. |

## Instalacion desde cero

    git clone https://github.com/ferdinand-dotcom/carrito-compras-tdd.git
    cd carrito-compras-tdd
    npm ci

## Ejecutar pruebas

    npm test

## Generar cobertura

    npm run coverage

El reporte HTML se encuentra en coverage/index.html.

## Estructura

    src/carrito.js
    tests/carrito.test.js
    evidencias/
    .github/workflows/ci.yml
    vitest.config.js
    package.json
    package-lock.json

## Ciclos TDD

| Ciclo | Funcionalidad | RED | GREEN | REFACTOR |
|-------|---------------|-----|-------|----------|
| 1 | Agregar productos | 8e3338f | dc6798d | 3d0914c |
| 2 | Calculos y descuentos | 969d7a6 | 873a26c | 052240d |
| 3 | Actualizar y eliminar | cf39682 | 9ed447b | 0c90d71 |
| 4 | Validar identificacion | 265b16d | 42837b4 | 9cf0c84 |

## Resultados finales

- 27 identificadores de casos de prueba.
- 51 pruebas ejecutadas y aprobadas.
- 0 pruebas fallidas.
- 100% de cobertura de sentencias.
- 100% de cobertura de ramas.
- 100% de cobertura de funciones.
- 100% de cobertura de lineas.

## Decisiones de arquitectura

- Separacion del codigo fuente y las pruebas.
- Funciones de validacion reutilizables.
- Identificadores unicos y no vacios.
- Cantidades enteras positivas.
- Precios finitos y no negativos.
- Redondeo monetario a dos decimales.
- Metodo privado para buscar productos.
- Manejo de errores mediante excepciones.

## Integracion continua

GitHub Actions ejecuta npm ci, npm test y npm run coverage
ante eventos push y pull_request.

## Evidencias

La carpeta evidencias contiene los resultados reales de los
cuatro ciclos TDD y los reportes de cobertura.

## Limitaciones y mejoras futuras

El 100% de cobertura no garantiza la ausencia de defectos.
Las operaciones monetarias utilizan punto flotante.
Se propone mejorar la precision monetaria, el encapsulamiento
y la validacion de objetos de entrada.

## Demostracion web

Para ejecutar la interfaz grafica:

    npm ci
    npm run dev

Para compilar la aplicacion:

    npm run build

La interfaz utiliza directamente la clase Carrito.

El 100% de cobertura corresponde exclusivamente al modulo
de logica de negocio src/carrito.js. La interfaz grafica
es una demostracion adicional sin pruebas automatizadas propias.
