import { Injectable, signal } from '@angular/core';
import { RawgGame } from '../models/rawg-game.model';

@Injectable({
  providedIn: 'root',
})

export class GameStore {
  games = signal<RawgGame[]>([]);
  selectedGame = signal<RawgGame | null>(null);
  loading = signal<boolean>(false);
  currentPage = signal<number>(1);
  totalResults = signal<number>(0);  
}