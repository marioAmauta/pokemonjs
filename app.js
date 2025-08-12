async function getPokemonCache(name) {
  const key = `pokemon_${name.toLowerCase()}`; //key unica

  const pokemon = localStorage.getItem(key);

  if (pokemon) {
    console.log("Cache");

    return JSON.parse(pokemon);
  }

  try {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);

    if (!response.ok)
      throw new Error(
        `HTTP ${response.status} - ${response.statusText} || 'Pokémon no encontrado'`
      );

    const data = await response.json();

    localStorage.setItem(key, JSON.stringify(data));

    return data;
  } catch (error) {
    console.error("Error: ", error);
  }
}

function mostrarPokemon(data) {
  console.log({ data });

  console.log(`Nombre:  ${data.name}`);
  console.log(`Altura: ", ${data.height}`);
  console.log(`Tipo:", ${data.types.map((t) => t.type.name).join(", ")}`);
}

document.addEventListener("DOMContentLoaded", () => {
  const $searchButton = document.getElementById("searchButton");
  const $loadCacheButton = document.getElementById("loadCacheButton");
  const $clearCacheButton = document.getElementById("clearCacheButton");
  const $pokemonNameInput = document.getElementById("pokemonNameInput");
  const $cardContainer = document.getElementById("card-container");

  $searchButton.addEventListener("click", async () => {
    const pokemonName = $pokemonNameInput.value.trim().toLowerCase();

    const foundPokemon = await getPokemonCache(pokemonName);

    if (!pokemonName) {
      alert("Por favor, ingresa el nombre de un Pokémon.");
      return;
    }

    $cardContainer.appendChild(pokemonCard(pokemonDto(foundPokemon)));
  });
});

getPokemonCache("ditto").then(mostrarPokemon);

function pokemonDto(pokemon) {
  return {
    idPokemon: pokemon.id,
    nombre: pokemon.name,
    imagen: pokemon.sprites.front_default,
    altura: pokemon.height,
    peso: pokemon.weight,
    tipos: pokemon.types.map((t) => t.type.name).join(", "),
    habilidades: pokemon.abilities.map((a) => a.ability.name).join(", "),
    experiencia: pokemon.base_experience
  };
}

function pokemonCard(pokemon) {
  console.log({ pokemon });

  const $pokemonCard = document.createElement("div");

  $pokemonCard.innerHTML = `
    <div class="card h-100 shadow-sm animacion-inicial">
      <img src="${pokemon.imagen}" class="card-img-top bg-white" style="object-fit: contain; height: 200px;" alt="${pokemon.nombre}">
        <div class="card-body">
        <h5 class="card-title text-capitalize">${pokemon.nombre}</h5>
        <h6 class="card-title text-capitalize"><strong>n° ID:</strong> ${pokemon.idPokemon}</h6>
        <p class="card-text"><strong>Tipo:</strong> ${pokemon.tipo}</p>
        <p class="card-text"><strong>Exp:</strong> ${pokemon.experiencia}</p>
        <p class="card-text"><strong>Peso:</strong> ${pokemon.peso} | <strong>Altura:</strong> ${pokemon.altura}</p>
        <p class="card-text"><strong>Habilidades:</strong> ${pokemon.habilidades}</p> 
      </div>
    </div>
    `;

  return $pokemonCard;
}
