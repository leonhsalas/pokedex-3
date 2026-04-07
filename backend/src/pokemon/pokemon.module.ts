import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PokemonController } from './pokemon.controller';
import { PokemonService } from './pokemon.service';
import { Pokemon } from './entities/pokemon.entity';
import { PokemonStat } from './entities/pokemon-stat.entity';
import { PokemonAbility } from './entities/pokemon-ability.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Pokemon, PokemonStat, PokemonAbility])],
  controllers: [PokemonController],
  providers: [PokemonService],
  exports: [PokemonService],
})
export class PokemonModule {}
