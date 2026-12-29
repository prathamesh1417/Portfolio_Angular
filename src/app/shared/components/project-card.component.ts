import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TiltCardDirective } from '../../core/directives/tilt-card.directive';
import { Project } from '../../models/portfolio.models';

@Component({
  selector: 'app-project-card',
  standalone: true,
  imports: [RouterLink, TiltCardDirective],
  template: `
    <a class="card card-link pc" appTiltCard [routerLink]="['/projects', project().slug]">
      <div class="top">
        <span class="cat">{{ project().category }}</span>
        <span class="ctx muted small">{{ project().context }}</span>
      </div>
      <h3>{{ project().title }}</h3>
      <p class="muted">{{ project().summary }}</p>

      @if (project().results.length) {
        <div class="impact-pill">
          <span class="pulse-dot" aria-hidden="true"></span>
          <span>{{ project().results[0] }}</span>
        </div>
      }

      <div class="chips">
        @for (t of project().tech.slice(0, maxTech()); track t) { <span class="chip">{{ t }}</span> }
        @if (project().tech.length > maxTech()) { <span class="chip">+{{ project().tech.length - maxTech() }} more</span> }
      </div>

      <div class="pc-foot">
        <span class="more">Inspect architecture & details</span>
        <span class="arrow" aria-hidden="true">→</span>
      </div>
    </a>
  `,
  styles: [`
    .pc { display: flex; flex-direction: column; gap: 12px; height: 100%; border-top: 3px solid var(--accent); }
    .top { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 4px 12px; align-items: center; }
    .cat { color: var(--sky); font-weight: 700; font-size: 13px; text-transform: uppercase; letter-spacing: .04em; }
    h3 { margin: 0; font-size: 21px; }
    p { margin: 0; }
    .impact-pill { display: flex; align-items: center; gap: 8px; padding: 7px 11px; border-radius: 10px; background: color-mix(in srgb, var(--accent) 11%, var(--bg)); border: 1px solid color-mix(in srgb, var(--accent) 32%, var(--line)); font-size: 13px; font-weight: 600; color: var(--accent-text); }
    .pc-foot { margin-top: auto; padding-top: 8px; border-top: 1px solid color-mix(in srgb, var(--line) 70%, transparent); display: flex; justify-content: space-between; align-items: center; color: var(--accent-text); font-weight: 600; font-size: 14.5px; }
    .arrow { transition: transform .2s ease; }
    .pc:hover .arrow { transform: translateX(4px); }
  `],
})
export class ProjectCardComponent {
  readonly project = input.required<Project>();
  readonly maxTech = input(5);
}
