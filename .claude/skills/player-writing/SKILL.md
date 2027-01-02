---
name: player-writing
description: Write, rewrite or review any text a visitor of the site reads, in the author's own way of writing - say what the mod renders, how far and with what, in the words players search for (mob render distance, entities, render and simulation distance, blocks rendered by Voxy, optimized), and cut every sentence a player would expect anyway. Covers headings, sentences, buttons, nav, captions, alt texts, aria-labels, empty and error states, page titles and meta descriptions, the feature cards, multiplayer, compatibility, FAQ, mods, modpacks, changelog, testing and support texts. Use for every text of `src/app/i18n/` and every visible text outside it, even one word on a button, before writing it, and when the user finds a text unclear, empty, too technical or not user-friendly.
---

# Writing for players

The site is read by Minecraft players deciding whether to install the mod, looking for a
download, or wondering why something does not show. It reads like a mod's page written by a
player who knows the game: what it does, how far, with what, and nothing else.

## The author's way of writing

This is how the author of the mod wants every text of the site. It comes before every other rule
here, and before the mod repository's own skills.

**Every sentence says something the mod does.** What is rendered, how far, in which conditions,
with which mods. If a player reads it and learns nothing they can use, it goes.

Ask four questions of each sentence, in this order:

1. **Would a player expect it anyway?** Then delete it. "You see them ride a horse, sail a boat or
   glide with an elytra", "hidden behind the hills", "the images turn smoothly": of course they do.
2. **Does it show what the feature brings?** A number, a setting, a distance, a mod's name, a
   limit. If there is none of these, it is probably empty.
3. **Is it an image?** Life, the horizon, the distance that wakes up: delete. "Gives life to the
   distance", "the horizon comes alive", "a living world", "they live on" mean nothing.
4. **Does it only explain the page?** "Drag the handle to compare": delete. A section whose pictures
   speak has a title and the description of each picture, nothing more.

**Use the words players search for**: mob render distance, entities, render distance, simulation
distance, rendered, optimized, chunks, blocks, FPS, Voxy, Distant Horizons.

**Be exact about what is meant.**

- **The mod never touches the game's render distance**: it is not a LOD mod, it has nothing to do
  with how far chunks and blocks are drawn. It plays on the **simulation distance**: Minecraft stops
  simulating entities past it, the mod renders them beyond. So the limit a text names, a label shows
  or a picture carries is the simulation distance, never the render distance in chunks. The only
  render distances that are ours are the **mobs'** and the **players'**: say whose. (The hero's
  sentence and the features' heading still say "render distance", in the author's own words.)
- **Distant mobs are not simulated.** They are fake mobs: copies of the real ones, with no AI,
  which imitate what could happen there. Never let a text suggest more simulation. They show where
  the game or the server last **simulated or loaded** the real mob, not where it "saw" it.
- **Entities** means mobs and players together.
- Mobs and players are drawn on **the blocks rendered by Voxy, Distant Horizons…**, never on their
  "terrain", which means nothing to a player. (Only the diagram's label says "far terrain".)
- **Where** is named: "in single player and on any server", "at any distance", never "everywhere".
- **No distance "by default"**: 512, 800 or 4,000 blocks say nothing, since it is a setting. Say that
  it is unlimited, and that it depends on how powerful the player's computer is.

**Settings are drawn, never named.** "With *Mob Render Distance* on *Unlimited*" is ugly in a
sentence. The sentence says what the player can do, and the setting follows as in the game's menu, to
move and with its tooltip: `{ settings: ['mobMaxDistance'] }` (README, *Settings*). Two settings that
go together are "these two settings". The tooltip already says the rest: do not repeat it.

**One setting per card, at most**, the one that shows what the feature can do: how far mobs are
rendered, how far birds fly, the preset. A player does not care for the others there: no ON / OFF, no
list of kinds, no Target FPS, no Max Mobs, never the same one twice on the page's cards. A card
without a setting is fine. The FAQ may show several, when the question is about them.

**"Only visual" is in bold** (`{ strong: 'Only visual' }`), at the start of its line.

**Make them want to find out.** What offline players do is not listed: "They have all kinds of
behaviours, for you to discover." Say that there is something to see, not what.

**Be honest about the cost.** The mod can slow a game down. Never say it is light, free or that you
can leave it on without a thought: say that it renders *in an optimized way*, how (simplified images,
no AI far away, a preset), and, in the FAQ, what can crash the game.

**Catch the player with the feature itself.** The line under the logo is the strongest one: "Unlimited
mob render distance." Strong because it is exact, not because it is pretty.

**Less text.** When in doubt between a shorter text and a longer one, the shorter one. When in doubt
between a sentence and nothing, nothing.

**French says "mobs"**, as players do, everywhere but in the names of the mod's settings, which are
the mod's own ("Distance d'affichage des créatures").

### The style to keep

The author read these and called them perfect. Read them before writing, and write the next ones the
same way: short, plain, spoken, each sentence a fact about the mod.

| French (the author's language) | English |
|---|---|
| Living Horizon affiche les entités au-delà de la distance de simulation du jeu, de manière optimisée. | Living Horizon renders entities beyond the simulation distance of the game, in an optimized way. |
| Attention, ce n'est pas de la simulation en plus. Les mobs lointains sont des copies des vrais mobs : pas d'IA, des animations simples, et des images simplifiées de loin. | This is not extra simulation. Distant mobs are copies of the real mobs: no AI, simple animations, and simplified images far away. |
| C'est illimité : jusqu'où tu peux aller dépend de la puissance de ta machine. | It is unlimited: how far you can go depends on how powerful your computer is. |
| Les mobs lointains sont des faux mobs : des copies non simulées des vrais. | Distant mobs are fake mobs: copies of the real ones, not simulated. |
| Les joueurs sont rendus à n'importe quelle distance. | Players are rendered at any distance. |
| Les joueurs qui se déconnectent restent sur ton monde et flânent jusqu'au retour du vrai joueur. | Players who log off stay in your world and wander around until the real player comes back. |
| Ils ont des comportements divers et variés, à toi de les découvrir. | They have all kinds of behaviours, for you to discover. |
| **Seulement visuel** : ils ne sont simulés que dans ton jeu, et les mobs les ignorent. | **Only visual**: they are simulated in your game only, and mobs ignore them. |
| Plus tu affiches de mobs, plus ça coûte de FPS. Un préréglage règle tout d'un coup. | The more mobs you render, the more FPS it costs. A preset sets everything at once. |

What they share: the mod, the mobs, the players or "you" as the subject; the present; one idea, then a
full stop; everyday words ("fake mobs", "wander around"); the honest part said as plainly as the rest.

### Never again

| Refused by the author | Why | Instead |
|---|---|---|
| Gives life to the distance. | An image | Unlimited mob render distance. |
| Animals, villagers, birds and other players keep living on the horizon | A list, and an image | All mobs and all players can now be rendered at any distance, in an optimized way, beyond your render and simulation distance. |
| Break the render distance limit. Mobs as far as you want, light on your game. | Not whose render distance, and a false promise | Break the entity render distance limit. Mobs and players as far as you want. |
| Same view. One mod. Drag the handle: on the left the far terrain is empty, on the right Living Horizon fills it with life. | Explains the page, and an image | Before / after |
| Shows them riding a horse, sailing a boat or gliding with an elytra. | Expected | (deleted) |
| Install it on your server to see every player, everywhere. | "Everywhere" says nothing | Install it on your server to see players at any distance. |
| Mobs and players on its terrain, behind its hills. | "Terrain" says nothing, the hills are expected | Mobs and players drawn on the blocks rendered by Distant Horizons. |
| Drop it in the folder and the horizon comes alive. | An image | Put the file in your `mods` folder. |
| Minecraft stops rendering entities (mobs and players) a few chunks away. | Makes no sense | Living Horizon renders entities beyond the simulation distance of the game, in an optimized way. This is not extra simulation. |
| A "Render Distance: 2 chunks" slider on the pictures, "Render / simulation distance" on the diagram | The mod does not touch the chunks | Simulation distance |
| 512 blocks by default, up to *Unlimited* with *Mob Render Distance*. | There is no default, and a setting named in the text | It is unlimited: how far you can go depends on how powerful your computer is. (then the slider) |
| Each mob shows where your game or the server last saw it. | Not "saw" | …where your game or the server last simulated or loaded the real mob. |
| With the mod on the server, even mobs you never met. | Useless there | In single player and on any server. |
| Players who log off stay rendered where they left. Near you, they walk around, sit, fish and sleep at night. | Flat, and a list | Players who log off stay in your world and wander around until the real player comes back. |

## Where it comes from

Under the author's way, this skill follows two skills of the mod repository
(MC-Skin-Creator/living-horizon): `changelog-writing` for the rules and the vocabulary,
`readme-writing` for the presentation. For the mod's own terms, follow the mod, and update the
table below when it changes a word.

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
   Ask it the four questions above. A text that passes stays as it is.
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
- **The feature comes first**, in the present: "All mobs are rendered beyond your simulation distance".
  The mobs, the players or "you" are the subject, never a verb alone ("Skips the mobs hidden behind
  hills").
- **Things that just work are not features.** What the mod does on its own (finding Voxy,
  reading the mobs around you) gets a few words where the player wonders about it ("Nothing to
  set up"), never a line in a list of features.
- **Say the limits a player needs to know**, plainly and where they will look for them: what is
  only visual, what is a guess, what needs the mod on the server, which versions, what can
  crash the game.
- **Summarise, do not enumerate**: a list only when each item is a thing the mod adds ("flocks, geese,
  birds of prey, gulls, ducks, and bats at night").
- **"Living Horizon"** for what the mod does, **"your game"** for what runs on the player's
  computer, **"the server"** for what a server with the mod does.
- Calm and factual: no exclamation marks, no hype ("amazing", "huge"), no jokes.

## Patterns

**The hero**: the line under the logo is what a player would type to find the mod. Then what it
does, in one sentence with the same words (all mobs, all players, any distance, optimized, beyond the
render and simulation distance), then "Works with" and the mods' names in turn, "including on the
blocks it renders".

**A section heading** (`eyebrow`, `title`, `accent`, `text`): the title and its highlighted end
read as one plain sentence, or a question the player asks ("Does it work with your mods?"). The
sentence under it adds the next thing to know; it never says the title again. A section whose
pictures speak for themselves has a title and nothing else: "Before / after", its scenes and what
each one shows. Never explain the page itself ("Drag the handle").

**A feature card** (`features.items.<feature>`): a plain name, then three to five lines (`lines`).
The first says what is rendered and how far. Then what it works with, what it guesses, what it costs,
with one setting drawn at most. "**Only visual**: …" comes last. `where` names the places: "In single
player and on any server."

**A FAQ answer**: the answer in its first words ("Yes.", "No, and it is on purpose:", "A little:",
"As far as you want."), then the one thing to know, then a pointer to the section that says more. The
question is what a player would type. Its address comes from its key, not its words
(`faq-groups.ts`): reword it freely, never rename the key.

**A card with a button** (testing, support, help): the title is what the visitor can do, the
sentence what it brings, the button the action.

**A button or a link**: a verb and what it acts on, or the page it opens, 1 to 4 words ("See
compatible mods", "Download the jar"). The same action has the same words everywhere.

**A label, a table cell, a stat**: the fewest words that make sense on their own, out of
context: "mods like Voxy supported", not "supported".

**A caption or an alt text**: what is in the picture, and how far away when that is the point:
"A village 1,500 blocks away", "Ghasts over the lava, beyond the simulation distance." An alt text starts with what kind of picture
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
   in your world), guessed mobs (worked out from the world's seed, never seen).
4. **Never over-promise.** What is guessed is said to be guessed, with its limit: "They may
   differ, or be gone, once you get there." No "every" or "any" where a setting, a
   distance or the server limits it, without saying so.
5. **Most important first**: what you see, then the condition.
6. **Not documentation.** One how-to sentence at most; no click-by-click procedure. A setting is
   drawn, and its own tooltip explains it.
7. **Where it applies goes last**: "(Fabric, Minecraft 26.3.)", or "Minecraft 1.20.6 and later".
   What needs the mod on the server is a full sentence.
8. **Keep only the numbers that give the scale**: how far a picture's village is, 14 languages,
   versions. Never a setting's default.
9. **Server and privacy.** When the server shares something sensitive (player positions, the
   world seed), say plainly what it allows, who receives it and whether it is on by default.
   Neither minimise nor dramatise, and never soften such a sentence to make it shorter.
10. **One word per concept**:

    | Concept | English | French |
    |---|---|---|
    | Minecraft mobs | mobs | mobs |
    | Mobs and players together | entities (say "mobs and players" once) | entités |
    | Boats, vehicles | boats, vehicles | bateaux, véhicules |
    | Players | players | joueurs |
    | Players who logged off | offline players / players who logged off | joueurs déconnectés |
    | The mod's own birds | birds | oiseaux |
    | Mobs worked out from the seed, never seen (*Show Guessed Mobs*) | guessed mobs | mobs devinés |
    | The world seed | seed | seed (players' word, not *graine*) |
    | Past the simulation distance | beyond your simulation distance, distant, far away | en dehors de / au-delà de ta distance de simulation, lointain(e)s, au loin |
    | A distant mob | a copy of the real mob, not simulated | une copie non simulée du vrai mob |
    | Draw on the screen | render, show | afficher, rendre |
    | The mod's own distance | mob render distance, entity render distance | distance d'affichage des mobs, des entités |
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

More drafts and what they become, besides *Never again*:

| Draft | For players |
|---|---|
| Walks them on the ground of Voxy, Distant Horizons and other far-terrain mods, hidden behind their hills and in their fog. | Also works on the blocks rendered by Voxy, Distant Horizons and similar mods. |
| Skips the mobs hidden behind hills, and plays simple animations instead of their AI: lower your simulation distance and keep a living world. | Distant mobs have no AI, only simple animations: you can lower your simulation distance and still see mobs far away. |
| They land on trees, roofs, fields, beaches and ponds, and scatter when you come close. | You choose how far they fly, and which ones show. (then the two settings) |
| A beta, built with its players. | The mod is in beta: help test it. |
| This build starts in the game but nobody has reported it drawing in a world yet. | The game starts with this file, but nobody has told us yet if it works in a world. |
| Packs that ship Living Horizon. | Modpacks with Living Horizon. |

## Before you finish

Run this from the root of the site. It looks for the words the author refused. It must print nothing
but the diagram ("far terrain", "terrain lointain") and the author's own answer on AI:

```bash
grep -nEi "horizon comes|comes? alive|living world|lives? on|gives life|terrain|everywhere|light on|light enough|behind (its|their|the) hills|drag the|by default|last saw|[0-9]+ blocks by|em: " src/app/i18n/en.ts | grep -v "farTerrain: {\|/\*\*"
grep -nEi "prend vie|monde vivant|de vivre|donne vie|terrain|partout|alourdir|légers? pour|derrière (ses|leurs|les) collines|poignée|créature|par défaut|l'a vu|les a vus|em: " src/app/i18n/fr.ts | grep -v "farTerrain: {"
```

- Does every sentence pass the four questions?
- Would each one make sense to a player who reads only that one?
- No slogan, hype or exclamation mark; no code, key, rate or internal name outside the FAQ?
- Is every condition, version, limit and privacy statement still there?
- Is every guess called a guess, every sensitive server option said to be on or off by default?
- Same terms as the table and as the mod's language files, the site's register, in every
  language, and every language changed in the same change?
- Is every setting drawn, none named in a sentence? No chunks' render distance anywhere?
- Does it still fit: buttons, nav, tables and headings, in German and Japanese, at 390 px?
