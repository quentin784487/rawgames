import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RawgResponse } from '../models/rawg-game.model';
import { RawgGameDetailResponse } from '../models/rawg-game-details.model';

@Injectable({
  providedIn: 'root',
})
export class GamesService {
  private http = inject(HttpClient);

  private readonly baseUrl = 'https://api.rawg.io/api/games';   
  private readonly apiKey = '0a7143324d1745f0af9b0eb7a618eb63';

  getGames(page: number = 1, pageSize: number = 20): Observable<RawgResponse> {
    const url = `${this.baseUrl}?key=${this.apiKey}&page=${page}&page_size=${pageSize}`;
    return this.http.get<RawgResponse>(url);
  }

  getGameDetails(id: string): Observable<RawgGameDetailResponse> {
    const url = `${this.baseUrl}/${id}?key=${this.apiKey}`;
    return this.http.get<RawgGameDetailResponse>(url);
  }
}
