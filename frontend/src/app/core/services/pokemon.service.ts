import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { PokemonListItem } from '../models/pokemon-list-item.model';
import { PokemonDetail } from '../models/pokemon-detail.model';

export interface PokemonFilter {
  name?: string;
  type?: string;
  minHp?: number;
  maxHp?: number;
  minAttack?: number;
  maxAttack?: number;
  minSpeed?: number;
  maxSpeed?: number;
}

@Injectable({ providedIn: 'root' })
export class PokemonService {
  private readonly http = inject(HttpClient);
  private readonly base = environment.apiBaseUrl;

  getAll(filter: PokemonFilter = {}): Observable<PokemonListItem[]> {
    let params = new HttpParams();
    Object.entries(filter).forEach(([key, value]) => {
      if (value !== undefined && value !== '') {
        params = params.set(key, String(value));
      }
    });
    return this.http.get<PokemonListItem[]>(`${this.base}/pokemon`, { params });
  }

  getBySlug(slug: string): Observable<PokemonDetail> {
    return this.http.get<PokemonDetail>(`${this.base}/pokemon/${slug}`);
  }
}
