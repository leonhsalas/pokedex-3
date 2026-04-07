import { Controller, Get, Param, ParseIntPipe, Query } from '@nestjs/common';
import { PokemonService } from './pokemon.service';
import { PokemonFilterDto } from './dto/pokemon-filter.dto';

@Controller('pokemon')
export class PokemonController {
  constructor(private readonly pokemonService: PokemonService) {}

  @Get()
  findAll(@Query() filter: PokemonFilterDto) {
    return this.pokemonService.findAll(filter);
  }

  @Get('number/:number')
  findByNumber(@Param('number', ParseIntPipe) number: number) {
    return this.pokemonService.findByNumber(number);
  }

  @Get(':slug')
  findBySlug(@Param('slug') slug: string) {
    return this.pokemonService.findBySlug(slug);
  }
}
