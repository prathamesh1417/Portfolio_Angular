import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { SeoService } from './core/services/seo.service';
import { ThemeService } from './core/services/theme.service';
import { BackToTopComponent } from './layout/back-to-top.component';
import { FooterComponent } from './layout/footer.component';
import { HeaderComponent } from './layout/header.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent, BackToTopComponent],
  template: `
    <a class="skip-link" href="#main" (click)="skip($event)">Skip to content</a>
    <app-header />
    <main id="main" tabindex="-1">
      @for (key of [navKey()]; track key) {
        <div class="page-enter"><router-outlet /></div>
      }
    </main>
    <app-footer />
    <app-back-to-top />
  `,
  styles: [`main { display: block; min-height: 70vh; outline: none; }`],
})
export class AppComponent {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly seo = inject(SeoService);
  /** Changes on every navigation so the page fade-in replays. */
  readonly navKey = signal(0);

  constructor() {
    inject(ThemeService);
    this.router.events.pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd)).subscribe((e) => {
      let r = this.route;
      while (r.firstChild) r = r.firstChild;
      const data = r.snapshot.data;
      if (!data['seoManaged']) {
        this.seo.update({ title: data['title'] ?? '', description: data['description'] ?? '' }, e.urlAfterRedirects.split(/[?#]/)[0]);
      }
    });
  }

  skip(event: Event): void {
    event.preventDefault();
    document.getElementById('main')?.focus();
  }
}
