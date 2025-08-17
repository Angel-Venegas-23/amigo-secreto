// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
// app.js

// Array donde guardaremos los nombres de los amigos
let amigos = [];

// Función para añadir un amigo a la lista
function agregarAmigo() {
  const input = document.getElementById("amigo");
  const nombre = input.value.trim();

  // Validación: que no esté vacío
  if (nombre === "") {
    alert("Por favor, escribe un nombre válido.");
    return;
  }

  // Validación: que no esté repetido
  if (amigos.includes(nombre)) {
    alert("Ese nombre ya fue agregado.");
    return;
  }

  // Agregar al array
  amigos.push(nombre);

  // Limpiar input
  input.value = "";

  // Renderizar lista
  mostrarLista();
}

/**
 * Muestra la lista actualizada en el <ul id="listaAmigos">
 */
function mostrarLista() {
  const ul = document.getElementById("listaAmigos");
  ul.innerHTML = "";

  amigos.forEach((amigo, index) => {
    const li = document.createElement("li");
    li.textContent = amigo;

    // Botón para eliminar un amigo de la lista
    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "❌";
    btnEliminar.style.marginLeft = "10px";
    btnEliminar.onclick = () => eliminarAmigo(index);

    li.appendChild(btnEliminar);
    ul.appendChild(li);
  });
}

/**
 * Elimina un amigo de la lista por índice
 */
function eliminarAmigo(index) {
  amigos.splice(index, 1);
  mostrarLista();
}

/**
 * Sortea un amigo al azar
 */
function sortearAmigo() {
  const resultado = document.getElementById("resultado");

  if (amigos.length === 0) {
    resultado.textContent = "No hay nombres en la lista 😅";
    return;
  }

  const indice = Math.floor(Math.random() * amigos.length);
  const amigoSecreto = amigos[indice];

  resultado.textContent = `🎉 El amigo secreto es: ${amigoSecreto} 🎉`;
}
