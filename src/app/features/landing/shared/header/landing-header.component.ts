import { Component, signal, ViewEncapsulation } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NgIf, NgFor } from '@angular/common';

@Component({
  selector: 'app-landing-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, NgIf, NgFor],
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../landing-page.css'],
  template: `
    <div class="lp">
      <header class="sticky top-0 z-50 bg-ink border-b border-border">
        <nav class="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          <!-- Logo -->
          <a routerLink="/landing"
             class="flex items-center gap-2 font-bold text-lg text-ink-foreground hover:text-primary transition-colors">
            <img src="assets/ftn-logo.png" alt="FTN Logo" class="h-8 w-auto" />
            <span class="hidden sm:inline">FTN</span>
          </a>

          <!-- Desktop nav -->
          <div class="hidden md:flex items-center gap-1">
            <a *ngFor="let link of navLinks"
               [routerLink]="link.to"
               routerLinkActive="!text-ink-foreground"
               [routerLinkActiveOptions]="{ exact: link.to === '/landing' }"
               class="px-3 py-2 text-sm font-medium text-ink-foreground\/70 hover:text-ink-foreground hover:bg-ink-foreground\/10 rounded transition-colors">
              {{ link.label }}
            </a>
          </div>

          <!-- Mobile toggle -->
          <button (click)="toggleMenu()"
                  class="md:hidden p-2 text-ink-foreground hover:bg-ink-foreground\/10 rounded transition-colors">
            <svg *ngIf="!isOpen()" xmlns="http://www.w3.org/2000/svg" width="20" height="20"
                 viewBox="0 0 24 24" fill="none" stroke="currentColor"
                 stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="4" x2="20" y1="6"  y2="6"/>
              <line x1="4" x2="20" y1="12" y2="12"/>
              <line x1="4" x2="20" y1="18" y2="18"/>
            </svg>
            <svg *ngIf="isOpen()" xmlns="http://www.w3.org/2000/svg" width="20" height="20"
                 viewBox="0 0 24 24" fill="none" stroke="currentColor"
                 stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
            </svg>
          </button>
        </nav>

        <!-- Mobile menu -->
        <div *ngIf="isOpen()" class="md:hidden border-t border-border bg-ink">
          <div class="max-w-7xl mx-auto px-6 py-4 space-y-1">
            <a *ngFor="let link of navLinks"
               [routerLink]="link.to"
               (click)="isOpen.set(false)"
               class="block px-3 py-2 text-sm font-medium text-ink-foreground\/70 hover:text-ink-foreground hover:bg-ink-foreground\/10 rounded transition-colors">
              {{ link.label }}
            </a>
          </div>
        </div>
      </header>
    </div>
  `,
})
export class LandingHeaderComponent {
  isOpen = signal(false);
  toggleMenu() { this.isOpen.update(v => !v); }

  navLinks = [
    { to: '/landing',             label: 'Home' },
    { to: '/landing/competitions',label: 'Competitions' },
    { to: '/landing/results',     label: 'Results' },
    { to: '/landing/clubs',       label: 'Clubs' },
    { to: '/landing/teams',       label: 'Teams' },
    { to: '/landing/news',        label: 'News' },
    { to: '/landing/contact',     label: 'Contact' },
    { to: '/admin-login',         label: 'Admin Portal' },
  ];
}
