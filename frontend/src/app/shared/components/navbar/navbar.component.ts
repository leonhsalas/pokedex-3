import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PokemonStore } from '../../store/pokemon.store';
import { TypesService } from '../../../core/services/types.service';
import { PokemonType } from '../../../core/models/type.model';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent implements OnInit {
  readonly store = inject(PokemonStore);
  private readonly typesService = inject(TypesService);

  types: PokemonType[] = [];
  searchValue = '';
  selectedType = '';

  ngOnInit(): void {
    this.typesService.getAll().subscribe((types) => (this.types = types));
  }

  onNameChange(value: string): void {
    this.store.setNameFilter(value);
  }

  onTypeChange(value: string): void {
    this.store.setTypeFilter(value);
  }

  clearFilters(): void {
    this.searchValue = '';
    this.selectedType = '';
    this.store.setNameFilter('');
    this.store.setTypeFilter('');
  }
}
