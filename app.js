// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let listaAmigos = [];

function agregarAmigo(){
    const input = document.getElementById("amigo");
    const nombre = input.value.trim();
    if(nombre===''){
        alert("Por favor, inserte un nombre.");
        return;
    }
    listaAmigos.push(nombre);
    actualizarLista();
    input.value = '';
    input.focus();
}

function actualizarLista(){
    const lista = document.getElementById("listaAmigos");
    lista.innerHTML = '';
    listaAmigos.forEach(amigo => {
        const li = document.createElement("li");
        li.textContent =`${amigo}`;
        lista.appendChild(li);
    });
}

function sortearAmigos() {
    if (listaAmigos.length === 0) {
        alert("No hay amigos para sortear. Por favor, añade al menos un amigo.");
        return;
    }

    const indice = Math.floor(Math.random() * listaAmigos.length);
    const amigoSeleccionado = listaAmigos[indice];

    const resultado = document.getElementById("resultado");
    resultado.innerHTML = ''; // Limpiar resultados anteriores

    const li = document.createElement("li");
    li.textContent = `Tu amigo secreto es: ${amigoSeleccionado}`;
    resultado.appendChild(li);
}