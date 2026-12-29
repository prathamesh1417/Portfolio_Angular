import { Component, inject } from '@angular/core';
import { TiltCardDirective } from '../core/directives/tilt-card.directive';
import { PortfolioService } from '../core/services/portfolio.service';
import { PageBandComponent } from '../shared/components/page-band.component';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [PageBandComponent, TiltCardDirective],
  template: `
    <app-page-band heading="Education and certifications" [crumbs]="[{ label: 'Home', path: '/' }, { label: 'Education' }]"
      lead="A degree in AI and Data Science, followed by focused .NET full-stack training and an Azure certification." />
    <section class="section">
      <div class="wrap grid-3">
        <div>
          <h2>Degree</h2>
          @for (e of d.education; track e.degree) {
            <article class="card item" appTiltCard>
              <span class="year">{{ e.year }}</span>
              <h3>{{ e.degree }}</h3>
              <p>{{ e.institution }}</p>
              <p class="muted">{{ e.score }}</p>
            </article>
          }
        </div>
        <div>
          <h2>Certification</h2>
          @for (c of d.certifications; track c.name) {
            <article class="card item" appTiltCard>
              <span class="year">{{ c.code }}</span>
              <h3>{{ c.name }}</h3>
              <p>{{ c.issuer }}</p>
            </article>
          }
        </div>
        <div>
          <h2>Training</h2>
          @for (t of d.trainings; track t.name) {
            <article class="card item" appTiltCard>
              <span class="year">{{ t.start }} to {{ t.end }}</span>
              <h3>{{ t.name }}</h3>
              <p>{{ t.provider }}</p>
              <p class="muted">{{ t.description }}</p>
              <div class="chips">@for (x of t.topics; track x) { <span class="chip">{{ x }}</span> }</div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styles: [`
    h2 { font-size: 22px; }
    .item { display: grid; gap: 6px; border-top: 4px solid var(--accent); }
    .item h3, .item p { margin: 0; }
    .year { color: var(--sky); font-weight: 600; font-size: 14px; }
  `],
})
export class EducationComponent {
  readonly d = inject(PortfolioService);
}
