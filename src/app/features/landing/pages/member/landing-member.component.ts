import { Component, signal, ViewEncapsulation } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LandingHeaderComponent } from '../../shared/header/landing-header.component';
import { LandingFooterComponent } from '../../shared/footer/landing-footer.component';

@Component({
  selector: 'app-landing-member',
  standalone: true,
  imports: [FormsModule, LandingHeaderComponent, LandingFooterComponent],
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['../../landing-page.css'],
  template: `
    <div class="lp min-h-screen flex flex-col bg-background text-foreground">
      <app-landing-header />

      <main class="flex-1">
        <section class="bg-ink py-20 md:py-28">
          <div class="max-w-7xl mx-auto px-6">
            <span class="text-[10px] font-bold uppercase tracking-[0.3em] text-primary">Member Area</span>
            <h1 class="text-5xl md:text-6xl font-black tracking-tighter uppercase mt-4 text-ink-foreground leading-[0.95]">
              Athletes, coaches & clubs.
            </h1>
            <p class="text-ink-foreground/60 mt-6 max-w-2xl text-lg leading-relaxed">
              Sign in to manage your federation license, access entry forms, track your performances and download official documents.
            </p>
          </div>
        </section>

        <section class="py-20 md:py-24 max-w-md mx-auto px-6">
          <form (ngSubmit)="onSubmit()" class="bg-card border border-border p-8 md:p-10 space-y-6">
            <div>
              <label class="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                License Number or Email
              </label>
              <input type="text" [(ngModel)]="email" name="email"
                     class="mt-2 w-full bg-transparent border-0 border-b-2 border-border focus:border-primary focus:outline-none px-0 py-3 font-mono text-sm"
                     placeholder="2024-FTN-00123" />
            </div>
            <div>
              <label class="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                Password
              </label>
              <input type="password" [(ngModel)]="password" name="password"
                     class="mt-2 w-full bg-transparent border-0 border-b-2 border-border focus:border-primary focus:outline-none px-0 py-3 font-mono text-sm"
                     placeholder="••••••••" />
            </div>
            <button type="submit"
                    class="w-full bg-primary text-primary-foreground py-4 text-xs font-bold uppercase tracking-widest hover:brightness-110 transition-all">
              Sign In
            </button>
            <p class="text-xs text-muted-foreground text-center">
              Don't have an account?
              <a href="#" class="text-primary font-semibold hover:underline">Request access</a>
            </p>
          </form>
        </section>
      </main>

      <app-landing-footer />
    </div>
  `,
})
export class LandingMemberComponent {
  email = '';
  password = '';
  onSubmit(): void {}
}
