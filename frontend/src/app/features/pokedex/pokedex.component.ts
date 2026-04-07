import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PokemonStore } from '../../shared/store/pokemon.store';
import { PokemonCardComponent } from '../pokemon-card/pokemon-card.component';
import { PokemonModalComponent } from '../pokemon-modal/pokemon-modal.component';
import { LoadingSpinnerComponent } from '../../shared/components/loading-spinner/loading-spinner.component';

@Component({
  selector: 'app-pokedex',
  standalone: true,
  imports: [CommonModule, PokemonCardComponent, PokemonModalComponent, LoadingSpinnerComponent],
  templateUrl: './pokedex.component.html',
  styleUrl: './pokedex.component.scss',
})
export class PokedexComponent implements OnInit {
  readonly store = inject(PokemonStore);

  ngOnInit(): void {
    this.store.loadAll();
  }
}
