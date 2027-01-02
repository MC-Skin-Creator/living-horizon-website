import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  afterNextRender,
  effect,
  inject,
  input,
  signal,
  untracked,
} from '@angular/core';
import { Screenshot } from '../config/site';
import { I18n } from '../i18n/i18n';
import { Setting } from '../shared/setting';

/**
 * The same view without and with the mod, split by a handle: the two screenshots of `shot`.
 */
@Component({
  selector: 'lh-before-after',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Setting],
  template: `
    @let t = i18n.t().compare;
    <div class="frame" [style.--pos.%]="pos()">
      <div class="layer before">
        <img
          [src]="'img/compare/' + shot() + '-before.webp'"
          [alt]="t.shotWithout(description())"
          loading="lazy"
        />
        <!-- Inside its picture: the other one covers it as the handle moves over it. -->
        <span class="badge left">{{ t.badgeWithout }}</span>
      </div>
      <div class="layer after">
        <img
          [src]="'img/compare/' + shot() + '-after.webp'"
          [alt]="t.shotWith(description())"
          loading="lazy"
        />
        <span class="badge right">{{ t.badgeWith }}</span>
      </div>

      <div class="handle" aria-hidden="true"><span class="knob">‹ ›</span></div>

      <input
        type="range"
        min="0"
        max="100"
        step="0.5"
        [value]="pos()"
        (input)="onInput($event)"
        (pointerdown)="touched = true"
        [attr.aria-label]="t.slider"
      />
    </div>
    <!-- What the game was set to, the same on both sides. Never the render distance of the
         chunks: the mod has nothing to do with it. -->
    <lh-setting class="distance" key="simulationDistance" still />
  `,
  styleUrl: './before-after.scss',
})
export class BeforeAfter {
  readonly shot = input.required<Screenshot>();
  readonly description = input('');

  protected readonly i18n = inject(I18n);

  protected readonly pos = signal(50);
  protected touched = false;
  /** Once seen, every new view (a tab change) sweeps the handle again. */
  private seen = false;
  /** The current sweep; a new one stops the one before it. */
  private run = 0;

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    afterNextRender(() => {
      // When first seen: sweep the handle to show it can be moved.
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          observer.disconnect();
          this.seen = true;
          this.sweep();
        },
        { threshold: 0.6 },
      );
      observer.observe(el);
    });
    effect(() => {
      this.shot();
      untracked(() => {
        if (this.seen) this.sweep();
      });
    });
  }

  protected onInput(event: Event) {
    this.touched = true;
    this.pos.set(Number((event.target as HTMLInputElement).value));
  }

  private sweep() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const run = ++this.run;
    this.touched = false;
    this.pos.set(50);
    const keys = [50, 22, 78, 50];
    const duration = 2600;
    let start = 0;
    const step = (now: number) => {
      if (this.touched || run !== this.run) return;
      start ||= now;
      const t = Math.min(1, (now - start) / duration);
      const seg = Math.min(keys.length - 2, Math.floor(t * (keys.length - 1)));
      const local = t * (keys.length - 1) - seg;
      const eased = local < 0.5 ? 2 * local * local : 1 - (-2 * local + 2) ** 2 / 2;
      this.pos.set(keys[seg] + (keys[seg + 1] - keys[seg]) * eased);
      if (t < 1) requestAnimationFrame(step);
    };
    setTimeout(() => requestAnimationFrame(step), 400);
  }
}
