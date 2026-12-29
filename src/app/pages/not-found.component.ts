import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageBandComponent } from '../shared/components/page-band.component';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink, PageBandComponent],
  template: `
    <app-page-band heading="Page not found" [crumbs]="[{ label: 'Home', path: '/' }, { label: 'Not found' }]"
      lead="There's nothing at this address. Use the menu, or start from the home page." />
    <section class="section"><div class="wrap"><a class="btn btn-primary" routerLink="/">Go to home page</a></div></section>
  `,
})
export class NotFoundComponent {}
