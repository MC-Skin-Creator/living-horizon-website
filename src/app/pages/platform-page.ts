import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { SITE } from '../config/site';
import { I18n } from '../i18n/i18n';
import { Icon } from '../shared/icon';
import { SectionHead } from '../shared/section-head';
import { PageLinks } from './page-links';
import { PLATFORMS, PlatformSlug, listedMeta } from './page-list';
import { pageMeta } from './page-meta';

/** A platform's download page, which search engines can list, unlike the short link to it. */
@Component({
  selector: 'lh-platform-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon, PageLinks, RouterLink, SectionHead],
  template: `
    @let t = i18n.t();
    <section class="section">
      <div class="container">
        <header
          lhHead
          [texts]="head()"
          [text]="t.guides.platform.text(platform.name)"
          [page]="true"
          [center]="true"
        ></header>
        <div class="actions">
          <a class="btn primary" [href]="url" target="_blank" rel="noopener">
            <lh-icon name="download" /> {{ platform.name }}
          </a>
          <a class="btn" routerLink="/download">{{ t.common.download }}</a>
        </div>
      </div>
    </section>
    <lh-page-links />
  `,
  styles: `
    .actions {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 12px;
    }
  `,
})
export class PlatformPage {
  protected readonly i18n = inject(I18n);
  private readonly slug = inject(ActivatedRoute).snapshot.data['platform'] as PlatformSlug;
  protected readonly platform = PLATFORMS[this.slug];
  protected readonly url = SITE.links[this.platform.link];
  protected readonly head = computed(() => ({
    eyebrow: this.i18n.t().common.download,
    title: 'Living Horizon',
    accent: this.platform.name,
  }));

  constructor() {
    pageMeta((t) => listedMeta(t, `download/${this.slug}`));
  }
}
