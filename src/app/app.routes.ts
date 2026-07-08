import { Routes } from '@angular/router';
import { LayoutComponent } from './layout/layout.component';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  // ── Redirects ──────────────────────────────────────────────────────────
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'landing',
  },

  // ── Landing page (public) ──────────────────────────────────────────────
  {
    path: 'landing',
    loadChildren: () =>
      import('./features/landing/landing.routes').then(m => m.LANDING_ROUTES),
  },

  // ── Admin Login (public) ───────────────────────────────────────────────
  {
    path: 'admin-login',
    loadComponent: () =>
      import('./features/login/login.component').then(m => m.LoginComponent),
  },

  // ── Dashboard (admin shell) ────────────────────────────────────────────
  {
    path: 'admin',
    component: LayoutComponent,
    canActivate: [authGuard],
    children: [
      {
        path: '',
        component: DashboardComponent,
      },
      {
        path: 'competitions',
        loadComponent: () => import('./features/competitions/competitions.component').then(m => m.CompetitionsComponent),
      },
      {
        path: 'athletes',
        loadComponent: () => import('./features/athletes/athletes.component').then(m => m.AthletesComponent),
      },
      {
        path: 'clubs',
        loadComponent: () => import('./features/clubs/clubs.component').then(m => m.ClubsComponent),
      },
      {
        path: 'rankings',
        loadComponent: () => import('./features/rankings/rankings.component').then(m => m.RankingsComponent),
      },
      {
        path: 'analytics',
        loadComponent: () => import('./features/analytics/analytics.component').then(m => m.AnalyticsComponent),
      },
      {
        path: 'sponsors',
        loadChildren: () => import('./features/sponsors/sponsors.routes').then(m => m.SPONSORS_ROUTES),
      },
      {
        path: 'ai-assistant',
        loadComponent: () => import('./features/ai-assistant/ai-assistant.component').then(m => m.AiAssistantComponent),
      },
    ],
  },
];
