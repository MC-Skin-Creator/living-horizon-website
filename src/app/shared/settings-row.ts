import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  viewChildren,
} from '@angular/core';
import { SETTINGS, SettingKey, fill } from '../config/settings';
import { I18n } from '../i18n/i18n';
import { Setting } from './setting';

/** About how wide a text is in the game's letters: the wide ones are Chinese, Japanese, Korean. */
const size = (text: string) => [...text].reduce((sum, c) => sum + (c > '\u2e00' ? 16 : 10), 0);

/** Settings side by side, in the order given; one under the other where there is no room. */
@Component({
  selector: 'lh-settings',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Setting],
  template: `
    @for (key of keys(); track key) {
      @if (key !== 'targetFps' || aims()) {
        <lh-setting [key]="key" [style.flex-basis.px]="width(key)" />
      }
    }
  `,
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-block: 8px 4px;
    }

    lh-setting {
      flex: 1 1 auto;
      max-width: 520px;
    }
  `,
})
export class SettingsRow {
  private readonly i18n = inject(I18n);
  readonly keys = input.required<SettingKey[]>();

  /**
   * The room a setting asks for, from the length of its words: two share a line only where both
   * fit in it, and one keeps its width whatever its value.
   */
  protected width(key: SettingKey): number {
    const t = this.i18n.t().settings;
    const spec = SETTINGS[key];
    const { name, last, values } = t.items[key];
    const shown = spec.kind === 'slider' ? [last, spec.unit && fill(t[spec.unit], spec.max)] : [];
    const widest = [...shown, ...Object.values(values ?? {})].map((text) => size(text ?? ''));
    return size(name) + Math.max(0, ...widest) + 56;
  }

  private readonly settings = viewChildren(Setting);
  /** The frame rate to aim for only shows while Target FPS is on, as in the game. */
  protected readonly aims = computed(
    () =>
      this.settings()
        .find((s) => s.key() === 'targetFpsOn')
        ?.value() === 0,
  );
}
