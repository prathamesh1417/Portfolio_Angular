import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

export interface Crumb {
  label: string;
  path?: string;
}

@Component({
  selector: 'app-breadcrumb',
  standalone: true,
  imports: [RouterLink],
  template: `
    <nav class="crumbs" aria-label="Breadcrumb">
      <ol>
        @for (c of items(); track c.label; let last = $last) {
          <li>
            @if (c.path && !last) { <a [routerLink]="c.path">{{ c.label }}</a> }
            @else { <span [attr.aria-current]="last ? 'page' : null">{{ c.label }}</span> }
          </li>
        }
      </ol>
    </nav>
  `,
  styles: [`
    ol { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 4px; font-size: 14px; font-weight: 500; }
    li { margin: 0; display: flex; gap: 4px; }
    li + li::before { content: '/'; opacity: .6; }
    a { text-decoration: underline; text-underline-offset: 3px; }
  `],
})
export class BreadcrumbComponent {
  readonly items = input.required<Crumb[]>();
}
