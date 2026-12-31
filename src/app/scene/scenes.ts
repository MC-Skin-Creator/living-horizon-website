/*
 * The illustrated horizons. Layers go from the farthest to the nearest; positions and
 * heights are fractions of the picture, so a scene fits any width.
 */
import { RGB, SpriteName } from './sprites';

export interface MobGroup {
  sprite: SpriteName;
  /** For a 400 px wide picture; wider pictures get a few more, unless `fixed`. */
  count: number;
  /** Range of x, as fractions of the width. */
  spread?: [number, number];
  /** Stands on the highest point of its range. */
  onPeak?: boolean;
  still?: boolean;
  fixed?: boolean;
}

export interface LayerSpec {
  /** 0 the farthest, 1 the nearest: sets the haze. */
  depth: number;
  haze?: number;
  /** Mean height of the ground, as a fraction of the picture (0 top, 1 bottom). */
  base: number;
  amp: number;
  /** Width of a hill, in pixels. */
  wavelength: number;
  /** Size of a block, in pixels. */
  step: number;
  /** Size of a pixel of the mobs drawn on this layer. */
  scale: number;
  body: RGB;
  top?: RGB;
  topRows?: number;
  snowLine?: number;
  snow?: RGB;
  trees?: number;
  tilt?: number;
  /** The part of the width the layer covers, as fractions (a cliff ending in the sea). */
  extent?: [number, number];
  flat?: boolean;
  water?: boolean;
  /** Within the game's render distance: alive with or without the mod. */
  vanilla?: boolean;
  /**
   * So far that its mobs are only shapes: drawn a size smaller than on the nearer planes, in
   * the colour of the layer's own terrain, a shade darker.
   */
  silhouettes?: boolean;
  buildings?: { sprite: SpriteName; count: number; spread: [number, number] }[];
  mobs?: MobGroup[];
}

/**
 * A figure seen now and then, far off, never named on the page: a nod to the mod's own
 * surprises. A scene shows one of its eggs on some visits only (`EGG_CHANCE`).
 */
export interface EggSpec {
  sprite: SpriteName;
  /** The layer it stands on: a far one, so that it only shows with the mod. */
  layer: number;
  spread: [number, number];
  onPeak?: boolean;
  /** Pixels above the ground, for what flies (at the layer's scale). */
  hover?: number;
  /** Drifts from side to side, as far as this many pixels. */
  wander?: number;
  /** See-through, as a ghost is. */
  ghostly?: boolean;
}

export interface BirdFlock {
  count: number;
  y: number;
  speed: number;
  formation: 'v' | 'loose';
  color: RGB;
  scale?: number;
}

export interface SceneSpec {
  seed: number;
  /** Colour stops of the sky: [fraction of the height, colour]. */
  sky: [number, RGB][];
  stars?: number;
  sun?: { x: number; y: number; size: number; color: RGB };
  fog: RGB;
  clouds?: { count: number; speed: number; color: RGB; alpha: number };
  layers: LayerSpec[];
  birds?: BirdFlock[];
  eggs?: EggSpec[];
}

export type SceneId = 'hero';

const GOOSE: RGB = [46, 40, 44];

export const SCENES: Record<SceneId, SceneSpec> = {
  hero: {
    seed: 7,
    sky: [
      [0, [18, 16, 48]],
      [0.3, [52, 38, 98]],
      [0.5, [132, 66, 128]],
      [0.64, [246, 128, 104]],
      [0.74, [255, 178, 118]],
      [1, [255, 200, 140]],
    ],
    stars: 6,
    sun: { x: 0.7, y: 0.63, size: 12, color: [255, 230, 168] },
    fog: [196, 112, 146],
    clouds: { count: 1.2, speed: 1.6, color: [255, 176, 180], alpha: 0.4 },
    layers: [
      {
        depth: 0,
        base: 0.65,
        amp: 0.07,
        wavelength: 36,
        step: 1,
        scale: 1,
        body: [96, 70, 136],
        silhouettes: true,
        // Where the mountains stand against the sunset, right of the text.
        mobs: [
          { sprite: 'cow', count: 3, spread: [0.5, 0.6] },
          { sprite: 'horse', count: 2, spread: [0.64, 0.74] },
          { sprite: 'villager', count: 2, spread: [0.76, 0.8] },
          { sprite: 'sheep', count: 4, spread: [0.82, 0.92] },
          { sprite: 'pig', count: 2, spread: [0.93, 0.99] },
        ],
      },
      {
        depth: 0.3,
        base: 0.705,
        amp: 0.045,
        wavelength: 30,
        step: 1,
        scale: 1,
        body: [66, 62, 112],
        top: [132, 118, 128],
        trees: 0.5,
        buildings: [{ sprite: 'house', count: 3, spread: [0.16, 0.3] }],
        mobs: [
          { sprite: 'villager', count: 4, spread: [0.14, 0.33] },
          { sprite: 'golem', count: 1, spread: [0.2, 0.28] },
          { sprite: 'cow', count: 3, spread: [0.48, 0.64] },
          { sprite: 'sheep', count: 3, spread: [0.76, 0.92] },
          { sprite: 'chicken', count: 2, spread: [0.3, 0.38] },
          { sprite: 'zombie', count: 1, spread: [0.66, 0.72] },
        ],
      },
      {
        depth: 0.55,
        base: 0.77,
        amp: 0.045,
        wavelength: 26,
        step: 2,
        scale: 1,
        body: [42, 50, 88],
        top: [104, 128, 92],
        trees: 0.35,
        mobs: [
          { sprite: 'rider', count: 1, spread: [0.36, 0.5], onPeak: true, fixed: true },
          { sprite: 'player2', count: 1, spread: [0.56, 0.66] },
          { sprite: 'horse', count: 2, spread: [0.06, 0.2] },
          { sprite: 'sheep', count: 3, spread: [0.68, 0.86] },
          { sprite: 'pig', count: 2, spread: [0.86, 0.98] },
          { sprite: 'creeper', count: 1, spread: [0.24, 0.32] },
          { sprite: 'skeleton', count: 1, spread: [0.72, 0.78] },
        ],
      },
      {
        depth: 0.78,
        base: 0.86,
        amp: 0.045,
        wavelength: 22,
        step: 2,
        scale: 2,
        body: [28, 36, 62],
        top: [78, 124, 72],
        trees: 0.45,
        mobs: [
          { sprite: 'cow', count: 2, spread: [0.04, 0.26] },
          { sprite: 'player3', count: 1, spread: [0.58, 0.72], fixed: true },
          { sprite: 'sheep', count: 2, spread: [0.78, 0.96] },
          { sprite: 'chicken', count: 2, spread: [0.32, 0.46] },
        ],
      },
      {
        depth: 1,
        base: 0.98,
        amp: 0.035,
        wavelength: 18,
        step: 4,
        scale: 3,
        vanilla: true,
        body: [18, 20, 36],
        top: [44, 74, 52],
        trees: 0.15,
      },
    ],
    birds: [
      { count: 7, y: 0.3, speed: 5, formation: 'v', color: GOOSE },
      { count: 4, y: 0.44, speed: 3.5, formation: 'loose', color: GOOSE },
    ],
    eggs: [
      { sprite: 'herobrine', layer: 1, spread: [0.86, 0.98], onPeak: true },
      { sprite: 'ghost', layer: 1, spread: [0.6, 0.72], ghostly: true, wander: 3 },
      { sprite: 'bigfoot', layer: 2, spread: [0.88, 0.97], wander: 4 },
      { sprite: 'ufo', layer: 0, spread: [0.55, 0.85], hover: 34, wander: 40 },
    ],
  },
};
