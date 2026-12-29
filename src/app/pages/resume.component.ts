import { Component, inject } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { PortfolioService } from '../core/services/portfolio.service';
import { PageBandComponent } from '../shared/components/page-band.component';

@Component({
  selector: 'app-resume',
  standalone: true,
  imports: [PageBandComponent],
  template: `
    <app-page-band heading="Resume" [crumbs]="[{ label: 'Home', path: '/' }, { label: 'Resume' }]"
      lead="My current one-page resume as a PDF.">
      <div class="actions">
        <a class="btn btn-primary" [href]="d.profile.resumeFile" [attr.download]="d.profile.resumeFileName">Download PDF</a>
        <a class="btn" [href]="d.profile.resumeFile" target="_blank" rel="noopener">Open in new tab</a>
      </div>
    </app-page-band>
    <section class="section">
      <div class="wrap">
        <div class="viewer">
          <iframe [src]="pdfUrl" title="Resume of {{ d.profile.fullName }} (PDF)"></iframe>
        </div>
        <p class="muted small hint">If the preview doesn't show on your device, use Open in new tab or Download PDF.</p>
      </div>
    </section>
  `,
  styles: [`
    .actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 22px; }
    .page-band .btn:not(.btn-primary) { border-color: currentColor; }
    .viewer { border: 1px solid var(--line); border-radius: 12px; overflow: hidden; background: var(--surface); box-shadow: var(--shadow); }
    iframe { display: block; width: 100%; height: min(1100px, 85vh); border: 0; }
    .hint { margin-top: 12px; }
  `],
})
export class ResumeComponent {
  readonly d = inject(PortfolioService);
  readonly pdfUrl = inject(DomSanitizer).bypassSecurityTrustResourceUrl(`${this.d.profile.resumeFile}#view=FitH`);
}
