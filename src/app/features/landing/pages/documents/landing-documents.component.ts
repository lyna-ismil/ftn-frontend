import { Component, ViewEncapsulation } from '@angular/core';
import { NgFor, NgClass } from '@angular/common';
import { LandingHeaderComponent } from '../../shared/header/landing-header.component';
import { LandingFooterComponent } from '../../shared/footer/landing-footer.component';

@Component({
  selector: 'app-landing-documents',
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
            <span class="text-[10px] font-bold uppercase tracking-[0.3em] text-primary">Documents Center</span>
            <h1 class="text-5xl md:text-6xl font-black tracking-tighter uppercase mt-4 text-ink-foreground leading-[0.95]">
              Every official resource, in one place.
            </h1>
            <p class="text-ink-foreground/60 mt-6 max-w-2xl text-lg leading-relaxed">
              Federation statutes, sport regulations, licensing forms, and anti-doping documentation.
            </p>
          </div>
        </section>

        <section class="py-20 md:py-24 max-w-7xl mx-auto px-6">
          <div class="grid md:grid-cols-2 gap-12 md:gap-x-16 md:gap-y-16">
            <div *ngFor="let s of sections">
              <h2 class="text-xs font-bold uppercase tracking-widest text-primary mb-2">Section</h2>
              <h3 class="text-2xl md:text-3xl font-black tracking-tighter uppercase mb-6">{{ s.title }}</h3>
              <div class="border border-border bg-card">
                <a *ngFor="let d of s.docs; let last = last"
                   href="#"
                   class="group flex items-center gap-4 p-5 hover:bg-primary/[0.04] transition-colors"
                   [ngClass]="{ 'border-b border-border': !last }">
                  <svg class="size-5 text-muted-foreground group-hover:text-primary shrink-0"
                       xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
                       stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/>
                    <path d="M14 2v4a2 2 0 0 0 2 2h4"/>
                    <path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>
                  </svg>
                  <div class="flex-1 min-w-0">
                    <div class="font-semibold truncate">{{ d.name }}</div>
                    <div class="text-xs font-mono text-muted-foreground mt-1">PDF · {{ d.size }}</div>
                  </div>
                  <svg class="size-4 text-muted-foreground group-hover:text-primary shrink-0"
                       xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
                       stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                    <polyline points="7 10 12 15 17 10"/>
                    <line x1="12" x2="12" y1="15" y2="3"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <app-landing-footer />
    </div>
  `,
})
export class LandingDocumentsComponent {
  sections = [
    { title: 'Governance',        docs: [{ name: 'Statuts de la Fédération 2024', size: '1.2 MB' }, { name: 'Règlement Intérieur', size: '640 KB' }, { name: "Code d'Éthique", size: '320 KB' }] },
    { title: 'Competition Rules', docs: [{ name: 'Règlement Sportif 2024-2025', size: '2.4 MB' }, { name: 'Calendrier Officiel', size: '180 KB' }, { name: 'Barème de Cotation FINA', size: '1.1 MB' }] },
    { title: 'Licensing & Forms', docs: [{ name: 'Demande de Licence — Athlète', size: '240 KB' }, { name: 'Demande de Licence — Entraîneur', size: '260 KB' }, { name: 'Certificat Médical Type', size: '120 KB' }] },
    { title: 'Anti-Doping',       docs: [{ name: 'Programme National Anti-Dopage', size: '880 KB' }, { name: 'Liste des Substances Interdites', size: '1.6 MB' }] },
  ];
}
