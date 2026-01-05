import { Component, computed, inject, Input, numberAttribute, signal } from '@angular/core';
import { GamesService } from '../services/games-service';
import { GameDetailsStore } from '../store/game-details.store';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-game-detail',
  imports: [],
  templateUrl: './game-detail.html',
  styleUrl: './game-detail.css',
})
export class GameDetail {
  private api = inject(GamesService);  
  store = inject(GameDetailsStore);  
  id!: string;
  loading = signal(true);    

  constructor(private route: ActivatedRoute) {
      this.route.paramMap.subscribe(params => {
      this.id = String(params.get('slug'));
    });
  }    

  ngOnInit(): void {    
    this.loadGame();
  }
  
  loadGame(): void {
    this.loading = signal(true);

    this.store = inject(GameDetailsStore);

    this.api.getGameDetails(this.id).subscribe({
      next: r => this.store.gameDetails.set(r.result),
    });
  }
}
