import { Component, ViewEncapsulation } from '@angular/core';
import { NgFor } from '@angular/common';
import { LandingHeaderComponent } from '../../shared/header/landing-header.component';
import { LandingFooterComponent } from '../../shared/footer/landing-footer.component';

@Component({
  selector: 'app-landing-sponsors',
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
            <span class="text-[10px] font-bold uppercase tracking-[0.3em] text-primary">Partnerships</span>
            <h1 class="text-5xl md:text-6xl font-black tracking-tighter uppercase mt-4 text-ink-foreground leading-[0.95]">
              Powered by belief in performance.
            </h1>
            <p class="text-ink-foreground/60 mt-6 max-w-2xl text-lg leading-relaxed">
              Our partners are essential to the development of swimming in Tunisia — from grassroots programs to the Olympic stage.
            </p>
          </div>
        </section>

        <section class="py-20 md:py-24 max-w-7xl mx-auto px-6">
          <div class="grid sm:grid-cols-2 md:grid-cols-4 gap-px bg-border border border-border mb-20">
            <div *ngFor="let p of partners"
                 class="bg-card aspect-square flex flex-col items-center justify-center text-center p-4 hover:bg-primary/[0.04] transition-colors">
              <div class="font-bold uppercase tracking-tight text-foreground">{{ p.name }}</div>
              <div class="text-[10px] font-bold uppercase tracking-widest text-primary mt-2">{{ p.tier }}</div>
            </div>
          </div>

          <div class="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 class="text-3xl md:text-4xl font-black tracking-tighter uppercase">Become a Partner</h2>
              <div class="h-1 w-12 bg-primary mt-4"></div>
              <p class="mt-6 text-muted-foreground leading-relaxed">
                Associate your brand with national pride, integrity and the pursuit of excellence.
                We work with partners on tailored programs — from event sponsorship to athlete development and equipment supply.
              </p>
            </div>
            <a href="mailto:partners@ftnatation.tn"
               class="block bg-ink text-ink-foreground p-10 hover:bg-primary transition-colors">
              <span class="text-[10px] font-bold uppercase tracking-[0.3em] text-primary">Contact</span>
              <div class="font-mono text-2xl md:text-3xl mt-4">partners&#64;ftnatation.tn</div>
              <div class="text-ink-foreground/50 text-sm mt-4">Partnerships Office · +216 71 000 000</div>
            </a>
          </div>
        </section>
      </main>

      <app-landing-footer />
    </div>
  `,
})
export class LandingSponsorsComponent {
  partners = [
    { name: 'Tunisie Telecom', tier: 'Principal' },
    { name: 'BIAT',            tier: 'Principal' },
    { name: 'ONJM',            tier: 'Institutional' },
    { name: 'Délice',          tier: 'Official' },
    { name: 'Cosmitto',        tier: 'Official' },
    { name: 'Tunisair',        tier: 'Official' },
    { name: 'SOTUMAG',         tier: 'Supporter' },
    { name: 'Magasin Général', tier: 'Supporter' },
  ];
}
