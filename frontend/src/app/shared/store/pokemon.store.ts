import { Injectable, computed, inject, signal } from '@angular/core';
import { PokemonService } from '../../core/services/pokemon.service';
import { PokemonListItem } from '../../core/models/pokemon-list-item.model';
import { PokemonDetail } from '../../core/models/pokemon-detail.model';

@Injectable({ providedIn: 'root' })
export class PokemonStore {
  private readonly pokemonService = inject(PokemonService);

  private readonly _allPokemon = signal<PokemonListItem[]>([]);
  private readonly _selectedPokemon = signal<PokemonDetail | null>(null);
  private readonly _nameFilter = signal<string>('');
  private readonly _typeFilter = signal<string>('');

  readonly isLoading = signal<boolean>(false);
  readonly isModalOpen = signal<boolean>(false);
  readonly error = signal<string | null>(null);

  readonly allPokemon = this._allPokemon.asReadonly();
  readonly selectedPokemon = this._selectedPokemon.asReadonly();
  readonly nameFilter = this._nameFilter.asReadonly();
  readonly typeFilter = this._typeFilter.asReadonly();

  readonly filteredPokemon = computed(() => {
    const name = this._nameFilter().toLowerCase();
    const type = this._typeFilter().toLowerCase();
    return this._allPokemon().filter((p) => {
      const matchesName = !name || p.name.toLowerCase().includes(name);
      const matchesType = !type || p.types.some((t) => t.name === type);
      return matchesName && matchesType;
    });
  });

  loadAll(): void {
    if (this._allPokemon().length > 0) return;
    this.isLoading.set(true);
    this.error.set(null);
    this.pokemonService.getAll().subscribe({
      next: (data) => {
        this._allPokemon.set(data);
        this.isLoading.set(false);
      },
      error: (err) => {
        this.error.set('Failed to load Pokémon. Please try again.');
        this.isLoading.set(false);
        console.error(err);
      },
    });
  }

  selectPokemon(slug: string): void {
    this.isLoading.set(true);
    this.pokemonService.getBySlug(slug).subscribe({
      next: (data) => {
        this._selectedPokemon.set(data);
        this.isModalOpen.set(true);
        this.isLoading.set(false);
      },
      error: (err) => {
        this.error.set('Failed to load Pokémon details.');
        this.isLoading.set(false);
        console.error(err);
      },
    });
  }

  closeModal(): void {
    this._selectedPokemon.set(null);
    this.isModalOpen.set(false);
  }

  setNameFilter(name: string): void {
    this._nameFilter.set(name);
  }

  setTypeFilter(type: string): void {
    this._typeFilter.set(type);
  }
}
