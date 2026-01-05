import { Component, inject, signal } from '@angular/core';
import { GamesService } from '../services/games-service';
import { GameStore } from '../store/game.store';
import { PaginationComponent } from '../pagination/pagination.component';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-game-items',
  imports: [PaginationComponent, RouterLink],
  templateUrl: './game-items.html',
  styleUrl: './game-items.css',
})
export class GameItems {
  private api = inject(GamesService);

  store = inject(GameStore);
  loading = signal(true);

  ngOnInit(): void {
    this.loadGames();
  }

  loadGames(): void {
    this.store.loading.set(true);

    this.api.getGames(this.store.currentPage()).subscribe({
      next: (response) => {
        this.store.games.set(response.results);
        this.store.totalResults.set(response.count);
        this.store.loading.set(false);
      },
      error: () => this.store.loading.set(false),
    });
  }

  onPageChange(newPage: number): void {
    this.onloading();
    this.store.currentPage.set(newPage);
    this.loadGames();
  }

  onloading() {
    this.loading.set(true);
  }
}
