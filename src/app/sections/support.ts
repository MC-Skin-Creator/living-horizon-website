import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { DONATIONS, SITE } from '../config/site';
import { ProjectData } from '../data/project-data';
import { I18n } from '../i18n/i18n';
import { Icon } from '../shared/icon';
import { compatibilityReport } from '../shared/report';
import { Reveal } from '../shared/reveal';
import { SectionHead } from '../shared/section-head';

/** The support page: where to donate, then the other ways to help the project. */
@Component({
  selector: 'lh-support',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon, Reveal, SectionHead],
  template: `
    @let t = i18n.t().support;
    <section class="section page-top" id="support">
      <div class="container">
        <header lhHead [texts]="t" [text]="t.text" [page]="true" lhReveal></header>

        @if (donations.length) {
          <div class="card donate" lhReveal>
            <span class="icon"><lh-icon name="heart" /></span>
            <div class="copy">
              <h2>{{ t.donate.title }}</h2>
              <p>{{ t.donate.text }}</p>
            </div>
            <div class="buttons">
              @for (d of donations; track d.name) {
                <a [class]="'btn ' + d.tone" [href]="d.url" target="_blank" rel="noopener">
                  @if (d.logo) {
                    <img [src]="'img/logos/' + d.logo" alt="" width="18" height="18" />
                  } @else {
                    <lh-icon name="heart" />
                  }
                  {{ d.name }}
                </a>
              }
            </div>
          </div>
        }

        <h2 class="others" lhReveal>{{ t.others }}</h2>
        <div class="ways">
          <article class="card way" lhReveal>
            <span class="icon"><lh-icon name="star" /></span>
            <h3>{{ t.star.title }}</h3>
            <p>{{ t.star.text }}</p>
            <a class="btn small" [href]="site.links.github" target="_blank" rel="noopener">
              <lh-icon name="github" /> {{ t.star.link }}
            </a>
          </article>

          <article class="card way" [lhReveal]="80">
            <span class="icon"><lh-icon name="flask" /></span>
            <h3>{{ t.test.title }}</h3>
            <p>{{ t.test.text }}</p>
            <a class="btn small" [href]="reportUrl()" target="_blank" rel="noopener">
              <lh-icon name="bug" /> {{ t.test.link }}
            </a>
          </article>

          <article class="card way" [lhReveal]="160">
            <span class="icon"><lh-icon name="globe" /></span>
            <h3>{{ t.contribute.title }}</h3>
            <p>{{ t.contribute.text }}</p>
            <a class="btn small" [href]="site.links.contributing" target="_blank" rel="noopener">
              <lh-icon name="github" /> {{ t.contribute.link }}
            </a>
          </article>

          <article class="card way" [lhReveal]="240">
            <span class="icon"><lh-icon name="discord" /></span>
            <h3>{{ t.share.title }}</h3>
            <p>{{ t.share.text }}</p>
            <a class="btn discord small" [href]="site.links.discord" target="_blank" rel="noopener">
              <lh-icon name="discord" /> {{ t.share.link }}
            </a>
          </article>
        </div>

        <p class="thanks" lhReveal>{{ t.thanks }}</p>
      </div>
    </section>
  `,
  styleUrl: './support.scss',
})
export class Support {
  protected readonly site = SITE;
  protected readonly donations = DONATIONS;
  protected readonly data = inject(ProjectData);
  protected readonly i18n = inject(I18n);
  protected readonly reportUrl = computed(() => compatibilityReport(this.data.version()));
}
