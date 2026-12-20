import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, linkedSignal } from '@angular/core';
import { SITE } from '../config/site';
import { Inline, LOADERS, LOADER_NAMES, Loader } from '../data/models';
import { compareVersions } from '../data/parsers';
import { ProjectData } from '../data/project-data';
import { I18n } from '../i18n/i18n';
import { CountPipe, DayPipe } from '../shared/format';
import { Icon } from '../shared/icon';
import { Reveal } from '../shared/reveal';
import { SectionHead } from '../shared/section-head';

/** Older test builds listed under the latest one. */
const PREVIOUS = 6;

/**
 * The testing page: the latest build of develop for the testers, its files by game version
 * and loader, what it brings (its notes, the next version's changelog), and the builds before.
 */
@Component({
  selector: 'lh-testing',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon, Reveal, DayPipe, CountPipe, NgTemplateOutlet, SectionHead],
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
            <ng-container>{{ p.text }}</ng-container>
          }
        }
      }
    </ng-template>

    @let t = i18n.t().testing;
    @let c = i18n.t().changelog;
    <section class="section page-top" id="testing">
      <div class="container">
        <header lhHead [texts]="t" [text]="t.text" [page]="true" lhReveal></header>

        @if (build(); as b) {
          <div class="card latest" lhReveal>
            <div class="head">
              <div>
                <span class="label">{{ t.latest }}</span>
                <strong class="ver">v{{ b.version }}</strong>
              </div>
              <div class="badges">
                <span class="badge warn"><lh-icon name="flask" /> {{ t.badge }}</span>
                @if (b.date) {
                  <span class="badge">{{ b.date | day }}</span>
                }
              </div>
            </div>
            <p class="warning">{{ t.warning }}</p>

            @if (versions().length) {
              <div class="fields">
                <div class="field">
                  <label for="test-version">{{ t.version }}</label>
                  <div class="select">
                    <select id="test-version" (change)="minecraft.set($any($event.target).value)">
                      @for (v of versions(); track v) {
                        <option [value]="v" [selected]="v === minecraft()">{{ v }}</option>
                      }
                    </select>
                  </div>
                </div>
                <div class="field">
                  <span class="label-text" id="test-loader">{{ t.loader }}</span>
                  <div class="seg" role="radiogroup" aria-labelledby="test-loader">
                    @for (l of loaders; track l) {
                      <button
                        type="button"
                        role="radio"
                        [attr.aria-checked]="loader() === l"
                        [class.on]="loader() === l"
                        [disabled]="!offered().includes(l)"
                        (click)="loader.set(l)"
                      >
                        {{ names[l] }}
                      </button>
                    }
                  </div>
                </div>
              </div>
            }

            <div class="actions">
              @if (jar(); as j) {
                <a class="btn primary" [href]="j.url">
                  <lh-icon name="download" /> {{ t.download }}
                </a>
                <code class="file">{{ j.name }}</code>
              }
              <a class="btn small" [href]="b.url" target="_blank" rel="noopener">
                <lh-icon name="github" /> {{ t.allFiles }}
              </a>
            </div>
          </div>

          @if (b.notes; as notes) {
            <div class="card notes" lhReveal>
              <h2>{{ t.notes }}</h2>
              @if (i18n.lang() !== 'en') {
                <p class="muted">{{ t.notesEnglish }}</p>
              }
              @if (notes.summary.length) {
                <p class="summary">
                  <ng-container *ngTemplateOutlet="inline; context: { $implicit: notes.summary }" />
                </p>
              }
              @for (g of notes.groups; track g.side + g.title) {
                @if (g.side && g.side !== notes.groups[$index - 1]?.side) {
                  <h3 class="side">{{ c.sides[g.side] }}</h3>
                }
                <div class="group">
                  <span class="kind" [class]="g.kind">{{
                    g.kind === 'other' ? g.title : c.kinds[g.kind]
                  }}</span>
                  <ul>
                    @for (e of g.entries; track $index) {
                      <li>
                        @if (e.subject.length) {
                          <span class="subject"
                            ><ng-container
                              *ngTemplateOutlet="inline; context: { $implicit: e.subject }" /></span
                          >:
                        }
                        <ng-container *ngTemplateOutlet="inline; context: { $implicit: e.body }" />
                        @if (e.refs.length) {
                          <!-- prettier-ignore -->
                          <span class="refs">&nbsp;(@for (n of e.refs; track n; let last = $last) {<a class="ref" [href]="site.links.issues + '/' + n" target="_blank" rel="noopener">#{{ n }}</a>@if (!last) {, }})</span>
                        }
                      </li>
                    }
                  </ul>
                </div>
              }
            </div>
          }

          @if (previous().length) {
            <div class="card previous" lhReveal>
              <h2>{{ t.previous }}</h2>
              <ul>
                @for (p of previous(); track p.version) {
                  <li>
                    <a [href]="p.url" target="_blank" rel="noopener">v{{ p.version }}</a>
                    @if (p.date) {
                      <span class="muted">{{ p.date | day }}</span>
                    }
                    <span class="muted">{{ i18n.t().download.count(p.downloads) }}</span>
                  </li>
                }
              </ul>
            </div>
          }
        } @else if (data.settled()) {
          <p class="card empty">{{ t.none }}</p>
        } @else {
          <div class="card empty"><span class="skeleton" style="width: 60%"></span></div>
        }

        <div class="ways" lhReveal>
          <article class="card way">
            <span class="icon"><lh-icon name="bug" /></span>
            <h3>{{ t.report.title }}</h3>
            <p>{{ t.report.text }}</p>
            <a class="btn small" [href]="site.links.newIssue" target="_blank" rel="noopener">
              <lh-icon name="github" /> {{ t.report.link }}
            </a>
          </article>
          <article class="card way">
            <span class="icon"><lh-icon name="discord" /></span>
            <h3>{{ t.discord.title }}</h3>
            <p>{{ t.discord.text }}</p>
            <a class="btn discord small" [href]="site.links.discord" target="_blank" rel="noopener">
              <lh-icon name="discord" /> {{ t.discord.link }}
            </a>
          </article>
        </div>
      </div>
    </section>
  `,
  styleUrl: './testing.scss',
})
export class Testing {
  protected readonly site = SITE;
  protected readonly data = inject(ProjectData);
  protected readonly i18n = inject(I18n);
  protected readonly loaders = LOADERS;
  protected readonly names = LOADER_NAMES;

  /** The latest test build that kept its files. */
  protected readonly build = computed(
    () => this.data.testBuilds().find((b) => b.jars.length) ?? this.data.testBuilds()[0] ?? null,
  );
  protected readonly previous = computed(() =>
    this.data
      .testBuilds()
      .filter((b) => b !== this.build())
      .slice(0, PREVIOUS),
  );

  /** The game versions its files name, newest first. */
  protected readonly versions = computed(() =>
    [...new Set(this.build()?.jars.map((j) => j.minecraft) ?? [])].sort((a, b) =>
      compareVersions(b, a),
    ),
  );
  protected readonly minecraft = linkedSignal(() => this.versions()[0] ?? '');
  protected readonly offered = computed(() =>
    (this.build()?.jars ?? []).filter((j) => j.minecraft === this.minecraft()).map((j) => j.loader),
  );
  /** Fabric where it is offered, else the first loader of that version. */
  protected readonly loader = linkedSignal<Loader>(() =>
    this.offered().includes('fabric') ? 'fabric' : (this.offered()[0] ?? 'fabric'),
  );
  protected readonly jar = computed(
    () =>
      this.build()?.jars.find(
        (j) => j.minecraft === this.minecraft() && j.loader === this.loader(),
      ) ?? null,
  );

  protected asInline(parts: unknown): Inline[] {
    return parts as Inline[];
  }
}
