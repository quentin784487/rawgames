import { Injectable, signal } from '@angular/core';
import { RawgGame, RawgGameDetailResponse } from '../models/rawg-game-details.model';

@Injectable({
  providedIn: 'root',
})

export class GameDetailsStore {
    gameDetails = signal<RawgGame | null>(null);
}