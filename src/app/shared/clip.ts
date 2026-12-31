import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  afterRenderEffect,
  inject,
  input,
  linkedSignal,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { Messages } from '../i18n/en';
import { I18n } from '../i18n/i18n';

/** A clip of `public/media/` (`scripts/clips.py`); its sentence is `clips.<id>`. */
export type ClipId = keyof Messages['clips'];

/** Less motion or less data asked for: the still is shown and no video is loaded. */
const STILL =
  matchMedia('(prefers-reduced-motion: reduce)').matches ||
  !!(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;

/**
 * An in-game clip that plays by itself, silent, while it is on screen, like a moving picture:
 * no controls, nothing to click. Its first frame stands under it until it plays, and stays
 * when the browser refuses to play it.
 */
@Component({
  selector: 'lh-clip',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <img
      [src]="'media/' + clip() + (still ? '.webp' : '-start.webp')"
      [alt]="i18n.t().clips[clip()]"
      width="1280"
      height="720"
      loading="lazy"
      decoding="async"
    />
    @if (!still) {
      <video
        #video
        [src]="'media/' + clip() + '.mp4'"
        [class.playing]="playing()"
        [muted]="true"
        [loop]="!once()"
        (playing)="playing.set(true); started.emit()"
        (ended)="ended.emit()"
        preload="none"
        playsinline
        disablepictureinpicture
        disableremoteplayback
        tabindex="-1"
        aria-hidden="true"
      ></video>
    }
  `,
  styles: `
    :host {
      display: block;
      position: relative;
      aspect-ratio: 16 / 9;
      overflow: hidden;
      background: #1b2340;
    }
    img,
    video {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    // Out of reach of the pointer, so no browser offers its player over it.
    video {
      opacity: 0;
      pointer-events: none;

      &.playing {
        opacity: 1;
      }
    }
  `,
})
export class Clip {
  readonly clip = input.required<ClipId>();
  /** Stops at its end and says so (`ended`) instead of starting again. */
  readonly once = input(false);
  readonly ended = output<void>();
  readonly started = output<void>();

  protected readonly i18n = inject(I18n);
  protected readonly still = STILL;
  /** False again for each new clip, until its own first frame is drawn. */
  protected readonly playing = linkedSignal({ source: this.clip, computation: () => false });

  private readonly video = viewChild<ElementRef<HTMLVideoElement>>('video');
  private readonly visible = signal(false);

  constructor() {
    if (STILL) return;
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const observer = new IntersectionObserver(
        (entries) => this.visible.set(entries[entries.length - 1].isIntersecting),
        { threshold: 0.2 },
      );
      observer.observe(el);
      destroyRef.onDestroy(() => observer.disconnect());
    });
    afterRenderEffect(() => {
      this.clip();
      const video = this.video()?.nativeElement;
      if (!video) return;
      if (this.visible()) {
        // Refused (a phone saving its battery): the first frame stays.
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }
}
