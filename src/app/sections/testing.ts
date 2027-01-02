import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE } from '../config/site';
import { ChangelogVersion, Inline, TestBuild } from '../data/models';
import { ProjectData } from '../data/project-data';
import { I18n } from '../i18n/i18n';
import { DayPipe } from '../shared/format';
import { Icon } from '../shared/icon';
import { JarPicker } from '../shared/jar-picker';
import { Reveal } from '../shared/reveal';
import { SectionHead } from '../shared/section-head';

/** Older test builds listed under the latest one. */
const PREVIOUS = 6;

/**
 * The testing page, in two parts that only show when they have a build: the latest build of
 * develop (the next version, its changelog, the builds before), then the latest build of each
 * pull request still open, with its own changes and the mods they are about.
 */
@Component({
  selector: 'lh-testing',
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
            <ng-container>{{ p.text }}</ng-container>
          }
        }
      }
    </ng-template>

    <!-- What a build brings: the groups of its notes. -->
    <ng-template #changes let-notes>
      @let c = i18n.t().changelog;
      @for (g of asNotes(notes).groups; track g.side + g.title) {
        @if (g.side && g.side !== asNotes(notes).groups[$index - 1]?.side) {
          <h4 class="side">{{ c.sides[g.side] }}</h4>
        }
        <div class="group">
          <span class="kind" [class]="g.kind">{{
            g.kind === 'other' ? g.title : c.kinds[g.kind]
          }}</span>
          <ul>
            @for (e of g.entries; track $index) {
              <li lang="en">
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
    </ng-template>

    <ng-template #files let-build>
      @let b = asBuild(build);
      @if (b.jars.length) {
        <lh-jar-picker [jars]="b.jars" [page]="b.url" [start]="newGame(b)" />
      } @else {
        <a class="btn small" [href]="b.url" target="_blank" rel="noopener">
          <lh-icon name="github" /> {{ i18n.t().download.allFiles }}
        </a>
      }
    </ng-template>

    @let t = i18n.t().testing;
    <section class="section page-top" id="testing">
      <div class="container">
        <header lhHead [texts]="t" [text]="t.text" [page]="true" lhReveal></header>

        @if (build(); as b) {
          <section class="block" aria-labelledby="general-builds">
            <header lhReveal>
              <h2 id="general-builds">{{ t.general.title }}</h2>
              <p class="muted">{{ t.general.text }}</p>
            </header>

            <div class="card build" lhReveal>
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
              <p class="muted">{{ t.warning }}</p>
              <ng-container *ngTemplateOutlet="files; context: { $implicit: b }" />
            </div>

            @if (b.notes; as notes) {
              <div class="card notes" lhReveal>
                <h3>{{ t.notes }}</h3>
                @if (i18n.lang() !== 'en') {
                  <p class="muted">{{ t.notesEnglish }}</p>
                }
                @if (notes.summary.length) {
                  <p class="summary">
                    <ng-container
                      *ngTemplateOutlet="inline; context: { $implicit: notes.summary }"
                    />
                  </p>
                }
                <ng-container *ngTemplateOutlet="changes; context: { $implicit: notes }" />
              </div>
            }

            @if (previous().length) {
              <div class="card previous" lhReveal>
                <h3>{{ t.previous }}</h3>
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
          </section>
        }

        @if (data.pullBuilds().length) {
          <section class="block" aria-labelledby="single-builds">
            <header lhReveal>
              <h2 id="single-builds">{{ t.single.title }}</h2>
              <p class="muted">{{ t.single.text }}</p>
            </header>

            @for (b of data.pullBuilds(); track b.number) {
              <article class="card build" lhReveal>
                <div class="head">
                  <div class="badges">
                    @if (b.mods.length) {
                      <span class="badge mod">{{ t.compat(b.mods.join(', ')) }}</span>
                    }
                    <span class="badge warn"><lh-icon name="flask" /> {{ t.badge }}</span>
                    @if (b.date) {
                      <span class="badge">{{ b.date | day }}</span>
                    }
                  </div>
                  <h3 lang="en">{{ b.title }}</h3>
                  <p class="about">
                    <a
                      [href]="site.links.github + '/pull/' + b.number"
                      target="_blank"
                      rel="noopener"
                      ><lh-icon name="github" /> {{ t.pull(b.number) }}</a
                    >
                    <span>v{{ b.version }}</span>
                    @if (b.base; as base) {
                      <span>{{
                        base === 'develop' || base === 'main'
                          ? t.builtOn[base]
                          : t.builtOn.other(base)
                      }}</span>
                    }
                  </p>
                </div>
                @if (b.notes; as notes) {
                  <div class="own">
                    <ng-container *ngTemplateOutlet="changes; context: { $implicit: notes }" />
                  </div>
                }
                <p class="muted">
                  {{ t.warning }}
                  @if (olderThan(b); as latest) {
                    {{ t.older(latest) }}
                  }
                </p>
                <ng-container *ngTemplateOutlet="files; context: { $implicit: b }" />
              </article>
            }
          </section>
        }

        @if (!data.hasTests()) {
          @if (data.testsKnown()) {
            <div class="card empty" lhReveal>
              <p>{{ t.none }}</p>
              <a class="btn primary" routerLink="/" fragment="download">
                <lh-icon name="download" /> {{ i18n.t().nav.download(data.version()) }}
              </a>
            </div>
          } @else {
            <div class="card empty"><span class="skeleton" style="width: 60%"></span></div>
          }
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

  /** A game version this build has and the latest release does not: what it is there to try. */
  protected newGame(build: TestBuild): string | undefined {
    const released = this.data.latest()?.jars ?? [];
    if (!released.length) return undefined;
    return build.jars.find((j) => !released.some((r) => r.minecraft === j.minecraft))?.minecraft;
  }

  /** The latest release when it came out after this build, which may lack its changes. */
  protected olderThan(build: TestBuild): string | null {
    const latest = this.data.latest();
    return latest && (build.date ?? '') < (latest.date ?? '') ? latest.version : null;
  }

  protected asInline(parts: unknown): Inline[] {
    return parts as Inline[];
  }

  protected asNotes(notes: unknown): ChangelogVersion {
    return notes as ChangelogVersion;
  }

  protected asBuild(build: unknown): TestBuild {
    return build as TestBuild;
  }
}
