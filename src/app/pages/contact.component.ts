import { Component, inject, signal } from '@angular/core';
import { PortfolioService } from '../core/services/portfolio.service';
import { ContactFormComponent } from '../shared/components/contact-form.component';
import { PageBandComponent } from '../shared/components/page-band.component';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [PageBandComponent, ContactFormComponent],
  template: `
    <app-page-band heading="Contact me" [crumbs]="[{ label: 'Home', path: '/' }, { label: 'Contact' }]"
      [lead]="'Open to ' + d.profile.lookingFor + '. Notice period: ' + d.profile.noticePeriod + '.'" />
    <section class="section">
      <div class="wrap layout">
        <div class="details">
          <h2>Details</h2>
          <div class="row">
            <span class="k">Email</span>
            <a class="v" [href]="'mailto:' + d.profile.email">{{ d.profile.email }}</a>
            <button type="button" class="btn btn-sm" (click)="copy('email', d.profile.email)">{{ copied() === 'email' ? 'Copied' : 'Copy' }}</button>
          </div>
          <div class="row">
            <span class="k">Phone</span>
            <a class="v" [href]="'tel:' + d.profile.phone">{{ d.profile.phoneDisplay }}</a>
            <button type="button" class="btn btn-sm" (click)="copy('phone', d.profile.phone)">{{ copied() === 'phone' ? 'Copied' : 'Copy' }}</button>
          </div>
          @for (l of d.socialLinks; track l.url) {
            <div class="row"><span class="k">{{ l.label }}</span><a class="v" [href]="l.url" target="_blank" rel="noopener">{{ l.display }}</a></div>
          }
          <div class="row"><span class="k">Location</span><span class="v">{{ d.profile.location }}</span></div>
          <div class="row"><span class="k">Notice period</span><span class="v">{{ d.profile.noticePeriod }}</span></div>
        </div>
        <div class="card">
          <h2>Send a message</h2>
          <app-contact-form />
        </div>
      </div>
    </section>
  `,
  styles: [`
    .layout { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr); gap: clamp(28px, 5vw, 64px); align-items: start; }
    h2 { font-size: 24px; }
    .row { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 14px; padding: 16px 0; border-bottom: 1px solid var(--line); }
    .k { width: 120px; color: var(--soft); font-weight: 500; }
    .v { flex: 1; font-weight: 600; overflow-wrap: anywhere; }
    @media (max-width: 900px) { .layout { grid-template-columns: 1fr; } }
  `],
})
export class ContactComponent {
  readonly d = inject(PortfolioService);
  readonly copied = signal<string | null>(null);

  async copy(key: string, value: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(value);
      this.copied.set(key);
      setTimeout(() => this.copied.set(null), 2000);
    } catch {
      this.copied.set(null);
    }
  }
}
