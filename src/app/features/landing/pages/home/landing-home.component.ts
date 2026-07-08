import { Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgFor } from '@angular/common';
import { LandingHeaderComponent } from '../../shared/header/landing-header.component';
import { LandingFooterComponent } from '../../shared/footer/landing-footer.component';

@Component({
  selector: 'app-landing-home',
  standalone: true,
  imports: [RouterLink, NgFor, LandingHeaderComponent, LandingFooterComponent],
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../landing-page.css'],
  template: `
    <div class="lp min-h-screen flex flex-col bg-background text-foreground">
      <app-landing-header />

      <main class="flex-1">

        <!-- Hero -->
        <section class="relative h-[88vh] min-h-[600px] overflow-hidden bg-ink">
          <img src="assets/hero-swimmer.jpg" alt="Tunisian swimmer mid-stroke in Olympic pool"
               class="absolute inset-0 w-full h-full object-cover opacity-70" />
          <div class="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/20"></div>
          <div class="absolute inset-0 bg-gradient-to-r from-ink/60 via-transparent to-transparent"></div>
          <div class="relative h-full max-w-7xl mx-auto px-6 flex flex-col justify-end pb-28 md:pb-32">
            <div class="max-w-3xl">
              <span class="inline-flex items-center gap-2 px-3 py-1.5 bg-primary text-primary-foreground text-[10px] font-bold uppercase tracking-widest mb-6">
                <span class="size-1.5 rounded-full bg-primary-foreground animate-pulse"></span>
                Live · Carthage Open
              </span>
              <h1 class="text-5xl md:text-8xl font-black text-ink-foreground tracking-tighter leading-[0.9] mb-8">
                BEYOND THE<br />LIMITS OF WATER.
              </h1>
              <p class="text-ink-foreground/70 text-lg max-w-xl mb-10 leading-relaxed">
                The official platform of the Tunisian Swimming Federation — records, rankings,
                clubs and the national team, all in one place.
              </p>
              <div class="flex flex-wrap gap-3">
                <a routerLink="/landing/results"
                   class="px-8 py-4 bg-ink-foreground text-ink font-bold uppercase text-xs tracking-widest hover:bg-primary hover:text-primary-foreground transition-all">
                  View Rankings
                </a>
                <a routerLink="/landing/competitions"
                   class="px-8 py-4 border border-ink-foreground/30 text-ink-foreground font-bold uppercase text-xs tracking-widest hover:bg-ink-foreground/10 transition-all">
                  Calendar 2024
                </a>
              </div>
            </div>
          </div>
        </section>

        <!-- Quick Access -->
        <section class="-mt-14 relative z-10 max-w-7xl mx-auto px-6">
          <div class="grid grid-cols-2 md:grid-cols-5 gap-px bg-border border border-border shadow-2xl">
            <a *ngFor="let q of quickLinks" [routerLink]="q.to"
               class="group bg-card p-6 md:p-8 flex flex-col gap-4 hover:bg-primary transition-colors">
              <span class="font-mono text-xs text-primary group-hover:text-primary-foreground transition-colors">{{ q.n }}</span>
              <span class="font-bold uppercase tracking-tight text-card-foreground group-hover:text-primary-foreground transition-colors">{{ q.label }}</span>
              <svg class="size-4 text-muted-foreground group-hover:text-primary-foreground transition-colors mt-2"
                   xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                   stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
              </svg>
            </a>
          </div>
        </section>

        <!-- News -->
        <section class="py-24 md:py-32 max-w-7xl mx-auto px-6">
          <div class="flex flex-wrap items-end justify-between gap-6 mb-14">
            <div>
              <h2 class="text-4xl md:text-5xl font-black tracking-tighter uppercase">Latest Updates</h2>
              <div class="h-1 w-12 bg-primary mt-4"></div>
            </div>
            <a routerLink="/landing/news"
               class="text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">
              View all news →
            </a>
          </div>
          <div class="grid md:grid-cols-3 gap-10 md:gap-12">
            <article *ngFor="let n of news" class="group cursor-pointer">
              <div class="aspect-[16/10] overflow-hidden bg-water mb-6">
                <img [src]="n.img" [alt]="n.title" loading="lazy"
                     class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div class="flex gap-4 items-center mb-4">
                <span class="text-[10px] font-bold uppercase tracking-widest text-primary">{{ n.category }}</span>
                <span class="text-[10px] font-medium font-mono text-muted-foreground">{{ n.date }}</span>
              </div>
              <h3 class="text-xl font-bold leading-tight group-hover:text-primary transition-colors">{{ n.title }}</h3>
            </article>
          </div>
        </section>

        <!-- Upcoming Events -->
        <section class="bg-water py-24 md:py-32">
          <div class="max-w-7xl mx-auto px-6">
            <div class="flex flex-wrap items-end justify-between gap-6 mb-14">
              <div>
                <h2 class="text-4xl md:text-5xl font-black tracking-tighter uppercase">Upcoming Events</h2>
                <div class="h-1 w-12 bg-primary mt-4"></div>
              </div>
              <a routerLink="/landing/competitions"
                 class="text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">
                Full calendar →
              </a>
            </div>
            <div class="bg-card border border-border">
              <a *ngFor="let c of competitions; let last = last"
                 routerLink="/landing/competitions"
                 class="group grid grid-cols-[minmax(0,1fr)_auto] md:grid-cols-[180px_1fr_auto] items-center gap-6 md:gap-8 p-6 md:p-8 hover:bg-primary/[0.04] transition-colors"
                 [class.border-b]="!last" [class.border-border]="!last">
                <div class="hidden md:flex items-center gap-2 font-mono text-xs font-bold text-primary uppercase">
                  <svg class="size-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/>
                  </svg>
                  {{ c.date }}
                </div>
                <div class="min-w-0">
                  <div class="md:hidden font-mono text-xs font-bold text-primary uppercase mb-2">{{ c.date }}</div>
                  <h3 class="text-xl md:text-2xl font-bold tracking-tight group-hover:text-primary transition-colors truncate">{{ c.title }}</h3>
                  <div class="flex items-center gap-2 mt-2 text-sm text-muted-foreground">
                    <svg class="size-3.5 shrink-0" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>
                    </svg>
                    <span class="truncate">{{ c.venue }}</span>
                  </div>
                </div>
                <span class="shrink-0 text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 bg-ink text-ink-foreground">{{ c.tag }}</span>
              </a>
            </div>
          </div>
        </section>

        <!-- National Team -->
        <section class="py-24 md:py-32 max-w-7xl mx-auto px-6">
          <div class="grid md:grid-cols-[1fr_2fr] gap-12 md:gap-16">
            <div class="md:sticky md:top-28 md:self-start">
              <span class="text-[10px] font-bold uppercase tracking-[0.3em] text-primary">Élite Nationale</span>
              <h2 class="text-4xl md:text-5xl font-black tracking-tighter uppercase mt-4 leading-[0.95]">
                The Faces of Tunisian Aquatics.
              </h2>
              <p class="text-muted-foreground mt-6 max-w-md leading-relaxed">
                Meet the athletes who represent Tunisia on the international stage.
              </p>
              <a routerLink="/landing/teams"
                 class="inline-flex items-center gap-2 mt-8 text-xs font-bold uppercase tracking-widest text-foreground border-b-2 border-primary pb-1 hover:text-primary transition-colors">
                Discover the team →
              </a>
            </div>
            <div class="grid grid-cols-3 gap-3 md:gap-4">
              <div *ngFor="let a of team; let i = index" [class.pt-6]="i === 1">
                <div class="aspect-[3/4] overflow-hidden bg-water">
                  <img [src]="a.img" [alt]="a.name" loading="lazy"
                       class="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                </div>
                <div class="mt-4">
                  <div class="font-bold text-sm md:text-base tracking-tight">{{ a.name }}</div>
                  <div class="text-[10px] md:text-xs font-mono text-muted-foreground uppercase tracking-wider mt-1">{{ a.discipline }}</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Stats -->
        <section class="bg-ink py-20 md:py-24">
          <div class="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-y-12 md:gap-12 text-center">
            <div *ngFor="let s of stats">
              <div class="font-mono text-4xl md:text-5xl text-ink-foreground font-bold mb-3">{{ s.v }}</div>
              <div class="text-[10px] text-ink-foreground/50 uppercase tracking-[0.2em] font-bold">{{ s.l }}</div>
            </div>
          </div>
        </section>

        <!-- Sponsors -->
        <section class="py-20 md:py-28 border-t border-border bg-background">
          <div class="max-w-7xl mx-auto px-6">

            <!-- Heading -->
            <div class="flex flex-col items-center text-center mb-14">
              <span class="text-[10px] font-bold uppercase tracking-[0.3em] text-primary mb-3">
                Institutional Partners
              </span>
              <h2 class="text-3xl md:text-4xl font-black tracking-tighter uppercase">
                They Support Tunisian Swimming
              </h2>
              <div class="h-1 w-12 bg-primary mt-4"></div>
            </div>

            <!-- Partner cards -->
            <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
              <a *ngFor="let s of sponsors"
                 [routerLink]="'/landing/sponsors'"
                 class="lp-sponsor-card group flex flex-col items-center gap-3 p-6 bg-card border border-border hover:border-primary hover:shadow-2xl transition-all cursor-pointer">
                <!-- Monogram badge -->
                <div class="size-14 rounded-full flex items-center justify-center font-black text-sm tracking-tight transition-colors"
                     [style.background]="s.color + '18'"
                     [style.color]="s.color">
                  {{ s.abbr }}
                </div>
                <!-- Name -->
                <span class="text-xs font-bold uppercase tracking-wider text-card-foreground group-hover:text-primary transition-colors text-center leading-tight">
                  {{ s.name }}
                </span>
                <!-- Tagline -->
                <span class="text-[10px] font-mono text-muted-foreground text-center leading-snug">
                  {{ s.tag }}
                </span>
              </a>
            </div>

            <!-- CTA -->
            <div class="flex justify-center mt-12">
              <a routerLink="/landing/sponsors"
                 class="inline-flex items-center gap-2 px-6 py-3 border border-border text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-primary hover:border-primary transition-all">
                View all partners
                <svg class="size-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
                     stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
                </svg>
              </a>
            </div>

          </div>
        </section>

      </main>

      <app-landing-footer />
    </div>
  `,
})
export class LandingHomeComponent {
  quickLinks = [
    { n: '01', label: 'Competitions', to: '/landing/competitions' },
    { n: '02', label: 'Live Results', to: '/landing/results' },
    { n: '03', label: 'Find a Club',  to: '/landing/clubs' },
    { n: '04', label: 'Athletes Area',to: '/landing/member' },
    { n: '05', label: 'Official Docs',to: '/landing/documents' },
  ];

  news = [
    { img: 'assets/news-start.jpg',     category: 'National Team', date: '14 OCT 2024', title: 'Preparation begins for the Arab Aquatics Championships' },
    { img: 'assets/news-lanes.jpg',     category: 'Federation',    date: '12 OCT 2024', title: 'New safety protocols for regional aquatic facilities' },
    { img: 'assets/news-underwater.jpg',category: 'Athletes',      date: '08 OCT 2024', title: 'Rising stars: spotlight on the U16 national squad' },
  ];

  competitions = [
    { date: '22 — 24 NOV 2024', title: 'Carthage Open',                  venue: 'Piscine Olympique El Menzah, Tunis', tag: 'International' },
    { date: '06 — 08 DEC 2024', title: "Championnat National d'Hiver",    venue: 'Piscine de Radès, Tunis',           tag: 'National' },
    { date: '18 — 19 JAN 2025', title: 'Coupe de Tunisie — Jeunes',       venue: 'Piscine de Sousse',                 tag: 'U16' },
  ];

  team = [
    { img: 'assets/athlete-1.jpg', name: 'Ahmed Hafnaoui',  discipline: 'Freestyle / Distance' },
    { img: 'assets/athlete-2.jpg', name: 'Habiba Belghith', discipline: 'Breaststroke / Butterfly' },
    { img: 'assets/athlete-3.jpg', name: 'Rami Rahmouni',   discipline: 'Backstroke / Sprint' },
  ];

  stats = [
    { v: '4,250+', l: 'Registered Athletes' },
    { v: '64',     l: 'Affiliated Clubs' },
    { v: '12',     l: 'National Records' },
    { v: '15',     l: 'Annual Events' },
  ];

  sponsors = [
    { name: 'Tunisie Telecom', abbr: 'TT',  tag: 'Official Telecom Partner', color: '#0066CC' },
    { name: 'BIAT',            abbr: 'BIAT', tag: 'Financial Partner',        color: '#1A3A6B' },
    { name: 'ONJM',            abbr: 'ONJM', tag: 'Youth & Sports Ministry',  color: '#C8102E' },
    { name: 'Délice',          abbr: 'DL',   tag: 'Nutrition Partner',         color: '#E87722' },
    { name: 'Cosmitto',        abbr: 'CO',   tag: 'Technology Partner',        color: '#00857C' },
    { name: 'Tunisair',        abbr: 'TU',   tag: 'Official Airline',          color: '#C8102E' },
  ];
}
