/**
 * @param {number} pokemonId - The ID of the Pokemon to fetch (1-151).
 * @returns {Promise<object|null>} A promise that resolves to an object
 */

async function getPokemonData(pokemonId) {
  const POKEMON_API_URL = "https://pokeapi.co/api/v2/pokemon/";
  
  try {
    // --- API Call 1: Get primary Pokemon data ---
    const response = await fetch(`${POKEMON_API_URL}${pokemonId}`);

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();

    // --- API Call 2: Get species data (for flavor text, habitat, etc.) ---
    const speciesResponse = await fetch(data.species.url);

    if (!speciesResponse.ok) {
      throw new Error(`HTTP error! Status: ${speciesResponse.status}`);
    }

    const speciesData = await speciesResponse.json();

    // --- Data Compilation ---

    // Find the flavor text entry.
    const englishFlavorTextEntry = speciesData.flavor_text_entries.find(
      (entry) => entry.language.name === "en"
    );

    // Clean up the flavor text (replaces newlines and other weird chars).
    const flavorText = englishFlavorTextEntry
      ? englishFlavorTextEntry.flavor_text.replace(/[\n\f\r]/g, " ")
      : "No description available.";

    // Extract just the names from the 'types' array.
    const types = data.types.map((typeInfo) => typeInfo.type.name);

    // Get the habitat (or 'Unknown' if null)
    const habitat = speciesData.habitat ? speciesData.habitat.name : "Unknown";

    // Compile the final object
    const compiledData = {
      name: data.name,
      height: data.height,
      weight: data.weight,
      types: types,
      flavor_text: flavorText,
      habitat: habitat,
      isLegendary: speciesData.is_legendary,
    };

    return compiledData;

  } catch (error) {
    console.error(`Failed to fetch data for Pokémon ID ${pokemonId}:`, error);
    return null; // Return null to handle the error 
  }
}

//Generates a random ID, fetches Pokemon data, and logs it.
async function assignmentTask() {
  // Generate a random ID between 1 and 151
  const randomId = Math.floor(Math.random() * 151) + 1;

  console.log(`Attempting to fetch data for Pokémon ID: ${randomId}...`);
  
  // Call the async function and wait for the result
  const pokemonData = await getPokemonData(randomId);

  // Log the final, compiled data
  if (pokemonData) {
    console.log("--- Fetched Pokémon Data ---");
    console.log(pokemonData);
  } else {
    console.log(`Could not retrieve data for Pokémon ID: ${randomId}.`);
  }
}

// --- Run the assignment ---
assignmentTask();