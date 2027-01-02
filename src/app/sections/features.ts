import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18n } from '../i18n/i18n';
import { MobView } from '../scene/mob';
import { Clip, ClipId } from '../shared/clip';
import { ClipReel } from '../shared/clip-reel';
import { Icon, IconName } from '../shared/icon';
import { Reveal } from '../shared/reveal';
import { SectionHead } from '../shared/section-head';
import { RichText } from '../shared/rich-text';
import { Servers } from './servers';

type Stage = 'mobs' | 'players' | 'offline' | 'birds' | 'light';

/** The texts are in the dictionaries, under `features.items.<stage>`. */
interface Feature {
  stage: Stage;
  icon: IconName;
  /** Where it works is shown in the sun colour: the feature needs nothing at all. */
  everywhere?: boolean;
  /** Across the whole row, what it looks like beside its text. */
  wide?: boolean;
  /** What it looks like in the game: one clip, or several in a reel; none, a drawing. */
  clips: ClipId[];
}

@Component({
  selector: 'lh-features',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Clip, ClipReel, MobView, Icon, Reveal, RichText, Servers, SectionHead],
  template: `
    @let t = i18n.t().features;
    <section class="section" id="features">
      <div class="container">
        <header lhHead [texts]="t" [text]="t.text" lhReveal></header>

        <ul class="stats" lhReveal>
          @for (st of t.stats; track $index) {
            <li>
              <strong>{{ st.value }}</strong>
              <span>{{ st.label }}</span>
            </li>
          }
        </ul>

        <div class="grid">
          @for (f of features; track f.stage; let i = $index) {
            @let item = t.items[f.stage];
            <article
              class="card feature"
              [class.wide]="f.wide"
              [class.drawn]="!f.clips.length"
              [lhReveal]="i % 2 ? 0 : 80"
            >
              @if (f.clips.length > 1) {
                <lh-clip-reel [clips]="f.clips" />
              } @else if (f.clips.length) {
                <lh-clip [clip]="f.clips[0]" />
              } @else {
                <div class="swap" aria-hidden="true">
                  <figure>
                    <lh-mob name="horse-chestnut" [pixel]="4" />
                    <figcaption>{{ t.near }}</figcaption>
                  </figure>
                  <lh-icon name="arrow-right" />
                  <figure>
                    <lh-mob name="horse-chestnut-small" [pixel]="4" [fade]="0.4" />
                    <figcaption>{{ t.far }}</figcaption>
                  </figure>
                </div>
              }

              <div class="body">
                <h3 [id]="'feature-' + f.stage"><lh-icon [name]="f.icon" /> {{ item.title }}</h3>
                <lh-rich class="lines" [blocks]="item.lines" />
                <p class="where" [class.everywhere]="f.everywhere">
                  <lh-icon [name]="f.everywhere ? 'sparkles' : 'users'" /> {{ item.where }}
                </p>
              </div>
            </article>
          }
        </div>
      </div>

      <!-- Part of the features: multiplayer. -->
      <lh-servers />
    </section>
  `,
  styleUrl: './features.scss',
})
export class Features {
  protected readonly i18n = inject(I18n);

  protected readonly features: Feature[] = [
    {
      stage: 'mobs',
      icon: 'eye',
      everywhere: true,
      wide: true,
      clips: [
        'distance-comes-alive',
        'village-1500-blocks',
        'pillager-patrol',
        'wild-horses-spyglass',
        'nether-ghasts',
        'nether-piglins',
        'endermen-islands',
      ],
    },
    { stage: 'players', icon: 'users', clips: ['distant-players'] },
    { stage: 'offline', icon: 'calendar', everywhere: true, clips: ['offline-players'] },
    { stage: 'birds', icon: 'feather', everywhere: true, wide: true, clips: ['birds'] },
    { stage: 'light', icon: 'gauge', everywhere: true, wide: true, clips: [] },
  ];
}
