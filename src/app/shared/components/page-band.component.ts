import { Component, input } from '@angular/core';
import { BreadcrumbComponent, Crumb } from './breadcrumb.component';

/** Coloured heading band used at the top of every inner page. */
@Component({
  selector: 'app-page-band',
  standalone: true,
  imports: [BreadcrumbComponent],
  template: `
    <section class="page-band">
      <div class="wrap">
        <app-breadcrumb [items]="crumbs()" />
        <h1>{{ heading() }}</h1>
        @if (lead()) { <p>{{ lead() }}</p> }
        <ng-content />
      </div>
    </section>
  `,
  styles: [`h1 { font-size: clamp(32px, 5vw, 48px); }`],
})
export class PageBandComponent {
  readonly heading = input.required<string>();
  readonly lead = input<string>('');
  readonly crumbs = input<Crumb[]>([]);
}
