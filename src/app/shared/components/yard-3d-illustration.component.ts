import { Component, computed, inject, input, signal } from '@angular/core';
import { Router } from '@angular/router';

export interface YardContainer {
  id: string;
  label: string;
  code: string;
  route: string;
  bay: number;
  tier: number;
  span?: number;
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

interface CargoPreset {
  cargo: string;
  tone: string;
}

const CARGO_PRESETS: CargoPreset[] = [
  { cargo: 'Reefer 40ft', tone: '#d95f0e' },
  { cargo: 'MNR Inspected', tone: '#1e6b99' },
  { cargo: 'Export Unit', tone: '#227a75' },
  { cargo: 'Approved Repair', tone: '#b98212' },
];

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
          <button type="button" class="view-btn" [class.active]="preset() === 'iso'" (click)="setPreset('iso')">3D Orbit</button>
          <button type="button" class="view-btn" [class.active]="preset() === 'front'" (click)="setPreset('front')">Elevation</button>
          <button type="button" class="view-btn" [class.active]="preset() === 'top'" (click)="setPreset('top')">Top Bay</button>
        </div>
      </div>

      @if (mode() === 'simulator') {
        <div class="sim-bar">
          <div class="row-switch" role="group" aria-label="Yard rows">
            @for (r of rowIndices(); track r) {
              <button type="button" class="view-btn" [class.active]="activeRow() === r" (click)="activeRow.set(r); selectedSlot.set(null)">
                Row {{ r }}
              </button>
            }
            @if (rowsCount() < 4) {
              <button type="button" class="view-btn add-btn" (click)="addRow()">+ Row</button>
            }
          </div>

          <div class="sim-actions">
            <button type="button" class="view-btn add-btn" [disabled]="baysCount() >= 6" (click)="addBay()">+ Bay ({{ baysCount() }}/6)</button>
            <button type="button" class="view-btn add-btn" [disabled]="tiersCount() >= 5" (click)="addTier()">+ Tier ({{ tiersCount() }}/5)</button>
            <button type="button" class="view-btn" (click)="autoFill()">Auto-stack</button>
            <button type="button" class="view-btn" (click)="clearRow()">Clear row</button>
          </div>
        </div>

        <div class="cargo-bar">
          <span class="cargo-lbl">Next container:</span>
          @for (cp of cargoPresets; track cp.cargo) {
            <button type="button" class="view-btn" [class.active]="activeCargo().cargo === cp.cargo" (click)="activeCargo.set(cp)">
              <span class="swatch" [style.background]="cp.tone" aria-hidden="true"></span>{{ cp.cargo }}
            </button>
          }
        </div>
      }

      <div class="stage"
           [class.tall]="mode() === 'simulator' && tiersCount() > 3"
           [class.dragging]="draggingOrbit()"
           (pointerdown)="onOrbitDown($event)"
           (pointermove)="onOrbitMove($event)"
           (pointerup)="onOrbitUp()"
           (pointercancel)="onOrbitUp()"
           (pointerleave)="onOrbitLeave()">
        <span class="drag-hint" aria-hidden="true">Drag to rotate 3D</span>
        <div class="scene"
             [class.wide-scene]="mode() === 'simulator' && baysCount() > 3"
             [style.transform]="'rotateX(' + (dragX() + baseRotX()) + 'deg) rotateY(' + (dragY() + baseRotY()) + 'deg)'">
          <div class="quay-floor" aria-hidden="true">
            <div class="bay-labels" [style.grid-template-columns]="'repeat(' + gridCols() + ', 1fr)'">
              @for (b of bayIndices(); track b) {
                <span>BAY 0{{ b }}</span>
              }
            </div>
          </div>

          <div class="gantry-rail" aria-hidden="true"></div>

          @if (mode() === 'hero') {
            <div class="hero-grid-3d">
              @for (c of heroContainers; track c.code) {
                <button type="button"
                        class="cube-btn"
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
            <div class="hero-grid-3d sim-grid"
                 [style.grid-template-columns]="'repeat(' + baysCount() + ', minmax(0, 1fr))'"
                 [style.grid-template-rows]="'repeat(' + tiersCount() + ', 54px)'">
              @for (slot of simSlotsView(); track slot.key) {
                <button type="button"
                        class="cube-btn sim-slot"
                        [class.selected-slot]="isSelected(slot.bay, activeRow(), slot.tier)"
                        [class.drop-over]="dropKey() === slot.key"
                        [style.grid-column]="slot.bay"
                        [style.grid-row]="tiersCount() + 1 - slot.tier"
                        [style.--c-tone]="slot.filled ? slot.tone : 'transparent'"
                        [draggable]="slot.filled"
                        (dragstart)="onDragStart($event, slot.bay, activeRow(), slot.tier)"
                        (dragover)="onDragOver($event, slot.key)"
                        (dragleave)="dropKey.set(null)"
                        (drop)="onDrop($event, slot.bay, activeRow(), slot.tier)"
                        (click)="onSlotClick(slot.bay, activeRow(), slot.tier)"
                        [attr.aria-label]="'Bay ' + slot.bay + ' Row ' + activeRow() + ' Tier ' + slot.tier + (slot.filled ? ' occupied ' + slot.code : ' empty')">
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
            <div class="telemetry muted">Drag 3D yard to rotate · Click any container to navigate</div>
          }
        } @else {
          <div class="sim-foot">
            <div class="telemetry" [class.warn]="simStatus().type === 'warn'">
              <span class="badge-pill">{{ occupancyPct() }}% Full</span>
              <span>{{ simStatus().message }}</span>
            </div>
            @if (selectedSlot(); as sel) {
              <div class="sel-actions">
                <span class="small muted">Selected: <strong>{{ sel.code }}</strong> (B{{ sel.bay }}·R{{ sel.row }}·T{{ sel.tier }})</span>
                <button type="button" class="view-btn warn-btn" (click)="unstackSelected()">Unstack</button>
                <button type="button" class="view-btn" (click)="selectedSlot.set(null)">Cancel</button>
              </div>
            }
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .yard-shell { border-radius: 16px; border: 1px solid var(--line); background: color-mix(in srgb, var(--surface) 88%, transparent); backdrop-filter: blur(12px); padding: 14px; box-shadow: var(--shadow); }
    .yard-toolbar, .sim-bar, .cargo-bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 10px; }
    .cargo-bar { justify-content: flex-start; }
    .cargo-lbl { font-size: 12px; font-weight: 600; color: var(--soft); }
    .yard-title { display: inline-flex; align-items: center; gap: 8px; font: 600 13px 'Plus Jakarta Sans', sans-serif; }
    .yard-views, .row-switch, .sim-actions { display: flex; gap: 6px; flex-wrap: wrap; }
    .view-btn { display: inline-flex; align-items: center; gap: 5px; border: 1px solid var(--line); background: var(--bg); color: var(--soft); border-radius: 7px; padding: 4px 10px; font: 600 12px 'Inter', sans-serif; cursor: pointer; transition: .18s ease; }
    .view-btn:hover:not(:disabled), .view-btn.active { border-color: var(--accent); color: var(--ink); background: color-mix(in srgb, var(--accent) 16%, var(--bg)); }
    .view-btn:disabled { opacity: .45; cursor: not-allowed; }
    .add-btn { border-color: color-mix(in srgb, var(--sky) 45%, var(--line)); color: var(--sky); }
    .warn-btn { border-color: #e5484d; color: #ff6b6f; }
    .swatch { width: 9px; height: 9px; border-radius: 3px; }
    .stage { position: relative; perspective: 1100px; height: 292px; display: grid; place-items: center; overflow: hidden; border-radius: 12px; background: radial-gradient(circle at 50% 25%, color-mix(in srgb, var(--sky) 16%, transparent), transparent 65%), var(--surface-2); border: 1px solid var(--line); cursor: grab; touch-action: none; }
    .stage.tall { height: 368px; }
    .stage.dragging { cursor: grabbing; }
    .drag-hint { position: absolute; right: 10px; top: 8px; font: 600 11px 'Inter', sans-serif; color: var(--soft); opacity: .75; pointer-events: none; z-index: 4; }
    .scene { position: relative; width: min(420px, 92%); transform-style: preserve-3d; transition: transform .25s cubic-bezier(.22,1,.36,1); padding: 14px 12px 18px; }
    .scene.wide-scene { width: min(680px, 94%); }
    .stage.dragging .scene { transition: none; }
    .gantry-rail { position: absolute; inset: -6px 6px auto; height: 5px; border-radius: 4px; background: linear-gradient(90deg, var(--accent), var(--sky), var(--accent)); opacity: .75; transform: translateZ(22px); }
    .quay-floor { position: absolute; inset: auto -14px 0; height: 26px; background: #05070b; border-top: 2px solid var(--sky); transform: rotateX(72deg) translateZ(-8px); transform-origin: bottom; border-radius: 4px; }
    .bay-labels { display: grid; text-align: center; font: 700 10px 'Inter', sans-serif; letter-spacing: .08em; color: var(--sky); padding-top: 5px; }
    .hero-grid-3d { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); grid-template-rows: repeat(3, 62px); gap: 8px 10px; transform-style: preserve-3d; position: relative; z-index: 2; }
    .slot-ghost { display: grid; place-items: center; width: 100%; height: 100%; border-radius: 6px; border: 1.5px dashed color-mix(in srgb, var(--sky) 42%, var(--line)); color: var(--soft); font: 600 11px 'Inter', sans-serif; background: color-mix(in srgb, var(--bg) 40%, transparent); transition: .18s ease; }
    .sim-slot:hover .slot-ghost, .sim-slot.drop-over .slot-ghost { border-color: var(--accent); color: var(--ink); background: color-mix(in srgb, var(--accent) 14%, transparent); }
    .yard-footer { margin-top: 10px; min-height: 28px; display: flex; align-items: center; }
    .sim-foot { width: 100%; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; }
    .telemetry, .sel-actions { display: flex; align-items: center; gap: 8px; font-size: 13px; flex-wrap: wrap; }
    .telemetry.warn { color: #ff8f3d; }
    @media (max-width: 520px) { .stage { height: 256px; } .c-code { display: none; } }
  `],
})
export class Yard3dIllustrationComponent {
  private readonly router = inject(Router);
  readonly mode = input<'hero' | 'simulator'>('hero');

  readonly preset = signal<'iso' | 'front' | 'top'>('iso');
  readonly dragX = signal(0);
  readonly dragY = signal(0);
  readonly draggingOrbit = signal(false);
  private orbitStart: { x: number; y: number; rx: number; ry: number } | null = null;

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

  // Expandable simulator state
  readonly baysCount = signal(3);
  readonly tiersCount = signal(3);
  readonly rowsCount = signal(2);
  readonly activeRow = signal(1);
  readonly cargoPresets = CARGO_PRESETS;
  readonly activeCargo = signal<CargoPreset>(CARGO_PRESETS[0]);
  readonly selectedSlot = signal<SimSlot | null>(null);
  readonly dropKey = signal<string | null>(null);
  private draggedSlot: { bay: number; row: number; tier: number } | null = null;
  private nextSerial = 3201;

  readonly bayIndices = computed(() => Array.from({ length: this.mode() === 'hero' ? 3 : this.baysCount() }, (_, i) => i + 1));
  readonly rowIndices = computed(() => Array.from({ length: this.rowsCount() }, (_, i) => i + 1));
  readonly gridCols = computed(() => (this.mode() === 'hero' ? 3 : this.baysCount()));

  readonly placed = signal<SimSlot[]>([
    { bay: 1, row: 1, tier: 1, code: 'MSCU 4102', tone: '#d95f0e', cargo: 'Reefer 40ft' },
    { bay: 1, row: 1, tier: 2, code: 'MSCU 4188', tone: '#1e6b99', cargo: 'MNR Inspected' },
    { bay: 2, row: 1, tier: 1, code: 'PCPU 7741', tone: '#227a75', cargo: 'Export Unit' },
    { bay: 3, row: 1, tier: 1, code: 'EVCN 2049', tone: '#b98212', cargo: 'Approved Repair' },
    { bay: 1, row: 2, tier: 1, code: 'DRYU 9012', tone: '#0d5480', cargo: 'Dry Standard' },
    { bay: 2, row: 2, tier: 1, code: 'DRYU 9055', tone: '#2f5d8a', cargo: 'Transit Cargo' },
  ]);

  readonly simStatus = signal<{ type: 'ok' | 'warn'; message: string }>({
    type: 'ok',
    message: 'Click dashed slots to stack, drag containers to relocate, or add Bays/Rows/Tiers.',
  });

  readonly simSlotsView = computed(() => {
    const row = this.activeRow();
    const bays = this.baysCount();
    const tiers = this.tiersCount();
    const list = this.placed();
    const grid: Array<{ key: string; bay: number; tier: number; filled: boolean; code: string; tone: string; cargo: string }> = [];
    for (let tier = tiers; tier >= 1; tier--) {
      for (let bay = 1; bay <= bays; bay++) {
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

  readonly occupancyPct = computed(() => {
    const total = this.baysCount() * this.tiersCount();
    const count = this.placed().filter((s) => s.row === this.activeRow() && s.bay <= this.baysCount() && s.tier <= this.tiersCount()).length;
    return total ? Math.round((count / total) * 100) : 0;
  });

  setPreset(p: 'iso' | 'front' | 'top'): void {
    this.preset.set(p);
    this.dragX.set(0);
    this.dragY.set(0);
  }

  onOrbitDown(ev: PointerEvent): void {
    if ((ev.target as HTMLElement).closest('button')) return;
    this.draggingOrbit.set(true);
    this.orbitStart = { x: ev.clientX, y: ev.clientY, rx: this.dragX(), ry: this.dragY() };
  }

  onOrbitMove(ev: PointerEvent): void {
    if (this.orbitStart) {
      const dx = ev.clientX - this.orbitStart.x;
      const dy = ev.clientY - this.orbitStart.y;
      this.dragY.set(Math.max(-45, Math.min(45, Math.round(this.orbitStart.ry + dx * 0.25))));
      this.dragX.set(Math.max(-35, Math.min(35, Math.round(this.orbitStart.rx - dy * 0.25))));
      return;
    }
    if (ev.pointerType === 'touch') return;
    const rect = (ev.currentTarget as HTMLElement).getBoundingClientRect();
    const px = (ev.clientX - rect.left) / rect.width - 0.5;
    const py = (ev.clientY - rect.top) / rect.height - 0.5;
    this.dragY.set(Math.round(px * 14));
    this.dragX.set(Math.round(-py * 10));
  }

  onOrbitUp(): void {
    this.draggingOrbit.set(false);
    this.orbitStart = null;
  }

  onOrbitLeave(): void {
    if (!this.orbitStart) {
      this.dragX.set(0);
      this.dragY.set(0);
    }
    this.onOrbitUp();
  }

  navigate(route: string): void {
    this.router.navigateByUrl(route);
  }

  addBay(): void {
    if (this.baysCount() >= 6) return;
    this.baysCount.update((n) => n + 1);
    this.simStatus.set({ type: 'ok', message: `Expanded yard to ${this.baysCount()} bays.` });
  }

  addTier(): void {
    if (this.tiersCount() >= 5) return;
    this.tiersCount.update((n) => n + 1);
    this.simStatus.set({ type: 'ok', message: `Expanded stack height to ${this.tiersCount()} tiers.` });
  }

  addRow(): void {
    if (this.rowsCount() >= 4) return;
    const next = this.rowsCount() + 1;
    this.rowsCount.set(next);
    this.activeRow.set(next);
    this.selectedSlot.set(null);
    this.simStatus.set({ type: 'ok', message: `Added Row ${next} to the yard.` });
  }

  isSelected(bay: number, row: number, tier: number): boolean {
    const s = this.selectedSlot();
    return !!s && s.bay === bay && s.row === row && s.tier === tier;
  }

  onDragStart(ev: DragEvent, bay: number, row: number, tier: number): void {
    this.draggedSlot = { bay, row, tier };
    ev.dataTransfer?.setData('text/plain', `${bay}-${row}-${tier}`);
  }

  onDragOver(ev: DragEvent, key: string): void {
    if (!this.draggedSlot) return;
    ev.preventDefault();
    this.dropKey.set(key);
  }

  onDrop(ev: DragEvent, bay: number, row: number, tier: number): void {
    ev.preventDefault();
    this.dropKey.set(null);
    if (!this.draggedSlot) return;
    const src = this.draggedSlot;
    this.draggedSlot = null;
    this.moveSlot(src.bay, src.row, src.tier, bay, row, tier);
  }

  onSlotClick(bay: number, row: number, tier: number): void {
    const current = this.placed();
    const existing = current.find((s) => s.bay === bay && s.row === row && s.tier === tier);
    const sel = this.selectedSlot();

    if (existing) {
      this.selectedSlot.set(this.isSelected(bay, row, tier) ? null : existing);
      this.simStatus.set({
        type: 'ok',
        message: `Selected ${existing.code} (${existing.cargo}). Click an empty slot to move it, or click Unstack.`,
      });
      return;
    }

    if (sel) {
      this.moveSlot(sel.bay, sel.row, sel.tier, bay, row, tier);
      return;
    }

    this.placeAt(bay, row, tier);
  }

  placeAt(bay: number, row: number, tier: number): void {
    const current = this.placed();
    if (tier > 1 && !current.some((s) => s.bay === bay && s.row === row && s.tier === tier - 1)) {
      this.simStatus.set({
        type: 'warn',
        message: `Validation error: B${bay}·R${row}·T${tier} requires support at Tier ${tier - 1}.`,
      });
      return;
    }
    const preset = this.activeCargo();
    const code = `PCPU ${this.nextSerial++}`;
    this.placed.set([...current, { bay, row, tier, code, tone: preset.tone, cargo: preset.cargo }]);
    this.simStatus.set({ type: 'ok', message: `Validated & stacked ${code} (${preset.cargo}) at B${bay}·R${row}·T${tier}.` });
  }

  moveSlot(fromBay: number, fromRow: number, fromTier: number, toBay: number, toRow: number, toTier: number): void {
    if (fromBay === toBay && fromRow === toRow && fromTier === toTier) return;
    const current = this.placed();
    const src = current.find((s) => s.bay === fromBay && s.row === fromRow && s.tier === fromTier);
    if (!src) return;

    if (current.some((s) => s.bay === fromBay && s.row === fromRow && s.tier === fromTier + 1)) {
      this.simStatus.set({ type: 'warn', message: `Blocked: Unstack B${fromBay}·R${fromRow}·T${fromTier + 1} before moving Tier ${fromTier}.` });
      return;
    }
    if (current.some((s) => s.bay === toBay && s.row === toRow && s.tier === toTier)) {
      this.simStatus.set({ type: 'warn', message: `Blocked: Target B${toBay}·R${toRow}·T${toTier} is already occupied.` });
      return;
    }
    if (toTier > 1 && !current.some((s) => s.bay === toBay && s.row === toRow && s.tier === toTier - 1)) {
      this.simStatus.set({ type: 'warn', message: `Validation error: Target B${toBay}·R${toRow}·T${toTier} requires support at Tier ${toTier - 1}.` });
      return;
    }

    const updated = current.map((s) =>
      s.bay === fromBay && s.row === fromRow && s.tier === fromTier ? { ...s, bay: toBay, row: toRow, tier: toTier } : s,
    );
    this.placed.set(updated);
    this.selectedSlot.set(null);
    this.simStatus.set({ type: 'ok', message: `Moved ${src.code} to B${toBay}·R${toRow}·T${toTier}.` });
  }

  unstackSelected(): void {
    const sel = this.selectedSlot();
    if (!sel) return;
    this.toggleSlot(sel.bay, sel.row, sel.tier);
    this.selectedSlot.set(null);
  }

  toggleSlot(bay: number, row: number, tier: number): void {
    const current = this.placed();
    const exists = current.find((s) => s.bay === bay && s.row === row && s.tier === tier);

    if (exists) {
      if (current.some((s) => s.bay === bay && s.row === row && s.tier === tier + 1)) {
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

    this.placeAt(bay, row, tier);
  }

  autoFill(): void {
    const row = this.activeRow();
    const bays = this.baysCount();
    const tiers = this.tiersCount();
    const others = this.placed().filter((s) => s.row !== row);
    const full: SimSlot[] = [];
    for (let b = 1; b <= bays; b++) {
      const stackHeight = Math.max(1, tiers - ((b - 1) % 2));
      for (let t = 1; t <= stackHeight; t++) {
        const p = CARGO_PRESETS[(b + t) % CARGO_PRESETS.length];
        full.push({ bay: b, row, tier: t, code: `PCPU ${b}0${row}${t}`, tone: p.tone, cargo: p.cargo });
      }
    }
    this.placed.set([...others, ...full]);
    this.selectedSlot.set(null);
    this.simStatus.set({ type: 'ok', message: `Auto-stacked Row ${row} across ${bays} bays × ${tiers} tiers.` });
  }

  clearRow(): void {
    const row = this.activeRow();
    this.placed.set(this.placed().filter((s) => s.row !== row));
    this.selectedSlot.set(null);
    this.simStatus.set({ type: 'ok', message: `Cleared Row ${row}. Click Tier 1 slots to start stacking.` });
  }
}
