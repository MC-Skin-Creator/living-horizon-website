import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  inject,
  booleanAttribute,
  input,
  linkedSignal,
  viewChild,
} from '@angular/core';
import { SETTINGS, SettingKey, SliderSpec, fill } from '../config/settings';
import { I18n } from '../i18n/i18n';

/** How long a slider takes to show its range, the first time it is seen. */
const SWEEP = 1800;

/** The tooltips, numbered: a control names its own. */
let count = 0;

/** The setting whose tooltip is open: one at a time, as in the game. */
let open: Setting | null = null;

/**
 * A setting of the mod or the game, drawn as in the game's menu: a slider to drag or a button
 * to click, with its tooltip. Moving it changes nothing but what it shows, and `reach`.
 */
@Component({
  selector: 'lh-setting',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet],
  template: `
    @let s = spec();
    <ng-template #words>
      @let l = label();
      <span class="text" [attr.aria-hidden]="s.kind === 'slider' && !still() ? true : null"
        >{{ l.name }}{{ l.gap }}<b>{{ l.value }}</b></span
      >
    </ng-template>

    @if (still()) {
      <span class="widget slider" [style.--at]="at()">
        <span class="knob"></span>
        <ng-container [ngTemplateOutlet]="words" />
      </span>
    } @else {
      @if (s.kind === 'slider') {
        <span class="widget slider" [style.--at]="at()">
          <span class="knob"></span>
          <ng-container [ngTemplateOutlet]="words" />
          <input
            type="range"
            [min]="s.min"
            [max]="end()"
            [value]="value()"
            (input)="drag($event)"
            [attr.aria-label]="text().name"
            [attr.aria-valuetext]="valueText()"
            [attr.aria-describedby]="id"
          />
        </span>
      } @else {
        <button class="widget" type="button" (click)="next()" [attr.aria-describedby]="id">
          <ng-container [ngTemplateOutlet]="words" />
        </button>
      }
      <!-- Over the whole page: the cards cut off what leaves them. -->
      <span #tip class="tip" popover="manual" role="tooltip" [id]="id">{{ text().tooltip }}</span>
    }
  `,
  styleUrl: './setting.scss',
  host: {
    '(pointerenter)': "$event.pointerType === 'mouse' && show()",
    '(pointerleave)': "$event.pointerType === 'mouse' && hide()",
    '(pointerdown)': "show($event.pointerType !== 'mouse')",
    '(focusin)': 'focused()',
    '(focusout)': 'hide()',
    '(keydown.escape)': 'hide()',
  },
})
export class Setting {
  readonly key = input.required<SettingKey>();
  /** Only shows its value: neither moved nor explained. */
  readonly still = input(false, { transform: booleanAttribute });

  protected readonly id = `setting-${++count}`;
  private readonly i18n = inject(I18n);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly tip = viewChild<ElementRef<HTMLElement>>('tip');

  protected readonly spec = computed(() => SETTINGS[this.key()]);
  protected readonly text = computed(() => this.i18n.t().settings.items[this.key()]);

  /** A slider's number, or the place of a button's value in its list. */
  readonly value = linkedSignal(() => this.start());
  /** A slider's last place: no limit comes after its last number. */
  protected readonly end = computed(() => {
    const spec = this.spec() as SliderSpec;
    return spec.max + (spec.unlimited ? 1 : 0);
  });
  /** How far along its slider the value is, from 0 to 1. */
  readonly at = computed(() => {
    const spec = this.spec();
    if (spec.kind !== 'slider') return 0;
    return (this.value() - spec.min) / (this.end() - spec.min);
  });

  protected readonly valueText = computed(() => {
    const spec = this.spec();
    const text = this.text();
    const value = this.value();
    if (spec.kind === 'button') return '';
    if (spec.kind === 'cycle') return text.values?.[spec.values[value]] ?? '';
    if (value > spec.max && text.last) return text.last;
    if (value === spec.min && text.first) return text.first;
    return spec.unit ? fill(this.i18n.t().settings[spec.unit], value) : String(value);
  });
  /** The name with its colon, the space after it, and the value. */
  protected readonly label = computed(() => {
    const { name } = this.text();
    if (this.spec().kind === 'button') return { name, gap: '', value: '' };
    const colon = this.i18n.t().settings.label.split('%s')[1];
    const end = colon.trimEnd();
    return { name: name + end, gap: colon.slice(end.length), value: this.valueText() };
  });

  /** The slider shows its range once; a visitor's hand on it ends that. */
  private touched = false;

  constructor() {
    const destroyRef = inject(DestroyRef);
    destroyRef.onDestroy(() => this.hide());
    afterNextRender(() => {
      const spec = this.spec();
      if (this.still() || spec.kind !== 'slider') return;
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      this.value.set(spec.min);
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          observer.disconnect();
          this.sweep(spec.min, this.start());
        },
        { rootMargin: '0px 0px -12% 0px' },
      );
      observer.observe(this.host);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }

  private start(): number {
    const spec = this.spec();
    if (spec.kind === 'slider') return spec.start ?? spec.max + 1;
    return spec.kind === 'cycle' ? spec.values.indexOf(spec.start) : 0;
  }

  protected drag(event: Event) {
    this.touched = true;
    this.value.set(Number((event.target as HTMLInputElement).value));
  }

  protected next() {
    const spec = this.spec();
    if (spec.kind === 'cycle') this.value.set((this.value() + 1) % spec.values.length);
  }

  private sweep(from: number, to: number) {
    let start = 0;
    const step = (now: number) => {
      if (this.touched) return;
      start ||= now;
      const t = Math.min(1, (now - start) / SWEEP);
      const eased = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
      this.value.set(Math.round(from + (to - from) * eased));
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /** The keyboard's focus shows the tooltip; a click's already has. */
  protected focused() {
    if (this.host.querySelector(':focus-visible')) this.show();
  }

  /** Below the setting, as the game does, or above where a finger would hide it. */
  protected show(above = false) {
    const tip = this.tip()?.nativeElement;
    if (!tip?.showPopover || open === this) return;
    open?.hide();
    open = this;
    tip.showPopover();
    const box = this.host.getBoundingClientRect();
    const { offsetWidth: width, offsetHeight: height } = tip;
    const over = box.top - height - 10;
    const under = box.bottom + 10;
    const fits = under + height < innerHeight - 8;
    tip.style.top = `${Math.max(8, (above && over > 8) || !fits ? over : under)}px`;
    tip.style.left = `${Math.max(8, Math.min(box.left + (box.width - width) / 2, innerWidth - width - 8))}px`;
    document.addEventListener('scroll', this.away, { passive: true, capture: true });
    document.addEventListener('pointerdown', this.away, { capture: true });
  }

  protected hide() {
    if (open !== this) return;
    open = null;
    this.tip()?.nativeElement.hidePopover();
    document.removeEventListener('scroll', this.away, { capture: true });
    document.removeEventListener('pointerdown', this.away, { capture: true });
  }

  /** The page moved, or a press elsewhere: a finger leaves no other sign. */
  private readonly away = (event: Event) => {
    if (event.type === 'pointerdown' && this.host.contains(event.target as Node)) return;
    this.hide();
  };
}
