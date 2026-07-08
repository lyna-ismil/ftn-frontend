import { Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LandingHeaderComponent } from '../../shared/header/landing-header.component';
import { LandingFooterComponent } from '../../shared/footer/landing-footer.component';

@Component({
  selector: 'app-landing-not-found',
  standalone: true,
  imports: [RouterLink, LandingHeaderComponent, LandingFooterComponent],
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../landing-page.css'],
  template: `
    <div class="lp min-h-screen flex flex-col bg-background text-foreground">
      <app-landing-header />

      <main class="flex-1 flex items-center justify-center px-6 py-24">
        <div class="text-center max-w-lg">
          <div class="font-mono text-[120px] md:text-[160px] font-black text-primary/20 leading-none select-none">
            404
          </div>
          <h1 class="text-3xl md:text-4xl font-black tracking-tighter uppercase -mt-4">
            Page Not Found
          </h1>
          <p class="text-muted-foreground mt-4 leading-relaxed">
            The page you're looking for doesn't exist or has been moved.
          </p>
          <a routerLink="/landing"
             class="inline-block mt-8 px-8 py-4 bg-primary text-primary-foreground font-bold uppercase text-xs tracking-widest hover:brightness-110 transition-all">
            Back to Home
          </a>
        </div>
      </main>

      <app-landing-footer />
    </div>
  `,
})
export class LandingNotFoundComponent {}
