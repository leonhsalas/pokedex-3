import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { PokemonType } from '../models/type.model';

@Injectable({ providedIn: 'root' })
export class TypesService {
  private readonly http = inject(HttpClient);
  private readonly base = environment.apiBaseUrl;

  getAll(): Observable<PokemonType[]> {
    return this.http.get<PokemonType[]>(`${this.base}/types`);
  }
}
