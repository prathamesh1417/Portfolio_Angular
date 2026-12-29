import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ArchitectureDiagramComponent } from './architecture-diagram.component';
import { StackCube3dComponent } from './stack-cube-3d.component';
import { Yard3dIllustrationComponent } from './yard-3d-illustration.component';

describe('Interactive 3D & Diagram Components', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Yard3dIllustrationComponent, ArchitectureDiagramComponent, StackCube3dComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('Yard3dIllustrationComponent validates Bay/Row/Tier stacking rules in simulator mode', () => {
    const fixture = TestBed.createComponent(Yard3dIllustrationComponent);
    fixture.componentRef.setInput('mode', 'simulator');
    fixture.detectChanges();

    const comp = fixture.componentInstance;
    // Bay 3, Row 1, Tier 1 is occupied in initialCargo; Tier 2 is empty; Tier 3 cannot be placed without Tier 2.
    comp.toggleSlot(3, 1, 3);
    expect(comp.simStatus().type).toBe('warn');

    // Placing Tier 2 on top of Tier 1 in Bay 3, Row 1 succeeds.
    comp.toggleSlot(3, 1, 2);
    expect(comp.simStatus().type).toBe('ok');

    // Removing Tier 1 while Tier 2 is above it is blocked.
    comp.toggleSlot(3, 1, 1);
    expect(comp.simStatus().type).toBe('warn');
  });

  it('ArchitectureDiagramComponent switches presets and updates selected node', () => {
    const fixture = TestBed.createComponent(ArchitectureDiagramComponent);
    fixture.detectChanges();

    const comp = fixture.componentInstance;
    comp.selectPreset('mnr');
    fixture.detectChanges();

    expect(comp.activePreset()).toBe('mnr');
    expect(comp.scenario().title).toContain('Inspection');
    comp.selectedId.set('integration');
    expect(comp.selectedNode().title).toContain('AI');
  });

  it('StackCube3dComponent toggles exploded state and layer selection', () => {
    const fixture = TestBed.createComponent(StackCube3dComponent);
    fixture.detectChanges();

    const comp = fixture.componentInstance;
    expect(comp.exploded()).toBeTrue();
    comp.exploded.set(false);
    expect(comp.exploded()).toBeFalse();

    comp.selectedId.set('data');
    expect(comp.selected().title).toContain('SQL Server');
  });
});
