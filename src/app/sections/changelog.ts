import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE } from '../config/site';
import { ChangeGroup, ChangelogVersion, Inline, Release } from '../data/models';
import { ProjectData } from '../data/project-data';
import { Messages } from '../i18n/en';
import { I18n } from '../i18n/i18n';
import { DayPipe } from '../shared/format';
import { Icon } from '../shared/icon';
import { JarPicker } from '../shared/jar-picker';
import { Reveal } from '../shared/reveal';
import { SectionHead } from '../shared/section-head';

/** Versions shown on the home page; the changelog page shows them all. */
const HOME_VERSIONS = 1;
/** Entries shown for an older version before "show more". */
const PREVIEW_ENTRIES = 3;
/** Entries of the latest version shown on the home page before "show more". */
const HOME_ENTRIES = 6;

@Component({
  selector: 'lh-changelog',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon, JarPicker, Reveal, DayPipe, NgTemplateOutlet, RouterLink, SectionHead],
  template: `
    <ng-template #inline let-parts>
      @for (p of asInline(parts); track $index) {
        @switch (p.kind) {
          @case ('strong') {
            <strong>{{ p.text }}</strong>
          }
          @case ('em') {
            <em>{{ p.text }}</em>
          }
          @case ('code') {
            <code>{{ p.text }}</code>
          }
          @default {
            <!-- In a container: no space is added around the text, it carries its own. -->
            <ng-container>{{ p.text }}</ng-container>
          }
        }
      }
    </ng-template>

    @let t = i18n.t().changelog;
    <section class="section" id="changelog" [class.page-top]="page()">
      <div class="container">
        <header lhHead [texts]="t" [page]="page()" lhReveal>
          <p>{{ data.changelogLang() === i18n.lang() ? t.text : t.textEnglish }}</p>
        </header>

        @if (versions().length) {
          <ol class="timeline">
            @for (v of versions(); track v.version; let first = $first) {
              @let release = releaseOf(v.version);
              @let picking = picked().has(v.version);
              <li class="card version" [class.latest]="first" lhReveal>
                <div class="meta">
                  <span class="num">v{{ v.version }}</span>
                  @if (first) {
                    <span class="new-tag">{{ t.latest }}</span>
                  }
                  @if (v.date) {
                    <time [attr.datetime]="v.date"
                      ><lh-icon name="calendar" /> {{ v.date | day }}</time
                    >
                  }
                  @if (release?.jars?.length) {
                    <button
                      type="button"
                      class="btn get"
                      [class.primary]="first && !picking"
                      [class.small]="!first"
                      [attr.aria-expanded]="picking"
                      [attr.aria-controls]="picking ? 'files-' + v.version : null"
                      (click)="togglePicker(v.version)"
                    >
                      <lh-icon name="download" /> {{ i18n.t().nav.download(v.version) }}
                    </button>
                  }
                  @if (release; as r) {
                    <a class="rel" [href]="r.url" target="_blank" rel="noopener"
                      >{{ t.release }} <lh-icon name="external"
                    /></a>
                  }
                </div>
                <div class="groups">
                  @if (picking && release; as r) {
                    <lh-jar-picker
                      class="files"
                      [id]="'files-' + v.version"
                      [jars]="r.jars"
                      [page]="r.url"
                    />
                  }
                  @if (v.summary.length) {
                    <p class="summary">
                      <ng-container *ngTemplateOutlet="inline; context: { $implicit: v.summary }" />
                    </p>
                  }
                  @for (g of v.groups; track g.side + g.title) {
                    @if (visible(v, g.entries.length, $index); as limit) {
                      @if (g.side && g.side !== v.groups[$index - 1]?.side) {
                        <h3 class="side" [class.first]="$first">{{ t.sides[g.side] }}</h3>
                      }
                      <div class="group">
                        <span class="kind" [class]="g.kind">{{ kindName(t, g) }}</span>
                        <ul>
                          @for (e of g.entries.slice(0, limit); track $index) {
                            <li>
                              @if (e.subject.length) {
                                <span class="subject"
                                  ><ng-container
                                    *ngTemplateOutlet="
                                      inline;
                                      context: { $implicit: e.subject }
                                    " /></span
                                >:
                              }
                              <ng-container
                                *ngTemplateOutlet="inline; context: { $implicit: e.body }"
                              />
                              @if (e.refs.length) {
                                <!-- prettier-ignore -->
                                <span class="refs">&nbsp;(@for (n of e.refs; track n; let last = $last) {<a class="ref" [href]="site.links.issues + '/' + n" target="_blank" rel="noopener">#{{ n }}</a>@if (!last) {, }})</span>
                              }
                            </li>
                          }
                        </ul>
                      </div>
                    }
                  }
                  @if (hidden(v); as more) {
                    <button type="button" class="more" (click)="expand(v.version)">
                      {{ t.more(more) }}
                    </button>
                  }
                </div>
              </li>
            }
          </ol>
        } @else if (data.settled()) {
          <p class="card empty">{{ t.failed }}</p>
        } @else {
          <div class="card empty"><span class="skeleton" style="width: 70%"></span></div>
        }

        <div class="actions" lhReveal>
          @if (!page()) {
            <a class="btn primary" routerLink="/changelog">
              {{ t.every }} <lh-icon name="arrow-right" />
            </a>
          }
          <a
            class="btn"
            [href]="site.changelogFile(data.changelogLang())"
            target="_blank"
            rel="noopener"
          >
            {{ t.full }} <lh-icon name="external" />
          </a>
          <a class="btn ghost" [href]="site.links.releases" target="_blank" rel="noopener">
            {{ t.releases }} <lh-icon name="external" />
          </a>
        </div>
      </div>
    </section>
  `,
  styleUrl: './changelog.scss',
})
export class Changelog {
  protected readonly site = SITE;
  protected readonly data = inject(ProjectData);
  protected readonly i18n = inject(I18n);
  private readonly expanded = signal<ReadonlySet<string>>(new Set());
  /** The versions whose files are shown, to pick one. */
  protected readonly picked = signal<ReadonlySet<string>>(new Set());

  /** The changelog page: every version, and the page's heading. */
  readonly page = input(false);

  protected readonly versions = computed(() =>
    this.page() ? this.data.changelog() : this.data.changelog().slice(0, HOME_VERSIONS),
  );

  /** Added, Changed, Fixed, Compatibility in the page's language; any other group keeps its own title. */
  protected kindName(t: Messages['changelog'], g: ChangeGroup): string {
    return g.kind === 'other' ? g.title : t.kinds[g.kind];
  }

  protected asInline(parts: unknown): Inline[] {
    return parts as Inline[];
  }

  /** Its release on GitHub: none for a version released nowhere, or older than GitHub's list. */
  protected releaseOf(version: string): Release | undefined {
    return this.data.releases().find((r) => r.version === version);
  }

  protected togglePicker(version: string) {
    this.picked.update((s) => {
      const next = new Set(s);
      if (!next.delete(version)) next.add(version);
      return next;
    });
  }

  /** The changelog page opens its latest version whole; the home page only a preview. */
  private isOpen(v: ChangelogVersion): boolean {
    return (this.page() && v === this.versions()[0]) || this.expanded().has(v.version);
  }

  /** Entries shown before "show more". */
  private preview(v: ChangelogVersion): number {
    return !this.page() && v === this.versions()[0] ? HOME_ENTRIES : PREVIEW_ENTRIES;
  }

  /** How many entries of group `index` to show; 0 hides the group. */
  protected visible(v: ChangelogVersion, count: number, index: number): number {
    if (this.isOpen(v)) return count;
    const before = v.groups.slice(0, index).reduce((n, g) => n + g.entries.length, 0);
    return Math.max(0, Math.min(count, this.preview(v) - before));
  }

  protected hidden(v: ChangelogVersion): number {
    if (this.isOpen(v)) return 0;
    const total = v.groups.reduce((n, g) => n + g.entries.length, 0);
    return Math.max(0, total - this.preview(v));
  }

  protected expand(version: string) {
    this.expanded.update((s) => new Set([...s, version]));
  }
}
