# TechStore

E-commerce de venta de componentes de PC (procesadores, placas madre, memorias RAM, monitores, etc.). Permite explorar el catálogo de productos, filtrarlos por categoría, ver el detalle de cada uno y gestionar un carrito de compras.

Proyecto desarrollado como parte del curso de React de Coderhouse. Actualmente cuenta con el layout inicial, el listado dinámico de productos, la vista de detalle, la navegación entre páginas con React Router (categorías, detalle y layout compartido) y un carrito de compras funcional administrado con Context API.

## Tecnologías utilizadas

- React
- Vite
- JavaScript
- React Router (`react-router-dom`)
- Context API (React Context)
- react-icons
- CSS
- ESLint

## Instalación y ejecución

1. Clonar el repositorio:

   ```bash
   git clone https://github.com/LucasEz03/ecommerce-componentes-y-pc.git
   ```

2. Entrar a la carpeta del proyecto:

   ```bash
   cd ecommerce-componentes-y-pc
   ```

3. Instalar las dependencias:

   ```bash
   npm install
   ```

4. Ejecutar la aplicación en modo desarrollo:

   ```bash
   npm run dev
   ```

5. Abrir en el navegador la URL que muestra la terminal (normalmente `http://localhost:5173`).

## Rutas de la aplicación

| Ruta | Descripción |
|---|---|
| `/` | Página de inicio: muestra todos los productos. |
| `/category/:categoryId` | Muestra solo los productos de la categoría indicada (`monitores`, `placas-madre`, `memoria-ram`, `procesadores`). |
| `/item/:id` | Muestra el detalle completo del producto con ese `id`. |
| `/cart` | Muestra el carrito: items, subtotales, total, y botones para eliminar, vaciar y finalizar la compra. |
| `*` | Página 404 para cualquier ruta inexistente. |

Todas las rutas se renderizan dentro de un `Layout` compartido, por lo que el `Navbar` y el `CartWidget` están visibles en cada una.

## Estructura del proyecto

```
src/
├── components/
│   ├── Layout.jsx
│   ├── Navbar.jsx
│   ├── CartWidget.jsx
│   ├── Cart.jsx
│   ├── ItemListContainer.jsx
│   ├── ItemList.jsx
│   ├── Item.jsx
│   ├── ItemDetailContainer.jsx
│   ├── ItemDetail.jsx
│   ├── ItemCount.jsx
│   └── NotFound.jsx
├── context/
│   └── CartContext.jsx
├── mock/
│   └── asyncMock.js
├── App.jsx
├── main.jsx
└── index.css
public/
└── img/
```

## Componentes

- **App**: componente raíz que envuelve las rutas con el `CartProvider` y configura React Router (`/`, `/category/:categoryId`, `/item/:id`, `/cart` y `*` para el 404) dentro de un `Layout` compartido. Al `ItemListContainer` le pasa un mensaje de bienvenida mediante la prop `greeting`.
- **Layout**: layout con ruta anidada. Renderiza el `Navbar` y, mediante `<Outlet />`, la página correspondiente a la URL. Así el `Navbar` y el `CartWidget` se ven en todas las rutas.
- **Navbar**: barra de navegación maquetada con Flexbox. A la izquierda el logo de la tienda (con `Link` a la home) y, a la derecha, las categorías de productos (Monitores, Placas madre, Memoria RAM y Procesadores), cada una con un `Link` a `/category/:categoryId`, junto al `CartWidget`.
- **CartWidget**: componente hijo del `Navbar`. Consume el contexto y muestra un ícono de carrito (de `react-icons`) con la cantidad total de unidades en el carrito (el número se oculta si está vacío). Funciona como link a `/cart`.
- **Cart**: página del carrito (`/cart`). Si está vacío, muestra un mensaje con un link al catálogo; si tiene productos, lista nombre, cantidad, precio unitario y subtotal de cada uno, con botón para eliminarlo, el total de la compra y los botones "Vaciar carrito" y "Finalizar compra" (placeholder).
- **ItemListContainer**: contenedor que obtiene el `categoryId` de la URL con `useParams` y llama a `getProducts` para traer los productos (todos, o filtrados por categoría) usando `useState` y `useEffect`. Muestra un mensaje de carga mientras espera y otro si la categoría no tiene productos.
- **ItemList**: recibe el array de productos y los mapea a componentes `Item`.
- **Item**: tarjeta con la imagen, nombre, categoría, precio y stock de un producto, con un `Link` al detalle (`/item/:id`).
- **ItemDetailContainer**: obtiene el `id` de la URL con `useParams` y busca el producto con `getProductById`, usando `useState` y `useEffect`. Maneja los estados de carga y error.
- **ItemDetail**: muestra el detalle completo del producto (imagen, nombre, precio, categoría, descripción, especificaciones, garantía y stock) e incluye el `ItemCount`. Al presionar "Agregar al carrito" llama a `addItem` del contexto y muestra los botones "Terminar mi compra" (a `/cart`) y "Seguir comprando".
- **ItemCount**: contador de cantidad que respeta el stock disponible y no baja de cero. Maneja solo la cantidad y avisa al componente padre mediante la prop `onAdd`.
- **NotFound**: página 404 que se muestra para rutas inexistentes, con un enlace para volver a la tienda.
- **CartContext (`context/CartContext.jsx`)**: contexto global del carrito. Su `CartProvider` administra el estado `cart` y expone `addItem`, `removeItem`, `clear` e `isInCart`, además de los totales (`totalItems` y `totalPrice`). Todas las operaciones actualizan el estado de forma inmutable (`map`, `filter` y spread). Si un producto ya está en el carrito, se suma la cantidad sin duplicarlo ni superar el stock.
- **mock/asyncMock.js**: simula una API con las funciones `getProducts` (recibe una categoría opcional; sin parámetro devuelve todos los productos y con parámetro filtra por categoría, con una demora de 2 segundos) y `getProductById` (recibe un `id`, devuelve el producto correspondiente en 1,5 segundos y rechaza la promesa si no existe).