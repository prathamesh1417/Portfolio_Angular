import { Component, OnDestroy, computed, signal } from '@angular/core';

interface MnrStage {
  id: 'gate-in' | 'estimate' | 'work-order' | 'completion';
  step: string;
  title: string;
  badge: string;
  tone: string;
  actor: string;
  apiFlow: string;
  summary: string;
  containerState: string;
  checkItems: string[];
}

const STAGES: MnrStage[] = [
  {
    id: 'gate-in',
    step: '01',
    title: 'Gate IN',
    badge: 'Intake & Inspection',
    tone: '#1f6fa8',
    actor: 'Gate Inspector (Flutter Mobile)',
    apiFlow: 'POST /api/mnr/gate-in · JWT RBAC',
    summary: 'Container MSCU 842910 arrives at depot gate. Inspector captures dent & door-seal photos in Flutter.',
    containerState: 'DAMAGE LOGGED · 3 PHOTOS',
    checkItems: ['ISO ID verified', '3 inspection photos captured', 'Gate-IN timestamp saved'],
  },
  {
    id: 'estimate',
    step: '02',
    title: 'Estimate Creation',
    badge: 'AI Damage Detection',
    tone: '#d95f0e',
    actor: 'Estimator + External AI API',
    apiFlow: 'POST /api/mnr/estimate/ai-map · +25% speed',
    summary: 'Inspection images are sent to the external AI damage-detection API; returned metadata populates repair estimate lines.',
    containerState: 'AI SCANNED · ESTIMATE #4821',
    checkItems: ['Side panel dent mapped', 'Corner post weld itemised', 'Role-based approval queued'],
  },
  {
    id: 'work-order',
    step: '03',
    title: 'Work Order',
    badge: 'Approved & In Repair',
    tone: '#b98212',
    actor: 'Approver → Workshop Bay',
    apiFlow: 'PUT /api/mnr/work-orders/4821 · SQL + MySQL',
    summary: 'Approver signs off the estimate via JWT role authorization and issues a workshop work order to the repair bay.',
    containerState: 'REPAIR IN PROGRESS · BAY R2',
    checkItems: ['Estimate approved by supervisor', 'Work order #WO-904 active', 'Panel straightening & seal replacement'],
  },
  {
    id: 'completion',
    step: '04',
    title: 'Completion',
    badge: 'Repaired & Released',
    tone: '#1d8a5c',
    actor: 'QC Officer (Angular Portal)',
    apiFlow: 'PATCH /api/mnr/work-orders/4821/complete',
    summary: 'Final QC confirms structural & weatherproof compliance. Container is marked Repaired and cleared for yard stacking.',
    containerState: 'QC PASSED · READY FOR CARGO',
    checkItems: ['Post-repair QC passed', 'Audit log sealed in SQL Server', 'Status updated: Available'],
  },
];

@Component({
  selector: 'app-mnr-3d',
  standalone: true,
  template: `
    <div class="mnr-shell">
      <div class="mnr-head">
        <div>
          <span class="mnr-title"><span class="pulse-dot" aria-hidden="true"></span> Interactive 3D Container MNR Lifecycle</span>
          <p class="muted small">Gate IN → Estimate Creation → Work Order → Completion (Drag 3D scene to rotate)</p>
        </div>
        <div class="mnr-controls">
          <button type="button" class="ctrl-btn" (click)="prevStage()">← Prev</button>
          <button type="button" class="ctrl-btn active" (click)="togglePlay()">{{ playing() ? 'Pause Tour' : 'Play Lifecycle' }}</button>
          <button type="button" class="ctrl-btn" (click)="nextStage()">Next →</button>
        </div>
      </div>

      <div class="stage-tabs" role="tablist" aria-label="MNR workflow stages">
        @for (s of stages; track s.id; let i = $index) {
          <button type="button" role="tab" class="step-pill"
                  [class.active]="activeIndex() === i"
                  [class.done]="activeIndex() > i"
                  [attr.aria-selected]="activeIndex() === i"
                  (click)="selectStage(i)">
            <span class="step-num">{{ s.step }}</span>
            <span>{{ s.title }}</span>
          </button>
        }
      </div>

      <div class="mnr-stage"
           [class.dragging]="dragging()"
           (pointerdown)="onDown($event)"
           (pointermove)="onMove($event)"
           (pointerup)="onUp()"
           (pointercancel)="onUp()"
           (pointerleave)="onLeave()">
        <div class="mnr-scene"
             [style.transform]="'rotateX(' + rotX() + 'deg) rotateY(' + rotY() + 'deg)'">
          <!-- Depot Floor & Bay Track -->
          <div class="depot-floor" aria-hidden="true">
            <span class="floor-grid"></span>
            <span class="floor-label">MNR DEPOT · STAGE {{ current().step }} · {{ current().title.toUpperCase() }}</span>
          </div>

          <!-- Gate Boom (visible on Gate IN) -->
          @if (current().id === 'gate-in') {
            <div class="gate-post" aria-hidden="true">
              <span class="gate-arm"></span>
              <span class="gate-tag">GATE IN</span>
            </div>
          }

          <!-- 3D Shipping Container -->
          <div class="mnr-box" [style.--m-tone]="current().tone" [class]="'state-' + current().id">
            <div class="m-face m-front">
              <div class="m-top-row">
                <span class="m-iso">MSCU 842910-4</span>
                <span class="m-state">{{ current().containerState }}</span>
              </div>

              <!-- Stage-specific 3D overlays on container -->
              <div class="m-body">
                @if (current().id === 'gate-in' || current().id === 'estimate') {
                  <span class="dmg-spot s1" title="Detected side dent"></span>
                  <span class="dmg-spot s2" title="Corner post damage"></span>
                }
                @if (current().id === 'estimate') {
                  <span class="ai-scanner" aria-hidden="true"></span>
                }
                @if (current().id === 'work-order') {
                  <span class="repair-patch" aria-hidden="true">REPAIR BAY ACTIVE</span>
                }
                @if (current().id === 'completion') {
                  <span class="qc-seal" aria-hidden="true">✓ REPAIRED · QC VERIFIED</span>
                }
              </div>

              <div class="m-foot-row">
                <span>40FT HIGH CUBE</span>
                <span>{{ current().badge }}</span>
              </div>
            </div>
            <div class="m-face m-top"></div>
            <div class="m-face m-right"></div>
          </div>
        </div>
      </div>

      <div class="mnr-dossier" aria-live="polite">
        <div class="dossier-main">
          <div class="dossier-top">
            <span class="badge-pill">Stage {{ current().step }} · {{ current().title }}</span>
            <strong>{{ current().actor }}</strong>
            <code class="api-code">{{ current().apiFlow }}</code>
          </div>
          <p class="muted">{{ current().summary }}</p>
        </div>
        <ul class="check-list">
          @for (item of current().checkItems; track item) {
            <li><span class="chk" aria-hidden="true">✓</span> {{ item }}</li>
          }
        </ul>
      </div>
    </div>
  `,
  styles: [`
    .mnr-shell { border-radius: 16px; border: 1px solid var(--line); background: color-mix(in srgb, var(--surface) 90%, transparent); backdrop-filter: blur(12px); padding: clamp(14px, 2.4vw, 22px); box-shadow: var(--shadow); }
    .mnr-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-start; gap: 10px 18px; margin-bottom: 12px; }
    .mnr-title { display: inline-flex; align-items: center; gap: 8px; font: 700 15px 'Plus Jakarta Sans', sans-serif; }
    .mnr-head p { margin: 2px 0 0; }
    .mnr-controls, .stage-tabs { display: flex; flex-wrap: wrap; gap: 6px; }
    .stage-tabs { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; margin-bottom: 12px; }
    .ctrl-btn, .step-pill { display: inline-flex; align-items: center; gap: 7px; border: 1px solid var(--line); background: var(--bg); color: var(--soft); border-radius: 9px; padding: 6px 11px; font: 600 12.5px 'Inter', sans-serif; cursor: pointer; transition: .18s ease; }
    .ctrl-btn:hover, .ctrl-btn.active, .step-pill:hover, .step-pill.active { border-color: var(--accent); color: var(--ink); background: color-mix(in srgb, var(--accent) 16%, var(--bg)); }
    .step-pill.done { border-color: color-mix(in srgb, #2bd989 45%, var(--line)); color: var(--ink); }
    .step-num { display: inline-grid; place-items: center; width: 22px; height: 22px; border-radius: 6px; background: var(--surface-2); color: var(--sky); font-size: 11px; font-weight: 700; }
    .step-pill.active .step-num { background: var(--accent); color: var(--accent-ink); }
    .mnr-stage { position: relative; perspective: 1100px; height: 260px; display: grid; place-items: center; overflow: hidden; border-radius: 12px; background: radial-gradient(circle at 50% 25%, color-mix(in srgb, var(--sky) 15%, transparent), transparent 65%), var(--surface-2); border: 1px solid var(--line); cursor: grab; touch-action: none; }
    .mnr-stage.dragging { cursor: grabbing; }
    .mnr-scene { position: relative; width: min(360px, 86%); height: 150px; transform-style: preserve-3d; transition: transform .25s ease; display: grid; place-items: center; }
    .mnr-stage.dragging .mnr-scene { transition: none; }
    .depot-floor { position: absolute; inset: auto -34px -22px; height: 42px; background: #05070b; border-top: 2px solid var(--sky); transform: rotateX(74deg) translateZ(-12px); transform-origin: bottom; border-radius: 6px; display: flex; align-items: center; justify-content: center; }
    .floor-label { font: 700 10px 'Inter', sans-serif; letter-spacing: .09em; color: var(--sky); }
    .mnr-dossier { margin-top: 12px; padding: 12px 14px; border-radius: 12px; border: 1px solid var(--line); background: var(--bg); display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px 24px; }
    .dossier-main { flex: 1 1 340px; }
    .dossier-main p { margin: 6px 0 0; font-size: 14px; }
    .dossier-top { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
    .api-code { font: 600 11.5px ui-monospace, monospace; padding: 2px 8px; border-radius: 6px; background: var(--surface-2); color: var(--sky); }
    .check-list { list-style: none; padding: 0; margin: 0; display: grid; gap: 4px; font-size: 13px; }
    .check-list li { margin: 0; }
    .chk { color: #2bd989; font-weight: 700; margin-right: 4px; }
    @media (max-width: 720px) { .stage-tabs { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  `],
})
export class Mnr3dIllustrationComponent implements OnDestroy {
  readonly stages = STAGES;
  readonly activeIndex = signal(0);
  readonly current = computed(() => this.stages[this.activeIndex()]);

  readonly rotX = signal(-11);
  readonly rotY = signal(-16);
  readonly dragging = signal(false);
  private start: { x: number; y: number; rx: number; ry: number } | null = null;

  readonly playing = signal(false);
  private timer: ReturnType<typeof setInterval> | null = null;

  selectStage(index: number): void {
    this.activeIndex.set(index);
    this.stopPlay();
  }

  nextStage(): void {
    this.activeIndex.update((i) => (i + 1) % this.stages.length);
  }

  prevStage(): void {
    this.activeIndex.update((i) => (i - 1 + this.stages.length) % this.stages.length);
  }

  togglePlay(): void {
    if (this.playing()) {
      this.stopPlay();
      return;
    }
    this.playing.set(true);
    this.timer = setInterval(() => this.nextStage(), 2200);
  }

  private stopPlay(): void {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
    this.playing.set(false);
  }

  onDown(ev: PointerEvent): void {
    this.dragging.set(true);
    this.start = { x: ev.clientX, y: ev.clientY, rx: this.rotX(), ry: this.rotY() };
  }

  onMove(ev: PointerEvent): void {
    if (!this.start) return;
    this.rotY.set(Math.max(-45, Math.min(45, Math.round(this.start.ry + (ev.clientX - this.start.x) * 0.28))));
    this.rotX.set(Math.max(-35, Math.min(18, Math.round(this.start.rx - (ev.clientY - this.start.y) * 0.24))));
  }

  onUp(): void {
    this.dragging.set(false);
    this.start = null;
  }

  onLeave(): void {
    this.onUp();
  }

  ngOnDestroy(): void {
    this.stopPlay();
  }
}
