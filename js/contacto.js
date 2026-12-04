"use strict";

/* Valida el formulario y guarda el mensaje en localStorage.
   La API pública no recibe POST, así que el envío se simula acá. */

var CLAVE_MENSAJES = "mensajesContacto";
var formulario = document.getElementById("formulario-contacto");
var lista = document.getElementById("lista-mensajes");

function leerMensajes() {
  var texto = localStorage.getItem(CLAVE_MENSAJES);
  var datos;

  if (!texto) {
    return [];
  }

  try {
    datos = JSON.parse(texto);
  } catch (error) {
    return [];
  }

  if (!datos || !datos.length) {
    return [];
  }

  return datos;
}

function guardarMensajes(mensajes) {
  localStorage.setItem(CLAVE_MENSAJES, JSON.stringify(mensajes));
}

function mostrarMensajes() {
  var mensajes = leerMensajes();
  var i;
  var item;

  lista.innerHTML = "";

  if (mensajes.length === 0) {
    item = document.createElement("li");
    item.textContent = "Todavía no enviaste ningún mensaje.";
    lista.appendChild(item);
    return;
  }

  for (i = 0; i < mensajes.length; i++) {
    item = document.createElement("li");
    item.textContent = mensajes[i].nombre + " (" + mensajes[i].casa + "): " + mensajes[i].mensaje;
    lista.appendChild(item);
  }
}

function campo(id) {
  return document.getElementById(id).value.trim();
}

function emailValido(email) {
  var arroba = email.indexOf("@");
  var punto = email.lastIndexOf(".");

  return arroba > 0 && punto > arroba + 1 && punto < email.length - 1;
}

function validar() {
  var nombre = campo("nombre");
  var email = campo("email");
  var telefono = campo("telefono");
  var fecha = campo("fecha");
  var casa = campo("casa");
  var mensaje = campo("mensaje");
  var motivo = formulario.querySelector("input[name='motivo']:checked");
  /* Se dejan solo los dígitos para contar el teléfono. */
  var numeros = telefono.replace(/\D/g, "");

  if (nombre.length < 3) {
    alert("El nombre es obligatorio y tiene que tener al menos 3 letras.");
    document.getElementById("nombre").focus();
    return null;
  }

  if (!emailValido(email)) {
    alert("Ingresá un email válido.");
    document.getElementById("email").focus();
    return null;
  }

  if (numeros.length < 6) {
    alert("El teléfono es obligatorio y tiene que tener al menos 6 números.");
    document.getElementById("telefono").focus();
    return null;
  }

  if (fecha === "") {
    alert("Elegí una fecha para la respuesta.");
    document.getElementById("fecha").focus();
    return null;
  }

  if (casa === "") {
    alert("Elegí una casa.");
    document.getElementById("casa").focus();
    return null;
  }

  if (!motivo) {
    alert("Elegí un motivo de contacto.");
    formulario.querySelector("input[name='motivo']").focus();
    return null;
  }

  if (mensaje.length < 10) {
    alert("El mensaje es obligatorio y tiene que tener al menos 10 caracteres.");
    document.getElementById("mensaje").focus();
    return null;
  }

  return {
    nombre: nombre,
    email: email,
    telefono: telefono,
    fecha: fecha,
    casa: casa,
    motivo: motivo.value,
    mensaje: mensaje
  };
}

formulario.addEventListener("submit", function (evento) {
  var datos;
  var mensajes;

  evento.preventDefault();
  datos = validar();

  if (!datos) {
    return;
  }

  mensajes = leerMensajes();
  mensajes.push(datos);
  guardarMensajes(mensajes);

  alert("Mensaje enviado. Quedó guardado en este navegador.");
  formulario.reset();
  mostrarMensajes();
});

mostrarMensajes();
