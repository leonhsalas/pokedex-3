import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PokemonType } from '../../../core/models/type.model';

@Component({
  selector: 'app-type-badge',
  standalone: true,
  imports: [CommonModule],
  template: `
    <span class="type-badge" [style.background-color]="type.color">
      {{ type.name }}
    </span>
  `,
  styles: [`
    .type-badge {
      display: inline-block;
      padding: 3px 10px;
      border-radius: 12px;
      font-size: 0.7rem;
      font-weight: 700;
      color: white;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      text-shadow: 0 1px 2px rgba(0,0,0,0.3);
    }
  `]
})
export class TypeBadgeComponent {
  @Input({ required: true }) type!: PokemonType;
}
