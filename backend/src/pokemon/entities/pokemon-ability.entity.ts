import { Column, Entity, ManyToOne, PrimaryGeneratedColumn, Unique } from 'typeorm';
import { Pokemon } from './pokemon.entity';

@Entity('pokemon_abilities')
@Unique(['pokemon', 'slot'])
export class PokemonAbility {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Pokemon, (pokemon) => pokemon.abilities, { onDelete: 'CASCADE' })
  pokemon: Pokemon;

  @Column({ name: 'ability_name' })
  abilityName: string;

  @Column({ name: 'is_hidden', default: false })
  isHidden: boolean;

  @Column({ type: 'smallint' })
  slot: number;
}
