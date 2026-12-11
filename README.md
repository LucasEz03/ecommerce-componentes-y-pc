# TechStore

E-commerce de venta de componentes de PC (procesadores, placas madre, memorias RAM, monitores, etc.). Permite explorar el catálogo de productos almacenado en Cloud Firestore, filtrarlos por categoría, ver el detalle de cada uno, registrarse e iniciar sesión, gestionar un carrito de compras y finalizar la compra mediante un checkout que registra órdenes reales en Firebase.

Proyecto final desarrollado como parte del curso de React de Coderhouse.

🔗 **Aplicación desplegada:** [https://ecommerce-componentes-y-pc.vercel.app](https://ecommerce-componentes-y-pc.vercel.app)

## Funcionalidades

- Catálogo de productos y detalle obtenidos desde Cloud Firestore.
- Filtrado por categoría mediante consultas a Firestore (`query` y `where`).
- Carrito de compras con Context API: agregar, eliminar, vaciar y cálculo de cantidades y total.
- Registro, inicio y cierre de sesión con Firebase Authentication. La sesión se mantiene al recargar.
- Checkout con renderizado condicional: sin sesión muestra el acceso para iniciar sesión o registrarse; con sesión, el formulario de compra.
- Generación de órdenes en la colección `orders` de Firestore, mostrando el ID generado.
- Estados de carga y mensajes de error en cada operación con Firebase.
- Navegación con React Router y layout compartido.

## Tecnologías utilizadas

- React
- Vite
- JavaScript
- React Router (`react-router-dom`)
- Context API (React Context)
- Firebase (Cloud Firestore y Authentication)
- react-icons
- CSS
- ESLint
- Vercel (despliegue)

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

4. Crear un archivo `.env` en la raíz del proyecto, basado en `.env.example`, con las variables de tu proyecto de Firebase (ver sección [Variables de entorno](#variables-de-entorno)).

5. Ejecutar la aplicación en modo desarrollo:

   ```bash
   npm run dev
   ```

6. Abrir en el navegador la URL que muestra la terminal (normalmente `http://localhost:5173`).

### Otros comandos

```bash
npm run build     # genera la versión de producción en /dist
npm run preview   # sirve localmente la versión de producción
npm run lint      # revisa el código con ESLint
```

## Variables de entorno

Crear un archivo `.env` en la raíz (basado en `.env.example`) con los siguientes nombres de variables. El archivo `.env` no se sube al repositorio.

```
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

## Despliegue

La aplicación está desplegada en Vercel, conectada al repositorio de GitHub (despliegue desde la rama `main`). Las mismas variables de entorno de Firebase se configuraron en el panel de Vercel.

El archivo `vercel.json` redirige todas las rutas a `index.html`, para que React Router funcione al recargar o entrar directamente a una URL como `/item/3`.

## Rutas de la aplicación

| Ruta | Descripción |
|---|---|
| `/` | Página de inicio: muestra todos los productos. |
| `/category/:categoryId` | Muestra solo los productos de la categoría indicada (`monitores`, `placas-madre`, `memoria-ram`, `procesadores`), filtrados desde Firestore. |
| `/item/:id` | Muestra el detalle completo del producto con ese `id`. |
| `/cart` | Muestra el carrito: items, subtotales, total, y botones para eliminar, vaciar y finalizar la compra. |
| `/login` | Formulario de inicio de sesión. |
| `/register` | Formulario de registro de usuario. |
| `/checkout` | Checkout con renderizado condicional: sin sesión muestra el acceso para autenticarse; con sesión y carrito con productos, muestra el resumen y el formulario de entrega. Con el carrito vacío redirige al catálogo. |
| `*` | Página 404 para cualquier ruta inexistente. |

Todas las rutas se renderizan dentro de un `Layout` compartido, por lo que el `Navbar` y el `CartWidget` están visibles en cada una.

## Colecciones de Firestore

### `products`

Catálogo de la tienda. Cada documento tiene como ID el identificador del producto.

```json
{
  "name": "Monitor Gamer 24\" 144Hz",
  "price": 250000,
  "category": "monitores",
  "img": "/img/monitor-1.jpg",
  "stock": 10,
  "description": "Monitor Full HD de 24 pulgadas con 144Hz y panel IPS.",
  "warranty": "12 meses de garantía oficial",
  "specs": ["Resolución 1920x1080", "Frecuencia 144Hz", "Panel IPS", "HDMI y DisplayPort"]
}
```

### `orders`

Órdenes de compra generadas en el checkout. El ID lo genera Firebase.

```json
{
  "userId": "uid del usuario autenticado",
  "userEmail": "usuario@email.com",
  "buyer": {
    "fullName": "Nombre Apellido",
    "phone": "1122334455",
    "address": "Calle 123",
    "city": "Buenos Aires",
    "notes": "Timbre 2B"
  },
  "items": [
    { "id": "1", "name": "Monitor Gamer 24\" 144Hz", "price": 250000, "quantity": 2 }
  ],
  "total": 500000,
  "createdAt": "Timestamp (serverTimestamp)"
}
```

## Reglas de seguridad de Firestore

- `products`: lectura pública, sin escritura desde la aplicación.
- `orders`: solo un usuario autenticado puede crear una orden, y el campo `userId` debe coincidir con su `uid`. Cada usuario solo puede leer sus propias órdenes. No se permite actualizar ni borrar.

## Estructura del proyecto

```
src/
├── components/
│   ├── AuthForm.jsx
│   ├── Cart.jsx
│   ├── CartWidget.jsx
│   ├── Checkout.jsx
│   ├── CheckoutForm.jsx
│   ├── Item.jsx
│   ├── ItemCount.jsx
│   ├── ItemDetail.jsx
│   ├── ItemDetailContainer.jsx
│   ├── ItemList.jsx
│   ├── ItemListContainer.jsx
│   ├── Layout.jsx
│   ├── Loader.jsx
│   ├── Login.jsx
│   ├── Navbar.jsx
│   ├── NotFound.jsx
│   └── Register.jsx
├── context/
│   ├── AuthContext.jsx
│   └── CartContext.jsx
├── firebase/
│   └── config.js
├── services/
│   ├── ordersService.js
│   └── productsService.js
├── utils/
│   └── getAuthErrorMessage.js
├── App.jsx
├── main.jsx
└── index.css
public/
└── img/
.env.example
vercel.json
```

## Componentes

### Estructura y navegación

- **App**: componente raíz que envuelve las rutas con `AuthProvider` y `CartProvider`, y configura React Router dentro de un `Layout` compartido.
- **Layout**: layout con ruta anidada. Renderiza el `Navbar` y, mediante `<Outlet />`, la página correspondiente a la URL.
- **Navbar**: barra de navegación maquetada con Flexbox. Muestra el logo (link a la home), las categorías de productos (cada una con un `Link` a `/category/:categoryId`), el bloque de usuario y el `CartWidget`. Con sesión iniciada muestra el email del usuario y un botón para cerrar sesión; sin sesión, los links a Ingresar y Registrarse.
- **CartWidget**: consume el contexto del carrito y muestra un ícono con la cantidad total de unidades (el número se oculta si está vacío). Funciona como link a `/cart`.
- **NotFound**: página 404 con un enlace para volver a la tienda.
- **Loader**: indicador de carga (spinner con mensaje) reutilizable.

### Catálogo

- **ItemListContainer**: obtiene el `categoryId` de la URL con `useParams` y llama a `getProducts` (Firestore). Maneja estados de carga, error y categoría sin productos.
- **ItemList**: recibe el array de productos y los mapea a componentes `Item`.
- **Item**: tarjeta con imagen, nombre, categoría, precio y stock, con un `Link` al detalle.
- **ItemDetailContainer**: obtiene el `id` de la URL y busca el producto con `getProductById` (`doc` y `getDoc`). Maneja los estados de carga y error, incluido el producto inexistente.
- **ItemDetail**: muestra el detalle completo del producto e incluye el `ItemCount`. Al agregar al carrito llama a `addItem` del contexto y muestra los botones "Terminar mi compra" y "Seguir comprando".
- **ItemCount**: contador de cantidad que respeta el stock y no baja de cero. Avisa al componente padre mediante la prop `onAdd`.

### Carrito y checkout

- **Cart**: página del carrito. Si está vacío, muestra un mensaje con un link al catálogo; si tiene productos, lista nombre, cantidad, precio unitario y subtotal, con botón para eliminar cada uno, el total, "Vaciar carrito" y "Finalizar compra" (link a `/checkout`).
- **Checkout**: contiene la lógica del checkout y usa renderizado condicional. Mientras se verifica la sesión muestra un `Loader`; sin usuario autenticado muestra el acceso para iniciar sesión o crear una cuenta; con sesión y carrito con productos muestra el resumen y el formulario; con el carrito vacío redirige al catálogo. Valida los datos, crea la orden con `createOrder`, muestra el ID generado y vacía el carrito solo si la operación fue exitosa. Ante un error, el carrito se conserva.
- **CheckoutForm**: formulario de datos de entrega (solo presentación). Los campos obligatorios se validan antes de generar la orden.

### Autenticación

- **AuthForm**: formulario reutilizable de email y contraseña, usado por login y registro. Valida los campos y muestra los errores de Firebase traducidos.
- **Login**: inicia sesión y redirige a la ruta desde la que se llegó (por ejemplo, `/checkout`).
- **Register**: registra un usuario nuevo con email y contraseña.

### Contextos

- **AuthContext**: gestiona globalmente el usuario autenticado. Expone `user`, `loading`, `register`, `login` y `logout`. Usa `onAuthStateChanged` para mantener la sesión al recargar la aplicación.
- **CartContext**: gestiona el estado `cart` y expone `addItem`, `removeItem`, `clear`, `isInCart`, `totalItems` y `totalPrice`. Todas las operaciones actualizan el estado de forma inmutable. Si un producto ya está en el carrito, suma la cantidad sin duplicarlo ni superar el stock.

### Firebase, servicios y utilidades

- **firebase/config.js**: inicializa Firebase con las variables de entorno y exporta `db` (Firestore) y `auth` (Authentication).
- **services/productsService.js**: `getProducts` (con filtro opcional por categoría usando `query` y `where`) y `getProductById`.
- **services/ordersService.js**: `createOrder`, que guarda la orden en la colección `orders` con `addDoc` y `serverTimestamp()`, y devuelve el ID generado.
- **utils/getAuthErrorMessage.js**: traduce los códigos de error de Firebase Authentication a mensajes claros en español.