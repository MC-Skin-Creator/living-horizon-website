import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE } from '../config/site';
import { Block, LinkKey, Segment } from '../i18n/rich';
import { SettingsRow } from './settings-row';

/**
 * Paragraphs and lists made of pieces (`src/app/i18n/rich.ts`): text, bold text, code, a link
 * of `LINKS`, or settings of the mod to move. The FAQ's answers and the features' details.
 */
@Component({
  selector: 'lh-rich',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet, RouterLink, SettingsRow],
  template: `
    <ng-template #rich let-parts>
      @for (p of asSegments(parts); track $index) {
        @if (isText(p)) {
          <!-- In a container: no space is added around the text, it carries its own. -->
          <ng-container>{{ p }}</ng-container>
        } @else if ('strong' in p) {
          <strong>{{ p.strong }}</strong>
        } @else if ('settings' in p) {
          <lh-settings [keys]="p.settings" />
        } @else if ('code' in p) {
          <code>{{ p.code }}</code>
        } @else if (isAnchor(p.link)) {
          <a routerLink="/" [fragment]="site.links[p.link].slice(1)">{{ p.text }}</a>
        } @else {
          <a [href]="site.links[p.link]" target="_blank" rel="noopener">{{ p.text }}</a>
        }
      }
    </ng-template>

    @for (block of blocks(); track $index) {
      @if (listOf(block); as items) {
        <ul>
          @for (li of items; track $index) {
            <li>
              <ng-container *ngTemplateOutlet="rich; context: { $implicit: li }" />
            </li>
          }
        </ul>
      } @else {
        <p>
          <ng-container *ngTemplateOutlet="rich; context: { $implicit: block }" />
        </p>
      }
    }
  `,
  styles: `
    :host {
      display: grid;
      gap: 10px;
      color: var(--muted);
    }

    p,
    ul {
      margin: 0;
    }

    ul {
      padding-left: 1.2em;
      display: grid;
      gap: 6px;
    }

    strong {
      color: var(--text);
    }

    code {
      font-size: 0.88em;
      padding: 1px 5px;
      border-radius: 5px;
      background: var(--surface-2);
      color: var(--text);
      overflow-wrap: anywhere;
    }

    a {
      color: var(--sun);
    }
  `,
})
export class RichText {
  protected readonly site = SITE;
  readonly blocks = input.required<Block[]>();

  /** The template outlet's context is untyped. */
  protected asSegments(parts: unknown): Segment[] {
    return parts as Segment[];
  }

  protected isText(p: Segment): p is string {
    return typeof p === 'string';
  }

  protected isAnchor(link: LinkKey): boolean {
    return SITE.links[link].startsWith('#');
  }

  protected listOf(block: Block): Segment[][] | null {
    return Array.isArray(block) ? null : block.list;
  }
}
