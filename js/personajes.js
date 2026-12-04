"use strict";

/* Pide los personajes (GET) y los dibuja en la grilla del inicio.
   Los escudos filtran esa lista en el navegador, sin volver a pedir la API. */

var URL_PERSONAJES = "https://thronesapi.com/api/v2/Characters";
var grilla = document.getElementById("grilla");
var estado = document.getElementById("estado");
var botonReintentar = document.getElementById("reintentar");
var contenedorCasas = document.getElementById("casas");
var personajesCargados = [];
var casaElegida = "todas";

var CASAS = [
  { id: "todas", nombre: "Todas", archivo: "todas.png" },
  { id: "stark", nombre: "Stark", archivo: "stark.png" },
  { id: "lannister", nombre: "Lannister", archivo: "lannister.png" },
  { id: "targaryen", nombre: "Targaryen", archivo: "targaryen.png" },
  { id: "baratheon", nombre: "Baratheon", archivo: "baratheon.png" },
  { id: "greyjoy", nombre: "Greyjoy", archivo: "greyjoy.png" },
  { id: "tyrell", nombre: "Tyrell", archivo: "tyrell.png" },
  { id: "otras", nombre: "Otras", archivo: "otras.svg" }
];

/* La API escribe la misma casa de varias formas. */
function idCasa(family) {
  var texto = (family || "").toLowerCase();

  if (texto.indexOf("stark") !== -1) {
    return "stark";
  }

  if (texto.indexOf("lannister") !== -1 || texto.indexOf("lanister") !== -1) {
    return "lannister";
  }

  if (texto.indexOf("targary") !== -1) {
    return "targaryen";
  }

  if (texto.indexOf("baratheon") !== -1) {
    return "baratheon";
  }

  if (texto.indexOf("greyjoy") !== -1) {
    return "greyjoy";
  }

  if (texto.indexOf("tyrell") !== -1) {
    return "tyrell";
  }

  return "otras";
}

/* La API a veces manda la casa vacía o con texto basura. */
function textoCasa(family) {
  var casa = (family || "").trim();

  if (casa === "" || casa === "None" || casa === "Unknown" || casa === "Unkown") {
    return "Sin casa";
  }

  return casa;
}

function filtrarPorCasa(lista, id) {
  var salida = [];
  var i;

  if (id === "todas") {
    return lista;
  }

  for (i = 0; i < lista.length; i++) {
    if (idCasa(lista[i].family) === id) {
      salida.push(lista[i]);
    }
  }

  return salida;
}

function mostrarCargando() {
  estado.className = "estado";
  estado.textContent = "Cargando personajes...";
  botonReintentar.className = "oculto";
  contenedorCasas.innerHTML = "";
  grilla.innerHTML = "";
}

function mostrarError() {
  estado.className = "estado estado-error";
  estado.textContent = "No se pudieron cargar los personajes. Probá de nuevo.";
  botonReintentar.className = "";
  contenedorCasas.innerHTML = "";
}

function crearCard(personaje) {
  var card = document.createElement("article");
  var imagen = document.createElement("img");
  var nombre = document.createElement("h3");
  var titulo = document.createElement("p");
  var casa = document.createElement("p");

  card.className = "card";

  imagen.src = personaje.imageUrl;
  imagen.alt = "Retrato de " + personaje.fullName;

  nombre.className = "card-nombre";
  nombre.textContent = personaje.fullName;

  titulo.className = "card-titulo";
  titulo.textContent = (personaje.title || "").trim();

  casa.className = "card-casa";
  casa.textContent = textoCasa(personaje.family);

  card.appendChild(imagen);
  card.appendChild(nombre);
  card.appendChild(titulo);
  card.appendChild(casa);

  return card;
}

function dibujarCards(personajes) {
  var i;

  estado.className = "estado oculto";
  botonReintentar.className = "oculto";
  grilla.innerHTML = "";

  for (i = 0; i < personajes.length; i++) {
    grilla.appendChild(crearCard(personajes[i]));
  }
}

function marcarCasaActiva(id) {
  var botones = contenedorCasas.querySelectorAll(".casa-boton");
  var i;
  var activa;

  for (i = 0; i < botones.length; i++) {
    activa = botones[i].getAttribute("data-casa") === id;
    botones[i].className = activa ? "casa-boton casa-activa" : "casa-boton";
    botones[i].setAttribute("aria-pressed", activa ? "true" : "false");
  }
}

function mostrarPorCasa(id) {
  var lista = filtrarPorCasa(personajesCargados, id);

  casaElegida = id;
  marcarCasaActiva(id);

  if (lista.length === 0) {
    estado.className = "estado";
    estado.textContent = "Esta casa no tiene personajes en la API.";
    grilla.innerHTML = "";
    return;
  }

  dibujarCards(lista);
}

function armarCasas() {
  var i;
  var boton;
  var imagen;
  var texto;

  contenedorCasas.innerHTML = "";

  for (i = 0; i < CASAS.length; i++) {
    boton = document.createElement("button");
    boton.type = "button";
    boton.className = "casa-boton";
    boton.setAttribute("data-casa", CASAS[i].id);

    imagen = document.createElement("img");
    imagen.src = "img/casas/" + CASAS[i].archivo;
    imagen.alt = "";

    texto = document.createElement("span");
    texto.textContent = CASAS[i].nombre;

    boton.appendChild(imagen);
    boton.appendChild(texto);
    boton.addEventListener("click", function () {
      mostrarPorCasa(this.getAttribute("data-casa"));
    });
    contenedorCasas.appendChild(boton);
  }

  marcarCasaActiva(casaElegida);
}

function cargarPersonajes() {
  mostrarCargando();

  fetch(URL_PERSONAJES)
    .then(function (respuesta) {
      if (!respuesta.ok) {
        throw new Error("Error " + respuesta.status);
      }

      return respuesta.json();
    })
    .then(function (personajes) {
      if (!personajes || personajes.length === 0) {
        throw new Error("Sin datos");
      }

      personajesCargados = personajes;
      casaElegida = "todas";
      armarCasas();
      dibujarCards(personajes);
    })
    .catch(function () {
      mostrarError();
    });
}

botonReintentar.addEventListener("click", cargarPersonajes);
cargarPersonajes();
