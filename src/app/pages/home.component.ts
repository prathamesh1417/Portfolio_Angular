import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../core/directives/reveal.directive';
import { TiltCardDirective } from '../core/directives/tilt-card.directive';
import { PortfolioService } from '../core/services/portfolio.service';
import { AchievementCardComponent } from '../shared/components/achievement-card.component';
import { ArchitectureDiagramComponent } from '../shared/components/architecture-diagram.component';
import { ProjectCardComponent } from '../shared/components/project-card.component';
import { Yard3dIllustrationComponent } from '../shared/components/yard-3d-illustration.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    RouterLink,
    RevealDirective,
    TiltCardDirective,
    ProjectCardComponent,
    AchievementCardComponent,
    Yard3dIllustrationComponent,
    ArchitectureDiagramComponent,
  ],
  template: `
    <section class="hero">
      <div class="hero-grid-bg" aria-hidden="true"></div>
      <div class="wrap hero-grid">
        <div class="intro">
          <div class="status-pill">
            <span class="pulse-dot" aria-hidden="true"></span>
            <span>Open to {{ d.profile.lookingFor }} · {{ d.profile.location }}</span>
          </div>
          <p class="role">{{ d.profile.designation }}</p>
          <h1>{{ d.profile.headline }}</h1>
          <p class="lead">{{ d.profile.intro }}</p>
          <ul class="specs">
            @for (s of d.profile.specializations; track s) { <li>{{ s }}</li> }
          </ul>
          <div class="cta">
            <a class="btn btn-primary" routerLink="/projects">View projects</a>
            <a class="btn" [href]="d.profile.resumeFile" [attr.download]="d.profile.resumeFileName">Download resume</a>
            <a class="btn" routerLink="/contact">Contact me</a>
          </div>
          <div class="social">
            @for (l of d.socialLinks; track l.url) { <a [href]="l.url" target="_blank" rel="noopener">{{ l.label }} ↗</a> }
          </div>
        </div>

        <div class="hero-visual">
          <div class="card profile-spot" appTiltCard>
            <div class="avatar-ring">
              <img [src]="d.profile.photo" [alt]="d.profile.fullName" width="88" height="88" loading="eager">
              <span class="avatar-live" title="Open to opportunities" aria-hidden="true"></span>
            </div>
            <div class="profile-meta">
              <div class="profile-top">
                <strong class="profile-name">{{ d.profile.fullName }}</strong>
                <span class="badge-pill">AZ-900</span>
              </div>
              <p class="profile-sub muted small">Associate Software Engineer · Envecon Software</p>
              <div class="profile-chips">
                <span class="chip">{{ d.profile.experienceLabel }} exp</span>
                <span class="chip">Notice: {{ d.profile.noticePeriod }}</span>
                <a class="profile-link" routerLink="/about">About me →</a>
              </div>
            </div>
          </div>

          <app-yard-3d mode="hero" />
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <h2 class="sr-only">Highlights</h2>
        <div class="highlights" appReveal>
          <div class="card stat-card" appTiltCard>
            <span class="stat-kicker">Experience</span>
            <b>{{ d.profile.experienceLabel }}</b>
            <span>of professional .NET development</span>
          </div>
          <div class="card stat-card" appTiltCard>
            <span class="stat-kicker">Core Stack</span>
            <b>C#, .NET, Angular</b>
            <span>with SQL Server and MySQL underneath</span>
          </div>
          <div class="card stat-card" appTiltCard>
            <span class="stat-kicker">Production</span>
            <b>2 logistics systems</b>
            <span>container repair and yard management at Envecon</span>
          </div>
          <div class="card stat-card" appTiltCard>
            <span class="stat-kicker">Cloud</span>
            <b>AZ-900</b>
            <span>Microsoft Certified: Azure Fundamentals</span>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap" appReveal>
        <div class="section-head">
          <div>
            <span class="section-kicker">Interactive Architecture</span>
            <h2>How my systems fit together</h2>
          </div>
          <a routerLink="/projects">Explore all projects →</a>
        </div>
        <app-architecture-diagram preset="logistics" [showSelector]="true" />
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <div class="section-head">
          <div>
            <span class="section-kicker">Measured Impact</span>
            <h2>Results from production work</h2>
          </div>
          <a routerLink="/achievements">All achievements →</a>
        </div>
        <div class="grid-3" appReveal>
          @for (a of d.achievements.slice(0, 3); track a.title) { <app-achievement-card [item]="a" /> }
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <div class="section-head">
          <div>
            <span class="section-kicker">Toolbox</span>
            <h2>Technologies I work with</h2>
          </div>
          <a routerLink="/skills">All skills →</a>
        </div>
        <div class="tech" appReveal>
          @for (s of d.coreSkills(); track s.name) {
            <div class="card tech-item" appTiltCard>
              <span class="badge" aria-hidden="true">{{ s.badge }}</span>
              <div>
                <strong>{{ s.name }}</strong>
                <span class="small muted d-block">{{ s.category }}</span>
              </div>
            </div>
          }
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <div class="section-head">
          <div>
            <span class="section-kicker">Case Studies</span>
            <h2>Featured projects</h2>
          </div>
          <a routerLink="/projects">All projects →</a>
        </div>
        <div class="grid-2" appReveal>
          @for (p of d.featuredProjects(); track p.slug) { <app-project-card [project]="p" [maxTech]="6" /> }
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <div class="section-head">
          <div>
            <span class="section-kicker">Timeline</span>
            <h2>Career so far</h2>
          </div>
          <a routerLink="/experience">Full experience →</a>
        </div>
        <ol class="journey" appReveal>
          @for (j of journey; track j.title) {
            <li [class.now]="j.now">
              <a class="card card-link j-card" appTiltCard [routerLink]="j.path">
                <span class="when">{{ j.when }}</span>
                <b>{{ j.title }}</b>
                <span class="muted small">{{ j.org }}</span>
              </a>
            </li>
          }
        </ol>
      </div>
    </section>

    <section class="section closing-sec">
      <div class="wrap" appReveal>
        <div class="card closing-card" appTiltCard>
          <div>
            <span class="section-kicker">Next Step</span>
            <h2>Hiring a .NET developer?</h2>
            <p class="muted">I'm open to {{ d.profile.lookingFor }}. My notice period is {{ d.profile.noticePeriod }}.</p>
          </div>
          <div class="cta">
            <a class="btn btn-primary" routerLink="/contact">Get in touch</a>
            <a class="btn" routerLink="/resume">View resume</a>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .hero { position: relative; background: radial-gradient(circle at 82% 18%, color-mix(in srgb, var(--accent) 18%, transparent), transparent 44%), radial-gradient(circle at 14% 75%, color-mix(in srgb, var(--sky) 20%, transparent), transparent 48%), var(--band); overflow: hidden; border-bottom: 1px solid var(--line); }
    .hero-grid-bg { position: absolute; inset: 0; background-image: linear-gradient(to right, color-mix(in srgb, var(--line) 35%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in srgb, var(--line) 35%, transparent) 1px, transparent 1px); background-size: 44px 44px; mask-image: linear-gradient(180deg, rgba(0,0,0,.6), transparent); pointer-events: none; }
    :host-context([data-theme='light']) .hero { color: #10223a; }
    :host-context([data-theme='light']) .hero .lead { color: #17324f; }
    .hero-grid { position: relative; z-index: 1; display: grid; grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr); gap: clamp(28px, 4vw, 52px); align-items: start; padding-block: clamp(24px, 3.5vw, 44px) clamp(36px, 5vw, 60px); }
    .hero-visual { display: grid; gap: 16px; }
    .status-pill { display: inline-flex; align-items: center; gap: 8px; padding: 5px 12px; border-radius: 999px; background: color-mix(in srgb, var(--bg) 55%, transparent); border: 1px solid color-mix(in srgb, var(--sky) 35%, var(--line)); font-size: 13px; font-weight: 600; margin-bottom: 14px; }
    .role { font: 700 16px 'Plus Jakarta Sans', sans-serif; color: var(--sky); margin-bottom: 8px; }
    :host-context([data-theme='light']) .role { color: #0f5d8c; }
    h1 { max-width: 16ch; }
    .specs { list-style: none; padding: 0; display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 24px; }
    .specs li { margin: 0; padding: 5px 12px; border-radius: 999px; background: color-mix(in srgb, var(--bg) 48%, transparent); border: 1px solid color-mix(in srgb, var(--line) 80%, transparent); font-size: 13.5px; font-weight: 500; }
    .cta { display: flex; flex-wrap: wrap; gap: 10px; }
    .social { margin-top: 18px; display: flex; gap: 18px; }
    .social a { font-weight: 600; text-decoration: none; }
    .highlights { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; }
    .stat-card { padding: 20px; display: flex; flex-direction: column; gap: 4px; }
    .stat-kicker { font: 700 11.5px 'Inter', sans-serif; text-transform: uppercase; letter-spacing: .07em; color: var(--sky); }
    .stat-card b { font: 700 clamp(22px, 2.3vw, 28px)/1.15 'Plus Jakarta Sans', sans-serif; color: var(--ink); }
    .stat-card span:last-child { color: var(--soft); font-size: 14px; }
    .tech { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(220px, 46%), 1fr)); gap: 14px; }
    .tech-item { display: flex; align-items: center; gap: 12px; padding: 14px; }
    .d-block { display: block; }
    .journey { list-style: none; padding: 14px 0 0; margin: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; border-top: 3px solid var(--line); }
    .journey li { position: relative; margin: 0; padding-top: 16px; }
    .journey li::before { content: ''; position: absolute; top: -24px; left: 16px; width: 16px; height: 16px; border-radius: 4px; background: var(--soft); border: 2px solid var(--bg); }
    .journey li.now::before { background: var(--accent); box-shadow: 0 0 0 4px color-mix(in srgb, var(--accent) 28%, transparent); }
    .j-card { display: grid; gap: 4px; padding: 16px; height: 100%; }
    .when { color: var(--sky); font-size: 13px; font-weight: 700; }
    .closing-card { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 20px 40px; padding: clamp(26px, 4vw, 40px); border-left: 4px solid var(--accent); }
    .closing-card p { margin: 0; }
    @media (max-width: 960px) {
      .hero-grid { grid-template-columns: 1fr; }
      .highlights { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .journey { grid-template-columns: 1fr; border-top: 0; border-left: 3px solid var(--line); padding: 0 0 0 22px; }
      .journey li { padding-top: 0; }
      .journey li::before { top: 18px; left: -31px; }
    }
    @media (max-width: 540px) { .highlights { grid-template-columns: 1fr; } }
  `],
})
export class HomeComponent {
  readonly d = inject(PortfolioService);

  readonly journey = [
    { when: 'Feb 2025 to present', title: 'Associate Software Engineer', org: 'Envecon Software', path: '/experience', now: true },
    { when: 'Jul 2024 to Jan 2025', title: '.NET Full-Stack Certification', org: 'Fortune Cloud Technology', path: '/education' },
    { when: 'Jan 2024 to Jun 2024', title: 'Web Developer Intern', org: 'Sevysis Software', path: '/experience' },
    { when: '2024', title: 'B.E., AI and Data Science', org: 'Savitribai Phule Pune University', path: '/education' },
  ];
}
