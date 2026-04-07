export class PokemonDetailDto {
  id: number;
  pokedexNumber: number;
  name: string;
  slug: string;
  heightDm: number;
  weightHg: number;
  baseExperience: number;
  spriteUrl: string;
  artworkUrl: string;
  flavorText: string;
  genus: string;
  color: string;
  isLegendary: boolean;
  isMythical: boolean;
  baseHappiness: number;
  captureRate: number;
  types: { id: number; name: string; color: string }[];
  stats: { statName: string; baseValue: number; effortValue: number }[];
  abilities: { abilityName: string; isHidden: boolean; slot: number }[];
}
