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
    <header class="site-header" [class.scrolled]="scrolled()">
      <div class="wrap bar">
        <a class="brand" routerLink="/" (click)="close()">
          <span class="mark" aria-hidden="true"></span>
          <span class="brand-name">{{ data.profile.shortName }}</span>
          <span class="brand-badge">.NET</span>
        </a>

        <nav id="site-nav" class="nav" [class.open]="menuOpen()" aria-label="Main">
          @for (item of data.navItems; track item.path) {
            <a [routerLink]="item.path" routerLinkActive="active" ariaCurrentWhenActive="page"
               [routerLinkActiveOptions]="{ exact: item.path === '/' }" (click)="close()">
              <span>{{ item.label }}</span>
            </a>
          }
        </nav>

        <div class="actions">
          <a class="hire-btn" routerLink="/contact" (click)="close()">
            <span class="pulse-dot" aria-hidden="true"></span>
            <span>Hire me</span>
          </a>

          <button type="button" class="theme-btn" (click)="theme.toggle()"
                  [attr.aria-label]="theme.theme() === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'">
            @if (theme.theme() === 'dark') {
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="4.5" fill="currentColor"/><g stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></g></svg>
              <span class="theme-lbl">Light</span>
            } @else {
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" fill="currentColor"/></svg>
              <span class="theme-lbl">Dark</span>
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
      <div class="scroll-track" aria-hidden="true">
        <div class="scroll-fill" [style.transform]="'scaleX(' + scrollProgress() + ')'"></div>
      </div>
    </header>
  `,
  styles: [`
    .site-header { position: sticky; top: 0; z-index: 30; background: color-mix(in srgb, var(--bg) 82%, transparent); backdrop-filter: blur(14px); border-bottom: 1px solid color-mix(in srgb, var(--line) 70%, transparent); transition: .25s ease; }
    .site-header.scrolled { background: color-mix(in srgb, var(--bg) 95%, transparent); border-bottom-color: var(--line); box-shadow: var(--shadow); }
    .bar { display: flex; align-items: center; gap: 12px; min-height: 68px; transition: min-height .25s ease; }
    .site-header.scrolled .bar { min-height: 60px; }
    .brand { display: inline-flex; align-items: center; gap: 9px; font: 700 17px 'Plus Jakarta Sans', sans-serif; text-decoration: none; margin-right: auto; white-space: nowrap; transition: transform .2s ease; }
    .brand:hover { transform: translateY(-1px); color: var(--ink); }
    .mark { width: 26px; height: 18px; border-radius: 4px; background: var(--accent) repeating-linear-gradient(90deg, transparent 0 4px, rgba(0,0,0,.22) 4px 6px); box-shadow: 0 0 12px color-mix(in srgb, var(--accent) 35%, transparent); }
    .brand-badge { padding: 2px 7px; border-radius: 999px; background: color-mix(in srgb, var(--sky) 14%, var(--surface-2)); border: 1px solid color-mix(in srgb, var(--sky) 35%, var(--line)); color: var(--sky); font: 700 11px 'Inter', sans-serif; letter-spacing: .04em; }
    .nav { display: flex; align-items: center; gap: 2px; padding: 4px; border-radius: 12px; background: color-mix(in srgb, var(--surface) 75%, transparent); border: 1px solid color-mix(in srgb, var(--line) 85%, transparent); }
    .nav a { position: relative; padding: 6px 11px; border-radius: 8px; text-decoration: none; color: var(--soft); font-weight: 500; font-size: 14px; white-space: nowrap; transition: .18s ease; }
    .nav a:hover { color: var(--ink); background: var(--surface-2); transform: translateY(-1px); }
    .nav a.active { color: var(--ink); background: var(--surface-2); font-weight: 600; box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--accent) 45%, var(--line)); }
    .nav a.active::after { content: ''; position: absolute; left: 22%; right: 22%; bottom: 2px; height: 2px; border-radius: 2px; background: linear-gradient(90deg, var(--accent), var(--sky)); }
    .actions { display: flex; align-items: center; gap: 8px; }
    .hire-btn, .theme-btn, .icon-btn { display: inline-flex; align-items: center; justify-content: center; gap: 6px; height: 38px; padding: 0 12px; border-radius: 10px; border: 1px solid var(--line); background: var(--surface); color: var(--ink); font: 600 13px 'Inter', sans-serif; text-decoration: none; cursor: pointer; white-space: nowrap; transition: .18s ease; }
    .hire-btn { border-radius: 999px; border-color: color-mix(in srgb, var(--accent) 55%, var(--line)); background: color-mix(in srgb, var(--accent) 14%, var(--surface)); color: var(--accent-text); }
    .icon-btn { width: 40px; padding: 0; }
    .hire-btn:hover, .theme-btn:hover, .icon-btn:hover { border-color: var(--sky); transform: translateY(-1px); }
    .theme-btn svg { transition: transform .3s ease; }
    .theme-btn:hover svg { transform: rotate(18deg); }
    .menu-btn { display: none; }
    .scroll-track { position: absolute; left: 0; right: 0; bottom: -1px; height: 2px; pointer-events: none; overflow: hidden; }
    .scroll-fill { height: 100%; width: 100%; transform-origin: left center; background: linear-gradient(90deg, var(--accent), var(--sky)); transition: transform .08s linear; }
    @media (max-width: 1180px) { .brand-badge, .hire-btn { display: none; } }
    @media (max-width: 1020px) {
      .menu-btn { display: inline-flex; }
      .nav { display: none; position: absolute; left: 16px; right: 16px; top: calc(100% + 8px); flex-direction: column; align-items: stretch; padding: 10px; border-radius: 14px; background: color-mix(in srgb, var(--surface) 97%, transparent); box-shadow: var(--shadow); }
      .nav.open { display: flex; animation: drop .22s ease; }
      .nav a { padding: 11px 14px; font-size: 16px; }
      .nav a.active::after { display: none; }
    }
    @media (max-width: 480px) { .theme-lbl { display: none; } .theme-btn { width: 40px; padding: 0; } }
    @keyframes drop { from { opacity: 0; transform: translateY(-8px); } to { opacity: 1; transform: none; } }
  `],
})
export class HeaderComponent {
  readonly data = inject(PortfolioService);
  readonly theme = inject(ThemeService);
  readonly menuOpen = signal(false);
  readonly scrolled = signal(false);
  readonly scrollProgress = signal(0);

  constructor() {
    inject(Router).events.pipe(filter((e) => e instanceof NavigationEnd)).subscribe(() => {
      this.close();
      this.updateScroll();
    });
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.updateScroll();
  }

  private updateScroll(): void {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;
    const y = window.scrollY || document.documentElement.scrollTop || 0;
    this.scrolled.set(y > 16);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    this.scrollProgress.set(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);
  }

  close(): void {
    this.menuOpen.set(false);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.close();
  }
}
