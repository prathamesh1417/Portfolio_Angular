import { Directive, ElementRef, HostListener, OnDestroy, OnInit, inject } from '@angular/core';

/**
 * Adds pointer-tracked 3D tilt and cursor spotlight CSS variables (`--mx`, `--my`, `--rx`, `--ry`, `--spot`).
 * Respects `prefers-reduced-motion` and skips fine tilt on touch-only pointers.
 */
@Directive({ selector: '[appTiltCard]', standalone: true })
export class TiltCardDirective implements OnInit, OnDestroy {
  private readonly el = inject(ElementRef<HTMLElement>);
  private rafId: number | null = null;
  private reducedMotion = false;

  ngOnInit(): void {
    const node = this.el.nativeElement;
    node.classList.add('tilt-card');
    if (typeof window !== 'undefined' && window.matchMedia) {
      this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
  }

  @HostListener('pointermove', ['$event'])
  onPointerMove(ev: PointerEvent): void {
    if (this.reducedMotion || ev.pointerType === 'touch') return;
    const node = this.el.nativeElement;
    const rect = node.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const px = Math.max(0, Math.min(1, (ev.clientX - rect.left) / rect.width));
    const py = Math.max(0, Math.min(1, (ev.clientY - rect.top) / rect.height));
    const rx = (0.5 - py) * 7;
    const ry = (px - 0.5) * 8;

    if (this.rafId !== null) cancelAnimationFrame(this.rafId);
    this.rafId = requestAnimationFrame(() => {
      node.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
      node.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
      node.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
      node.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
      node.style.setProperty('--spot', '1');
    });
  }

  @HostListener('pointerleave')
  onPointerLeave(): void {
    if (this.rafId !== null) cancelAnimationFrame(this.rafId);
    const node = this.el.nativeElement;
    node.style.setProperty('--rx', '0deg');
    node.style.setProperty('--ry', '0deg');
    node.style.setProperty('--spot', '0');
  }

  ngOnDestroy(): void {
    if (this.rafId !== null) cancelAnimationFrame(this.rafId);
  }
}
