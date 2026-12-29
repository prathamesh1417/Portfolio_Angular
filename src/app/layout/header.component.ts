import { Component, HostListener, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';
import { PortfolioService } from '../core/services/portfolio.service';
import { ThemeService } from '../core/services/theme.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="site-header">
      <div class="wrap bar">
        <a class="brand" routerLink="/" (click)="close()">
          <span class="mark" aria-hidden="true"></span>
          <span>{{ data.profile.shortName }}</span>
        </a>

        <nav id="site-nav" class="nav" [class.open]="menuOpen()" aria-label="Main">
          @for (item of data.navItems; track item.path) {
            <a [routerLink]="item.path" routerLinkActive="active" ariaCurrentWhenActive="page"
               [routerLinkActiveOptions]="{ exact: item.path === '/' }" (click)="close()">{{ item.label }}</a>
          }
        </nav>

        <div class="actions">
          <button type="button" class="icon-btn" (click)="theme.toggle()"
                  [attr.aria-label]="theme.theme() === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'">
            @if (theme.theme() === 'dark') {
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="4.5" fill="currentColor"/><g stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></g></svg>
            } @else {
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" fill="currentColor"/></svg>
            }
          </button>
          <button type="button" class="icon-btn menu-btn" (click)="menuOpen.set(!menuOpen())"
                  [attr.aria-expanded]="menuOpen()" aria-controls="site-nav"
                  [attr.aria-label]="menuOpen() ? 'Close menu' : 'Open menu'">
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" stroke="currentColor" stroke-width="2" stroke-linecap="round">
              @if (menuOpen()) { <path d="M6 6l12 12M18 6L6 18"/> } @else { <path d="M4 7h16M4 12h16M4 17h16"/> }
            </svg>
          </button>
        </div>
      </div>
    </header>
  `,
  styles: [`
    .site-header { position: sticky; top: 0; z-index: 20; background: color-mix(in srgb, var(--bg) 92%, transparent); backdrop-filter: blur(10px); border-bottom: 1px solid var(--line); }
    .bar { display: flex; align-items: center; gap: 16px; min-height: 68px; }
    .brand { display: flex; align-items: center; gap: 10px; font: 700 18px 'Plus Jakarta Sans', sans-serif; text-decoration: none; margin-right: auto; white-space: nowrap; }
    .mark { width: 26px; height: 18px; border-radius: 3px; background: var(--accent) repeating-linear-gradient(90deg, transparent 0 4px, rgba(0,0,0,.18) 4px 6px); }
    .nav { display: flex; gap: 2px; }
    .nav a { padding: 8px 10px; border-radius: 6px; text-decoration: none; color: var(--soft); font-weight: 500; font-size: 15px; white-space: nowrap; }
    .nav a:hover { color: var(--ink); background: var(--surface); }
    .nav a.active { color: var(--ink); background: var(--surface-2); }
    .actions { display: flex; gap: 6px; }
    .icon-btn { display: grid; place-items: center; width: 44px; height: 44px; border-radius: 8px; border: 1px solid var(--line); background: transparent; color: var(--ink); cursor: pointer; }
    .icon-btn:hover { border-color: var(--ink); }
    .menu-btn { display: none; }
    @media (max-width: 1120px) {
      .menu-btn { display: grid; }
      .nav { display: none; position: absolute; left: 0; right: 0; top: 68px; flex-direction: column; padding: 12px clamp(16px, 4vw, 40px) 20px; background: var(--bg); border-bottom: 1px solid var(--line); box-shadow: var(--shadow); }
      .nav.open { display: flex; animation: drop .2s ease; }
      .nav a { padding: 12px; font-size: 17px; }
    }
    @keyframes drop { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: none; } }
  `],
})
export class HeaderComponent {
  readonly data = inject(PortfolioService);
  readonly theme = inject(ThemeService);
  readonly menuOpen = signal(false);

  constructor() {
    inject(Router).events.pipe(filter((e) => e instanceof NavigationEnd)).subscribe(() => this.close());
  }

  close(): void {
    this.menuOpen.set(false);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.close();
  }
}
