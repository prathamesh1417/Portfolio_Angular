import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TiltCardDirective } from '../../core/directives/tilt-card.directive';
import { PortfolioService } from '../../core/services/portfolio.service';
import { Achievement } from '../../models/portfolio.models';

@Component({
  selector: 'app-achievement-card',
  standalone: true,
  imports: [RouterLink, TiltCardDirective],
  template: `
    <article class="card ac" appTiltCard>
      @if (item().metric) {
        <div class="metric">
          <div class="metric-row">
            <b>{{ item().metric }}</b>
            <span class="trend" aria-hidden="true">↗</span>
          </div>
          <span>{{ item().metricLabel }}</span>
        </div>
      } @else {
        <div class="tag-badge">Engineering Milestone</div>
      }
      <h3>{{ item().title }}</h3>
      @if (detailed()) {
        <dl>
          <dt>Problem</dt><dd>{{ item().problem }}</dd>
          <dt>Approach</dt><dd>{{ item().approach }}</dd>
          <dt>Result</dt><dd>{{ item().result }}</dd>
        </dl>
      } @else {
        <p class="muted">{{ item().result }}</p>
      }
      @if (src(); as s) { <a class="src small" [routerLink]="s.route">{{ s.label }} →</a> }
    </article>
  `,
  styles: [`
    .ac { display: flex; flex-direction: column; gap: 10px; height: 100%; }
    .metric-row { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; }
    .metric b { display: block; font: 700 clamp(36px, 4vw, 48px)/1 'Plus Jakarta Sans', sans-serif; color: var(--accent-text); }
    .trend { font-size: 20px; color: var(--sky); font-weight: 700; }
    .metric span { color: var(--soft); font-weight: 500; }
    .tag-badge { align-self: flex-start; padding: 4px 10px; border-radius: 999px; background: color-mix(in srgb, var(--sky) 15%, var(--surface-2)); color: var(--sky); font: 700 12px 'Inter', sans-serif; }
    h3 { margin: 4px 0 0; }
    p { margin: 0; }
    dl { margin: 0; display: grid; grid-template-columns: 84px minmax(0, 1fr); gap: 6px 12px; }
    dt { font-weight: 600; color: var(--soft); font-size: 14px; padding-top: 2px; }
    dd { margin: 0; }
    .src { margin-top: auto; color: var(--sky); padding-top: 8px; font-weight: 500; text-decoration: none; }
    .src:hover { color: var(--accent-text); }
  `],
})
export class AchievementCardComponent {
  private readonly data = inject(PortfolioService);
  readonly item = input.required<Achievement>();
  readonly detailed = input(false);
  readonly src = computed(() => this.data.source(this.item().sourceKey));
}
