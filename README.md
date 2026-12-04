# Trabajo práctico — Juego de Tronos

![El Trono de Hierro con el título de Juego de Tronos](img/got-red.png)

Sitio de tres páginas para la materia Desarrollo Web. Muestra personajes de Juego de Tronos con la API pública ThronesAPI.

Integrante: Mereles Christian. Repositorio: [chrismer/TP-Juego-de-Tronos](https://github.com/chrismer/TP-Juego-de-Tronos).

## Cómo abrirlo

En Cursor o en Visual Studio Code, clic derecho en `index.html` y elegir **Open with Live Server**. Se abre el navegador y aparecen los personajes.

Con doble clic el sitio se ve, pero el navegador suele no dejar cargar los personajes.

## Páginas

- `index.html`: tarjetas con los personajes. Mientras espera se lee "Cargando personajes...". Si la API falla, muestra el error y un botón para reintentar.
- `contacto.html`: formulario con validación. Si está bien, un `alert` avisa el envío, se vacía el formulario y el mensaje queda en `localStorage`.
- `about.html`: integrante, temática, decisiones de diseño, API y cómo está armado el código.

Las tres páginas comparten la navegación y el pie.

## Temática

Paleta gris oscura y bordo. Las tarjetas son gris carbón. Los títulos usan Cinzel, parecida a la del título de la serie. El texto corrido usa Source Serif.

| Color | Uso | Variable |
| --- | --- | --- |
| `#121417` | Fondo | `--color-fondo` |
| `#1c1f24` | Paneles | `--color-panel` |
| `#23272e` | Tarjetas y bloques | `--color-pergamino` |
| `#8d3040` | Bordes, títulos, botones | `--color-oro` |
| `#e4c4c9` | Títulos dentro de los bloques | `--color-rojo` |
| `#e7e5e2` | Texto | `--color-texto` |

El CSS está en este orden, como pide la consigna: variables, reset, mobile desde 320px, tablet en 768px y escritorio en 1024px. La grilla pasa de 1 a 2 y después a 4 columnas. Cada foto entra en el mismo cuadrado.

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
| `imageUrl` | Foto, en un cuadrado igual para todas |
| `fullName` | Nombre |
| `title` | Título del personaje |
| `family` | Casa |

Hay 53 personajes. Algunos traen `family` vacío o con los textos `None`, `Unknown` o `Unkown`. En esos casos la tarjeta dice "Sin casa". El resto se muestra tal cual llega, aunque la API repita casas o tenga algún nombre mal escrito.

En el inicio, una fila de escudos filtra esa lista. Los textos parecidos se agrupan: Stark, Lannister (también "Lanister"), Targaryen, Baratheon, Greyjoy, Tyrell y Otras. Al elegir una casa se vuelve a dibujar la grilla con los personajes que corresponden. "Todas" muestra la lista completa. Las fotos de las tarjetas no llevan a otra página.

Las fotos de los personajes no se guardan en este repositorio. El navegador las pide a `thronesapi.com`. El fondo de todas las páginas es `img/silla-got.jpg`. En About está `img/me.jpeg`. En Contacto está `img/got-red.png`. Los escudos del filtro están en `img/casas/`.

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

## Estructura de carpetas

```text
TP-Juego-de-Tronos/
├── index.html
├── contacto.html
├── about.html
├── README.md
├── css/
│   └── styles.css          # Variables, reset y grilla mobile first
├── img/
│   ├── me.jpeg             # Foto del integrante, en About
│   ├── silla-got.jpg       # Fondo de todas las páginas
│   ├── got-red.png         # Imagen de Contacto
│   └── casas/
│       ├── todas.png
│       ├── stark.png
│       ├── lannister.png
│       ├── targaryen.png
│       ├── baratheon.png
│       ├── greyjoy.png
│       ├── tyrell.png
│       └── otras.svg
└── js/
    ├── personajes.js       # Pide la API, filtra por casa y dibuja las tarjetas
    └── contacto.js         # Valida el formulario y lo guarda en localStorage
```

## Integrante

| Integrante | Rol |
| --- | --- |
| Mereles Christian | Desarrollo del sitio, API, formulario y documentación |

Repositorio: https://github.com/chrismer/TP-Juego-de-Tronos
