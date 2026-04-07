import { PokemonType } from './type.model';

export interface PokemonStat {
  statName: string;
  baseValue: number;
  effortValue: number;
}

export interface PokemonAbility {
  abilityName: string;
  isHidden: boolean;
  slot: number;
}

export interface PokemonDetail {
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
  types: PokemonType[];
  stats: PokemonStat[];
  abilities: PokemonAbility[];
}
