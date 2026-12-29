import { Component, computed, inject, signal } from '@angular/core';
import { RevealDirective } from '../core/directives/reveal.directive';
import { PortfolioService } from '../core/services/portfolio.service';
import { ProjectCategory } from '../models/portfolio.models';
import { ArchitectureDiagramComponent } from '../shared/components/architecture-diagram.component';
import { Mnr3dIllustrationComponent } from '../shared/components/mnr-3d-illustration.component';
import { PageBandComponent } from '../shared/components/page-band.component';
import { ProjectCardComponent } from '../shared/components/project-card.component';
import { Yard3dIllustrationComponent } from '../shared/components/yard-3d-illustration.component';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [PageBandComponent, ProjectCardComponent, RevealDirective, Yard3dIllustrationComponent, Mnr3dIllustrationComponent, ArchitectureDiagramComponent],
  template: `
    <app-page-band heading="Projects" [crumbs]="[{ label: 'Home', path: '/' }, { label: 'Projects' }]"
      lead="Enterprise logistics systems from my current role, plus ERP work from my internship and training." />

    <section class="section">
      <div class="wrap" appReveal>
        <div class="section-head">
          <div>
            <span class="section-kicker">Interactive Showcase</span>
            <h2>Featured systems & live 3D yard</h2>
          </div>
          <div class="mode-switch" role="tablist" aria-label="Interactive showcase mode">
            <button type="button" role="tab" class="chip" [attr.aria-pressed]="showcase() === 'yard'" (click)="showcase.set('yard')">3D Bay · Row · Tier Simulator</button>
            <button type="button" role="tab" class="chip" [attr.aria-pressed]="showcase() === 'mnr'" (click)="showcase.set('mnr')">3D MNR Lifecycle</button>
            <button type="button" role="tab" class="chip" [attr.aria-pressed]="showcase() === 'arch'" (click)="showcase.set('arch')">System Architecture</button>
          </div>
        </div>

        <div class="showcase-panel">
          @if (showcase() === 'yard') {
            <app-yard-3d mode="simulator" />
          } @else if (showcase() === 'mnr') {
            <app-mnr-3d />
          } @else {
            <app-architecture-diagram preset="mnr" [showSelector]="true" />
          }
        </div>

        <div class="grid-2 featured">
          @for (p of d.featuredProjects(); track p.slug) { <app-project-card [project]="p" [maxTech]="6" /> }
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap" appReveal>
        <span class="section-kicker">Directory</span>
        <h2>All projects</h2>
        <div class="controls">
          <div class="field">
            <label for="project-search">Search</label>
            <input id="project-search" class="input" type="search" placeholder="Project name, feature or technology"
                   [value]="query()" (input)="query.set($any($event.target).value)">
          </div>
          <div class="field">
            <label for="project-tech">Technology</label>
            <select id="project-tech" class="input" [value]="tech()" (change)="tech.set($any($event.target).value)">
              <option value="">All technologies</option>
              @for (t of d.projectTech; track t) { <option [value]="t">{{ t }}</option> }
            </select>
          </div>
        </div>
        <div class="chips cats" role="group" aria-label="Category">
          <button type="button" class="chip" [attr.aria-pressed]="category() === null" (click)="category.set(null)">All categories</button>
          @for (c of d.projectCategories; track c) {
            <button type="button" class="chip" [attr.aria-pressed]="category() === c" (click)="category.set(c)">{{ c }}</button>
          }
        </div>
        <p class="muted" aria-live="polite">{{ filtered().length }} of {{ d.projects.length }} projects</p>

        <div class="grid-2">
          @for (p of filtered(); track p.slug) { <app-project-card [project]="p" /> }
        </div>
        @if (!filtered().length) {
          <div class="card empty">
            <h3>No projects match these filters</h3>
            <p class="muted">Clear the filters to see all {{ d.projects.length }} projects.</p>
            <button type="button" class="btn" (click)="reset()">Clear filters</button>
          </div>
        }
      </div>
    </section>
  `,
  styles: [`
    .mode-switch { display: flex; flex-wrap: wrap; gap: 8px; }
    .showcase-panel { margin-bottom: 28px; }
    .controls { display: grid; grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr); gap: 16px; max-width: 760px; margin-bottom: 16px; }
    .cats { margin-bottom: 14px; }
    select.input { appearance: auto; }
    @media (max-width: 640px) { .controls { grid-template-columns: 1fr; } }
  `],
})
export class ProjectsComponent {
  readonly d = inject(PortfolioService);
  readonly showcase = signal<'yard' | 'mnr' | 'arch'>('yard');
  readonly query = signal('');
  readonly tech = signal('');
  readonly category = signal<ProjectCategory | null>(null);

  readonly filtered = computed(() => {
    const q = this.query().trim().toLowerCase();
    return this.d.projects.filter((p) => {
      const text = [p.title, p.summary, p.domain, p.context, ...p.tech, ...p.features].join(' ').toLowerCase();
      return (!this.category() || p.category === this.category()) && (!this.tech() || p.tech.includes(this.tech())) && (!q || text.includes(q));
    });
  });

  reset(): void {
    this.query.set('');
    this.tech.set('');
    this.category.set(null);
  }
}
