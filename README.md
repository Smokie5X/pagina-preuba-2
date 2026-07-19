# Inspire Sign — estructura administrable

## Estructura

- `index.html` — estructura HTML y contenido visual.
- `css/styles.css` — estilos y diseño visual.
- `js/data.js` — **archivo principal de edición de contenido**.
- `js/app.js` — lógica de navegación, productos, carrito, cuenta y formularios.
- `assets/images/` — imágenes reemplazables.

## Cambiar textos

Edita `js/data.js`. Ahí están:
- categorías
- productos
- testimonios
- nombres y descripciones

## Cambiar imágenes

Coloca una imagen en `assets/images/` y agrega su ruta en el producto:

```js
{
  id: "p16",
  cat: "yard",
  name: "Nuevo producto",
  meta: "Descripción corta",
  price: 29,
  image: "assets/images/nuevo-producto.jpg"
}
```

Si `image` está vacío o no existe, el diseño mantiene el icono original.

## Agregar un producto

Copia un objeto dentro de `const products = [...]`, cambia sus datos y listo. El producto aparecerá automáticamente en su categoría, en el carrito y en el resto de la experiencia.

## Nota

El diseño visual original se conserva: la reorganización separa contenido, estilos y lógica para que el mantenimiento sea mucho más sencillo.
