import { DataSource, Repository } from 'typeorm';
import { Pokemon } from '../pokemon/entities/pokemon.entity';
import { PokemonStat } from '../pokemon/entities/pokemon-stat.entity';
import { PokemonAbility } from '../pokemon/entities/pokemon-ability.entity';
import { TypeEntity } from '../types/entities/type.entity';
import { fetchAllGen1 } from './pokeapi.client';

const TYPE_COLORS: Record<string, string> = {
  normal: '#A8A878',
  fire: '#F08030',
  water: '#6890F0',
  electric: '#F8D030',
  grass: '#78C850',
  ice: '#98D8D8',
  fighting: '#C03028',
  poison: '#A040A0',
  ground: '#E0C068',
  flying: '#A890F0',
  psychic: '#F85888',
  bug: '#A8B820',
  rock: '#B8A038',
  ghost: '#705898',
  dragon: '#7038F8',
  dark: '#705848',
  steel: '#B8B8D0',
  fairy: '#EE99AC',
};

export class SeedService {
  private pokemonRepo: Repository<Pokemon>;
  private typeRepo: Repository<TypeEntity>;

  constructor(private readonly dataSource: DataSource) {
    this.pokemonRepo = dataSource.getRepository(Pokemon);
    this.typeRepo = dataSource.getRepository(TypeEntity);
  }

  async run(): Promise<void> {
    const startTime = Date.now();
    console.log('\n🌱 Starting Pokédex seed...\n');

    // 1. Seed types
    console.log('📦 Seeding types...');
    await this.seedTypes();
    console.log('✅ Types seeded\n');

    // 2. Fetch all Gen 1 Pokémon data
    console.log('🔄 Fetching Gen 1 Pokémon from PokéAPI...');
    const rawData = await fetchAllGen1();
    console.log(`\n✅ Fetched ${rawData.length} Pokémon\n`);

    // 3. Seed each Pokémon
    console.log('💾 Saving to database...');
    for (const { pokemon: raw, species } of rawData) {
      await this.seedPokemon(raw, species);
    }

    const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
    console.log(`\n✅ Seed complete! 151 Pokémon saved in ${elapsed}s`);
  }

  private async seedTypes(): Promise<void> {
    for (const [name, color] of Object.entries(TYPE_COLORS)) {
      const existing = await this.typeRepo.findOne({ where: { name } });
      if (!existing) {
        await this.typeRepo.save(this.typeRepo.create({ name, color }));
      }
    }
  }

  private async seedPokemon(raw: any, species: any): Promise<void> {
    const allTypes = await this.typeRepo.find();
    const typeMap = new Map(allTypes.map((t) => [t.name, t]));

    // Extract flavor text (FireRed preferred, then any English)
    const flavorEntries = species.flavor_text_entries?.filter(
      (e: any) => e.language.name === 'en',
    ) || [];
    const fireRed = flavorEntries.find((e: any) => e.version.name === 'firered');
    const flavorText = (fireRed || flavorEntries[0])?.flavor_text
      ?.replace(/\f/g, ' ')
      ?.replace(/\n/g, ' ')
      ?.trim() || null;

    // Extract genus
    const genusEntry = species.genera?.find((g: any) => g.language.name === 'en');
    const genus = genusEntry?.genus || null;

    // Map types
    const pokemonTypes = (raw.types || [])
      .map((t: any) => typeMap.get(t.type.name))
      .filter(Boolean) as TypeEntity[];

    // Map stats
    const stats = (raw.stats || []).map((s: any) => {
      const stat = new PokemonStat();
      stat.statName = s.stat.name;
      stat.baseValue = s.base_stat;
      stat.effortValue = s.effort;
      return stat;
    });

    // Map abilities
    const abilities = (raw.abilities || []).map((a: any) => {
      const ab = new PokemonAbility();
      ab.abilityName = a.ability.name;
      ab.isHidden = a.is_hidden;
      ab.slot = a.slot;
      return ab;
    });

    const existing = await this.pokemonRepo.findOne({
      where: { pokedexNumber: raw.id },
      relations: ['stats', 'abilities'],
    });

    if (existing) {
      // Update
      existing.name = raw.name;
      existing.slug = raw.name.toLowerCase();
      existing.heightDm = raw.height;
      existing.weightHg = raw.weight;
      existing.baseExperience = raw.base_experience;
      existing.spriteUrl = raw.sprites?.front_default || null;
      existing.artworkUrl = raw.sprites?.other?.['official-artwork']?.front_default || null;
      existing.flavorText = flavorText;
      existing.genus = genus;
      existing.color = species.color?.name || null;
      existing.isLegendary = species.is_legendary || false;
      existing.isMythical = species.is_mythical || false;
      existing.baseHappiness = species.base_happiness ?? null;
      existing.captureRate = species.capture_rate ?? null;
      existing.types = pokemonTypes;
      existing.stats = stats;
      existing.abilities = abilities;
      await this.pokemonRepo.save(existing);
    } else {
      const p = this.pokemonRepo.create({
        pokedexNumber: raw.id,
        name: raw.name,
        slug: raw.name.toLowerCase(),
        heightDm: raw.height,
        weightHg: raw.weight,
        baseExperience: raw.base_experience,
        spriteUrl: raw.sprites?.front_default || null,
        artworkUrl: raw.sprites?.other?.['official-artwork']?.front_default || null,
        flavorText,
        genus,
        color: species.color?.name || null,
        isLegendary: species.is_legendary || false,
        isMythical: species.is_mythical || false,
        baseHappiness: species.base_happiness ?? null,
        captureRate: species.capture_rate ?? null,
        types: pokemonTypes,
        stats,
        abilities,
      });
      await this.pokemonRepo.save(p);
    }
  }
}
