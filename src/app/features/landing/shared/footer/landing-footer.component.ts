import { Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-landing-footer',
  standalone: true,
  imports: [RouterLink, NgFor],
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../landing-page.css'],
  template: `
    <div class="lp">
      <footer class="bg-ink border-t border-border mt-auto">
        <div class="max-w-7xl mx-auto px-6 py-16 md:py-20">

          <!-- Top grid -->
          <div class="grid md:grid-cols-4 gap-12 mb-12 pb-12 border-b border-border">
            <div>
              <div class="flex items-center gap-2 mb-4">
                <img src="assets/ftn-logo.png" alt="FTN Logo" class="h-8 w-auto" />
                <span class="font-bold text-ink-foreground">FTN</span>
              </div>
              <p class="text-sm text-ink-foreground\/60 leading-relaxed">
                The official platform of the Tunisian Swimming Federation — records, rankings, clubs and the national team.
              </p>
            </div>
            <div *ngFor="let section of footerLinks">
              <h3 class="font-bold text-ink-foreground text-sm uppercase tracking-wider mb-4">{{ section.title }}</h3>
              <ul class="space-y-2">
                <li *ngFor="let link of section.links">
                  <a [routerLink]="link.to"
                     class="text-sm text-ink-foreground\/60 hover:text-ink-foreground transition-colors">
                    {{ link.label }}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <!-- Contact info -->
          <div class="grid sm:grid-cols-3 gap-8 mb-12 pb-12 border-b border-border">
            <div class="flex gap-3">
              <svg class="size-5 text-primary shrink-0 mt-0.5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>
              </svg>
              <div class="text-sm text-ink-foreground\/70">
                <p class="font-semibold text-ink-foreground">Address</p>
                <p>Cité Nationale Sportive, El Menzah, Tunis</p>
              </div>
            </div>
            <div class="flex gap-3">
              <svg class="size-5 text-primary shrink-0 mt-0.5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.28 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.63a16 16 0 0 0 6 6l.95-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              <div class="text-sm text-ink-foreground\/70">
                <p class="font-semibold text-ink-foreground">Phone</p>
                <p>+216 71 000 000</p>
              </div>
            </div>
            <div class="flex gap-3">
              <svg class="size-5 text-primary shrink-0 mt-0.5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
              </svg>
              <div class="text-sm text-ink-foreground\/70">
                <p class="font-semibold text-ink-foreground">Email</p>
                <p>contact&#64;ftnatation.tn</p>
              </div>
            </div>
          </div>

          <!-- Bottom bar -->
          <div class="flex flex-col md:flex-row items-center justify-between gap-4">
            <p class="text-sm text-ink-foreground\/60">
              © {{ currentYear }} Fédération Tunisienne de Natation. All rights reserved.
            </p>
            <div class="flex gap-6 text-sm text-ink-foreground\/60">
              <a href="#" class="hover:text-ink-foreground transition-colors">Privacy</a>
              <a href="#" class="hover:text-ink-foreground transition-colors">Terms</a>
              <a href="#" class="hover:text-ink-foreground transition-colors">Cookies</a>
            </div>
          </div>

        </div>
      </footer>
    </div>
  `,
})
export class LandingFooterComponent {
  currentYear = new Date().getFullYear();

  footerLinks = [
    {
      title: 'Navigation',
      links: [
        { label: 'Home',         to: '/landing' },
        { label: 'Competitions', to: '/landing/competitions' },
        { label: 'Results',      to: '/landing/results' },
        { label: 'Clubs',        to: '/landing/clubs' },
        { label: 'Teams',        to: '/landing/teams' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { label: 'News',      to: '/landing/news' },
        { label: 'Documents', to: '/landing/documents' },
        { label: 'Members',   to: '/landing/member' },
        { label: 'Sponsors',  to: '/landing/sponsors' },
      ],
    },
    {
      title: 'Info',
      links: [
        { label: 'Contact',  to: '/landing/contact' },
        { label: 'About Us', to: '/landing/contact' },
      ],
    },
  ];
}
