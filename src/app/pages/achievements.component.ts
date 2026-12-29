import { Component, inject } from '@angular/core';
import { RevealDirective } from '../core/directives/reveal.directive';
import { PortfolioService } from '../core/services/portfolio.service';
import { AchievementCardComponent } from '../shared/components/achievement-card.component';
import { PageBandComponent } from '../shared/components/page-band.component';

@Component({
  selector: 'app-achievements',
  standalone: true,
  imports: [PageBandComponent, AchievementCardComponent, RevealDirective],
  template: `
    <app-page-band heading="Achievements" [crumbs]="[{ label: 'Home', path: '/' }, { label: 'Achievements' }]"
      lead="Measured results and key contributions from my work at Envecon Software." />
    <section class="section">
      <div class="wrap">
        <h2>Measured results</h2>
        <div class="grid-2" appReveal>
          @for (a of measured; track a.title) { <app-achievement-card [item]="a" [detailed]="true" /> }
        </div>
      </div>
    </section>
    <section class="section">
      <div class="wrap">
        <h2>Technical contributions</h2>
        <div class="grid-2" appReveal>
          @for (a of contributions; track a.title) { <app-achievement-card [item]="a" [detailed]="true" /> }
        </div>
      </div>
    </section>
  `,
})
export class AchievementsComponent {
  private readonly d = inject(PortfolioService);
  readonly measured = this.d.achievements.filter((a) => a.metric);
  readonly contributions = this.d.achievements.filter((a) => !a.metric);
}
