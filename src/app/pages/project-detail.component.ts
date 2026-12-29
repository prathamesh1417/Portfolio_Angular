import { Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../core/directives/reveal.directive';
import { TiltCardDirective } from '../core/directives/tilt-card.directive';
import { PortfolioService } from '../core/services/portfolio.service';
import { SeoService } from '../core/services/seo.service';
import { ArchitectureDiagramComponent, ArchitecturePreset } from '../shared/components/architecture-diagram.component';
import { Mnr3dIllustrationComponent } from '../shared/components/mnr-3d-illustration.component';
import { PageBandComponent } from '../shared/components/page-band.component';
import { ProjectCardComponent } from '../shared/components/project-card.component';
import { Yard3dIllustrationComponent } from '../shared/components/yard-3d-illustration.component';

@Component({
  selector: 'app-project-detail',
  standalone: true,
  imports: [
    RouterLink,
    PageBandComponent,
    ProjectCardComponent,
    RevealDirective,
    TiltCardDirective,
    ArchitectureDiagramComponent,
    Mnr3dIllustrationComponent,
    Yard3dIllustrationComponent,
  ],
  template: `
    @if (project(); as p) {
      <app-page-band [heading]="p.title" [lead]="p.summary"
        [crumbs]="[{ label: 'Home', path: '/' }, { label: 'Projects', path: '/projects' }, { label: p.shortTitle }]">
        <dl class="facts">
          <div><dt>Category</dt><dd>{{ p.category }}</dd></div>
          <div><dt>Domain</dt><dd>{{ p.domain }}</dd></div>
          <div><dt>Built at</dt><dd>{{ p.context }}</dd></div>
        </dl>
      </app-page-band>

      <section class="section">
        <div class="wrap visual-stack" appReveal>
          <app-architecture-diagram [preset]="diagramPreset()" [showSelector]="false" />
          @if (p.slug === 'container-maintenance-repair') {
            <app-mnr-3d />
          }
          @if (p.slug === 'yard-management') {
            <app-yard-3d mode="simulator" />
          }
        </div>
      </section>

      <section class="section">
        <div class="wrap layout">
          <div class="main">
            <h2>Overview</h2>
            <p>{{ p.overview }}</p>

            <h2>The problem</h2>
            <p>{{ p.problem }}</p>

            @if (p.objectives.length) {
              <h2>Objectives</h2>
              <ul>@for (o of p.objectives; track o) { <li>{{ o }}</li> }</ul>
            }

            @if (p.architecture) {
              <h2>Architecture</h2>
              <p>{{ p.architecture }}</p>
            }

            <h2>My responsibilities</h2>
            <ul>@for (r of p.responsibilities; track r) { <li>{{ r }}</li> }</ul>

            @if (p.features.length) {
              <h2>Features I worked on</h2>
              <ul>@for (f of p.features; track f) { <li>{{ f }}</li> }</ul>
            }

            @if (p.challenges.length) {
              <h2>Challenges and solutions</h2>
              <div class="cs">
                @for (c of p.challenges; track c.challenge) {
                  <div class="card" appTiltCard><h4>Challenge</h4><p>{{ c.challenge }}</p><h4>Solution</h4><p>{{ c.solution }}</p></div>
                }
              </div>
            }

            @if (p.results.length) {
              <h2>Results</h2>
              <ul class="results">@for (r of p.results; track r) { <li>{{ r }}</li> }</ul>
            }
          </div>

          <aside class="side">
            <div class="card" appTiltCard>
              <h3>Technology stack</h3>
              <div class="chips">@for (t of p.tech; track t) { <span class="chip">{{ t }}</span> }</div>
            </div>
            <a class="btn" routerLink="/projects">← Back to all projects</a>
          </aside>
        </div>
      </section>

      @if (related().length) {
        <section class="section">
          <div class="wrap">
            <h2>Related projects</h2>
            <div class="grid-2">@for (r of related(); track r.slug) { <app-project-card [project]="r" /> }</div>
          </div>
        </section>
      }
    } @else {
      <app-page-band heading="Project not found" [crumbs]="[{ label: 'Home', path: '/' }, { label: 'Projects', path: '/projects' }, { label: 'Not found' }]"
        lead="There's no project at this address. It may have been renamed." />
      <section class="section"><div class="wrap"><a class="btn btn-primary" routerLink="/projects">See all projects</a></div></section>
    }
  `,
  styles: [`
    .facts { display: flex; flex-wrap: wrap; gap: 12px 36px; margin: 24px 0 0; }
    .facts dt { font-size: 14px; opacity: .8; }
    .facts dd { margin: 0; font-weight: 600; }
    .visual-stack { display: grid; gap: 24px; }
    .layout { display: grid; grid-template-columns: minmax(0, 1.7fr) minmax(0, 1fr); gap: clamp(28px, 5vw, 64px); align-items: start; }
    .main h2 { font-size: clamp(22px, 2.6vw, 28px); margin-top: 1.4em; }
    .main h2:first-child { margin-top: 0; }
    .cs { display: grid; gap: 14px; }
    .cs h4 { color: var(--sky); font-size: 13px; text-transform: uppercase; letter-spacing: .05em; margin: 0 0 4px; }
    .cs p:last-child { margin: 0; }
    .results li { font-weight: 600; color: var(--accent-text); }
    .side { position: sticky; top: 92px; display: grid; gap: 14px; }
    @media (max-width: 900px) { .layout { grid-template-columns: 1fr; } .side { position: static; } }
  `],
})
export class ProjectDetailComponent {
  private readonly d = inject(PortfolioService);
  private readonly seo = inject(SeoService);
  /** Bound from the :slug route parameter. */
  readonly slug = input.required<string>();
  readonly project = computed(() => this.d.project(this.slug()));
  readonly related = computed(() => this.d.relatedProjects(this.slug()));

  readonly diagramPreset = computed<ArchitecturePreset>(() => {
    const s = this.slug();
    if (s === 'container-maintenance-repair') return 'mnr';
    if (s === 'yard-management') return 'yard';
    return 'erp';
  });

  constructor() {
    effect(() => {
      const p = this.project();
      this.seo.update(
        p ? { title: p.title, description: p.summary } : { title: 'Project not found', description: 'This project does not exist.' },
        `/projects/${this.slug()}`,
      );
    });
  }
}
