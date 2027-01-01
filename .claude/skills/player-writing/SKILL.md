---
name: player-writing
description: Write or rewrite any text a visitor of the site reads - headings, sentences, buttons, nav, captions, alt texts, aria-labels, empty and error states, page titles and meta descriptions, the feature cards, multiplayer, compatibility, FAQ, mods, modpacks, changelog, testing and support texts - as short, plain, player-first copy, in the way the mod's own release notes and README are written (its `changelog-writing` and `readme-writing` skills): one plain idea per sentence, what the player sees first, concrete over clever, every condition and limit kept. Use for every text of `src/app/i18n/` and every visible text outside it, even one word on a button, and when the user finds a text unclear, too technical or not user-friendly.
---

# Writing for players

The site is read by Minecraft players deciding whether to install the mod, looking for a
download, or wondering why something does not show. Every text they read is short and
scannable: plain sentences a player runs an eye down, understood at once by someone who has
never seen the code. It says what the player sees, gets or can do, not what the code does.

This is the site's version of two skills of the mod repository
(MC-Skin-Creator/living-horizon): `changelog-writing` for the voice, the rules and the
vocabulary, `readme-writing` for the tone of a presentation. When they disagree with this one
about the site (register, structure), this one wins; for the mod's own terms, follow the mod,
and update the table below when it changes a word.

## What it covers

Everything a visitor reads or hears, on every page:

- the dictionaries of `src/app/i18n/`, every group of them: the sections of the home page,
  and the mods, modpacks, changelog, testing and support pages;
- the small texts: nav, buttons, labels, tooltips, table cells, captions, alt texts,
  aria-labels, empty, loading and error states;
- what search engines and link previews show: `meta`, `pages`, and the head and `noscript` of
  `src/index.html` (`scripts/pages.mts` builds the rest from the dictionaries).

Two exceptions. The mod's changelog and the notes on each mod come from the mod repository as
they are. The author's own answers, in the first person (`faq.questions.ai` and `modrinth`),
are the author's words: change them only when the user asks.

## Steps

1. Read the text as it is now, in `src/app/i18n/en.ts`, and where it shows on the page.
   Rewrite only what breaks a rule below: a text already short, plain and right stays.
2. Check every fact against the mod: its README, its changelog (`changelog/en.md`) and
   `docs/technical.md`. Where they differ, the changelog's latest word wins, and tell the user.
   Setting and screen names come from `src/main/resources/assets/livinghorizon/lang/<lang>.json`
   there, exactly as the game shows them.
3. Write the English (*Voice*, *Patterns*, *Rules*), then every other language in the same
   change (*Other languages*, and CLAUDE.md, *Localization*).
4. Read each text back as a player would, and check it against *Before you finish*.

## Voice

- **Short, plain, direct sentences, one idea each.** Say what it does, then stop. A sentence
  that needs a comma and a colon and a dash is split or cut.
- **Shorten the wording, never the facts.** A condition, a version, a limit, an honest caveat
  ("a guess", "off by default") always stays. What goes is filler.
- **What the player sees or can do comes first**, in the present and in a positive form: "You
  see the other players from afar", "They stroll, sit and fish". The player ("you"), the mobs or
  the players are the subject, never a verb alone ("Skips the mobs hidden behind hills").
- **Concrete over clever.** No images, no metaphors, no slogans, no made-up comparisons. Above
  all, nothing about life or the horizon: "gives life to the distance", "the horizon comes
  alive", "a living world", "they live on" say nothing. Say what is rendered, and how far.
  - Bad: "Shipping often, fixing fast." Good: "See what changed in each version."
  - Bad: "Drop it in the folder and the horizon comes alive." Good: "Put the file in your
    `mods` folder."
- **Never state the obvious.** What a player expects anyway is not said: "hidden behind the
  hills", "moving smoothly", "you see them ride a horse, sail a boat or glide with an elytra".
  A line that does not show what the feature brings goes.
- **Things that just work are not features.** What the mod does on its own (finding Voxy,
  reading the mobs around you) gets a few words where the player wonders about it ("Nothing to
  set up"), never a line in a list of features.
- **Say the limits a player needs to know**, plainly and where they will look for them: what is
  only visual, what is a guess, what needs the mod on the server, which versions, what can
  crash the game.
- **Summarise, do not enumerate.** "With their gear and their mount", not cape, elytra and
  armour; "birds of every kind, from geese to gulls".
- **"Living Horizon"** for what the mod does, **"your game"** for what runs on the player's
  computer, **"the server"** for what a server with the mod does.
- Calm and factual: no exclamation marks, no hype ("amazing", "huge"), no jokes.
- **Never say the mod weighs nothing.** It can slow a game down: say that it renders *in an
  optimized way*, and give the real limits where they matter.

## Patterns

**The hero**: the line under the logo is what a player would type to find the mod, and makes
them stop: "Unlimited mob render distance." Then what it does, in one sentence with the same
words (all mobs, all players, any distance, optimized, beyond the render and simulation distance),
then what it works with, the mods' names in turn. No list of animals. French says "mobs" here,
the word players search for.

**A section heading** (`eyebrow`, `title`, `accent`, `text`): the title and its highlighted end
read as one plain sentence, or a question the player asks ("Does it work with your mods?"). The
sentence under it adds the next thing to know; it never says the title again. A section whose
pictures speak for themselves has a title and nothing else: "Before / after", its scenes and what
each one shows. Never explain the page itself ("Drag the handle").

**A feature card** (`features.items.<feature>`): the mod's own name for the part, then three to
five lines (`lines`), each one thing the player sees, the most telling first, the caveat last,
and where it works (`where`).

**A FAQ answer**: the answer in its first words ("Yes.", "No.", "A little:", "4,000 blocks by
default"), then the one thing to know, then a pointer to the section that says more. The
question is what a player would type. Its address comes from its key, not its words
(`faq-groups.ts`): reword it freely, never rename the key.

**A card with a button** (testing, support, help): the title is what the visitor can do, the
sentence what it brings, the button the action.

**A button or a link**: a verb and what it acts on, or the page it opens, 1 to 4 words ("See
compatible mods", "Download the jar"). The same action has the same words everywhere.

**A label, a table cell, a stat**: the fewest words that make sense on their own, out of
context: "blocks for mobs by default", not "by default".

**A caption or an alt text**: what is in the picture, and how far away when that is the point:
"A village and its villagers, 1,500 blocks away." An alt text starts with what kind of picture
it is only when it is not a screenshot ("Illustration:", "Diagram:"). An aria-label says what
the control does. A caption never contradicts the words shown inside a clip.

**An empty state**: what is missing, then what to do or when it comes: "No test build right now.
The next one shows up here as soon as it is published." **An error**: what did not load, then
where to find it: "The list couldn't be loaded right now. It's always on GitHub." Never a cause
the visitor cannot act on. **Loading**: "Loading the modpacks…".

**A page title** (`meta.title`, `pages.<page>.title`): the page's name as in the nav, 1 to 4
words; only the home page says what the mod is. **A meta description**: one or two sentences on
what the visitor finds there, the words they would search for first, about 160 characters.

**The mods, modpacks, changelog, testing and support pages**:

- *mods*: a status is a plain fact ("Works", "Known issue", "Not tested yet"), never a promise
  that a mod nobody tested runs.
- *modpacks*: a pack *includes* the mod, it does not ship or embed it.
- *changelog*: the entries speak for themselves; the page only says what they are.
- *testing*: say that a test build is not finished and to back up worlds, before the download.
- *support*: what each kind of help does for the mod. No guilt, no urgency, no counting.

## Rules

1. **The player's side, never the code's.** No draws, ticks, packets, buffers, depth, passes,
   queries, puppets, entity systems, rates per second. A build is a *file* or a *version*, "drawing
   in a world" is *working in a world*, a release of the site or the mod is a *version*.
   - Bad: "A server with the mod shares where every player is five times a second."
   - Better: "On a server with the mod, you see the other players from afar."
2. **Configuration keys and file names stay out**, except in the FAQ, for a player who asks how
   to turn something off or what the mod writes. Elsewhere, link the server settings
   (`serverSettings`).
3. **Explain the mod's own terms** when the context does not: simplified images (the light
   pictures that replace distant 3D models), offline players (players who logged off, still
   shown where they left), guessed mobs (worked out from the world's seed, never seen: *Show
   Guessed Mobs*).
4. **Never over-promise.** What is guessed is said to be guessed, with its limit: "They may
   differ, or be gone, once you get there." No "every" or "everywhere" where a setting, a
   distance or the server limits it.
5. **Most important first**: what you see, then the condition.
6. **Not documentation.** One how-to sentence at most; no click-by-click procedure. A setting is
   named, in the mod's words, not explained.
7. **Where it applies goes last**: "(Fabric, Minecraft 26.3.)", or "Minecraft 1.20.6 and later".
   What needs the mod on the server is a full sentence.
8. **Keep only the numbers that give the scale**: 512 blocks, 4,000 blocks, 14 languages, versions.
9. **Server and privacy.** When the server shares something sensitive (player positions, the
   world seed), say plainly what it allows, who receives it and whether it is on by default.
   Neither minimise nor dramatise, and never soften such a sentence to make it shorter.
10. **One word per concept**:

    | Concept | English | French |
    |---|---|---|
    | Minecraft mobs | mobs | créatures |
    | Mobs and players together | entities (say "mobs and players" once) | entités |
    | Boats, vehicles | boats, vehicles | bateaux, véhicules |
    | Players | players | joueurs |
    | Players who logged off | offline players / players who logged off | joueurs déconnectés |
    | The mod's own birds | birds | oiseaux |
    | Mobs worked out from the seed, never seen (*Show Guessed Mobs*) | guessed mobs | créatures devinées |
    | The world seed | seed | seed (players' word, not *graine*) |
    | Past the render distance | distant, in the distance, from afar | lointain(e)s, au loin |
    | The game's render distance | render distance | distance d'affichage |
    | Pictures replacing 3D models | simplified images | images simplifiées |
    | What has no effect on the game | only visual | seulement visuel |
    | Mods that render blocks past the render distance | mods like Voxy and Distant Horizons | mods comme Voxy et Distant Horizons |
    | What they show | the blocks rendered by Voxy (never "terrain", but in the diagram's label) | les blocs rendus par Voxy |
    | Iris packs | shaders, shader pack | shaders, pack de shaders |
    | Versions from X on | Minecraft X and later | Minecraft X et plus |
    | Single player | single player | solo |
    | Players who have the mod | players with the mod | joueurs qui ont le mod |
    | What a visitor downloads | file, jar | fichier, jar |
    | A version for the testers | test build | version de test |

11. **Never change what a text describes.** Reword and cut freely, but keep the exact
    behaviour. When a sentence can be read two ways, keep the more cautious reading or ask the
    user; never invent a feature or a benefit.
12. **The mod's surprises are never described**, nor hinted at, and neither are the site's.

## Other languages

Every language says the same facts in its own natural way: rewrite the sentence, do not follow
the English word for word, and add nothing.

- **The game's own words** (mob, render distance, spyglass, single player) are Minecraft's
  official translation. **The mod's own words** come from its `lang/<lang>.json`, then from
  `changelog/<lang>.md`: seed, guessed mobs, offline players and simplified images keep the word
  used there, the same one on the whole site.
- **Register.** The site keeps its own: French **tu**, German **du** (CLAUDE.md), where the
  mod's changelog says *vous*. Other languages keep the register their file already has.
- Mod names, version numbers and `code` stay as they are.
- A button or a label that grows too long is reworded, not cut: check German at phone width.

## Before and after

| Draft | For players |
|---|---|
| Walks them on the ground of Voxy, Distant Horizons and other far-terrain mods, hidden behind their hills and in their fog. | They also walk on the blocks rendered by Voxy, Distant Horizons and similar mods. |
| Skips the mobs hidden behind hills, and plays simple animations instead of their AI: lower your simulation distance and keep a living world. | Distant mobs have no AI, only simple animations: you can lower your simulation distance and still see mobs far away. |
| Living Horizon complements the far-terrain mods below: mobs and players walk on their ground, hide behind their hills and take on their fog. It finds them on its own. | You see mobs and players on the blocks rendered by these mods, with nothing to set up. |
| Gives life to the distance. | Unlimited mob render distance. |
| From 2.3 on. Mobs and players on its terrain, behind its hills. | Mobs and players drawn on the blocks rendered by Distant Horizons. Version 2.3 and later. |
| This build starts in the game but nobody has reported it drawing in a world yet. | The game starts with this file, but nobody has told us yet if it works in a world. |
| Packs that ship Living Horizon. | These packs include Living Horizon. |
| **How it guesses** — When the game generates a chunk, it places its first animals with random draws made from the world's seed and the chunk's position. Living Horizon makes the same draws for the chunks not generated yet… | Land nobody has explored has mobs too, guessed from the seed: they may differ, or be gone, once you get there. |

## Before you finish

- Does every text start with what the player sees, gets or can do?
- Would each one make sense to a player who reads only that one?
- No image (life, horizon), slogan, hype or exclamation mark; nothing obvious; no code, key,
  rate or internal name outside the FAQ?
- Is every condition, version, limit and privacy statement still there?
- Is every guess called a guess, every sensitive server option said to be on or off by default?
- Same terms as the table and as the mod's language files, the site's register, in every
  language, and every language changed in the same change?
- Does it still fit: buttons, nav, tables and headings, in German and Japanese, at 390 px?
