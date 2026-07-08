import { Component, ViewEncapsulation } from '@angular/core';
import { NgFor } from '@angular/common';
import { LandingHeaderComponent } from '../../shared/header/landing-header.component';
import { LandingFooterComponent } from '../../shared/footer/landing-footer.component';

@Component({
  selector: 'app-landing-results',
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
            <span class="text-[10px] font-bold uppercase tracking-[0.3em] text-primary">Results & Rankings</span>
            <h1 class="text-5xl md:text-6xl font-black tracking-tighter uppercase mt-4 text-ink-foreground leading-[0.95]">
              National performance index.
            </h1>
            <p class="text-ink-foreground/60 mt-6 max-w-2xl text-lg leading-relaxed">
              The official ranking of Tunisia's top swimmers, updated after each FINA-sanctioned competition.
            </p>
          </div>
        </section>

        <section class="py-20 md:py-24 max-w-7xl mx-auto px-6">
          <div class="bg-card border border-border overflow-x-auto">
            <table class="w-full text-sm min-w-[680px]">
              <thead>
                <tr class="border-b border-border bg-water text-[10px] uppercase tracking-widest font-bold text-muted-foreground">
                  <th class="text-left px-6 py-4 w-12">#</th>
                  <th class="text-left px-6 py-4">Athlete</th>
                  <th class="text-left px-6 py-4">Club</th>
                  <th class="text-left px-6 py-4">Event</th>
                  <th class="text-right px-6 py-4 font-mono">Time</th>
                  <th class="text-right px-6 py-4 font-mono">Pts</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let r of rankings"
                    class="border-b border-border last:border-0 hover:bg-primary/[0.04] transition-colors">
                  <td class="px-6 py-5 font-mono font-bold text-primary">{{ pad(r.rank) }}</td>
                  <td class="px-6 py-5 font-bold tracking-tight">{{ r.name }}</td>
                  <td class="px-6 py-5 text-muted-foreground">{{ r.club }}</td>
                  <td class="px-6 py-5 text-muted-foreground">{{ r.event }}</td>
                  <td class="px-6 py-5 text-right font-mono font-bold">{{ r.time }}</td>
                  <td class="px-6 py-5 text-right font-mono text-muted-foreground">{{ r.points }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>

      <app-landing-footer />
    </div>
  `,
})
export class LandingResultsComponent {
  pad(n: number): string { return n.toString().padStart(2, '0'); }

  rankings = [
    { rank: 1, name: 'Ahmed Hafnaoui',   club: 'CN Tunis',  event: '400m Free',   time: '3:40.68', points: 932 },
    { rank: 2, name: 'Habiba Belghith',  club: 'ASM Sfax',  event: '200m Breast', time: '2:24.12', points: 901 },
    { rank: 3, name: 'Rami Rahmouni',    club: 'CS Sousse', event: '100m Back',   time: '54.21',   points: 878 },
    { rank: 4, name: 'Yasmine Trabelsi', club: 'CN Tunis',  event: '200m IM',     time: '2:13.45', points: 854 },
    { rank: 5, name: 'Khalil Mejri',     club: 'CN Bizerte',event: '50m Free',    time: '22.18',   points: 841 },
    { rank: 6, name: 'Sarra Khalifa',    club: 'ASM Sfax',  event: '100m Fly',    time: '59.87',   points: 827 },
    { rank: 7, name: 'Wassim Hammami',   club: 'CS Sousse', event: '1500m Free',  time: '15:21.04',points: 815 },
    { rank: 8, name: 'Nour Ben Ali',     club: 'CN Tunis',  event: '200m Free',   time: '1:58.62', points: 802 },
  ];
}
