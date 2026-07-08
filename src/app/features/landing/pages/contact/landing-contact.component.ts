import { Component, ViewEncapsulation } from '@angular/core';
import { LandingHeaderComponent } from '../../shared/header/landing-header.component';
import { LandingFooterComponent } from '../../shared/footer/landing-footer.component';

@Component({
  selector: 'app-landing-contact',
  standalone: true,
  imports: [LandingHeaderComponent, LandingFooterComponent],
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../landing-page.css'],
  template: `
    <div class="lp min-h-screen flex flex-col bg-background text-foreground">
      <app-landing-header />

      <main class="flex-1">
        <section class="bg-ink py-20 md:py-28">
          <div class="max-w-7xl mx-auto px-6">
            <span class="text-[10px] font-bold uppercase tracking-[0.3em] text-primary">Federation</span>
            <h1 class="text-5xl md:text-6xl font-black tracking-tighter uppercase mt-4 text-ink-foreground leading-[0.95]">
              Get in touch with the FTN.
            </h1>
            <p class="text-ink-foreground/60 mt-6 max-w-2xl text-lg leading-relaxed">
              Headquartered at the National Sports City in Tunis, governing aquatic sports across the Republic of Tunisia since 1957.
            </p>
          </div>
        </section>

        <section class="py-20 md:py-24 max-w-7xl mx-auto px-6">
          <div class="grid md:grid-cols-3 gap-px bg-border border border-border">
            <div class="bg-card p-8 md:p-10">
              <svg class="size-5 text-primary mb-6" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                   fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>
              </svg>
              <h3 class="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-3">Address</h3>
              <p class="font-semibold leading-relaxed">
                Maison des Fédérations Sportives<br />
                Cité Nationale Sportive<br />
                El Menzah, Tunis 1004
              </p>
            </div>
            <div class="bg-card p-8 md:p-10">
              <svg class="size-5 text-primary mb-6" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                   fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.28 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.63a16 16 0 0 0 6 6l.95-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              <h3 class="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-3">Phone</h3>
              <p class="font-mono font-semibold text-lg">+216 71 000 000</p>
              <p class="font-mono text-muted-foreground text-sm mt-2">Mon — Fri · 09:00 — 17:00</p>
            </div>
            <div class="bg-card p-8 md:p-10">
              <svg class="size-5 text-primary mb-6" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                   fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
              </svg>
              <h3 class="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-3">Email</h3>
              <p class="font-mono font-semibold break-all">contact&#64;ftnatation.tn</p>
              <p class="font-mono text-muted-foreground text-sm mt-2 break-all">press&#64;ftnatation.tn</p>
            </div>
          </div>

          <div class="mt-20 grid md:grid-cols-[1fr_2fr] gap-12 md:gap-16">
            <div>
              <h2 class="text-3xl md:text-4xl font-black tracking-tighter uppercase">About the Federation</h2>
              <div class="h-1 w-12 bg-primary mt-4"></div>
            </div>
            <div class="space-y-6 text-muted-foreground leading-relaxed">
              <p>The Fédération Tunisienne de Natation (FTN) is the national governing body for swimming, water polo, artistic swimming, and diving in Tunisia. Founded in 1957, it operates under the patronage of the Ministry of Youth and Sports and is a member of World Aquatics, CANA and the Arab Swimming Federation.</p>
              <p>Its mission spans the development of aquatic disciplines from the grassroots level to elite performance, the training and certification of coaches and officials, and the organization of all national and international competitions held on Tunisian soil.</p>
            </div>
          </div>
        </section>
      </main>

      <app-landing-footer />
    </div>
  `,
})
export class LandingContactComponent {}
