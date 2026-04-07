import { PokemonType } from './type.model';

export interface PokemonListItem {
  id: number;
  pokedexNumber: number;
  name: string;
  slug: string;
  spriteUrl: string;
  artworkUrl: string;
  types: PokemonType[];
}
