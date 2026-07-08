import { Component, ViewEncapsulation } from '@angular/core';
import { NgFor, NgClass } from '@angular/common';
import { LandingHeaderComponent } from '../../shared/header/landing-header.component';
import { LandingFooterComponent } from '../../shared/footer/landing-footer.component';

@Component({
  selector: 'app-landing-competitions',
  standalone: true,
  imports: [NgFor, NgClass, LandingHeaderComponent, LandingFooterComponent],
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../landing-page.css'],
  template: `
    <div class="lp min-h-screen flex flex-col bg-background text-foreground">
      <app-landing-header />

      <main class="flex-1">
        <section class="bg-ink py-20 md:py-28">
          <div class="max-w-7xl mx-auto px-6">
            <span class="text-[10px] font-bold uppercase tracking-[0.3em] text-primary">Competitions</span>
            <h1 class="text-5xl md:text-6xl font-black tracking-tighter uppercase mt-4 text-ink-foreground leading-[0.95]">
              The 2024 — 2025 calendar.
            </h1>
            <p class="text-ink-foreground/60 mt-6 max-w-2xl text-lg leading-relaxed">
              From regional youth meets to international invitationals, every official event scheduled by the federation.
            </p>
          </div>
        </section>

        <section class="py-20 md:py-24 max-w-7xl mx-auto px-6">
          <div class="bg-card border border-border">
            <div *ngFor="let e of events; let last = last"
                 class="grid grid-cols-[minmax(0,1fr)_auto] md:grid-cols-[200px_1fr_auto_auto] items-center gap-4 md:gap-8 p-6 md:p-8"
                 [ngClass]="{ 'border-b border-border': !last }">
              <div class="hidden md:flex items-center gap-2 font-mono text-xs font-bold text-primary uppercase">
                <svg class="size-4 shrink-0" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
                     stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <rect width="18" height="18" x="3" y="4" rx="2" ry="2"/>
                  <line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/>
                </svg>
                {{ e.date }}
              </div>
              <div class="min-w-0">
                <div class="md:hidden font-mono text-xs font-bold text-primary uppercase mb-2">{{ e.date }}</div>
                <h3 class="text-xl md:text-2xl font-bold tracking-tight truncate">{{ e.title }}</h3>
                <div class="flex items-center gap-2 mt-2 text-sm text-muted-foreground">
                  <svg class="size-3.5 shrink-0" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
                       stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                  <span class="truncate">{{ e.venue }}</span>
                </div>
              </div>
              <span class="hidden md:inline-block shrink-0 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                {{ e.level }}
              </span>
              <span class="shrink-0 text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 bg-ink text-ink-foreground">
                {{ e.tag }}
              </span>
            </div>
          </div>
        </section>
      </main>

      <app-landing-footer />
    </div>
  `,
})
export class LandingCompetitionsComponent {
  events = [
    { date: '22 — 24 NOV 2024', title: 'Carthage Open',                    venue: 'Piscine Olympique El Menzah, Tunis', tag: 'International', level: 'Senior' },
    { date: '06 — 08 DEC 2024', title: "Championnat National d'Hiver",      venue: 'Piscine de Radès, Tunis',           tag: 'National',      level: 'Open' },
    { date: '18 — 19 JAN 2025', title: 'Coupe de Tunisie — Jeunes',         venue: 'Piscine de Sousse',                 tag: 'Youth',         level: 'U16' },
    { date: '07 — 09 FEB 2025', title: 'Grand Prix de Sfax',                venue: 'Piscine Municipale, Sfax',          tag: 'National',      level: 'Senior' },
    { date: '14 — 16 MAR 2025', title: 'Championnat National de Printemps', venue: 'Piscine Olympique El Menzah, Tunis', tag: 'National',     level: 'Open' },
    { date: '04 — 06 APR 2025', title: 'Open Méditerranéen',                venue: 'Piscine de Monastir',               tag: 'International', level: 'Senior' },
  ];
}
