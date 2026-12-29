import { Component, computed, signal } from '@angular/core';

interface StackLayer {
  id: string;
  tier: string;
  title: string;
  tools: string;
  impact: string;
  tone: string;
}

@Component({
  selector: 'app-stack-cube-3d',
  standalone: true,
  template: `
    <div class="cube-card">
      <div class="cube-head">
        <div>
          <span class="eyebrow">3D Isometric Layer Stack</span>
          <h3>Full-Stack Architecture Layers</h3>
        </div>
        <button type="button" class="btn btn-sm" (click)="exploded.set(!exploded())">
          {{ exploded() ? 'Compact Stack' : 'Explode 3D Layers' }}
        </button>
      </div>

      <div class="iso-stage" (pointermove)="onMove($event)" (pointerleave)="reset()">
        <div class="iso-stack"
             [class.exploded]="exploded()"
             [style.transform]="'rotateX(' + (54 + rx()) + 'deg) rotateZ(' + (-32 + rz()) + 'deg)'">
          @for (layer of layers; track layer.id; let i = $index) {
            <button type="button"
                    class="iso-plate"
                    [class.active]="selectedId() === layer.id"
                    [style.--idx]="i"
                    [style.--plate-tone]="layer.tone"
                    (click)="selectedId.set(layer.id)">
              <span class="plate-tier">{{ layer.tier }}</span>
              <strong class="plate-title">{{ layer.title }}</strong>
              <span class="plate-tools">{{ layer.tools }}</span>
            </button>
          }
        </div>
      </div>

      @if (selected(); as l) {
        <div class="layer-readout" aria-live="polite">
          <div class="readout-top">
            <span class="dot" [style.background]="l.tone" aria-hidden="true"></span>
            <strong>{{ l.tier }} — {{ l.title }}</strong>
          </div>
          <p class="small muted">{{ l.impact }}</p>
        </div>
      }
    </div>
  `,
  styles: [`
    .cube-card { border-radius: 16px; border: 1px solid var(--line); background: var(--surface); padding: 18px; box-shadow: var(--shadow); }
    .cube-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 12px; }
    .eyebrow { display: block; font: 700 11.5px 'Inter', sans-serif; text-transform: uppercase; letter-spacing: .07em; color: var(--sky); }
    .cube-head h3 { margin: 2px 0 0; font-size: 18px; }
    .iso-stage { perspective: 900px; height: 270px; display: grid; place-items: center; overflow: hidden; border-radius: 12px; background: radial-gradient(circle at 50% 45%, color-mix(in srgb, var(--sky) 14%, transparent), transparent 68%), var(--bg); border: 1px solid var(--line); }
    .iso-stack { position: relative; width: 196px; height: 196px; transform-style: preserve-3d; transition: transform .35s cubic-bezier(.22,1,.36,1); }
    .iso-plate { position: absolute; inset: 0; border-radius: 12px; border: 1.5px solid color-mix(in srgb, var(--plate-tone) 70%, #fff); background: color-mix(in srgb, var(--plate-tone) 26%, var(--surface)); backdrop-filter: blur(6px); color: var(--ink); padding: 14px; display: flex; flex-direction: column; justify-content: space-between; text-align: left; cursor: pointer; transform: translateZ(calc((3 - var(--idx)) * 22px)); transition: transform .35s cubic-bezier(.22,1,.36,1), box-shadow .25s ease, border-color .2s ease; box-shadow: 0 10px 24px rgba(0,0,0,.28); }
    .iso-stack.exploded .iso-plate { transform: translateZ(calc((3 - var(--idx)) * 44px - 22px)); }
    .iso-plate:hover, .iso-plate.active { border-color: var(--accent); box-shadow: 0 0 0 2px color-mix(in srgb, var(--accent) 45%, transparent), 0 16px 30px rgba(0,0,0,.38); }
    .plate-tier { font: 700 10.5px 'Inter', sans-serif; text-transform: uppercase; letter-spacing: .06em; color: var(--sky); }
    .plate-title { font: 700 15px/1.15 'Plus Jakarta Sans', sans-serif; }
    .plate-tools { font: 500 11.5px 'Inter', sans-serif; color: var(--soft); }
    .layer-readout { margin-top: 12px; padding: 12px 14px; border-radius: 10px; background: var(--bg); border: 1px solid var(--line); }
    .readout-top { display: flex; align-items: center; gap: 8px; margin-bottom: 4px; }
    .dot { width: 10px; height: 10px; border-radius: 50%; flex: none; }
    .layer-readout p { margin: 0; }
  `],
})
export class StackCube3dComponent {
  readonly exploded = signal(true);
  readonly selectedId = signal('api');
  readonly rx = signal(0);
  readonly rz = signal(0);

  readonly layers: StackLayer[] = [
    {
      id: 'ui',
      tier: 'Layer 01 · Presentation',
      title: 'Angular & Flutter',
      tools: 'TypeScript · Reactive Forms · 2D/3D Views',
      impact: 'Delivers responsive logistics portals, yard layout visualizations and mobile container inspection workflows.',
      tone: '#4fb3e8',
    },
    {
      id: 'api',
      tier: 'Layer 02 · Services & Auth',
      title: 'ASP.NET Core & JWT',
      tools: 'C# · RESTful APIs · Role-Based Auth',
      impact: 'Powers MNR estimates, external AI damage-detection integration (+25% speed) and bay/row/tier cargo validation.',
      tone: '#ff7a1a',
    },
    {
      id: 'infra',
      tier: 'Layer 03 · Containers & Cloud',
      title: 'Docker & Azure',
      tools: '2 Microservices · Logging · AZ-900',
      impact: 'Containerized ASP.NET Core microservices with structured exception handling, cutting API error rates by 15%.',
      tone: '#2a8c86',
    },
    {
      id: 'data',
      tier: 'Layer 04 · Data & Tuning',
      title: 'SQL Server & MySQL',
      tools: 'Indexing · Stored Procedures · EF Core',
      impact: 'Tuned queries for 5,000+ daily transactions, cutting SQL execution time by 30% and cross-layer bug fixes by 40%.',
      tone: '#6a7f96',
    },
  ];

  readonly selected = computed(() => this.layers.find((l) => l.id === this.selectedId()) ?? this.layers[1]);

  onMove(ev: PointerEvent): void {
    if (ev.pointerType === 'touch') return;
    const rect = (ev.currentTarget as HTMLElement).getBoundingClientRect();
    const px = (ev.clientX - rect.left) / rect.width - 0.5;
    const py = (ev.clientY - rect.top) / rect.height - 0.5;
    this.rz.set(Math.round(px * 22));
    this.rx.set(Math.round(-py * 12));
  }

  reset(): void {
    this.rx.set(0);
    this.rz.set(0);
  }
}
