/**
 * The settings the site draws as the game shows them (`lh-setting`): those of the mod, and
 * Minecraft's simulation distance. Never its render distance: the mod does not touch the chunks. Their names, tooltips and values are in `src/app/i18n/settings/`,
 * which `npm run settings` writes from the game's and the mod's own language files.
 */

/** A slider of whole numbers. */
export interface SliderSpec {
  kind: 'slider';
  min: number;
  max: number;
  unit?: 'blocks' | 'chunks' | 'fps';
  /** One more place at the right end: no limit. */
  unlimited?: boolean;
  /** Where it stands on the page; no limit when it is left out. */
  start?: number;
}

/** A button that goes from one value to the next. */
export interface CycleSpec {
  kind: 'cycle';
  /** The keys of its values in the language files; `on` and `off` are the game's words. */
  values: string[];
  start: string;
}

/** A button that opens a screen in the game: here, only its tooltip. */
export interface ButtonSpec {
  kind: 'button';
}

export type SettingSpec = SliderSpec | CycleSpec | ButtonSpec;

const toggle: CycleSpec = { kind: 'cycle', values: ['on', 'off'], start: 'on' };
const simplified: CycleSpec = {
  kind: 'cycle',
  values: ['classic', 'octahedral', 'off'],
  start: 'classic',
};
const distance: SliderSpec = {
  kind: 'slider',
  min: 1,
  max: 4000,
  unit: 'blocks',
  unlimited: true,
};

/** The ranges are the mod's: `FarConfig.java` and `FarConfigScreen.java` of its repository. */
const specs = {
  simulationDistance: { kind: 'slider', min: 5, max: 32, unit: 'chunks', start: 5 },
  mobMaxDistance: distance,
  playerMaxDistance: distance,
  entityMaxDistance: distance,
  birdMaxDistance: { kind: 'slider', min: 100, max: 3000, unit: 'blocks', start: 3000 },
  maxDistantMobs: { kind: 'slider', min: 0, max: 4000, unlimited: true },
  targetFpsOn: toggle,
  targetFps: { kind: 'slider', min: 30, max: 240, unit: 'fps', start: 60 },
  preset: {
    kind: 'cycle',
    values: ['potato', 'low', 'normal', 'high', 'ultra'],
    start: 'normal',
  },
  impostors: simplified,
  impostorEntities: simplified,
  distantMobs: toggle,
  seedMobs: toggle,
  enabled: toggle,
  offlinePlayers: toggle,
  skyBirds: toggle,
  chooseMobs: { kind: 'button' },
  chooseBirds: { kind: 'button' },
} satisfies Record<string, SettingSpec>;

export type SettingKey = keyof typeof specs;

export const SETTINGS: Record<SettingKey, SettingSpec> = specs;

/** What a language file says of a setting. */
export interface SettingText {
  name: string;
  tooltip?: string;
  /** The left and right ends of a slider, where a word replaces the number. */
  first?: string;
  last?: string;
  /** The values of a cycle button, by key. */
  values?: Record<string, string>;
}

/** A file of `src/app/i18n/settings/`. `%s` stands for the number, or the name then the value. */
export interface SettingTexts {
  label: string;
  blocks: string;
  chunks: string;
  fps: string;
  items: Record<SettingKey, SettingText>;
}

/** Puts `values` in the place of each `%s`. */
export const fill = (text: string, ...values: (string | number)[]) =>
  text.replace(/%s/g, () => String(values.shift() ?? ''));
