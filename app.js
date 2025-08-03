let amigos = [];

function agregarAmigo() {
    let nombreAmigo = document.getElementById('amigo').value;
    
    if (nombreAmigo.trim() === '') {
        alert('Por favor, inserte un nombre');
        return;
    }
    
    amigos.push(nombreAmigo);
    document.getElementById('amigo').value = '';
    actualizarListaAmigos();
}

function actualizarListaAmigos() {
    let lista = document.getElementById('listaAmigos');
    lista.innerHTML = '';
    
    for (let i = 0; i < amigos.length; i++) {
        let elementoLista = document.createElement('li');
        elementoLista.textContent = amigos[i];
        lista.appendChild(elementoLista);
    }
}

function sortearAmigo() {
    if (amigos.length === 0) {
        alert('No hay amigos en la lista. Por favor, agrega algunos amigos primero.');
        return;
    }
    
    let indiceAleatorio = Math.floor(Math.random() * amigos.length);
    let amigoSorteado = amigos[indiceAleatorio];
    
    let resultadoElement = document.getElementById('resultado');
    resultadoElement.innerHTML = '<li>🎉 ¡El amigo secreto es: <strong>' + amigoSorteado + '</strong>! 🎉</li>';
}

document.addEventListener('DOMContentLoaded', function() {
    let inputAmigo = document.getElementById('amigo');
    
    inputAmigo.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            agregarAmigo();
        }
    });
});
