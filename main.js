const btnCargar = document.getElementById("btnCargar");
const btnAnterior = document.getElementById("btnAnterior");
const btnSiguiente = document.getElementById("btnSiguiente");

let pokemones = [];
let indiceActual = 0;

btnCargar.addEventListener("click", cargarPokemones);
btnAnterior.addEventListener("click", pokemonAnterior);
btnSiguiente.addEventListener("click", pokemonSiguiente);

function cargarPokemones() {
    fetch("https://pokeapi.co/api/v2/pokemon?limit=20")
        .then(response => response.json())
        .then(data => {
            pokemones = data.results;
            mostrarPokemon(indiceActual);
        })
        .catch(error => {
            console.error(error);
        });
}

function mostrarPokemon(indice) {

    const contenedor = document.getElementById("pokemon-container");

    fetch(pokemones[indice].url)
        .then(response => response.json())
        .then(data => {

            contenedor.innerHTML = `
                <div class="pokemon-card">
                    <h2>${data.name.toUpperCase()}</h2>

                    <img src="${data.sprites.other.home.front_default}" 
                    alt="${data.name}">

                    <h3>Altura: ${data.height}</h3>
                    <h3>Peso: ${data.weight}</h3>
                    <h3>Experiencia Base: ${data.base_experience}</h3>
                    <h3>Especie: ${data.species.name}</h3>

                    <p>${indice + 1} / 20</p>
                </div>
            `;
        })
        .catch(error => {
            console.error(error);
        });
}

function pokemonSiguiente() {

    indiceActual++;

    if (indiceActual >= pokemones.length) {
        indiceActual = 0;
    }

    mostrarPokemon(indiceActual);
}

function pokemonAnterior() {

    indiceActual--;

    if (indiceActual < 0) {
        indiceActual = pokemones.length - 1;
    }

    mostrarPokemon(indiceActual);
}