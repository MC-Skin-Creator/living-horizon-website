/*
 * Writes the texts of the settings drawn on the site, `src/app/i18n/settings/<lang>.json`, in
 * every language: names, tooltips and values, word for word as in the game. Those of the mod
 * come from its language files, the game's (simulation distance, chunks, ON and OFF) from
 * Minecraft's. Run by hand when the mod changes one of them: `npm run settings` (Node 24).
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { inflateRawSync } from 'node:zlib';
import { SETTINGS, type SettingKey, type SettingText } from '../src/app/config/settings.ts';
import { LANGUAGES } from '../src/app/i18n/languages.ts';

const MOD =
  'https://raw.githubusercontent.com/MC-Skin-Creator/living-horizon/main/src/main/resources/assets/livinghorizon/lang/';
const OUT = new URL('../src/app/i18n/settings/', import.meta.url);

type Lang = Record<string, string>;

async function get(url: string): Promise<Response> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url}: ${response.status}`);
  return response;
}
const json = async (url: string) => (await get(url)).json();

/** One file of a zip archive, found in its central directory. */
function unzip(zip: Buffer, name: string): Buffer {
  const end = zip.lastIndexOf(Buffer.from('PK\x05\x06', 'latin1'));
  let at = zip.readUInt32LE(end + 16);
  for (let left = zip.readUInt16LE(end + 10); left > 0; left--) {
    const [nameLength, extra, comment] = [28, 30, 32].map((i) => zip.readUInt16LE(at + i));
    if (zip.toString('utf8', at + 46, at + 46 + nameLength) === name) {
      const local = zip.readUInt32LE(at + 42);
      const start = local + 30 + zip.readUInt16LE(local + 26) + zip.readUInt16LE(local + 28);
      const data = zip.subarray(start, start + zip.readUInt32LE(at + 20));
      return zip.readUInt16LE(at + 10) === 0 ? data : inflateRawSync(data);
    }
    at += 46 + nameLength + extra + comment;
  }
  throw new Error(`${name} is not in the archive`);
}

/** Minecraft's own language files: English is in the game's jar, the others apart from it. */
async function minecraft(): Promise<(code: string) => Promise<Lang>> {
  const manifest = await json('https://piston-meta.mojang.com/mc/game/version_manifest_v2.json');
  const latest = manifest.versions.find((v: { id: string }) => v.id === manifest.latest.release);
  const version = await json(latest.url);
  const { objects } = await json(version.assetIndex.url);
  return async (code) => {
    if (code === 'en_us') {
      const jar = Buffer.from(await (await get(version.downloads.client.url)).arrayBuffer());
      return JSON.parse(unzip(jar, 'assets/minecraft/lang/en_us.json').toString('utf8'));
    }
    const { hash } = objects[`minecraft/lang/${code}.json`];
    return json(`https://resources.download.minecraft.net/${hash.slice(0, 2)}/${hash}`);
  };
}

/** A line never starts with the colon French puts a space before. */
const tidy = (text: string) => text.replace(/ (?=[:?!;])/g, '\u00a0');

const game = await minecraft();
await mkdir(OUT, { recursive: true });
for (const { code, mod } of LANGUAGES) {
  const own: Lang = await json(`${MOD}${mod}.json`);
  const vanilla = await game(mod);
  const option = (key: string) => own[`livinghorizon.options.${key}`];
  const need = (text: string | undefined, key: string) => {
    if (!text) throw new Error(`${mod}: no text for ${key}`);
    return tidy(text);
  };

  const text = (key: SettingKey): SettingText => {
    if (key === 'simulationDistance') return { name: need(vanilla[`options.${key}`], key) };
    const spec = SETTINGS[key];
    const impact = key === 'impostors' ? 'high' : key === 'impostorEntities' ? 'medium' : null;
    const out: SettingText = {
      // A preset's name has the value's place in it, for the button: the other key has not.
      name: need(option(key === 'preset' ? 'preset.name' : key), key),
      tooltip: [
        need(option(`${key}.tooltip`), `${key}.tooltip`),
        // The mod ends the tooltip of these settings with what they cost.
        ...(impact
          ? [
              need(option('impact'), 'impact').replace(
                '%s',
                need(option(`impact.${impact}`), impact),
              ),
            ]
          : []),
      ].join('\n\n'),
    };
    if (spec.kind === 'slider' && spec.unlimited) {
      // Where 0 is none, the word for no limit has a key of its own.
      const last = option(`${key}.max`);
      out.last = need(last ?? option(`${key}.zero`), `${key}.zero`);
      if (last) out.first = need(option(`${key}.zero`), `${key}.zero`);
    }
    if (spec.kind === 'cycle')
      out.values = Object.fromEntries(
        spec.values.map((v) => [
          v,
          need(
            vanilla[`options.${v}`] ?? option(`${key}.${v}`) ?? option(`simplificationMode.${v}`),
            `${key}.${v}`,
          ),
        ]),
      );
    return out;
  };

  const texts = {
    label: need(vanilla['options.generic_value'], 'label'),
    blocks: need(option('blocks'), 'blocks'),
    chunks: need(vanilla['options.chunks'], 'chunks'),
    fps: need(vanilla['options.framerate'], 'fps'),
    items: Object.fromEntries((Object.keys(SETTINGS) as SettingKey[]).map((k) => [k, text(k)])),
  };
  await writeFile(
    new URL(`${code.toLowerCase()}.json`, OUT),
    JSON.stringify(texts, null, 2) + '\n',
  );
  console.log(code, texts.items['mobMaxDistance'].name);
}
