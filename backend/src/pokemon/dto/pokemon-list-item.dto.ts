export class PokemonListItemDto {
  id: number;
  pokedexNumber: number;
  name: string;
  slug: string;
  spriteUrl: string;
  artworkUrl: string;
  types: { id: number; name: string; color: string }[];
}
