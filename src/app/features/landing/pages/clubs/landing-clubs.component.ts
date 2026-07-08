import { Component, ViewEncapsulation } from '@angular/core';
import { NgFor } from '@angular/common';
import { LandingHeaderComponent } from '../../shared/header/landing-header.component';
import { LandingFooterComponent } from '../../shared/footer/landing-footer.component';

@Component({
  selector: 'app-landing-clubs',
  standalone: true,
  imports: [NgFor, LandingHeaderComponent, LandingFooterComponent],
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../landing-page.css'],
  template: `
    <div class="lp min-h-screen flex flex-col bg-background text-foreground">
      <app-landing-header />

      <main class="flex-1">
        <section class="bg-ink py-20 md:py-28">
          <div class="max-w-7xl mx-auto px-6">
            <span class="text-[10px] font-bold uppercase tracking-[0.3em] text-primary">Directory</span>
            <h1 class="text-5xl md:text-6xl font-black tracking-tighter uppercase mt-4 text-ink-foreground leading-[0.95]">
              64 affiliated clubs nationwide.
            </h1>
            <p class="text-ink-foreground/60 mt-6 max-w-2xl text-lg leading-relaxed">
              From the capital to the southern coast, find the official FTN club nearest to you.
            </p>
          </div>
        </section>

        <section class="py-20 md:py-24 max-w-7xl mx-auto px-6">
          <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border border border-border">
            <div *ngFor="let c of clubs"
                 class="bg-card p-8 hover:bg-primary/[0.04] transition-colors group">
              <div class="flex items-start justify-between mb-6">
                <span class="font-mono text-xs font-bold text-primary">{{ c.code }}</span>
                <span class="size-10 rounded-full bg-water grid place-items-center text-[10px] font-bold uppercase tracking-widest text-foreground/70">
                  {{ c.city.slice(0, 2) }}
                </span>
              </div>
              <h3 class="text-lg font-bold tracking-tight leading-tight mb-3 group-hover:text-primary transition-colors">
                {{ c.name }}
              </h3>
              <div class="flex items-center gap-4 text-xs text-muted-foreground">
                <span class="flex items-center gap-1.5">
                  <svg class="size-3.5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
                       stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                  {{ c.city }}
                </span>
                <span class="flex items-center gap-1.5">
                  <svg class="size-3.5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
                       stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
                    <circle cx="9" cy="7" r="4"/>
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87"/>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                  </svg>
                  {{ c.members }} athletes
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <app-landing-footer />
    </div>
  `,
})
export class LandingClubsComponent {
  clubs = [
    { name: 'Club Natation Tunis',        city: 'Tunis',    members: 320, code: 'CNT' },
    { name: 'Association Sportive Menzah',city: 'Tunis',    members: 245, code: 'ASM' },
    { name: 'Club Sportif de Sousse',     city: 'Sousse',   members: 198, code: 'CSS' },
    { name: 'Club Natation Bizerte',      city: 'Bizerte',  members: 162, code: 'CNB' },
    { name: 'Étoile Sportive du Sahel',   city: 'Sousse',   members: 140, code: 'ESS' },
    { name: 'Stade Nabeulien',            city: 'Nabeul',   members: 128, code: 'SN' },
    { name: 'Club Olympique de Kelibia',  city: 'Nabeul',   members: 112, code: 'COK' },
    { name: 'Union Sportive Monastirienne',city: 'Monastir',members: 154, code: 'USM' },
    { name: 'AS Hammam-Lif',              city: 'Ben Arous', members: 96, code: 'ASHL' },
  ];
}
