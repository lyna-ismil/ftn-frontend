import { Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgFor } from '@angular/common';
import { LandingHeaderComponent } from '../../shared/header/landing-header.component';
import { LandingFooterComponent } from '../../shared/footer/landing-footer.component';

@Component({
  selector: 'app-landing-news',
  standalone: true,
  imports: [RouterLink, NgFor, LandingHeaderComponent, LandingFooterComponent],
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../landing-page.css'],
  template: `
    <div class="lp min-h-screen flex flex-col bg-background text-foreground">
      <app-landing-header />

      <main class="flex-1">
        <section class="bg-ink py-20 md:py-28">
          <div class="max-w-7xl mx-auto px-6">
            <span class="text-[10px] font-bold uppercase tracking-[0.3em] text-primary">News & Media</span>
            <h1 class="text-5xl md:text-6xl font-black tracking-tighter uppercase mt-4 text-ink-foreground leading-[0.95]">
              The pulse of Tunisian aquatics.
            </h1>
            <p class="text-ink-foreground/60 mt-6 max-w-2xl text-lg leading-relaxed">
              Official communications, athlete features, competition reports and press releases from the federation.
            </p>
          </div>
        </section>

        <section class="py-20 md:py-24 max-w-7xl mx-auto px-6">
          <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            <a *ngFor="let n of items" routerLink="/landing/news" class="group cursor-pointer block">
              <div class="aspect-[16/10] overflow-hidden bg-water mb-6">
                <img [src]="n.img" [alt]="n.title" loading="lazy"
                     class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div class="flex gap-4 items-center mb-3">
                <span class="text-[10px] font-bold uppercase tracking-widest text-primary">{{ n.cat }}</span>
                <span class="text-[10px] font-mono text-muted-foreground">{{ n.date }}</span>
              </div>
              <h3 class="text-xl font-bold leading-tight group-hover:text-primary transition-colors">{{ n.title }}</h3>
              <p class="mt-3 text-sm text-muted-foreground leading-relaxed">{{ n.excerpt }}</p>
            </a>
          </div>
        </section>
      </main>

      <app-landing-footer />
    </div>
  `,
})
export class LandingNewsComponent {
  items = [
    { img: 'assets/news-start.jpg',     cat: 'National Team',  date: '14 OCT 2024', title: 'Preparation begins for the Arab Aquatics Championships', excerpt: 'The senior squad enters a four-week training block ahead of December.' },
    { img: 'assets/news-lanes.jpg',     cat: 'Federation',     date: '12 OCT 2024', title: 'New safety protocols for regional aquatic facilities',      excerpt: 'Updated standards apply to all FTN-affiliated venues nationwide.' },
    { img: 'assets/news-underwater.jpg',cat: 'Athletes',       date: '08 OCT 2024', title: 'Rising stars: spotlight on the U16 national squad',         excerpt: "Eight athletes have been called up to the federation's youth program." },
    { img: 'assets/news-lanes.jpg',     cat: 'Championship',   date: '02 OCT 2024', title: 'Carthage Open returns to Tunis with record participation',  excerpt: 'Over 400 athletes from 18 nations expected at the historic event.' },
    { img: 'assets/news-start.jpg',     cat: 'Records',        date: '28 SEP 2024', title: 'New national record set in 200m butterfly',                 excerpt: 'An historic performance lowers the previous mark by 1.2 seconds.' },
    { img: 'assets/news-underwater.jpg',cat: 'Development',    date: '20 SEP 2024', title: 'Coach education program expands to six new regions',         excerpt: 'Investment in technical staff continues across the country.' },
  ];
}
