import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PortfolioService } from '../core/services/portfolio.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer class="site-footer">
      <div class="wrap cols">
        <div>
          <div class="name">{{ data.profile.fullName }}</div>
          <p class="muted">{{ data.profile.designation }}, {{ data.profile.location }}</p>
        </div>
        <nav aria-label="Footer">
          <a routerLink="/projects">Projects</a>
          <a routerLink="/experience">Experience</a>
          <a routerLink="/resume">Resume</a>
          <a routerLink="/contact">Contact</a>
          @for (link of data.socialLinks; track link.url) {
            <a [href]="link.url" target="_blank" rel="noopener">{{ link.label }}</a>
          }
        </nav>
      </div>
      <div class="wrap legal muted small">© {{ year }} {{ data.profile.fullName }}</div>
    </footer>
  `,
  styles: [`
    .site-footer { background: #030406; color: #f5f7fa; padding-top: 40px; margin-top: 0; border-top: 1px solid #1e232e; }
    .cols { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 20px 40px; }
    .name { font: 700 18px 'Plus Jakarta Sans', sans-serif; margin-bottom: 4px; }
    .muted { color: #9aa4b2; }
    nav { display: flex; flex-wrap: wrap; gap: 6px 20px; align-items: center; }
    a { color: #f5f7fa; text-decoration: none; padding: 8px 0; }
    a:hover { color: #ff9447; }
    .legal { border-top: 1px solid #1e232e; margin-top: 24px; padding-block: 18px 28px; }
  `],
})
export class FooterComponent {
  readonly data = inject(PortfolioService);
  readonly year = new Date().getFullYear();
}
