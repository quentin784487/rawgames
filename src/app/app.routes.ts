import { Routes } from '@angular/router';
import { GameDetail } from './game-detail/game-detail';
import { GameItems } from './game-items/game-items';
import { Home } from './home/home';

export const routes: Routes = [
    {
        path: 'home',
        component: Home,
        children: [
            { path: '', component: GameItems, pathMatch: 'full' },
            { path: 'game-detail/:slug', component: GameDetail }
        ]
    },
    { path: '**', redirectTo: 'home' }
];
