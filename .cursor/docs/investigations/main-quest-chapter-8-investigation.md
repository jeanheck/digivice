# Main quest 117–138 — chapter 8 (Salvando o mundo!)

Domain: quest
Item/Event: main quest steps 117–138, plus wild / NPC / boss battles on the same path
Location: towers → Asuka Admin → Gunslinger → Command Room → ending

Integrated 2026-12-29 as chapter 8. Steps without their own flag reuse the next flagged step. Former steps 117 (Amaterasu City) and 120 (Login Room) were removed on 2026-12-29: they had no sticky flag. Snapshot filenames still use the original capture numbering (`before/after-{117..140}.bin`).

## Gameplay context

- Snapshots taken 2026-12-28 under `Tools/MemoryScanner/Snapshots/`: `before/after-{117..140}.bin`, with `after-124-a/b/c` and `after-140-a/b/c/d`.
- Battle dumps: `venommyotismon-wild`, `infermon-wild`, `metal-soldier-*`, `metal-soldier-2-*`, `metalseadramon`, `armageddemon`, `lord-megadeath-*`, `galacticmon*`.
- Party in these snaps: Kotemon / Renamon / Patamon. Rewards below are Kotemon fighting alone (Renamon and Patamon EXP unchanged).
- Chapter 7 ends at step 116. Story counter at `before-117` is `0x26`.
- Sticky = clear before the event, set after, still set in `after-140-d`. Save-band compares used `0x48000`–`0x4C000` with the usual noise filters.

## Confirmed addresses

Suggested JSON (not applied): `App/src/data/memory-addresses/quests/main-quest-addresses.json`.

| Step | Event (from maps / dumps) | MapId | Address | Mask / value | Evidence |
|------|---------------------------|-------|---------|--------------|----------|
| 117 | Qing Long Tower | `029E` | `0x4B3AC` | `0x02` | `0x3D→0x3F`; byte already holds MQ 37 `0x04` and 46 `0x08` |
| 118 | Gale Tower | `0231` | `0x4B3AD` | `0x04` | `0xD3→0xD7`; byte already holds MQ 29 `0x10` |
| 119 | Enter Asuka Master Room | `0217`→`0218` | `0x4B3EB` | `0x02` | `0x00→0x02` |
| 120 | Master Room → A.o.A HQ | `0219` | — | — | map change only; counter `0x26→0x27` happens later, between 120 and 121 |
| 121 | Go to Amaterasu Bridge | `028C`→`0272` | `0x4B3EB` | `0x04` | `0x02→0x06` |
| 122 | HQ conversation | `0288` | `0x4B3EB` | `0x10` | after-a (`0287`) and after-b (`0288`) only change MapId; after-c sets `0x06→0x16` and counter `0x27→0x28` |
| 123 | Enter Gunslinger 1F | `0288`→`02DD` | `0x4B3DB` | `0x20` | `0x1F→0x3F`; map-visited bit, sticky; no return to the previous world |
| 124 | After VenomMyotismon | `02DD` | `0x4B3EB` | `0x20` | `0x16→0x36`; also `0x4B3BC` `0x04`. Flags set after the reward screen, not during the fight |
| 125 | Enter Gunslinger 2F | `02DD`→`02DE` | `0x4B3DB` | `0x40` | `0x3F→0x7F`; map-visited |
| 126 | Metal soldier 1 | `02DE` | `0x4B3EC` | `0x01` | `0x00→0x01`; already set mid-battle |
| 127 | Back to 1F | `02DE`→`02DD` | — | — | map change only |
| 128 | MetalSeadramon(Black) | `02DD` | `0x4B3EB` | `0x40` | `0x36→0x76`; also `0x4B3BC` `0x08`. Already set mid-battle |
| 129 | To 2F | `02DD`→`02DE` | — | — | map change only |
| 130 | Metal soldier 2 | `02DE` | `0x4B3EC` | `0x02` | `0x01→0x03`; already set mid-battle |
| 131 | Back to 1F | `02DE`→`02DD` | — | — | map change only |
| 132 | 1F event | `02DD` | `0x4B3EB` | `0x80` | `0x76→0xF6`; also `0x4B3BC` `0x10` |
| 133 | To 2F | `02DD`→`02DE` | — | — | map change only; counter `0x28→0x29` between 132 and 133 |
| 134 | Armageddemon | `02DE` | `0x4B3EC` | `0x08` | `0x07→0x0F`; already set mid-battle. `0x04` set earlier, between 133 and 134 |
| 135 | Enter Command Room | `02DE`→`02DF` | `0x4B3DB` | `0x80` | `0x7F→0xFF`; map-visited |
| 136 | Lord MegaDeath | `02DF` | `0x4B3EC` | `0x10` | `0x0F→0x1F`; already set mid-battle |
| 137 | Command Room follow-up | `02DF` | `0x4B3EC` | `0x20` | set between `after-138` and `before-139` (`0x1F→0x3F`); `before-139` and `after-139` are identical |
| 138 | Galacticmon / ending | `02DF` | `0x4B370` | value `0x2D` (`0x01`+`0x04`+`0x08`+`0x20`) | no `0x4B3xx` win bit. See step 138 below |

`0x4B3EB` bits `0x01` and `0x08` never set in this path (`after-140-d` = `0xF6`).
`0x4B3BC` also holds Sun Trophy / rematch step 4 mask `0x80`. Chapter-8 masks `0x04` / `0x08` / `0x10` do not collide with that bit. The same three events also set `0x4B3EB`; prefer `0x4B3EB` if a single flag is enough.

`0x4B3DB` already used as map-visited: `0x04` `02DA`, `0x08` `02DB`. New bits `0x20` / `0x40` / `0x80` follow the same pattern for `02DD` / `02DE` / `02DF`.

### Step 122 afters

| Snap | Map | Quest flags |
|------|-----|-------------|
| `after-124-a` | Master Room `0287` | unchanged |
| `after-124-b` | HQ `0288` | unchanged |
| `after-124-c` | HQ `0288` | `0x4B3EB` `+0x10`, counter `0x28` |

Use `after-124-c`.

### Step 123

The only sticky save flag is `0x4B3DB` `0x20`. It behaves like the other Gunslinger / Command Room visit bits. There is no separate story bit. Because the map change cannot be undone, this visit bit can stand in for the step, same idea as MQ 114 using the Master Room enter bit.

### Step 138 afters

| Snap | Map | Counter | Notes |
|------|-----|---------|-------|
| battle start `galacticmon*` | `0600` (field `02DF`) | `0x29→0x2B` | no new `0x4B3xx` bit |
| `after-140-a` | credits `0E0C` | `0x2B` | counters `0x48DDC`/`DDD`/`DF7` decrement by 1 |
| `after-140-b` | Corner Street `02D7` | `0x2B` | still not `0x2D` |
| `after-140-c` | Login Room `0276` | `0x2D` | first snap with `0x2D` |
| `after-140-d` | Main Lobby `0273` | `0x2D` | also `0x4B3F7` `0x04→0x24` (map-like, already discarded in chapter 7) |

No sticky win bit in `0x4B3xx`. Encoding `0x2B` is unsafe: bit `0x02` of the counter is set at `0x2B` and clear at `0x2D`, and 138 is currently the last step so cascade cannot hold it. Bit `0x04` alone is also unsafe: set at chapter start (`0x26`/`0x27`), clear later, set again at `0x2D`.

Best current completion marker: `0x4B370` value `0x2D`, after the player is back in Login Room / Main Lobby. `after-140-a` and `after-140-b` would still read incomplete.

`0x2D` as “all masks set” does not fire early on this save: `0x25` lacks `0x08`; `0x26`/`0x27` lack `0x01` and `0x08`; `0x28`/`0x29` lack `0x01` and `0x04`; `0x2B` lacks `0x04`.

## Battles

Kotemon alone. DVEXP measured on active digievolution 389 (Kyukimon, tier 2, level 96–97, still the 10-per-level regime; gains of 14–15 are above the usual battle cap of 10 and match `floor(10 × enemyLevel / 38)`).

| Dump | Group | memoryId | Live match | Rewards |
|------|-------|----------|------------|---------|
| `venommyotismon-wild` | 140 | 236 | wild `enemy.json` 177, lv55 HP1440, attrs 750/510/725/600/480, all resists 430 | +277 EXP, +530 bits, +14 DVEXP; after previous `1400` |
| `infermon-wild` | 135 | 245 | wild 172, lv55 HP1440 | no EXP / bits; `before-127` previous map `0600` |
| metal soldier 1 and 2 | 194 | 245 + 251 | Infermon 172 + Apokarimon 178 (lv56 HP1464, 518/762/885/762/488) | each fight +558 EXP, +1080 bits, +14 DVEXP |
| `metalseadramon` | 185 | 432 | MetalSeadramon(Black) 222/723, lv54 HP1416, 502/738/712/738/472 | no EXP / bits; `after-130` previous map `0600` |
| `armageddemon` | 144 | 382 | wild 181, lv56 HP2196, 610/762/502/518/610 | +279 EXP, +600 bits, +14 DVEXP |
| Lord MegaDeath | 33 | 439 / 440 / 441 | no `enemy.json` rows. Fujinmon HP4464 620/620/900/620/620 Wind 440; Suijinmon HP2976 930/620/600/620/744 Water/Machine 440; Raijinmon HP2976 434/930/900/930/496 Water/Thunder 440. All lv57, species rare | +1700 EXP, +3000 bits, +15 DVEXP; Kotemon lv38→39 |
| Galacticmon | 324 | 442 / 466 / 467 | no `enemy.json` rows. Body HP5040 lv65 700/700/680/700/560; tail/cannon 466 HP3600; head 467 HP5400 750/750/730/750/600 all resists 505 | no EXP / bits through `after-140-d` |

Metal soldier rewards equal the sum of the two wild catalog rows (276+282 EXP, 530+550 bits).

Enemy definition table found at `0x0C965C` (stride `0x46`). An earlier hit at `0x0B02BC` was a false positive. Table attrs match the live combatant pair for the ids above.

Galacticmon phases rewrite slot 0: start body 442 with 466 and 467 in the other slots; cannon snap slot 0 = 466; head snap only slot 0 = 467. Combatant pair can lag one action (cannon snap still showed body attrs; Raijinmon attrs appear in `lord-megadeath-raijinmon-b`).

Lord MegaDeath and metal-soldier flags set on battle start, same pattern as chapter 7 MAGAMI fights. Wild VenomMyotismon does not set the step-124 flags; those set after the reward screen.

Maps `02DD` / `02DE` / `02DF` exist in `map.json` with `theme: undefined` and no enemy lists. Groups 135 / 140 / 144 / 185 / 194 / 33 / 324 are not in `npc.json`.

## Discarded / secondary

| Address | Reason |
|---------|--------|
| `0x48ABC` | Transient dialog byte on former steps 117 (Amaterasu City) and 120 (Login Room); those steps were removed |
| `0x4B40C` | Toggles on map / battle transitions |
| `0x4B404`–`0x4B407` | Card-battle id; `0` in battle, `FF` outside. `before-136` was taken while it was `0` |
| `0x4B370` `0x27` / `0x28` / `0x29` / `0x2B` | Counter beats; later bits toggle. `0x2B` is battle start of 138, not completion |
| `0x48DDC` / `0x48DDD` / `0x48DF7` | Decrement by 1 after the ending; not flags |
| `0x4B3F7` `0x20` | Map-like on Main Lobby after the ending |
| `0x4B3F3` `0x02` | Sets with `0x4B3EC` `0x04` between 133 and 134; secondary |
| `0x4B3BC` `0x04`/`0x08`/`0x10` | Parallel to `0x4B3EB` on 124 / 128 / 132 |
| `0x4B3EC` `0x04` | Sets in the `0E09` cutscene gap before Armageddemon, not on the 133 map change |

## Related (same region)

- `0x4B370`: `0x26` (117–120) → `0x27` (121–122-b) → `0x28` (122-c–132) → `0x29` (133–138 before) → `0x2B` (battle / credits / Corner Street) → `0x2D` (Login Room / Main Lobby). `0x2A` and `0x2C` were not observed.
- Player tiles (journal markers): 117 `60.0,17.9` `029E`; 118 `68.5,47.8` `0231`; 122-c / 123 `23.4,45.1` `0288`; 124 `15.1,33.8` `02DD`; 126 after `33.6,70.8` `02DE`; 128 after `88.0,16.5` `02DD`; 130 after `96.0,25.1` `02DE`; 132 `81.2,17.9` `02DD`; 134 after `38.1,28.1` `02DE`; 136–138 `63.2,43.0` `02DF`.

## Status

- [x] Confirmed from snapshots 2026-12-28
- [x] Integrated in Definitions JSON
- [x] Retrofed to memory-regions.md / patterns/*.md
- [x] Removed former steps 117 and 120 (no sticky flag) and renumbered 2026-12-29
