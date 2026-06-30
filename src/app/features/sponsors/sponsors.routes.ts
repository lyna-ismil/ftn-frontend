import { Routes } from '@angular/router';

export const SPONSORS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./sponsors.component').then((m) => m.SponsorsComponent),
  },
];
