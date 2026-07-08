import { Routes } from '@angular/router';

export const LANDING_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/home/landing-home.component').then(m => m.LandingHomeComponent),
  },
  {
    path: 'competitions',
    loadComponent: () =>
      import('./pages/competitions/landing-competitions.component').then(m => m.LandingCompetitionsComponent),
  },
  {
    path: 'results',
    loadComponent: () =>
      import('./pages/results/landing-results.component').then(m => m.LandingResultsComponent),
  },
  {
    path: 'clubs',
    loadComponent: () =>
      import('./pages/clubs/landing-clubs.component').then(m => m.LandingClubsComponent),
  },
  {
    path: 'teams',
    loadComponent: () =>
      import('./pages/teams/landing-teams.component').then(m => m.LandingTeamsComponent),
  },
  {
    path: 'news',
    loadComponent: () =>
      import('./pages/news/landing-news.component').then(m => m.LandingNewsComponent),
  },
  {
    path: 'contact',
    loadComponent: () =>
      import('./pages/contact/landing-contact.component').then(m => m.LandingContactComponent),
  },
  {
    path: 'documents',
    loadComponent: () =>
      import('./pages/documents/landing-documents.component').then(m => m.LandingDocumentsComponent),
  },
  {
    path: 'member',
    loadComponent: () =>
      import('./pages/member/landing-member.component').then(m => m.LandingMemberComponent),
  },
  {
    path: 'sponsors',
    loadComponent: () =>
      import('./pages/sponsors/landing-sponsors.component').then(m => m.LandingSponsorsComponent),
  },
  {
    path: '**',
    loadComponent: () =>
      import('./pages/not-found/landing-not-found.component').then(m => m.LandingNotFoundComponent),
  },
];
