import { Component, computed, input, signal } from '@angular/core';

export type ArchitecturePreset = 'logistics' | 'mnr' | 'yard' | 'erp';

interface ArchNode {
  id: string;
  layer: string;
  title: string;
  subtitle: string;
  tech: string[];
  metric?: string;
  detail: string;
}

interface ArchScenario {
  id: ArchitecturePreset;
  label: string;
  title: string;
  summary: string;
  flowSteps: string[];
  nodes: ArchNode[];
}

const SCENARIOS: Record<ArchitecturePreset, ArchScenario> = {
  logistics: {
    id: 'logistics',
    label: 'Enterprise Logistics Stack',
    title: 'Cross-Layer .NET + Angular + Docker Architecture',
    summary: 'End-to-end production architecture powering container MNR and yard management at Envecon Software.',
    flowSteps: ['client', 'gateway', 'api', 'integration', 'database'],
    nodes: [
      {
        id: 'client',
        layer: '01 · Client UI',
        title: 'Angular & Flutter',
        subtitle: 'Web portal + Mobile inspector',
        tech: ['Angular', 'TypeScript', 'Flutter', 'Dart', '2D/3D Views'],
        detail: 'Built reactive Angular modules for container workflows and storage layout views, paired with Flutter for depot inspection capture.',
      },
      {
        id: 'gateway',
        layer: '02 · Security',
        title: 'JWT & RBAC Gate',
        subtitle: 'Token auth & role checks',
        tech: ['JWT', 'Role-Based Auth', 'RESTful APIs'],
        detail: 'Implemented JWT-based authentication and role-based authorization so inspectors, estimators and approvers only access allowed actions.',
      },
      {
        id: 'api',
        layer: '03 · Microservices',
        title: 'ASP.NET Core APIs',
        subtitle: '2 Docker microservices',
        tech: ['C#', '.NET Core', 'ASP.NET Core Web API', 'Docker'],
        metric: '15% fewer API errors',
        detail: 'Developed and maintained 2 ASP.NET Core microservices containerized with Docker, reducing API error rates by 15% via structured exception handling and logging.',
      },
      {
        id: 'integration',
        layer: '04 · Domain Engine',
        title: 'AI & Yard Validation',
        subtitle: 'Damage metadata + Bay/Row/Tier',
        tech: ['External AI API', 'Placement Rules', 'Cross-layer Trace'],
        metric: '40% faster issue resolution',
        detail: 'Integrated external AI damage detection into MNR estimates and implemented bay, row and tier validation for yard cargo placement.',
      },
      {
        id: 'database',
        layer: '05 · Data Layer',
        title: 'SQL Server & MySQL',
        subtitle: '5,000+ daily transactions',
        tech: ['SQL Server', 'MySQL', 'Stored Procedures', 'Indexing'],
        metric: '30% faster SQL execution',
        detail: 'Optimized SQL Server queries using indexing, join rewrites and stored procedures, cutting execution time by 30% on 5,000+ daily transactions.',
      },
    ],
  },
  mnr: {
    id: 'mnr',
    label: 'Container MNR Flow',
    title: 'Inspection -> AI Damage Estimation -> Approval Pipeline',
    summary: 'Streamlined data handling improved processing speed by 25% across web, mobile, AI and dual databases.',
    flowSteps: ['client', 'gateway', 'api', 'integration', 'database'],
    nodes: [
      {
        id: 'client',
        layer: '01 · Capture',
        title: 'Flutter + Angular UI',
        subtitle: 'Depot inspection & estimates',
        tech: ['Flutter', 'Angular', 'Image Upload'],
        detail: 'Inspectors capture container damage photos on Flutter; depot managers review estimates and approvals in Angular.',
      },
      {
        id: 'gateway',
        layer: '02 · Auth',
        title: 'JWT Role Guard',
        subtitle: 'Inspector vs Approver rights',
        tech: ['JWT', 'RBAC'],
        detail: 'Enforces role-based authorization across inspection submission, damage estimation, repair and final approval.',
      },
      {
        id: 'api',
        layer: '03 · MNR Service',
        title: 'ASP.NET Core Web API',
        subtitle: 'Workflow & estimate engine',
        tech: ['C#', 'ASP.NET Core Web API', 'RESTful APIs'],
        metric: '25% faster data processing',
        detail: 'Streamlined estimate data handling across the MNR application, improving overall data processing speed by 25%.',
      },
      {
        id: 'integration',
        layer: '04 · AI Damage API',
        title: 'External AI Detection',
        subtitle: 'Image -> Damage metadata',
        tech: ['External API Integration', 'Metadata Mapping'],
        detail: 'Submits container inspection images to an external AI damage-detection API and maps returned damage metadata into structured estimate records.',
      },
      {
        id: 'database',
        layer: '05 · Persistence',
        title: 'SQL Server + MySQL',
        subtitle: 'Estimates & audit records',
        tech: ['SQL Server', 'MySQL', 'SQL'],
        detail: 'Stores inspection history, mapped damage items, repair status and approval logs reliably across SQL Server and MySQL.',
      },
    ],
  },
  yard: {
    id: 'yard',
    label: 'Yard Management',
    title: 'Storage Configuration & Bay/Row/Tier Validation',
    summary: 'Back-end .NET services powering accurate cargo positioning and 2D/3D yard layout visibility.',
    flowSteps: ['client', 'api', 'integration', 'database'],
    nodes: [
      {
        id: 'client',
        layer: '01 · Visualization',
        title: '2D / 3D Yard View',
        subtitle: 'Interactive storage layout',
        tech: ['2D/3D Visualization', 'Angular'],
        detail: 'Integrated 2D/3D storage layout visualization so yard operators can read container slots and cargo positions at a glance.',
      },
      {
        id: 'api',
        layer: '02 · Back-End',
        title: '.NET Yard Services',
        subtitle: 'Storage points & positions',
        tech: ['.NET', 'RESTful APIs', 'API Integration'],
        detail: 'Programmed .NET back-end services managing yard storage configuration, storage-point definitions and cargo-position updates.',
      },
      {
        id: 'integration',
        layer: '03 · Rules Engine',
        title: 'Bay · Row · Tier Check',
        subtitle: '3-level placement rules',
        tech: ['Validation Logic', 'Slot Addressing'],
        detail: 'Validates every cargo placement request across bay, row and tier coordinates before committing a move.',
      },
      {
        id: 'database',
        layer: '04 · Storage',
        title: 'Yard Database',
        subtitle: 'Real-time slot state',
        tech: ['SQL Server', 'Database Integration'],
        detail: 'Persists yard geometry, storage-point capacities and live cargo positions.',
      },
    ],
  },
  erp: {
    id: 'erp',
    label: 'Healthcare & School ERP',
    title: 'Validated Angular Reactive Forms -> EF Core -> SQL Server',
    summary: 'Full-stack CRUD architecture built during the Sevysis Software internship and Fortune Cloud capstone.',
    flowSteps: ['client', 'api', 'integration', 'database'],
    nodes: [
      {
        id: 'client',
        layer: '01 · Front-End',
        title: 'Angular Reactive Forms',
        subtitle: 'Client-side validation',
        tech: ['Angular', 'TypeScript', 'Reactive Forms'],
        detail: 'Engineered Angular components and reactive forms with strict input validation wired directly to ERP endpoints.',
      },
      {
        id: 'api',
        layer: '02 · REST Layer',
        title: 'ASP.NET Core CRUD API',
        subtitle: 'Postman-verified endpoints',
        tech: ['ASP.NET Core Web API', 'Postman', 'REST'],
        detail: 'Created and tested RESTful CRUD APIs for healthcare and school ERP records using ASP.NET Core Web API and Postman.',
      },
      {
        id: 'integration',
        layer: '03 · ORM',
        title: 'EF Core & LINQ',
        subtitle: 'Typed query layer',
        tech: ['Entity Framework Core', 'LINQ', 'C#'],
        detail: 'Mapped domain entities and relational queries cleanly using Entity Framework Core and LINQ.',
      },
      {
        id: 'database',
        layer: '04 · Database',
        title: 'SQL Server',
        subtitle: 'Relational ERP records',
        tech: ['SQL Server', 'SQL'],
        detail: 'Backed healthcare and school ERP workflows with normalized SQL Server tables.',
      },
    ],
  },
};

@Component({
  selector: 'app-architecture-diagram',
  standalone: true,
  template: `
    <div class="arch-shell">
      <div class="arch-head">
        <div>
          <span class="arch-eyebrow">Interactive System Diagram</span>
          <h3>{{ scenario().title }}</h3>
          <p class="muted small">{{ scenario().summary }}</p>
        </div>
        <div class="arch-controls">
          @if (showSelector()) {
            <div class="preset-tabs" role="tablist" aria-label="Architecture presets">
              @for (p of presets; track p.id) {
                <button type="button" role="tab" class="tab-btn"
                        [attr.aria-selected]="activePreset() === p.id"
                        [class.active]="activePreset() === p.id"
                        (click)="selectPreset(p.id)">{{ p.label }}</button>
              }
            </div>
          }
          <button type="button" class="btn btn-sm trace-btn" (click)="traceFlow()">
            {{ tracing() ? 'Tracing flow...' : 'Trace data flow' }}
          </button>
        </div>
      </div>

      <div class="diagram-canvas">
        <svg class="flow-lines" viewBox="0 0 1000 110" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="archGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#4fb3e8" />
              <stop offset="50%" stop-color="#ff7a1a" />
              <stop offset="100%" stop-color="#4fb3e8" />
            </linearGradient>
          </defs>
          <path class="wire" d="M 80 55 C 220 20, 320 90, 500 55 C 680 20, 780 90, 920 55" />
          <path class="wire-pulse" d="M 80 55 C 220 20, 320 90, 500 55 C 680 20, 780 90, 920 55" />
        </svg>

        <div class="nodes-row" [style.--cols]="scenario().nodes.length">
          @for (node of scenario().nodes; track node.id; let i = $index) {
            <button type="button"
                    class="arch-node"
                    [class.selected]="selectedId() === node.id"
                    [class.traced]="tracedIndex() === i"
                    (click)="selectedId.set(node.id)">
              <span class="node-layer">{{ node.layer }}</span>
              <strong class="node-title">{{ node.title }}</strong>
              <span class="node-sub">{{ node.subtitle }}</span>
              @if (node.metric) {
                <span class="node-metric">{{ node.metric }}</span>
              }
            </button>
          }
        </div>
      </div>

      @if (selectedNode(); as n) {
        <div class="inspector" aria-live="polite">
          <div class="inspector-main">
            <div class="inspector-top">
              <span class="badge-pill">{{ n.layer }}</span>
              <strong>{{ n.title }}</strong>
              @if (n.metric) { <span class="metric-tag">{{ n.metric }}</span> }
            </div>
            <p>{{ n.detail }}</p>
          </div>
          <div class="chips">
            @for (t of n.tech; track t) { <span class="chip">{{ t }}</span> }
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .arch-shell { border-radius: 16px; border: 1px solid var(--line); background: linear-gradient(145deg, color-mix(in srgb, var(--surface) 95%, transparent), color-mix(in srgb, var(--surface-2) 60%, var(--bg))); padding: clamp(16px, 2.6vw, 26px); box-shadow: var(--shadow); }
    .arch-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-start; gap: 14px 20px; margin-bottom: 18px; }
    .arch-eyebrow { display: inline-block; font: 700 12px 'Inter', sans-serif; text-transform: uppercase; letter-spacing: .08em; color: var(--sky); margin-bottom: 4px; }
    .arch-head h3 { margin: 0 0 4px; font-size: clamp(18px, 2.2vw, 22px); }
    .arch-head p { margin: 0; }
    .arch-controls { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
    .preset-tabs { display: flex; flex-wrap: wrap; gap: 6px; }
    .tab-btn { border: 1px solid var(--line); background: var(--bg); color: var(--soft); border-radius: 8px; padding: 6px 11px; font: 600 12.5px 'Inter', sans-serif; cursor: pointer; transition: .18s ease; }
    .tab-btn:hover, .tab-btn.active { border-color: var(--accent); color: var(--ink); background: color-mix(in srgb, var(--accent) 16%, var(--bg)); }
    .trace-btn { border-color: var(--sky); color: var(--sky); }
    .trace-btn:hover { background: color-mix(in srgb, var(--sky) 14%, transparent); border-color: var(--sky); color: var(--ink); }
    .diagram-canvas { position: relative; padding: 14px 0; }
    .flow-lines { position: absolute; inset: 50% 4% auto; height: 48px; width: 92%; transform: translateY(-50%); pointer-events: none; z-index: 0; }
    .wire { fill: none; stroke: var(--line); stroke-width: 2.5; stroke-dasharray: 6 6; }
    .wire-pulse { fill: none; stroke: url(#archGrad); stroke-width: 3; stroke-dasharray: 28 160; stroke-linecap: round; animation: packetFlow 3.4s linear infinite; }
    @keyframes packetFlow { from { stroke-dashoffset: 188; } to { stroke-dashoffset: 0; } }
    .nodes-row { position: relative; z-index: 1; display: grid; grid-template-columns: repeat(var(--cols, 5), minmax(0, 1fr)); gap: 12px; }
    .arch-node { display: flex; flex-direction: column; align-items: flex-start; gap: 5px; text-align: left; padding: 14px; border-radius: 12px; border: 1px solid var(--line); background: color-mix(in srgb, var(--bg) 88%, var(--surface)); color: var(--ink); cursor: pointer; transition: transform .2s ease, border-color .2s ease, box-shadow .2s ease; }
    .arch-node:hover { transform: translateY(-4px); border-color: var(--sky); box-shadow: var(--shadow); }
    .arch-node.selected { border-color: var(--accent); background: color-mix(in srgb, var(--accent) 10%, var(--surface)); box-shadow: 0 0 0 1px var(--accent), var(--shadow); }
    .arch-node.traced { border-color: var(--sky); transform: translateY(-6px); box-shadow: 0 0 18px color-mix(in srgb, var(--sky) 35%, transparent); }
    .node-layer { font: 700 11px 'Inter', sans-serif; color: var(--sky); text-transform: uppercase; letter-spacing: .04em; }
    .node-title { font: 700 15px/1.2 'Plus Jakarta Sans', sans-serif; }
    .node-sub { font-size: 12.5px; color: var(--soft); }
    .node-metric { margin-top: 4px; font: 700 11.5px 'Inter', sans-serif; color: var(--accent-text); padding: 2px 8px; border-radius: 999px; background: color-mix(in srgb, var(--accent) 14%, transparent); }
    .inspector { margin-top: 14px; padding: 14px 16px; border-radius: 12px; border: 1px solid var(--line); background: var(--bg); display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 14px 24px; }
    .inspector-main { flex: 1 1 360px; }
    .inspector-main p { margin: 6px 0 0; color: var(--soft); font-size: 14.5px; }
    .inspector-top { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
    .metric-tag { padding: 2px 9px; border-radius: 999px; background: color-mix(in srgb, var(--accent) 16%, transparent); color: var(--accent-text); font: 700 11.5px 'Inter', sans-serif; }
    @media (max-width: 960px) { .nodes-row { grid-template-columns: repeat(2, minmax(0, 1fr)); } .flow-lines { display: none; } }
    @media (max-width: 560px) { .nodes-row { grid-template-columns: 1fr; } }
  `],
})
export class ArchitectureDiagramComponent {
  readonly preset = input<ArchitecturePreset>('logistics');
  readonly showSelector = input(true);

  private readonly overridePreset = signal<ArchitecturePreset | null>(null);
  readonly activePreset = computed(() => this.overridePreset() ?? this.preset());
  readonly scenario = computed(() => SCENARIOS[this.activePreset()]);

  readonly selectedId = signal<string>('api');
  readonly selectedNode = computed(
    () => this.scenario().nodes.find((n) => n.id === this.selectedId()) ?? this.scenario().nodes[0],
  );

  readonly tracing = signal(false);
  readonly tracedIndex = signal(-1);
  private traceTimer: ReturnType<typeof setInterval> | null = null;

  readonly presets = Object.values(SCENARIOS).map((s) => ({ id: s.id, label: s.label }));

  selectPreset(id: ArchitecturePreset): void {
    this.overridePreset.set(id);
    this.selectedId.set(SCENARIOS[id].nodes[0].id);
    this.stopTrace();
  }

  traceFlow(): void {
    if (this.tracing()) {
      this.stopTrace();
      return;
    }
    this.tracing.set(true);
    let idx = 0;
    const nodes = this.scenario().nodes;
    this.tracedIndex.set(0);
    this.selectedId.set(nodes[0].id);

    this.traceTimer = setInterval(() => {
      idx++;
      if (idx >= nodes.length) {
        this.stopTrace();
        return;
      }
      this.tracedIndex.set(idx);
      this.selectedId.set(nodes[idx].id);
    }, 850);
  }

  private stopTrace(): void {
    if (this.traceTimer) {
      clearInterval(this.traceTimer);
      this.traceTimer = null;
    }
    this.tracing.set(false);
    this.tracedIndex.set(-1);
  }
}
