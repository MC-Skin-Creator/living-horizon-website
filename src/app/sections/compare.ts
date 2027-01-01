import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { SITE } from '../config/site';
import { I18n } from '../i18n/i18n';
import { BeforeAfter } from './before-after';
import { Reveal } from '../shared/reveal';

@Component({
  selector: 'lh-compare',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BeforeAfter, Reveal],
  template: `
    @let t = i18n.t().compare;
    <section class="section" id="compare">
      <div class="glow" aria-hidden="true"></div>
      <div class="container">
        <!-- The pictures and what each one shows say it all: only a title. -->
        <header class="section-head center" lhReveal>
          <h2>{{ t.title }}</h2>
        </header>

        <div class="tabs" role="tablist" [attr.aria-label]="t.tabs" lhReveal>
          @for (id of shots; track id) {
            <button
              type="button"
              role="tab"
              [attr.aria-selected]="active() === id"
              [class.on]="active() === id"
              (click)="active.set(id)"
            >
              {{ t.shots[id].title }}
            </button>
          }
        </div>

        <div class="stage" lhReveal>
          <lh-before-after [shot]="active()" [description]="t.shots[active()].text" />
        </div>

        <p class="scene-text" lhReveal>{{ t.shots[active()].text }}</p>
      </div>
    </section>
  `,
  styleUrl: './compare.scss',
})
export class Compare {
  protected readonly i18n = inject(I18n);
  protected readonly shots = SITE.screenshots;
  protected readonly active = signal(SITE.screenshots[0]);
}
