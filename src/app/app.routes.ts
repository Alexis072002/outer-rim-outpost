import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/faction-select/faction-select.component').then(
        (m) => m.FactionSelectComponent
      )
  },
  {
    path: 'game',
    loadComponent: () =>
      import('./features/game-board/game-board.component').then((m) => m.GameBoardComponent)
  },
  {
    path: 'ending',
    loadComponent: () => import('./features/ending/ending.component').then((m) => m.EndingComponent)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
