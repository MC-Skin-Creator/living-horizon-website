import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { GUIDES, PLATFORMS } from './page-list';

/** The links to every mod's page and every platform's, under those pages. */
@Component({
  selector: 'lh-page-links',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <nav class="container">
      <p>
        @for (p of platforms; track p.slug) {
          <a [routerLink]="['/download', p.slug]">{{ p.name }}</a>
        }
      </p>
      <p>
        @for (g of guides; track g.slug) {
          <a [routerLink]="['/', g.slug]">{{ g.name }}</a>
        }
      </p>
    </nav>
  `,
  styles: `
    nav {
      padding-bottom: 48px;
      text-align: center;
    }
    p {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 8px 20px;
      margin: 8px 0 0;
    }
    a {
      color: var(--muted);
    }
  `,
})
export class PageLinks {
  protected readonly platforms = Object.entries(PLATFORMS).map(([slug, p]) => ({
    slug,
    name: p.name,
  }));
  protected readonly guides = Object.entries(GUIDES).map(([slug, name]) => ({ slug, name }));
}
