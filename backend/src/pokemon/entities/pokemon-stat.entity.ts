import { Column, Entity, ManyToOne, PrimaryGeneratedColumn, Unique } from 'typeorm';
import { Pokemon } from './pokemon.entity';

@Entity('pokemon_stats')
@Unique(['pokemon', 'statName'])
export class PokemonStat {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Pokemon, (pokemon) => pokemon.stats, { onDelete: 'CASCADE' })
  pokemon: Pokemon;

  @Column({ name: 'stat_name' })
  statName: string;

  @Column({ name: 'base_value', type: 'smallint' })
  baseValue: number;

  @Column({ name: 'effort_value', type: 'smallint', default: 0 })
  effortValue: number;
}
