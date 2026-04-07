import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Pokemon } from './entities/pokemon.entity';
import { PokemonFilterDto } from './dto/pokemon-filter.dto';
import { PokemonListItemDto } from './dto/pokemon-list-item.dto';
import { PokemonDetailDto } from './dto/pokemon-detail.dto';

@Injectable()
export class PokemonService {
  constructor(
    @InjectRepository(Pokemon)
    private readonly pokemonRepo: Repository<Pokemon>,
  ) {}

  async findAll(filter: PokemonFilterDto): Promise<PokemonListItemDto[]> {
    const qb = this.pokemonRepo
      .createQueryBuilder('p')
      .leftJoinAndSelect('p.types', 'type')
      .orderBy('p.pokedex_number', 'ASC');

    if (filter.name) {
      qb.andWhere('p.name ILIKE :name', { name: `%${filter.name}%` });
    }

    if (filter.type) {
      qb.andWhere('type.name = :type', { type: filter.type.toLowerCase() });
    }

    if (filter.minHp !== undefined || filter.maxHp !== undefined) {
      qb.leftJoin(
        'pokemon_stats',
        'hp_stat',
        'hp_stat.pokemon_id = p.id AND hp_stat.stat_name = :hpName',
        { hpName: 'hp' },
      );
      if (filter.minHp !== undefined) qb.andWhere('hp_stat.base_value >= :minHp', { minHp: filter.minHp });
      if (filter.maxHp !== undefined) qb.andWhere('hp_stat.base_value <= :maxHp', { maxHp: filter.maxHp });
    }

    if (filter.minAttack !== undefined || filter.maxAttack !== undefined) {
      qb.leftJoin(
        'pokemon_stats',
        'atk_stat',
        'atk_stat.pokemon_id = p.id AND atk_stat.stat_name = :atkName',
        { atkName: 'attack' },
      );
      if (filter.minAttack !== undefined) qb.andWhere('atk_stat.base_value >= :minAttack', { minAttack: filter.minAttack });
      if (filter.maxAttack !== undefined) qb.andWhere('atk_stat.base_value <= :maxAttack', { maxAttack: filter.maxAttack });
    }

    if (filter.minSpeed !== undefined || filter.maxSpeed !== undefined) {
      qb.leftJoin(
        'pokemon_stats',
        'spd_stat',
        'spd_stat.pokemon_id = p.id AND spd_stat.stat_name = :spdName',
        { spdName: 'speed' },
      );
      if (filter.minSpeed !== undefined) qb.andWhere('spd_stat.base_value >= :minSpeed', { minSpeed: filter.minSpeed });
      if (filter.maxSpeed !== undefined) qb.andWhere('spd_stat.base_value <= :maxSpeed', { maxSpeed: filter.maxSpeed });
    }

    const results = await qb.getMany();

    return results.map((p) => ({
      id: p.id,
      pokedexNumber: p.pokedexNumber,
      name: p.name,
      slug: p.slug,
      spriteUrl: p.spriteUrl,
      artworkUrl: p.artworkUrl,
      types: p.types.map((t) => ({ id: t.id, name: t.name, color: t.color })),
    }));
  }

  async findBySlug(slug: string): Promise<PokemonDetailDto> {
    const p = await this.pokemonRepo.findOne({
      where: { slug },
      relations: ['types', 'stats', 'abilities'],
    });
    if (!p) throw new NotFoundException(`Pokémon "${slug}" not found`);
    return this.toDetail(p);
  }

  async findByNumber(num: number): Promise<PokemonDetailDto> {
    const p = await this.pokemonRepo.findOne({
      where: { pokedexNumber: num },
      relations: ['types', 'stats', 'abilities'],
    });
    if (!p) throw new NotFoundException(`Pokémon #${num} not found`);
    return this.toDetail(p);
  }

  private toDetail(p: Pokemon): PokemonDetailDto {
    return {
      id: p.id,
      pokedexNumber: p.pokedexNumber,
      name: p.name,
      slug: p.slug,
      heightDm: p.heightDm,
      weightHg: p.weightHg,
      baseExperience: p.baseExperience,
      spriteUrl: p.spriteUrl,
      artworkUrl: p.artworkUrl,
      flavorText: p.flavorText,
      genus: p.genus,
      color: p.color,
      isLegendary: p.isLegendary,
      isMythical: p.isMythical,
      baseHappiness: p.baseHappiness,
      captureRate: p.captureRate,
      types: p.types.map((t) => ({ id: t.id, name: t.name, color: t.color })),
      stats: p.stats.map((s) => ({ statName: s.statName, baseValue: s.baseValue, effortValue: s.effortValue })),
      abilities: p.abilities.map((a) => ({ abilityName: a.abilityName, isHidden: a.isHidden, slot: a.slot })),
    };
  }
}
