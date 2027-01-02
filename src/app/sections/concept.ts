import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  afterNextRender,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FAR_MODS, FAR_MOD_TURN } from '../shared/far-mods';
import { FigureView } from '../scene/figure';
import { Skin } from '../scene/figures';
import { MobView } from '../scene/mob';
import { I18n } from '../i18n/i18n';
import { Clip } from '../shared/clip';
import { Icon } from '../shared/icon';
import { Reveal } from '../shared/reveal';
import { SectionHead } from '../shared/section-head';
import { Setting } from '../shared/setting';
import { Sprite } from '../scene/sprite';

/** A player drawn from a skin, or a mob of the game drawn from its sheet (scripts/mobs.py). */
type Figure = ({ skin: Skin } | { mob: string }) & { flip?: boolean };

/** The hills behind the two views, in blocks: the same ones at every visit. */
function hills(width: number, low: number, high: number, seed: number): string {
  const top = (x: number) =>
    Math.round(
      low +
        (high - low) * (0.5 + 0.3 * Math.sin(x / 7 + seed) + 0.2 * Math.sin(x / 2.9 + seed * 2.3)),
    );
  let path = `M0 24`;
  for (let x = 0; x < width; x++) path += `V${24 - top(x)}H${x + 1}`;
  return path + 'V24Z';
}

@Component({
  selector: 'lh-concept',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    Clip,
    FigureView,
    Icon,
    MobView,
    NgTemplateOutlet,
    RouterLink,
    Reveal,
    SectionHead,
    Setting,
    Sprite,
  ],
  template: `
    @let t = i18n.t().concept;
    <section class="section" id="what">
      <div class="container">
        <div class="head-media">
          <header lhHead [texts]="t" [text]="t.text" lhReveal>
            <p class="note">
              <strong>{{ t.note.mark }}</strong
              >{{ i18n.gap() }}{{ t.note.text }}
            </p>
            <a class="pill ask" routerLink="/" fragment="faq-simulated">
              <span class="mark">?</span> {{ i18n.t().faq.questions.simulated.q }}
              <lh-icon name="arrow-right" />
            </a>
          </header>
          <lh-clip class="screen" clip="distance-is-yours" [lhReveal]="80" />
        </div>

        <ng-template #figure let-f let-size="size">
          @if (f.skin) {
            <lh-figure [skin]="f.skin" [flip]="!!f.flip" [style.--size]="size" />
          } @else {
            <lh-mob [name]="f.mob" [flip]="!!f.flip" [pixel]="2" [style.--size]="size" />
          }
        </ng-template>

        <ng-template #land>
          <svg class="land" viewBox="0 0 120 24" preserveAspectRatio="xMidYMax slice">
            <path [attr.d]="mountains" />
            <path [attr.d]="hills" />
          </svg>
          <div class="near">
            <span class="you">
              <b>{{ t.you }}</b>
              <ng-container *ngTemplateOutlet="figure; context: { $implicit: you, size: 1 }" />
            </span>
            @for (f of near; track $index) {
              <ng-container *ngTemplateOutlet="figure; context: { $implicit: f, size: 1 }" />
            }
          </div>
        </ng-template>

        <!-- The same land twice: the far half is empty without the mod. -->
        <div class="diagram card" lhReveal>
          <div class="views" role="img" [attr.aria-label]="t.diagram">
            <div class="axis">
              <span class="zone z1">{{ t.simulationDistance }}</span>
              <!-- Each far-terrain mod in turn, as in the hero. -->
              @let mod = farMods[current()];
              <span class="zone z2"
                >{{ t.farTerrain }}
                <img [src]="'img/logos/' + mod.logo + '.webp'" alt="" width="18" height="18" />
                {{ mod.name }}</span
              >
            </div>

            <div class="view">
              <ng-container *ngTemplateOutlet="land" />
              <div class="far empty">
                <span>{{ t.empty }}</span>
              </div>
              <p class="name">
                {{ t.without.before }} <strong>{{ t.without.mark }}</strong> {{ t.without.after }}
              </p>
            </div>

            <div class="view with">
              <ng-container *ngTemplateOutlet="land" />
              <div class="far">
                @for (f of far; track $index) {
                  <span class="one" [class.out]="$index >= shown()">
                    <ng-container
                      *ngTemplateOutlet="
                        figure;
                        context: { $implicit: f, size: 0.92 - $index * 0.05 }
                      "
                    />
                  </span>
                }
                <span class="birds" [class.out]="!shown()">
                  @for (bird of [0, 1, 2]; track bird) {
                    <lh-sprite name="bird" [scale]="2" />
                  }
                </span>
              </div>
              <p class="name">
                {{ t.with.before }} <strong>{{ t.with.mark }}</strong> {{ t.with.after }}
              </p>
            </div>
          </div>

          <!-- The mod's own setting, which brings the mobs in one by one. -->
          <lh-setting class="reach" key="mobMaxDistance" />
        </div>
      </div>
    </section>
  `,
  styleUrl: './concept.scss',
})
export class Concept {
  protected readonly i18n = inject(I18n);
  protected readonly farMods = FAR_MODS;
  protected readonly current = signal(0);

  protected readonly mountains = hills(120, 5, 13, 1.4);
  protected readonly hills = hills(120, 1, 6, 4.1);

  protected readonly you: Figure = { skin: 'steve' };
  protected readonly near: Figure[] = [{ mob: 'sheep' }, { mob: 'cow', flip: true }];
  protected readonly far: Figure[] = [
    { mob: 'villager-farmer' },
    { mob: 'golem' },
    { skin: 3 },
    { mob: 'chicken' },
    { mob: 'villager-librarian' },
    { mob: 'creeper', flip: true },
    { skin: 4, flip: true },
    { mob: 'horse-white', flip: true },
    { mob: 'villager-cleric' },
    { mob: 'skeleton' },
  ];

  private readonly reach = viewChild(Setting);
  /** How many of the far ones the setting lets show, nearest first. */
  protected readonly shown = computed(() =>
    Math.round((this.reach()?.at() ?? 1) * this.far.length),
  );

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      // One after the other only where motion is welcome; else the first stays.
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const timer = setInterval(() => {
        if (!document.hidden) this.current.set((this.current() + 1) % FAR_MODS.length);
      }, FAR_MOD_TURN);
      destroyRef.onDestroy(() => clearInterval(timer));
    });
  }
}
