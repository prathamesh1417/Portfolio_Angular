import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../core/directives/reveal.directive';
import { TiltCardDirective } from '../core/directives/tilt-card.directive';
import { PortfolioService } from '../core/services/portfolio.service';
import { PageBandComponent } from '../shared/components/page-band.component';
import { StackCube3dComponent } from '../shared/components/stack-cube-3d.component';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink, PageBandComponent, RevealDirective, TiltCardDirective, StackCube3dComponent],
  template: `
    <app-page-band heading="About me" [crumbs]="[{ label: 'Home', path: '/' }, { label: 'About' }]"
      lead="A .NET full-stack developer who works on the software behind container depots and yards." />

    <section class="section">
      <div class="wrap about">
        <div class="body">
          <article class="card story-card who-card" appTiltCard appReveal>
            <div class="who-head">
              <div class="avatar-ring who-avatar">
                <img [src]="d.profile.photo" [alt]="d.profile.fullName" width="96" height="96" loading="eager">
                <span class="avatar-live" title="Open to opportunities" aria-hidden="true"></span>
              </div>
              <div>
                <span class="section-kicker">Profile</span>
                <h2>Who I am</h2>
                <p>I'm {{ d.profile.fullName }}, a {{ d.profile.designation }} based in {{ d.profile.location }}. I work across the whole stack: ASP.NET Core Web API services in C#, Angular front ends in TypeScript, and the SQL Server and MySQL databases underneath them.</p>
              </div>
            </div>
          </article>

          <article class="card story-card" appTiltCard appReveal>
            <span class="section-kicker">Background</span>
            <h2>How I got here</h2>
            <p>I studied Artificial Intelligence and Data Science at Savitribai Phule Pune University, graduating in 2024. From January to June 2024 I interned at Sevysis Software, building ERP features for healthcare and school management: CRUD APIs in ASP.NET Core and Angular reactive forms with validation.</p>
            <p>After that I completed the .NET Full-Stack Certification Program at Fortune Cloud Technology, finishing with an ERP-based capstone project. In February 2025 I joined Envecon Software as an Associate Software Engineer.</p>
          </article>

          <article class="card story-card" appTiltCard appReveal>
            <span class="section-kicker">Production Systems</span>
            <h2>What I build</h2>
            <p>At Envecon I work on enterprise logistics software. On the <a routerLink="/projects/container-maintenance-repair">Container Maintenance and Repair</a> system, containers go from inspection to damage estimate, repair and approval. There I integrated an external AI damage-detection API and implemented JWT authentication with role-based authorization. On <a routerLink="/projects/yard-management">Yard Management</a>, I build .NET services for storage configuration and validate cargo placement by bay, row and tier.</p>
            <p>Across both, I maintain two ASP.NET Core microservices running in Docker and support the applications in production.</p>
          </article>

          <div class="principles-block" appReveal>
            <span class="section-kicker">Engineering Approach</span>
            <h2>How I work</h2>
            <div class="principles-grid">
              <div class="card p-card" appTiltCard>
                <span class="p-metric">40%</span>
                <h3>Follow the problem through every layer</h3>
                <p class="muted small">Production defects rarely stay in one place, so I trace them through the API, the Angular UI and the SQL. Working this way cut our average fix time by 40%.</p>
              </div>
              <div class="card p-card" appTiltCard>
                <span class="p-metric">30%</span>
                <h3>Start performance work in the database</h3>
                <p class="muted small">Indexing, join rewrites and stored procedures cut execution time by 30% on queries that handle 5,000+ transactions a day.</p>
              </div>
              <div class="card p-card" appTiltCard>
                <span class="p-metric">15%</span>
                <h3>Make failures visible</h3>
                <p class="muted small">Better exception handling and logging in our microservices brought API error rates down by 15%.</p>
              </div>
            </div>
          </div>

          <article class="card story-card" appTiltCard appReveal>
            <span class="section-kicker">Availability</span>
            <h2>What I'm looking for</h2>
            <p>I'm open to {{ d.profile.lookingFor }}, where I can keep building business software end to end. My notice period is {{ d.profile.noticePeriod }}.</p>
            <div class="cta">
              <a class="btn btn-primary" routerLink="/contact">Contact me</a>
              <a class="btn" routerLink="/experience">See my experience</a>
            </div>
          </article>
        </div>

        <aside class="side-col" appReveal>
          <app-stack-cube-3d />

          <div class="card facts" appTiltCard>
            <div class="facts-head">
              <h3>At a glance</h3>
              <span class="avail"><span class="pulse-dot" aria-hidden="true"></span> Active</span>
            </div>
            <dl>
              <dt>Role</dt><dd>{{ d.profile.designation }}</dd>
              <dt>Experience</dt><dd>{{ d.profile.experienceLabel }}</dd>
              <dt>Current company</dt><dd>Envecon Software Pvt. Ltd.</dd>
              <dt>Main stack</dt><dd>C#, ASP.NET Core Web API, Angular, SQL Server</dd>
              <dt>Domain</dt><dd>Enterprise logistics and container management</dd>
              <dt>Education</dt><dd>B.E., AI and Data Science, 2024</dd>
              <dt>Certification</dt><dd>Azure Fundamentals (AZ-900)</dd>
              <dt>Location</dt><dd>{{ d.profile.location }}</dd>
              <dt>Notice period</dt><dd>{{ d.profile.noticePeriod }}</dd>
            </dl>
          </div>
        </aside>
      </div>
    </section>
  `,
  styles: [`
    .about { display: grid; grid-template-columns: minmax(0, 1.45fr) minmax(0, 1fr); gap: clamp(24px, 4vw, 48px); align-items: start; }
    .body { display: grid; gap: 20px; }
    .story-card h2 { font-size: clamp(22px, 2.5vw, 28px); margin-bottom: 10px; }
    .story-card p:last-child { margin-bottom: 0; }
    .who-head { display: flex; align-items: flex-start; gap: 18px; }
    .who-avatar { width: 96px; height: 96px; }
    @media (max-width: 560px) { .who-head { flex-direction: column; } }
    .principles-block h2 { font-size: clamp(22px, 2.5vw, 28px); margin-bottom: 14px; }
    .principles-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
    .p-card { padding: 18px; border-top: 3px solid var(--sky); display: flex; flex-direction: column; gap: 6px; }
    .p-card h3 { font-size: 16.5px; margin: 0; }
    .p-card p { margin: 0; }
    .p-metric { font: 700 28px/1 'Plus Jakarta Sans', sans-serif; color: var(--accent-text); }
    .cta { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 14px; }
    .side-col { position: sticky; top: 88px; display: grid; gap: 20px; }
    .facts-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px; }
    .facts-head h3 { margin: 0; }
    .avail { display: inline-flex; align-items: center; gap: 6px; font-size: 12.5px; font-weight: 600; color: var(--sky); }
    dl { margin: 0; display: grid; gap: 4px; }
    dt { color: var(--soft); font-size: 13px; margin-top: 8px; }
    dd { margin: 0; font-weight: 500; font-size: 14.5px; }
    @media (max-width: 980px) { .about { grid-template-columns: 1fr; } .side-col { position: static; } }
    @media (max-width: 720px) { .principles-grid { grid-template-columns: 1fr; } }
  `],
})
export class AboutComponent {
  readonly d = inject(PortfolioService);
}
