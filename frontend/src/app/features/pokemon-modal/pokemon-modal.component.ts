import { Component, HostListener, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PokemonStore } from '../../shared/store/pokemon.store';
import { TypeBadgeComponent } from '../../shared/components/type-badge/type-badge.component';
import { HeightFormatPipe } from '../../shared/pipes/height-format.pipe';
import { WeightFormatPipe } from '../../shared/pipes/weight-format.pipe';

const STAT_COLORS: Record<string, string> = {
  hp: '#FF5959',
  attack: '#F5AC78',
  defense: '#FAE078',
  'special-attack': '#9DB7F5',
  'special-defense': '#A7DB8D',
  speed: '#FA92B2',
};

const STAT_LABELS: Record<string, string> = {
  hp: 'HP',
  attack: 'ATK',
  defense: 'DEF',
  'special-attack': 'Sp.ATK',
  'special-defense': 'Sp.DEF',
  speed: 'SPD',
};

@Component({
  selector: 'app-pokemon-modal',
  standalone: true,
  imports: [CommonModule, TypeBadgeComponent, HeightFormatPipe, WeightFormatPipe],
  templateUrl: './pokemon-modal.component.html',
  styleUrl: './pokemon-modal.component.scss',
})
export class PokemonModalComponent {
  readonly store = inject(PokemonStore);

  get pokemon() {
    return this.store.selectedPokemon();
  }

  get primaryTypeColor(): string {
    return this.pokemon?.types?.[0]?.color || '#A8A878';
  }

  get secondaryTypeColor(): string {
    return this.pokemon?.types?.[1]?.color || this.primaryTypeColor;
  }

  get formattedNumber(): string {
    const num = this.pokemon?.pokedexNumber;
    return num ? `#${String(num).padStart(3, '0')}` : '';
  }

  getStatColor(statName: string): string {
    return STAT_COLORS[statName] || '#ccc';
  }

  getStatLabel(statName: string): string {
    return STAT_LABELS[statName] || statName;
  }

  getStatWidth(baseValue: number): string {
    return `${Math.round((baseValue / 255) * 100)}%`;
  }

  get sortedStats() {
    const order = ['hp', 'attack', 'defense', 'special-attack', 'special-defense', 'speed'];
    return [...(this.pokemon?.stats || [])].sort(
      (a, b) => order.indexOf(a.statName) - order.indexOf(b.statName)
    );
  }

  get totalStats(): number {
    return this.pokemon?.stats.reduce((sum, s) => sum + s.baseValue, 0) || 0;
  }

  closeModal(): void {
    this.store.closeModal();
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.store.isModalOpen()) this.closeModal();
  }

  onBackdropClick(event: MouseEvent): void {
    if ((event.target as HTMLElement).classList.contains('modal-backdrop')) {
      this.closeModal();
    }
  }
}
