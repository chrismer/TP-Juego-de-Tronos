# Trabajo práctico — Juego de Tronos

Sitio de tres páginas para la materia Desarrollo Web. Muestra personajes de Juego de Tronos con la API pública ThronesAPI.

Integrante: Mereles Christian. Repositorio: [chrismer/TP-Juego-de-Tronos](https://github.com/chrismer/TP-Juego-de-Tronos).

## Cómo abrirlo

Hay que abrirlo con un servidor local. Si se abre el archivo directo (`file://`), el navegador puede bloquear el `fetch`.

```bash
python -m http.server 5500
```

Después entrar a `http://localhost:5500`.

## Páginas

- `index.html`: tarjetas con los personajes. Mientras espera se lee "Cargando personajes...". Si la API falla, muestra el error y un botón para reintentar.
- `contacto.html`: formulario con validación. Si está bien, un `alert` avisa el envío, se vacía el formulario y el mensaje queda en `localStorage`.
- `about.html`: integrante, temática, decisiones de diseño, API y cómo está armado el código.

Las tres páginas comparten la navegación y el pie.

## Temática

Paleta oscura, oro y rojo, con tarjetas color pergamino. La letra es Georgia porque ya viene en la computadora y se lee bien en un sitio de este estilo.

| Color | Uso | Variable |
| --- | --- | --- |
| `#1b1511` | Fondo | `--color-fondo` |
| `#f3e6cc` | Tarjetas y bloques | `--color-pergamino` |
| `#c6a15b` | Bordes, títulos, botones | `--color-oro` |
| `#7a2424` | Títulos dentro de los bloques | `--color-rojo` |
| `#f7f1e6` | Texto sobre el fondo oscuro | `--color-texto` |

El CSS está en este orden, como pide la consigna: variables, reset, mobile desde 320px, tablet en 768px y escritorio en 1024px. La grilla pasa de 1 a 2 y después a 3 columnas.

## API

No pide clave ni registro.

| Uso | Método | URL |
| --- | --- | --- |
| Lista de personajes | GET | `https://thronesapi.com/api/v2/Characters` |
| Un personaje | GET | `https://thronesapi.com/api/v2/Characters/{id}` |

La respuesta de la lista es un arreglo. Ejemplo de un elemento:

```json
{
  "id": 0,
  "firstName": "Daenerys",
  "lastName": "Targaryen",
  "fullName": "Daenerys Targaryen",
  "title": "Mother of Dragons",
  "family": "House Targaryen",
  "image": "daenerys.jpg",
  "imageUrl": "https://thronesapi.com/assets/images/daenerys.jpg"
}
```

En la tarjeta se usan:

| Campo | Dónde se ve |
| --- | --- |
| `imageUrl` | Foto |
| `fullName` | Texto principal |
| `family` | Texto secundario |

Hay 53 personajes. Algunos traen `family` vacío o con los textos `None`, `Unknown` o `Unkown`. En esos casos la tarjeta dice "Sin casa". El resto se muestra tal cual llega, aunque la API repita casas o tenga algún nombre mal escrito.

En el inicio, una fila de escudos filtra esa lista. Los textos parecidos se agrupan: Stark, Lannister (también "Lanister"), Targaryen, Baratheon, Greyjoy, Tyrell y Otras. Al elegir una casa se vuelve a dibujar la grilla con los personajes que corresponden. "Todas" muestra la lista completa. Las fotos de las tarjetas no llevan a otra página.

Las fotos no se guardan en este repositorio. El navegador las pide a `thronesapi.com`. La imagen del formulario es la misma fuente (`daenerys.jpg`).

La API solo deja leer. Por eso el formulario no hace POST a ningún servidor: guarda el objeto en `localStorage` con la clave `mensajesContacto`. Al recargar, `contacto.js` vuelve a leer esa lista.

## Formulario

Campos: nombre (texto), email, teléfono, fecha, casa (select con Stark, Lannister y Targaryen), motivo (tres radios) y mensaje (área de texto).

Validación en `js/contacto.js`, con un `alert` distinto por cada caso:

- Nombre: mínimo 3 letras.
- Email: tiene que tener `@` y un punto después.
- Teléfono: mínimo 6 números.
- Fecha, casa y motivo: obligatorios.
- Mensaje: mínimo 10 caracteres.

Si todo está bien, aparece el alerta de éxito, se resetea el formulario y el mensaje se suma a la lista.

## Archivos

```text
index.html
contacto.html
about.html
README.md
css/styles.css
js/personajes.js
js/contacto.js
img/casas/
```

## Integrantes

| Integrante | Rol |
| --- | --- |
| Mereles Christian | Desarrollo del sitio, API, formulario y documentación |

Repositorio: https://github.com/chrismer/TP-Juego-de-Tronos
