import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../core/directives/reveal.directive';
import { TiltCardDirective } from '../core/directives/tilt-card.directive';
import { PortfolioService } from '../core/services/portfolio.service';
import { ArchitectureDiagramComponent } from '../shared/components/architecture-diagram.component';
import { PageBandComponent } from '../shared/components/page-band.component';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [RouterLink, PageBandComponent, RevealDirective, TiltCardDirective, ArchitectureDiagramComponent],
  template: `
    <app-page-band heading="Professional experience" [crumbs]="[{ label: 'Home', path: '/' }, { label: 'Experience' }]"
      lead="Production work on enterprise logistics software, after an internship building ERP modules." />

    <section class="section">
      <div class="wrap">
        <div class="impact-strip" appReveal>
          <div class="card i-card" appTiltCard>
            <span class="section-kicker">Cross-Layer Debugging</span>
            <b>40% faster</b>
            <span class="muted small">Issue resolution across API, Angular UI & SQL</span>
          </div>
          <div class="card i-card" appTiltCard>
            <span class="section-kicker">SQL Server Tuning</span>
            <b>30% faster</b>
            <span class="muted small">Indexing, join rewrites & stored procs (5,000+ daily txns)</span>
          </div>
          <div class="card i-card" appTiltCard>
            <span class="section-kicker">Docker Microservices</span>
            <b>15% fewer errors</b>
            <span class="muted small">2 ASP.NET Core services with better logging</span>
          </div>
        </div>

        <ol class="timeline">
          @for (e of d.experiences; track e.id) {
            <li [class.current]="e.end === 'Present'" appReveal>
              <div class="meta">
                <span class="when">{{ e.start }} to {{ e.end }}</span>
                <span class="type-pill">{{ e.type }}</span>
              </div>
              <article class="card job" appTiltCard>
                <div class="job-head">
                  <div>
                    <h2>{{ e.role }}</h2>
                    <p class="org">{{ e.company }}<span class="muted"> · {{ e.domain }}</span></p>
                  </div>
                  <button type="button" class="btn btn-sm toggle" (click)="toggle(e.id)"
                          [attr.aria-expanded]="isOpen(e.id)" [attr.aria-controls]="'detail-' + e.id">
                    {{ isOpen(e.id) ? 'Hide details' : 'Show details' }}
                  </button>
                </div>
                <p>{{ e.summary }}</p>
                <div class="chips">@for (t of e.tech; track t) { <span class="chip">{{ t }}</span> }</div>

                <div class="detail" [id]="'detail-' + e.id" [hidden]="!isOpen(e.id)">
                  <h3>Responsibilities and contributions</h3>
                  <ul>@for (h of e.highlights; track h) { <li>{{ h }}</li> }</ul>

                  @if (e.caseNotes.length) {
                    <h3>Problem → Approach → Result</h3>
                    <div class="notes">
                      @for (n of e.caseNotes; track n.problem) {
                        <div class="note">
                          <div class="n-step"><span>01 · Problem</span>{{ n.problem }}</div>
                          <div class="n-step"><span>02 · Approach</span>{{ n.approach }}</div>
                          <div class="n-step result"><span>03 · Result</span><b>{{ n.result }}</b></div>
                        </div>
                      }
                    </div>
                  }

                  @if (e.projectSlugs.length) {
                    <h3>Related projects</h3>
                    <div class="proj-links">
                      @for (slug of e.projectSlugs; track slug) {
                        @if (d.project(slug); as p) {
                          <a class="btn btn-sm" [routerLink]="['/projects', p.slug]">{{ p.title }} →</a>
                        }
                      }
                    </div>
                  }
                </div>
              </article>
            </li>
          }
        </ol>

        <div class="arch-wrap" appReveal>
          <app-architecture-diagram preset="logistics" [showSelector]="false" />
        </div>

        <p class="muted foot-note">Training and education are on the <a routerLink="/education">Education page</a>.</p>
      </div>
    </section>
  `,
  styles: [`
    .impact-strip { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; margin-bottom: 40px; }
    .i-card { padding: 18px; display: flex; flex-direction: column; gap: 4px; border-top: 3px solid var(--sky); }
    .i-card b { font: 700 28px/1.1 'Plus Jakarta Sans', sans-serif; color: var(--accent-text); }
    .timeline { list-style: none; margin: 0 0 40px; padding: 0 0 0 30px; border-left: 3px solid var(--line); }
    .timeline > li { position: relative; margin: 0 0 36px; }
    .timeline > li::before { content: ''; position: absolute; left: -40px; top: 4px; width: 17px; height: 17px; border-radius: 4px; background: var(--soft); border: 2px solid var(--bg); }
    .timeline > li.current::before { background: var(--accent); box-shadow: 0 0 0 4px color-mix(in srgb, var(--accent) 28%, transparent); }
    .meta { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; margin-bottom: 10px; font-weight: 600; }
    .type-pill { padding: 2px 10px; border-radius: 999px; background: color-mix(in srgb, var(--sky) 14%, var(--surface-2)); color: var(--sky); font-size: 12.5px; }
    .job-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-start; gap: 12px; }
    .job h2 { font-size: clamp(22px, 2.6vw, 28px); margin-bottom: 4px; }
    .org { font-weight: 600; margin-bottom: 10px; }
    .detail { margin-top: 20px; border-top: 1px solid var(--line); padding-top: 18px; animation: open .25s ease; }
    .detail h3 { margin-top: 22px; }
    .detail h3:first-child { margin-top: 0; }
    .notes { display: grid; gap: 12px; }
    .note { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; background: var(--bg); border: 1px solid var(--line); border-radius: 12px; padding: 14px; }
    .n-step span { display: block; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: .04em; color: var(--sky); margin-bottom: 4px; }
    .n-step.result b { color: var(--accent-text); }
    .proj-links { display: flex; flex-wrap: wrap; gap: 10px; }
    .arch-wrap { margin-bottom: 24px; }
    .foot-note { margin: 0; }
    @keyframes open { from { opacity: 0; } to { opacity: 1; } }
    @media (max-width: 820px) { .impact-strip, .note { grid-template-columns: 1fr; } .timeline { padding-left: 22px; } .timeline > li::before { left: -32px; } }
  `],
})
export class ExperienceComponent {
  readonly d = inject(PortfolioService);
  /** The current job starts expanded. */
  private readonly open = signal<Set<string>>(new Set([this.d.experiences[0]?.id]));

  isOpen(id: string): boolean {
    return this.open().has(id);
  }

  toggle(id: string): void {
    const next = new Set(this.open());
    next.has(id) ? next.delete(id) : next.add(id);
    this.open.set(next);
  }
}
