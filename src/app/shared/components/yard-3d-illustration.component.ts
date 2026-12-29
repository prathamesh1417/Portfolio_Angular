import { Component, computed, inject, input, signal } from '@angular/core';
import { Router } from '@angular/router';

export interface YardContainer {
  id: string;
  label: string;
  code: string;
  route: string;
  bay: number; // 0..2
  tier: number; // 0..2
  span?: number; // 1 or 2
  tone: string;
  tag: string;
}

interface SimSlot {
  bay: number;
  row: number;
  tier: number;
  code: string;
  tone: string;
  cargo: string;
}

@Component({
  selector: 'app-yard-3d',
  standalone: true,
  template: `
    <div class="yard-shell" [class.sim]="mode() === 'simulator'">
      <div class="yard-toolbar">
        <div class="yard-title">
          <span class="pulse-dot" aria-hidden="true"></span>
          <span>{{ mode() === 'hero' ? 'Interactive 3D Container Yard' : '3D Bay · Row · Tier Placement Simulator' }}</span>
        </div>
        <div class="yard-views" role="group" aria-label="3D camera presets">
          <button type="button" class="view-btn" [class.active]="preset() === 'iso'" (click)="setPreset('iso')">Side View</button>
          <button type="button" class="view-btn" [class.active]="preset() === 'front'" (click)="setPreset('front')">Elevation</button>
          <button type="button" class="view-btn" [class.active]="preset() === 'top'" (click)="setPreset('top')">Top Bay</button>
        </div>
      </div>

      @if (mode() === 'simulator') {
        <div class="sim-bar">
          <div class="row-switch" role="group" aria-label="Select yard row">
            <button type="button" class="view-btn" [class.active]="activeRow() === 1" (click)="activeRow.set(1)">Row 1 (Reefer)</button>
            <button type="button" class="view-btn" [class.active]="activeRow() === 2" (click)="activeRow.set(2)">Row 2 (Dry Cargo)</button>
          </div>
          <div class="sim-actions">
            <button type="button" class="view-btn" (click)="autoFill()">Auto-stack</button>
            <button type="button" class="view-btn" (click)="clearRow()">Clear row</button>
          </div>
        </div>
      }

      <div class="stage" (pointermove)="onStageMove($event)" (pointerleave)="resetTilt()">
        <div class="scene"
             [style.transform]="'rotateX(' + (tiltX() + baseRotX()) + 'deg) rotateY(' + (tiltY() + baseRotY()) + 'deg)'">
          <!-- 3D Quay Floor Grid -->
          <div class="quay-floor" aria-hidden="true">
            <div class="bay-labels">
              <span>BAY 01</span><span>BAY 02</span><span>BAY 03</span>
            </div>
          </div>

          <!-- Gantry Crane Accent -->
          <div class="gantry-rail" aria-hidden="true"></div>

          @if (mode() === 'hero') {
            <div class="hero-grid-3d">
              @for (c of heroContainers; track c.code) {
                <button type="button"
                        class="cube-btn"
                        [class.span-2]="c.span === 2"
                        [class.hovered]="activeHero()?.code === c.code"
                        [style.grid-column]="c.span === 2 ? (c.bay + 1) + ' / span 2' : (c.bay + 1)"
                        [style.grid-row]="3 - c.tier"
                        [style.--c-tone]="c.tone"
                        (mouseenter)="activeHero.set(c)"
                        (focus)="activeHero.set(c)"
                        (click)="navigate(c.route)"
                        [attr.aria-label]="c.label + ' (' + c.code + ') - open section'">
                  <span class="cube-3d">
                    <span class="face front">
                      <span class="c-tag">{{ c.tag }}</span>
                      <strong class="c-lbl">{{ c.label }}</strong>
                      <small class="c-code">{{ c.code }}</small>
                    </span>
                    <span class="face top"></span>
                    <span class="face right"></span>
                  </span>
                </button>
              }
            </div>
          } @else {
            <div class="hero-grid-3d">
              @for (slot of simSlotsView(); track slot.key) {
                <button type="button"
                        class="cube-btn sim-slot"
                        [class.empty]="!slot.filled"
                        [class.hovered]="slot.filled"
                        [style.grid-column]="slot.bay"
                        [style.grid-row]="4 - slot.tier"
                        [style.--c-tone]="slot.filled ? slot.tone : 'transparent'"
                        (click)="toggleSlot(slot.bay, activeRow(), slot.tier)"
                        [attr.aria-label]="'Bay ' + slot.bay + ' Row ' + activeRow() + ' Tier ' + slot.tier + (slot.filled ? ' occupied' : ' empty')">
                  @if (slot.filled) {
                    <span class="cube-3d">
                      <span class="face front">
                        <span class="c-tag">B{{ slot.bay }}·R{{ activeRow() }}·T{{ slot.tier }}</span>
                        <strong class="c-lbl">{{ slot.cargo }}</strong>
                        <small class="c-code">{{ slot.code }}</small>
                      </span>
                      <span class="face top"></span>
                      <span class="face right"></span>
                    </span>
                  } @else {
                    <span class="slot-ghost">
                      <span>+ B{{ slot.bay }}·T{{ slot.tier }}</span>
                    </span>
                  }
                </button>
              }
            </div>
          }
        </div>
      </div>

      <div class="yard-footer">
        @if (mode() === 'hero') {
          @if (activeHero(); as h) {
            <div class="telemetry">
              <span class="badge-pill">{{ h.code }}</span>
              <span><strong>{{ h.label }}</strong> — {{ h.tag }} · Click container to open</span>
            </div>
          } @else {
            <div class="telemetry muted">Move pointer to orbit 3D yard · Click any container to navigate</div>
          }
        } @else {
          <div class="telemetry" [class.warn]="simStatus().type === 'warn'">
            <span class="badge-pill">{{ occupancyPct() }}% Full</span>
            <span>{{ simStatus().message }}</span>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .yard-shell { border-radius: 16px; border: 1px solid var(--line); background: color-mix(in srgb, var(--surface) 88%, transparent); backdrop-filter: blur(12px); padding: 14px; box-shadow: var(--shadow); }
    .yard-toolbar, .sim-bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 10px; }
    .yard-title { display: inline-flex; align-items: center; gap: 8px; font: 600 13px 'Plus Jakarta Sans', sans-serif; }
    .yard-views, .row-switch, .sim-actions { display: flex; gap: 6px; flex-wrap: wrap; }
    .view-btn { border: 1px solid var(--line); background: var(--bg); color: var(--soft); border-radius: 7px; padding: 4px 10px; font: 600 12px 'Inter', sans-serif; cursor: pointer; transition: .18s ease; }
    .view-btn:hover, .view-btn.active { border-color: var(--accent); color: var(--ink); background: color-mix(in srgb, var(--accent) 16%, var(--bg)); }
    .stage { perspective: 1100px; height: 292px; display: grid; place-items: center; overflow: hidden; border-radius: 12px; background: radial-gradient(circle at 50% 25%, color-mix(in srgb, var(--sky) 16%, transparent), transparent 65%), var(--surface-2); border: 1px solid var(--line); }
    .scene { position: relative; width: min(410px, 92%); transform-style: preserve-3d; transition: transform .35s cubic-bezier(.22,1,.36,1); padding: 14px 12px 18px; }
    .gantry-rail { position: absolute; inset: -6px 6px auto; height: 5px; border-radius: 4px; background: linear-gradient(90deg, var(--accent), var(--sky), var(--accent)); opacity: .75; transform: translateZ(22px); }
    .quay-floor { position: absolute; inset: auto -14px 0; height: 26px; background: #071320; border-top: 2px solid var(--sky); transform: rotateX(72deg) translateZ(-8px); transform-origin: bottom; border-radius: 4px; }
    .bay-labels { display: grid; grid-template-columns: repeat(3, 1fr); text-align: center; font: 700 10px 'Inter', sans-serif; letter-spacing: .08em; color: var(--sky); padding-top: 5px; }
    .hero-grid-3d { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); grid-template-rows: repeat(3, 62px); gap: 8px 10px; transform-style: preserve-3d; position: relative; z-index: 2; }
    .cube-btn { border: 0; padding: 0; background: transparent; cursor: pointer; transform-style: preserve-3d; text-align: left; }
    .cube-3d { position: relative; display: block; width: 100%; height: 100%; transform-style: preserve-3d; transition: transform .25s ease, filter .25s ease; }
    .cube-btn:hover .cube-3d, .cube-btn:focus-visible .cube-3d { transform: translate3d(-4px, -6px, 22px); filter: drop-shadow(0 12px 16px rgba(0,0,0,.35)); }
    .face { position: absolute; inset: 0; border-radius: 4px; backface-visibility: hidden; }
    .face.front { background: var(--c-tone); background-image: repeating-linear-gradient(90deg, transparent 0 9px, rgba(0,0,0,.14) 9px 11px); border: 1px solid rgba(255,255,255,.22); padding: 6px 9px; display: flex; flex-direction: column; justify-content: space-between; color: #fff; transform: translateZ(12px); overflow: hidden; }
    .face.top { height: 24px; bottom: auto; background: color-mix(in srgb, var(--c-tone) 78%, #fff); transform: rotateX(90deg) translateZ(12px); }
    .face.right { width: 24px; left: auto; background: color-mix(in srgb, var(--c-tone) 70%, #000); transform: rotateY(90deg) translateZ(12px); }
    .c-tag { font: 600 9.5px 'Inter', sans-serif; text-transform: uppercase; letter-spacing: .05em; opacity: .88; }
    .c-lbl { font: 700 12.5px/1.1 'Plus Jakarta Sans', sans-serif; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .c-code { font: 500 9.5px 'Inter', sans-serif; opacity: .8; }
    .slot-ghost { display: grid; place-items: center; width: 100%; height: 100%; border-radius: 6px; border: 1.5px dashed color-mix(in srgb, var(--sky) 42%, var(--line)); color: var(--soft); font: 600 11px 'Inter', sans-serif; background: color-mix(in srgb, var(--bg) 40%, transparent); }
    .sim-slot:hover .slot-ghost { border-color: var(--accent); color: var(--ink); }
    .yard-footer { margin-top: 10px; min-height: 28px; display: flex; align-items: center; }
    .telemetry { display: flex; align-items: center; gap: 8px; font-size: 13px; flex-wrap: wrap; }
    .telemetry.warn { color: #ff8f3d; }
    @media (max-width: 520px) { .stage { height: 256px; } .hero-grid-3d { grid-template-rows: repeat(3, 52px); } .c-code { display: none; } }
  `],
})
export class Yard3dIllustrationComponent {
  private readonly router = inject(Router);
  readonly mode = input<'hero' | 'simulator'>('hero');

  readonly preset = signal<'iso' | 'front' | 'top'>('iso');
  readonly tiltX = signal(0);
  readonly tiltY = signal(0);

  readonly baseRotX = computed(() => (this.preset() === 'iso' ? -12 : this.preset() === 'top' ? -38 : -2));
  readonly baseRotY = computed(() => (this.preset() === 'iso' ? -16 : this.preset() === 'top' ? -6 : 0));

  readonly heroContainers: YardContainer[] = [
    { id: 'mnr', label: 'Container MNR', code: 'PCPU 000501', route: '/projects/container-maintenance-repair', bay: 0, tier: 0, span: 2, tone: '#d95f0e', tag: 'AI + JWT + API' },
    { id: 'exp', label: 'Experience', code: 'PCPU 000401', route: '/experience', bay: 2, tier: 0, tone: '#1e6b99', tag: 'Envecon · Sevysis' },
    { id: 'yard', label: 'Yard 3D Ops', code: 'PCPU 000502', route: '/projects/yard-management', bay: 0, tier: 1, tone: '#0d5480', tag: 'Bay · Row · Tier' },
    { id: 'skills', label: 'Tech Stack', code: 'PCPU 000301', route: '/skills', bay: 1, tier: 1, tone: '#227a75', tag: '.NET · Angular · SQL' },
    { id: 'ach', label: 'Achievements', code: 'PCPU 000601', route: '/achievements', bay: 2, tier: 1, tone: '#b98212', tag: '40% Faster Fixes' },
    { id: 'about', label: 'About Me', code: 'PCPU 000101', route: '/about', bay: 0, tier: 2, tone: '#2f5d8a', tag: 'Mumbai · 2 Yrs' },
    { id: 'contact', label: 'Hire / Contact', code: 'PCPU 000901', route: '/contact', bay: 1, tier: 2, span: 2, tone: '#9e3828', tag: '15 Days Notice' },
  ];

  readonly activeHero = signal<YardContainer | null>(this.heroContainers[0]);

  // Simulator state
  readonly activeRow = signal(1);
  private readonly initialCargo: SimSlot[] = [
    { bay: 1, row: 1, tier: 1, code: 'MSCU 4102', tone: '#d95f0e', cargo: 'Reefer 40ft' },
    { bay: 1, row: 1, tier: 2, code: 'MSCU 4188', tone: '#1e6b99', cargo: 'MNR Inspected' },
    { bay: 2, row: 1, tier: 1, code: 'PCPU 7741', tone: '#227a75', cargo: 'Export Unit' },
    { bay: 3, row: 1, tier: 1, code: 'EVCN 2049', tone: '#b98212', cargo: 'Approved Repair' },
    { bay: 1, row: 2, tier: 1, code: 'DRYU 9012', tone: '#0d5480', cargo: 'Dry Standard' },
    { bay: 2, row: 2, tier: 1, code: 'DRYU 9055', tone: '#2f5d8a', cargo: 'Transit Cargo' },
  ];
  readonly placed = signal<SimSlot[]>(this.initialCargo);
  readonly simStatus = signal<{ type: 'ok' | 'warn'; message: string }>({
    type: 'ok',
    message: 'Click any dashed slot to stack, or click an occupied container to unstack.',
  });

  readonly simSlotsView = computed(() => {
    const row = this.activeRow();
    const list = this.placed();
    const grid: Array<{ key: string; bay: number; tier: number; filled: boolean; code: string; tone: string; cargo: string }> = [];
    for (let tier = 3; tier >= 1; tier--) {
      for (let bay = 1; bay <= 3; bay++) {
        const match = list.find((s) => s.bay === bay && s.row === row && s.tier === tier);
        grid.push({
          key: `b${bay}-r${row}-t${tier}`,
          bay,
          tier,
          filled: !!match,
          code: match?.code ?? '',
          tone: match?.tone ?? '',
          cargo: match?.cargo ?? '',
        });
      }
    }
    return grid;
  });

  readonly occupancyPct = computed(() => Math.round((this.placed().filter((s) => s.row === this.activeRow()).length / 9) * 100));

  setPreset(p: 'iso' | 'front' | 'top'): void {
    this.preset.set(p);
    this.tiltX.set(0);
    this.tiltY.set(0);
  }

  onStageMove(ev: PointerEvent): void {
    if (ev.pointerType === 'touch') return;
    const rect = (ev.currentTarget as HTMLElement).getBoundingClientRect();
    const px = (ev.clientX - rect.left) / rect.width - 0.5;
    const py = (ev.clientY - rect.top) / rect.height - 0.5;
    this.tiltY.set(Math.round(px * 18));
    this.tiltX.set(Math.round(-py * 14));
  }

  resetTilt(): void {
    this.tiltX.set(0);
    this.tiltY.set(0);
  }

  navigate(route: string): void {
    this.router.navigateByUrl(route);
  }

  toggleSlot(bay: number, row: number, tier: number): void {
    const current = this.placed();
    const exists = current.find((s) => s.bay === bay && s.row === row && s.tier === tier);

    if (exists) {
      const hasAbove = current.some((s) => s.bay === bay && s.row === row && s.tier === tier + 1);
      if (hasAbove) {
        this.simStatus.set({
          type: 'warn',
          message: `Blocked: Unstack B${bay}·R${row}·T${tier + 1} before removing Tier ${tier}.`,
        });
        return;
      }
      this.placed.set(current.filter((s) => !(s.bay === bay && s.row === row && s.tier === tier)));
      this.simStatus.set({ type: 'ok', message: `Removed ${exists.code} from B${bay}·R${row}·T${tier}.` });
      return;
    }

    if (tier > 1) {
      const hasBelow = current.some((s) => s.bay === bay && s.row === row && s.tier === tier - 1);
      if (!hasBelow) {
        this.simStatus.set({
          type: 'warn',
          message: `Validation error: B${bay}·R${row}·T${tier} requires support at Tier ${tier - 1}.`,
        });
        return;
      }
    }

    const tones = ['#d95f0e', '#1e6b99', '#227a75', '#0d5480', '#b98212'];
    const labels = ['Import Unit', 'Export Cargo', 'MNR Ready', 'Inspect Hold'];
    const idx = bay * 3 + tier + row;
    const code = `PCPU ${3100 + idx * 17}`;
    this.placed.set([
      ...current,
      { bay, row, tier, code, tone: tones[idx % tones.length], cargo: labels[idx % labels.length] },
    ]);
    this.simStatus.set({ type: 'ok', message: `Validated & stacked ${code} at B${bay}·R${row}·T${tier}.` });
  }

  autoFill(): void {
    const row = this.activeRow();
    const others = this.placed().filter((s) => s.row !== row);
    const full: SimSlot[] = [
      { bay: 1, row, tier: 1, code: 'PCPU 1011', tone: '#d95f0e', cargo: 'Reefer 40ft' },
      { bay: 1, row, tier: 2, code: 'PCPU 1012', tone: '#1e6b99', cargo: 'MNR Inspected' },
      { bay: 1, row, tier: 3, code: 'PCPU 1013', tone: '#227a75', cargo: 'Priority Load' },
      { bay: 2, row, tier: 1, code: 'PCPU 2021', tone: '#0d5480', cargo: 'Dry Standard' },
      { bay: 2, row, tier: 2, code: 'PCPU 2022', tone: '#b98212', cargo: 'Approved Repair' },
      { bay: 3, row, tier: 1, code: 'PCPU 3031', tone: '#2f5d8a', cargo: 'Export Unit' },
    ];
    this.placed.set([...others, ...full]);
    this.simStatus.set({ type: 'ok', message: `Auto-stacked Row ${row} respecting bay, row and tier rules.` });
  }

  clearRow(): void {
    const row = this.activeRow();
    this.placed.set(this.placed().filter((s) => s.row !== row));
    this.simStatus.set({ type: 'ok', message: `Cleared Row ${row}. Click Tier 1 slots to start stacking.` });
  }
}
