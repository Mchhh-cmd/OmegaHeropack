# Omega Marvels Heropack

A heropack for **Fisk's Superheroes** (Minecraft Java Edition 1.7.10 + Forge),
built for mod version **2.4.0**.

## Characters

| Hero | Tier | Abilities | Tool |
|------|------|-----------|------|
| Infinity Hulk (`omega:infinity_hulk`, *What If...?*) | 10 | Banner -> Hulk transformation (keybind 3), Gamma Blast eye beams, **Thunderclap ground smash** (keybind 2), mega leaps, gamma regeneration, bullet/explosion immunity, potion immunity | Gamma Gauntlets |
| Rune King Thor (`omega:rune_king_thor`) | 10 | God Blast beam, **Odin Blast charged beam** (keybind 3, hold to charge), **summoned lightning while aiming** (aims at targets like Shazam), super speed toggle, full controlled flight with boost, Odinforce regeneration, lightning/explosion immunity | Mjolnir |
| Sentinel (`omega:sentinel`) | 9 | Twin eye Plasma Beams, **Plasma Volley hand beam** (keybind 2), **Plasma Cannon charged blast** (keybind 3, hold to charge), heavy controlled flight, metal skin, bullet/explosion immunity, arrow catching | Sentinel Plasma Blade |

Sizes: Hulk 1.35x, Sentinel 1.8x, Thor 1.05x.

Every hero uses a full script renderer, so you get the superhero flight pose
(arms out / dive), the hovering idle animation, animated capes (Thor) and all
beam effects rendered from the hands, arms and eyes.

## The Hulk transformation

While wearing the Infinity Hulk suit you start as **Bruce Banner** (weak, slow).
Press the **Transform** keybind (slot 3) to transform into the Hulk: big size,
huge punch damage, gamma blasts, thunderclap shockwaves, leaps and
regeneration. Transform back the same way. The Banner/Hulk state is remembered
even without the suit (but resets on death).

## Install

1. Install [Fisk's Superheroes](https://www.curseforge.com/minecraft/mc-mods/fiskheroes) (1.7.10, 2.4.0+).
2. Drop `omega-marvels-heropack.zip` (do **not** unzip) into your heropack folder
   (in game: Options -> HeroPacks -> Open heropack folder).
3. Restart the game or run `/fiskheroes reload --resources`.
4. The suits appear in the Suit Database under "Omega Marvels".

## Structure

```
heropack.json
heropack.png
assets/omega/
  data/heroes/*.js              hero definitions (stats, keybinds, transformation logic)
  data/powers/*.json            custom power sets (modifiers)
  data/fisktag/weapons/*.json   melee tools (Mjolnir, Gamma Gauntlets, Sentinel Blade)
  models/heroes/*.json          JSON hero renderers (fallback: textures, beams, Thor's cape)
  models/beams/*.json           laser beam resources
  models/tabula/*/*.tbl         Tabula 3D models for the FiskTag weapons
  renderers/heroes/*.js         script hero renderers (flight/hover animations, cape, beams,
                                Banner <-> Hulk texture swap)
  renderers/fisktag/weapons/*.js  script weapon renderers (3D first/third-person models)
  textures/heroes/*.png         suit skins + Banner skin + cape
  textures/items/heroes/*.png   suit item icons (helmet/chest/legs/boots per hero)
  textures/fisktag/weapons/*.png  weapon model textures
```

## Customization

- Suit skins are in `textures/heroes/` (64x64 player-skin layout, cape is 64x32).
  `infinity_hulk_banner*.png` are the pre-transformation Bruce Banner skins.
- Suit inventory icons are in `textures/items/heroes/` (`_0` helmet, `_1`
  chestplate, `_2` leggings, `_3` boots).
- Ability numbers (damage, range, flight speed, leap height) live in
  `assets/omega/data/powers/*.json`.
- Stats (punch damage, speed, jump) live in `assets/omega/data/heroes/*.js`.
- Beam colors/size live in `assets/omega/models/beams/*.json` and the
  `models/heroes/*.json` renderers.

## License

CC0 - use, edit and share freely. Fisk's Superheroes is by FiskFille; this pack
only adds content and includes no mod code.
