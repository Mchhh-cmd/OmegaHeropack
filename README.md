# Omega Marvels Heropack

A heropack for **Fisk's Superheroes** (Minecraft Java Edition 1.7.10 + Forge).

## Characters

| Hero | Tier | Abilities | Tool |
|------|------|-----------|------|
| Infinity Hulk (`omega:infinity_hulk`) | 10 | Gamma Blast beam, mega leaps, gamma regeneration, bullet/explosion immunity, potion immunity | Gamma Gauntlets |
| Rune King Thor (`omega:rune_king_thor`) | 10 | God Blast beam, full controlled flight with boost, Odinforce regeneration, lightning/explosion immunity | Mjolnir |
| Sentinel (omega:sentinel) | 9 | Twin eye Plasma Beams, heavy controlled flight, metal skin, bullet/explosion immunity, arrow catching | Sentinel Plasma Blade |

All three heroes get space breathing (BREATHE_SPACE) and a scaled model (Hulk 1.25x, Sentinel 1.6x).

## Install

1. Install [Fisk's Superheroes](https://www.curseforge.com/minecraft/mc-mods/fiskheroes) (1.7.10).
2. Drop `omega-marvels-heropack.zip` (do **not** unzip) into your heropack folder
   (in game: Options -> HeroPacks -> Open heropack folder).
3. Restart the game or run `/fiskheroes reload --resources`.
4. The suits appear in the Suit Database under "Omega Marvels".

## Structure

```
heropack.json
heropack.png
assets/omega/
  data/heroes/*.js          hero definitions
  data/powers/*.json        custom power sets (modifiers)
  data/fisktag/weapons/*.json  melee tools (Mjolnir, Gamma Gauntlets, Sentinel Blade)
  renderers/heroes/*.js     per-hero renderers (textures, beams, Thor's cape, flight anims)
  models/beams/*.json       laser beam resources
  textures/heroes/*.png     suit skins + cape
  textures/fisktag/weapons/*.png  tool item icons
```

## Customization

- Textures are simple generated placeholders - feel free to redraw the PNGs in
  `textures/heroes/` (64x64 player-skin layout, cape is 64x32) and the tool icons
  in `textures/fisktag/weapons/` (32x32). Keep the same file names.
- Ability numbers (damage, range, flight speed, leap height) live in
  `assets/omega/data/powers/*.json`.
- Stats (punch damage, speed, jump) live in `assets/omega/data/heroes/*.js`.
- Beam colors/size live in `assets/omega/models/beams/*.json` and the renderers.

## License

CC0 - use, edit and share freely. Fisk's Superheroes is by FiskFille; this pack
only adds content and includes no mod code.
