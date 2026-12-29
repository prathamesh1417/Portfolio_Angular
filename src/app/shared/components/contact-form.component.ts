import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { PortfolioService } from '../../core/services/portfolio.service';

type Status = 'idle' | 'sending' | 'handed-off' | 'sent' | 'error';

/**
 * Contact form with validation.
 * - No endpoint configured (default): opens the visitor's email app with the message filled in. Nothing is stored or sent by this site.
 * - profile.contactFormEndpoint set: POSTs JSON to that form service (e.g. Formspree).
 */
@Component({
  selector: 'app-contact-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="submit()" novalidate class="cf">
      <div class="row">
        <div class="field">
          <label for="cf-name">Name</label>
          <input id="cf-name" class="input" formControlName="name" autocomplete="name" [class.invalid]="bad('name')" [attr.aria-invalid]="bad('name')" aria-describedby="cf-name-err">
          @if (bad('name')) { <span id="cf-name-err" class="error-text">Enter your name.</span> }
        </div>
        <div class="field">
          <label for="cf-email">Email</label>
          <input id="cf-email" class="input" type="email" formControlName="email" autocomplete="email" [class.invalid]="bad('email')" [attr.aria-invalid]="bad('email')" aria-describedby="cf-email-err">
          @if (bad('email')) { <span id="cf-email-err" class="error-text">Enter a valid email address, like name&#64;company.com.</span> }
        </div>
      </div>
      <div class="field">
        <label for="cf-subject">Subject</label>
        <input id="cf-subject" class="input" formControlName="subject" [class.invalid]="bad('subject')" [attr.aria-invalid]="bad('subject')" aria-describedby="cf-subject-err">
        @if (bad('subject')) { <span id="cf-subject-err" class="error-text">Add a subject, for example the role you're hiring for.</span> }
      </div>
      <div class="field">
        <label for="cf-message">Message</label>
        <textarea id="cf-message" class="input" formControlName="message" [class.invalid]="bad('message')" [attr.aria-invalid]="bad('message')" aria-describedby="cf-message-err"></textarea>
        @if (bad('message')) { <span id="cf-message-err" class="error-text">Write a message of at least 20 characters.</span> }
      </div>

      <div class="foot">
        <button class="btn btn-primary" type="submit" [disabled]="status() === 'sending'">
          {{ status() === 'sending' ? 'Sending…' : endpoint ? 'Send message' : 'Open in email app' }}
        </button>
        @if (!endpoint) { <span class="muted small">Opens your email app with this message filled in. This site doesn't store messages.</span> }
      </div>

      <div aria-live="polite">
        @if (status() === 'handed-off') {
          <div class="notice ok">
            <b>Your email app should now be open with the message ready to send.</b>
            <p>If it didn't open, copy the message and send it to {{ data.profile.email }}.</p>
            <button type="button" class="btn btn-sm" (click)="copy()">{{ copied() ? 'Copied' : 'Copy message' }}</button>
          </div>
        }
        @if (status() === 'sent') { <div class="notice ok"><b>Message sent.</b> I'll reply to the email address you gave.</div> }
        @if (status() === 'error') {
          <div class="notice err"><b>The message couldn't be sent.</b> Check your connection and try again, or email {{ data.profile.email }} directly.</div>
        }
      </div>
    </form>
  `,
  styles: [`
    .cf { display: grid; gap: 18px; }
    .row { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; }
    @media (max-width: 600px) { .row { grid-template-columns: 1fr; } }
    .foot { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 16px; }
    .notice { border-radius: 10px; padding: 16px 18px; border-left: 4px solid; background: var(--surface-2); }
    .notice p { margin: 6px 0 12px; }
    .ok { border-color: var(--sky); }
    .err { border-color: #e5484d; }
  `],
})
export class ContactFormComponent {
  readonly data = inject(PortfolioService);
  readonly endpoint = this.data.profile.contactFormEndpoint;
  readonly status = signal<Status>('idle');
  readonly copied = signal(false);
  private submitted = false;

  readonly form = inject(FormBuilder).nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email, Validators.pattern(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)]],
    subject: ['', [Validators.required, Validators.maxLength(150)]],
    message: ['', [Validators.required, Validators.minLength(20), Validators.maxLength(3000)]],
  });

  bad(name: keyof typeof this.form.controls): boolean {
    const c = this.form.controls[name];
    return c.invalid && (c.touched || this.submitted);
  }

  async submit(): Promise<void> {
    this.submitted = true;
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      const first = Object.keys(this.form.controls).find((k) => this.form.get(k)?.invalid);
      document.getElementById(`cf-${first}`)?.focus();
      return;
    }
    const v = this.form.getRawValue();

    if (!this.endpoint) {
      const body = `${v.message}\n\n${v.name}\n${v.email}`;
      window.location.href = `mailto:${this.data.profile.email}?subject=${encodeURIComponent(v.subject)}&body=${encodeURIComponent(body)}`;
      this.status.set('handed-off');
      return;
    }

    this.status.set('sending');
    try {
      const res = await fetch(this.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(v),
      });
      if (!res.ok) throw new Error(String(res.status));
      this.status.set('sent');
      this.form.reset();
      this.submitted = false;
    } catch {
      this.status.set('error');
    }
  }

  async copy(): Promise<void> {
    const v = this.form.getRawValue();
    const text = `To: ${this.data.profile.email}\nSubject: ${v.subject}\n\n${v.message}\n\n${v.name}\n${v.email}`;
    try {
      await navigator.clipboard.writeText(text);
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2000);
    } catch {
      this.copied.set(false);
    }
  }
}
