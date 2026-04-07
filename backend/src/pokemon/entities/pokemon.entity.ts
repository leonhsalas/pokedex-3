import {
  Column,
  CreateDateColumn,
  Entity,
  JoinTable,
  ManyToMany,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { TypeEntity } from '../../types/entities/type.entity';
import { PokemonStat } from './pokemon-stat.entity';
import { PokemonAbility } from './pokemon-ability.entity';

@Entity('pokemon')
export class Pokemon {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'pokedex_number', type: 'smallint', unique: true })
  pokedexNumber: number;

  @Column({ unique: true })
  name: string;

  @Column({ unique: true })
  slug: string;

  @Column({ name: 'height_dm', type: 'smallint' })
  heightDm: number;

  @Column({ name: 'weight_hg', type: 'smallint' })
  weightHg: number;

  @Column({ name: 'base_experience', type: 'smallint', nullable: true })
  baseExperience: number;

  @Column({ name: 'sprite_url', type: 'text', nullable: true })
  spriteUrl: string;

  @Column({ name: 'artwork_url', type: 'text', nullable: true })
  artworkUrl: string;

  @Column({ name: 'flavor_text', type: 'text', nullable: true })
  flavorText: string;

  @Column({ nullable: true })
  genus: string;

  @Column({ nullable: true })
  color: string;

  @Column({ name: 'is_legendary', default: false })
  isLegendary: boolean;

  @Column({ name: 'is_mythical', default: false })
  isMythical: boolean;

  @Column({ name: 'base_happiness', type: 'smallint', nullable: true })
  baseHappiness: number;

  @Column({ name: 'capture_rate', type: 'smallint', nullable: true })
  captureRate: number;

  @ManyToMany(() => TypeEntity, { eager: true })
  @JoinTable({
    name: 'pokemon_types',
    joinColumn: { name: 'pokemon_id' },
    inverseJoinColumn: { name: 'type_id' },
  })
  types: TypeEntity[];

  @OneToMany(() => PokemonStat, (stat) => stat.pokemon, { eager: true, cascade: true })
  stats: PokemonStat[];

  @OneToMany(() => PokemonAbility, (ab) => ab.pokemon, { eager: true, cascade: true })
  abilities: PokemonAbility[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
