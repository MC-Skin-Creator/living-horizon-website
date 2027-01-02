import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { Jar, LOADERS, LOADER_NAMES, Loader } from '../data/models';
import { compareVersions } from '../data/parsers';
import { ProjectData } from '../data/project-data';
import { I18n } from '../i18n/i18n';
import { Icon } from './icon';

let count = 0;

/**
 * The files of one version of the mod, a release or a test build: the visitor picks their game
 * version and loader, and downloads the jar without leaving the page.
 *
 * `<lh-jar-picker [jars]="release.jars" [page]="release.url" />`
 */
@Component({
  selector: 'lh-jar-picker',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  template: `
    @let t = i18n.t().download;
    <div class="fields">
      <div class="field">
        <label class="name" [for]="id + '-version'">{{ t.version }}</label>
        <div class="select">
          <select [id]="id + '-version'" (change)="version.set($any($event.target).value)">
            @for (v of versions(); track v) {
              <option [value]="v" [selected]="v === minecraft()">{{ label(v) }}</option>
            }
          </select>
        </div>
      </div>
      <div class="field">
        <span class="name" [id]="id + '-loader'">{{ t.loader }}</span>
        <div class="seg" role="radiogroup" [attr.aria-labelledby]="id + '-loader'">
          @for (l of loaders; track l) {
            <label>
              <input
                type="radio"
                [name]="id"
                [checked]="loader() === l"
                [disabled]="!offered().includes(l)"
                (change)="pickedLoader.set(l)"
              />
              {{ names[l] }}
            </label>
          }
        </div>
      </div>
    </div>

    <div class="actions">
      @if (jar(); as j) {
        <a class="btn primary" [href]="j.url" [attr.aria-describedby]="id + '-file'">
          <lh-icon name="download" /> {{ t.jar }}
        </a>
        <code class="file" [id]="id + '-file'">{{ j.name }}</code>
      }
      <a class="btn small" [href]="page()" target="_blank" rel="noopener">
        <lh-icon name="github" /> {{ t.allFiles }}
      </a>
    </div>
  `,
  styleUrl: './jar-picker.scss',
})
export class JarPicker {
  private readonly data = inject(ProjectData);
  protected readonly i18n = inject(I18n);
  protected readonly loaders = LOADERS;
  protected readonly names = LOADER_NAMES;
  protected readonly id = `jar-${count++}`;

  readonly jars = input.required<Jar[]>();
  /** The version's page on GitHub, with every file. */
  readonly page = input.required<string>();
  /** The game version to start on, the newest one without it. */
  readonly start = input<string>();

  protected readonly version = signal<string | null>(null);
  protected readonly pickedLoader = signal<Loader | null>(null);

  /** The game versions the files name, newest first. */
  protected readonly versions = computed(() =>
    [...new Set(this.jars().map((j) => j.minecraft))].sort((a, b) => compareVersions(b, a)),
  );
  protected readonly minecraft = computed(
    () =>
      [this.version(), this.start()].find((v) => v && this.versions().includes(v)) ??
      this.versions()[0],
  );
  protected readonly offered = computed(() =>
    this.jars()
      .filter((j) => j.minecraft === this.minecraft())
      .map((j) => j.loader),
  );
  /** The visitor's, then Fabric, where that game version has it, else its first loader. */
  protected readonly loader = computed(
    () =>
      [this.pickedLoader(), 'fabric' as const].find((l) => l && this.offered().includes(l)) ??
      this.offered()[0],
  );
  protected readonly jar = computed(() =>
    this.jars().find((j) => j.minecraft === this.minecraft() && j.loader === this.loader()),
  );

  /** A file names the last game version it runs on: `1.21.8` is the file of 1.21.6 to 1.21.8. */
  protected label(version: string): string {
    return this.data.targets().find((row) => row.fileVersion === version)?.label ?? version;
  }
}
