import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Messages } from '../i18n/en';
import { I18n } from '../i18n/i18n';
import { Icon } from '../shared/icon';
import { SectionHead } from '../shared/section-head';
import { pageMeta } from './page-meta';

/** The mods a guide is about: each has a page of its own, for those who search by its name. */
export type Guide = keyof Messages['guides']['mods'];

@Component({
  selector: 'lh-guide-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon, RouterLink, SectionHead],
  template: `
    @let t = i18n.t();
    <section class="section">
      <div class="container">
        <header
          lhHead
          [texts]="texts()"
          [text]="texts().text"
          [page]="true"
          [center]="true"
        ></header>
        <div class="card">
          <ul>
            @for (line of texts().lines; track $index) {
              <li>{{ line }}</li>
            }
          </ul>
        </div>
        <div class="actions">
          <a class="btn primary" routerLink="/download">
            <lh-icon name="download" /> {{ t.common.download }}
          </a>
          <a class="btn" routerLink="/mods">{{ t.pages.mods.title }}</a>
        </div>
      </div>
    </section>
  `,
  styles: `
    .card {
      max-width: 720px;
      margin: 0 auto;
      padding: 24px 28px;
    }
    ul {
      margin: 0;
      padding-left: 1.2em;
      display: grid;
      gap: 10px;
    }
    .actions {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 12px;
      margin-top: 28px;
    }
  `,
})
export class GuidePage {
  protected readonly i18n = inject(I18n);
  private readonly guide = inject(ActivatedRoute).snapshot.data['guide'] as Guide;
  protected readonly texts = computed(() => this.i18n.t().guides.mods[this.guide]);

  constructor() {
    pageMeta(this.guide);
  }
}
