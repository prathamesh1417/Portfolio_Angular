import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TiltCardDirective } from '../core/directives/tilt-card.directive';
import { PortfolioService } from '../core/services/portfolio.service';
import { SkillCategory } from '../models/portfolio.models';
import { PageBandComponent } from '../shared/components/page-band.component';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [RouterLink, PageBandComponent, TiltCardDirective],
  template: `
    <app-page-band heading="Technical skills" [crumbs]="[{ label: 'Home', path: '/' }, { label: 'Skills' }]"
      lead="Every skill on my resume, with the job or project where I used it." />

    <section class="section">
      <div class="wrap">
        <div class="controls">
          <div class="field search">
            <label for="skill-search">Search skills</label>
            <input id="skill-search" class="input" type="search" placeholder="For example SQL, Angular or JWT"
                   [value]="query()" (input)="query.set($any($event.target).value)">
          </div>
          <div class="field">
            <span class="lbl" id="cat-label">Category</span>
            <div class="chips" role="group" aria-labelledby="cat-label">
              <button type="button" class="chip" [attr.aria-pressed]="category() === null" (click)="category.set(null)">All</button>
              @for (c of d.skillCategories; track c) {
                <button type="button" class="chip" [attr.aria-pressed]="category() === c" (click)="category.set(c)">{{ c }}</button>
              }
            </div>
          </div>
          <label class="check">
            <input type="checkbox" [checked]="usedOnly()" (change)="usedOnly.set($any($event.target).checked)">
            Only skills used in my described work
          </label>
        </div>

        <p class="count muted" aria-live="polite">{{ filtered().length }} of {{ d.skills.length }} skills</p>

        @for (group of groups(); track group.category) {
          <section class="group">
            <h2>{{ group.category }}</h2>
            <div class="grid-3">
              @for (s of group.items; track s.name) {
                <article class="card skill" appTiltCard>
                  <div class="head"><span class="badge" aria-hidden="true">{{ s.badge }}</span><h3>{{ s.name }}</h3></div>
                  <p class="muted">{{ s.description }}</p>
                  @if (s.usedIn.length) {
                    <div class="used">
                      <span class="small">Used in</span>
                      <ul>
                        @for (k of s.usedIn; track k) {
                          @if (d.source(k); as src) { <li><a [routerLink]="src.route">{{ src.label }}</a></li> }
                        }
                      </ul>
                    </div>
                  } @else {
                    <span class="listed small">Listed on resume</span>
                  }
                </article>
              }
            </div>
          </section>
        } @empty {
          <div class="empty card">
            <h2>No skills match "{{ query() }}"</h2>
            <p class="muted">Try a shorter search or another category.</p>
            <button type="button" class="btn" (click)="reset()">Clear filters</button>
          </div>
        }
      </div>
    </section>
  `,
  styles: [`
    .controls { display: grid; gap: 18px; margin-bottom: 12px; }
    .search { max-width: 480px; }
    .lbl { font-weight: 600; font-size: 14px; }
    .check { display: flex; align-items: center; gap: 10px; min-height: 44px; font-weight: 500; cursor: pointer; }
    .check input { width: 20px; height: 20px; accent-color: var(--accent); }
    .count { margin-bottom: 8px; }
    .group { margin-top: 36px; }
    .group h2 { font-size: 24px; }
    .skill { display: flex; flex-direction: column; gap: 10px; }
    .head { display: flex; align-items: center; gap: 12px; }
    .head h3 { margin: 0; font-size: 18px; }
    .skill p { margin: 0; }
    .used ul { margin: 4px 0 0; padding-left: 18px; font-size: 14px; }
    .used span { color: var(--soft); font-weight: 600; }
    .listed { color: var(--soft); margin-top: auto; }
    .empty { margin-top: 24px; text-align: left; }
  `],
})
export class SkillsComponent {
  readonly d = inject(PortfolioService);
  readonly query = signal('');
  readonly category = signal<SkillCategory | null>(null);
  readonly usedOnly = signal(false);

  readonly filtered = computed(() => {
    const q = this.query().trim().toLowerCase();
    return this.d.skills.filter(
      (s) =>
        (!this.category() || s.category === this.category()) &&
        (!this.usedOnly() || s.usedIn.length > 0) &&
        (!q || s.name.toLowerCase().includes(q) || s.description.toLowerCase().includes(q)),
    );
  });

  readonly groups = computed(() =>
    this.d.skillCategories
      .map((category) => ({ category, items: this.filtered().filter((s) => s.category === category) }))
      .filter((g) => g.items.length),
  );

  reset(): void {
    this.query.set('');
    this.category.set(null);
    this.usedOnly.set(false);
  }
}
