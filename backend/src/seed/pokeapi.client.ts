const POKEAPI_BASE = 'https://pokeapi.co/api/v2';
const DELAY_MS = 250;
const MAX_RETRIES = 3;

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchWithRetry(url: string, retries = MAX_RETRIES): Promise<any> {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
      return await res.json();
    } catch (err) {
      if (attempt === retries) throw err;
      await sleep(attempt * 500);
    }
  }
}

export async function fetchPokemon(id: number): Promise<any> {
  return fetchWithRetry(`${POKEAPI_BASE}/pokemon/${id}`);
}

export async function fetchPokemonSpecies(id: number): Promise<any> {
  return fetchWithRetry(`${POKEAPI_BASE}/pokemon-species/${id}`);
}

export async function fetchAllGen1(): Promise<{ pokemon: any; species: any }[]> {
  const results: { pokemon: any; species: any }[] = [];

  for (let i = 1; i <= 151; i++) {
    process.stdout.write(`  Fetching ${i}/151...`);
    const [pokemon, species] = await Promise.all([
      fetchPokemon(i),
      fetchPokemonSpecies(i),
    ]);
    results.push({ pokemon, species });
    console.log(` ✓ ${pokemon.name}`);
    await sleep(DELAY_MS);
  }

  return results;
}
