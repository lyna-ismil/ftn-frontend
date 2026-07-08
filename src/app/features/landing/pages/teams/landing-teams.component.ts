import { Component, ViewEncapsulation } from '@angular/core';
import { NgFor } from '@angular/common';
import { LandingHeaderComponent } from '../../shared/header/landing-header.component';
import { LandingFooterComponent } from '../../shared/footer/landing-footer.component';

@Component({
  selector: 'app-landing-teams',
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
            <span class="text-[10px] font-bold uppercase tracking-[0.3em] text-primary">National Teams</span>
            <h1 class="text-5xl md:text-6xl font-black tracking-tighter uppercase mt-4 text-ink-foreground leading-[0.95]">
              The athletes carrying Tunisia.
            </h1>
            <p class="text-ink-foreground/60 mt-6 max-w-2xl text-lg leading-relaxed">
              Senior, junior and youth squads representing the federation in regional and world championships.
            </p>
          </div>
        </section>

        <section class="py-20 md:py-24 max-w-7xl mx-auto px-6">
          <div class="grid sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
            <div *ngFor="let a of team" class="group">
              <div class="aspect-[3/4] overflow-hidden bg-water">
                <img [src]="a.img" [alt]="a.name" loading="lazy"
                     class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div class="mt-5">
                <div class="font-bold text-lg tracking-tight">{{ a.name }}</div>
                <div class="text-[10px] font-mono text-primary uppercase tracking-wider mt-1">{{ a.discipline }}</div>
                <div class="mt-3 text-xs text-muted-foreground flex gap-4">
                  <span>b. {{ a.born }}</span>
                  <span>{{ a.club }}</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <app-landing-footer />
    </div>
  `,
})
export class LandingTeamsComponent {
  team = [
    { img: 'assets/athlete-1.jpg', name: 'Ahmed Hafnaoui',  discipline: 'Freestyle / Distance',   born: '2002', club: 'CN Tunis' },
    { img: 'assets/athlete-2.jpg', name: 'Habiba Belghith', discipline: 'Breaststroke / Butterfly',born: '2003', club: 'ASM Sfax' },
    { img: 'assets/athlete-3.jpg', name: 'Rami Rahmouni',   discipline: 'Backstroke / Sprint',     born: '2001', club: 'CS Sousse' },
    { img: 'assets/athlete-1.jpg', name: 'Yasmine Trabelsi',discipline: 'Individual Medley',       born: '2004', club: 'CN Tunis' },
    { img: 'assets/athlete-3.jpg', name: 'Khalil Mejri',    discipline: 'Sprint Freestyle',        born: '2000', club: 'CN Bizerte' },
    { img: 'assets/athlete-2.jpg', name: 'Sarra Khalifa',   discipline: 'Butterfly',               born: '2005', club: 'ASM Sfax' },
  ];
}
