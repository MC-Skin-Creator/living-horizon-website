import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { I18n } from '../i18n/i18n';
import { Clip, ClipId } from './clip';

/**
 * Several clips in one frame, one after the other, with the sentence of the one shown and a
 * row of small pictures to pick from. A picked clip stays, playing again and again.
 */
@Component({
  selector: 'lh-clip-reel',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Clip],
  template: `
    @let texts = i18n.t().clips;
    <!-- Its sentence is written right under it. -->
    <lh-clip
      aria-hidden="true"
      [clip]="current()"
      [once]="!picked()"
      (started)="fetchStart(following())"
      (ended)="next()"
    />
    <!-- Every sentence in the same place, one shown: the height never changes. -->
    <div class="captions">
      @for (c of clips(); track c) {
        <p [class.on]="c === current()">{{ texts[c] }}</p>
      }
    </div>
    <ul [attr.aria-label]="i18n.t().compare.tabs">
      @for (c of clips(); track c) {
        <li>
          <button
            type="button"
            [class.on]="c === current()"
            [attr.aria-pressed]="c === current()"
            [attr.aria-label]="texts[c]"
            (pointerenter)="fetchStart(c)"
            (click)="pick(c)"
          >
            <img
              [src]="'media/' + c + '-thumb.webp'"
              alt=""
              width="320"
              height="180"
              loading="lazy"
            />
          </button>
        </li>
      }
    </ul>
  `,
  styles: `
    :host {
      display: block;
    }
    .captions {
      display: grid;
      padding: 14px 24px 0;
      font-size: 0.95rem;
      color: var(--text);

      p {
        grid-area: 1 / 1;
        visibility: hidden;

        &.on {
          visibility: visible;
        }
      }
    }
    ul {
      list-style: none;
      margin: 0;
      padding: 12px 24px 20px;
      display: grid;
      grid-auto-flow: column;
      grid-auto-columns: minmax(0, 1fr);
      gap: 8px;

      // Large enough for a finger.
      @media (max-width: 640px) {
        grid-auto-flow: row;
        grid-template-columns: repeat(4, minmax(0, 1fr));
      }
    }
    button {
      display: block;
      width: 100%;
      padding: 0;
      border: 0;
      border-radius: 8px;
      overflow: hidden;
      background: none;
      cursor: pointer;
      opacity: 0.55;
      transition:
        opacity 0.2s,
        box-shadow 0.2s;

      img {
        width: 100%;
        height: auto;
      }

      &:hover {
        opacity: 0.9;
      }

      &.on {
        opacity: 1;
        box-shadow: 0 0 0 2px var(--sun);
      }

      &:focus-visible {
        opacity: 1;
        border-radius: 8px;
      }
    }
  `,
})
export class ClipReel {
  readonly clips = input.required<ClipId[]>();

  protected readonly i18n = inject(I18n);
  private readonly index = signal(0);
  protected readonly current = computed(() => this.clips()[this.index()]);
  /** The visitor picked the clip shown: the next one no longer follows. */
  protected readonly picked = signal(false);

  protected next() {
    this.index.set((this.index() + 1) % this.clips().length);
  }

  protected pick(clip: ClipId) {
    this.picked.set(true);
    this.index.set(this.clips().indexOf(clip));
  }

  protected following(): ClipId {
    return this.clips()[(this.index() + 1) % this.clips().length];
  }

  /** A clip's first frame, ready before its turn so the frame never empties in between. */
  protected fetchStart(clip: ClipId) {
    new Image().src = `media/${clip}-start.webp`;
  }
}
