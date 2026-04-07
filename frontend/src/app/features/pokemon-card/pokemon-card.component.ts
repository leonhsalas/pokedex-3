import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PokemonListItem } from '../../core/models/pokemon-list-item.model';
import { PokemonStore } from '../../shared/store/pokemon.store';
import { TypeBadgeComponent } from '../../shared/components/type-badge/type-badge.component';

@Component({
  selector: 'app-pokemon-card',
  standalone: true,
  imports: [CommonModule, TypeBadgeComponent],
  templateUrl: './pokemon-card.component.html',
  styleUrl: './pokemon-card.component.scss',
})
export class PokemonCardComponent {
  @Input({ required: true }) pokemon!: PokemonListItem;

  private readonly store = inject(PokemonStore);

  get primaryTypeColor(): string {
    return this.pokemon.types?.[0]?.color || '#A8A878';
  }

  get secondaryTypeColor(): string {
    return this.pokemon.types?.[1]?.color || this.primaryTypeColor;
  }

  get formattedNumber(): string {
    return `#${String(this.pokemon.pokedexNumber).padStart(3, '0')}`;
  }

  openDetail(): void {
    this.store.selectPokemon(this.pokemon.slug);
  }
}
