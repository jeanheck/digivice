# RAM Regions

PS1 save RAM: **2 MiB** snapshot (`0x0`–`0x1FFFFF`). MemoryScanner `compare` defaults to
**quest** region (`0x48000`–`0x4D000`); typed commands default to **full** RAM.
Use `--size 4` for Int32 counters (blast gauge, EXP, Bits).

This file is **incrementally maintained** by the memory-compare skill after
each investigation. Append new entries; do not remove without strong evidence.

---

## Player

| Address | Field | Source |
|---------|-------|--------|
| 0x00048D88 | Player name buffer (10 bytes, custom charset) | **not read** by Digivice — see `digivice-business.mdc` |
| 0x00048DA0 | Player bits (money etc.) | player-addresses.json — **volatile** |
| 0x0004B3F8 | MapId | player-addresses.json — changes on map transition; **`0x0700`** = in card battle screen |
| 0x0004B400 | PreviousMapId | player-addresses.json — map just left on each transition; during card battle holds pre-battle world MapId (e.g. `0x0200` Genji, `0x021D` Natsumi) |
| 0x0004B404 | Card battle config id (Int32) | **integrated** — [`card-battle-addresses.json`](../../../App/src/data/memory-addresses/card-battle-addresses.json) `id` → `CardBattle.Id`; maps to `cardBattles.*.id` in tamer/duel-island JSON; Genji `first=1` / `second=2` (confirmed); other NPCs provisional on `first` only; `0` outside card battle |
| 0x0004B40C | Card battle id mirror (Int32, suspected) | genji first mid-battle mirrored `1`; second series `0`; not needed for Digivice |
| 0x0004B41C | Card deck level (Int32, suspected) | genji mid-battle — `4` (matches RA deck-level note); not config id |
| 0x0004B410 | Field MapId (Int16) — mirrors MapId on field, keeps the field map during battle (`0600`) | seabed-routing investigation; server scan 2026-11-04 |
| 0x0004B420 | Card battle context id (Int32) | card-battle-natsumi — `0x23` (35) in card battle vs `0x03` in digimon battle; Genji card battle `0` |
| 0x00048D78 | SeabedRoute | player-addresses.json — seabed corridor; Mobius constant `0x01`; **Circuit route id** (`0x01` / `0x02` / `0x08` Asuka→Amaterasu; `0` on surface) |
| 0x00048D7A | MapVariant | player-addresses.json — seabed submerged; Mobius cell-pair `1`–`8`; **Circuit: tile variant — key `(D78, MapId, D7A)`** |

See also **Map / location** for seabed routing fields (including investigation-only mirrors).

## Map / location

| Address | Field | Source |
|---------|-------|--------|
| 0x0004B3F8 | Current MapId | player-addresses.json — **`0x0700`** = card battle screen |
| 0x0004B400 | PreviousMapId (rolling) | player-addresses.json — map just left on each transition; during card battle = world map before `0x0700` |
| 0x0004B404 | Card battle config id (Int32) | **integrated** — see Player section; Genji first/second = `1`/`2`; others via `cardBattles.*.id` |
| 0x0004B410 | Field MapId (Int16) — mirrors MapId on field, keeps the field map during battle (`0600`) | seabed-routing investigation; server scan 2026-11-04 |
| 0x0004B420 | Card battle context id (Int32) | card-battle snapshots — Natsumi `0x23` in card battle; role TBD |
| 0x00048D68 | PreviousMapId mirror (player block) | seabed-routing investigation — mirrors `0x4B400` |
| 0x00048D78 | SeabedRoute (corridor / dock pair) | player-addresses.json — set on dive; Mobius always `0x01`; Circuit route id `0x01`/`0x02`/`0x08`/… (`0` surface) |
| 0x00048D7A | MapVariant / Mobius cell-pair | player-addresses.json — seabed submerged `0`/`1`; Mobius pair `1`–`8`; Circuit tile in key `(D78, MapId, D7A)` |
| 0x0000E2E0 | Player facing / direction (0–3) | map-subzones — discarded as area index; all forward-facing snaps = 1 |
| 0x0004DE30 | Zone resource pointer (suspected) | map-subzones — PSX `0x801Fxxxx`; companions `0x4DE34`/`38` fixed |
| 0x00048D82 | Room / sub-area byte (suspected) | map-subzones — volatile; not stable named-area enum |
| 0x00048D6D | Player tile X (u16) | map-subzones — use with Makisha grids |
| 0x00048D71 | Player tile Y (u16) | map-subzones — use with Makisha grids |
| 0x00048D6C – 0x00048D84 | Spawn / transition block (i32 coords noisy) | seabed-routing investigation |

Details: [seabed-routing-investigation.md](../../docs/investigations/seabed-routing-investigation.md),
[mobius-desert-investigation.md](../../docs/investigations/mobius-desert-investigation.md),
[circuit-board-routing-investigation.md](../../docs/investigations/circuit-board-routing-investigation.md),
[map-subzones-investigation.md](../../docs/investigations/map-subzones-investigation.md).

## Party

| Address | Field | Source |
|---------|-------|--------|
| 0x00048DA4 | Party slot 1 | party-addresses.json |
| 0x00048DA8 | Party slot 2 | party-addresses.json |
| 0x00048DAC | Party slot 3 | party-addresses.json |

## Quest / progress flags

Definitions root: `App/src/data/memory-addresses/quests/`

| Range / Address | Purpose | Source |
|-----------------|---------|--------|
| 0x0004B370 | Main quest + auction story window | `quests/main-quest-addresses.json`; Divine Barrier investigation |
| 0x0004B38A | Auction instance consumed (bits `0x01`–`0x80`) | **integrated** — `auction-addresses.json` (DivineBarrier, HazardShield, SniperShield, DramonShield, YinYangWand, HazardFang, SniperCannon, RoninBlade) |
| 0x0004B38B | Auction instance consumed (bits `0x01`–`0x80`), continues `0x4B38A` | **integrated** — `auction-addresses.json` (SniperGoggle `0x01`, DivineCrown `0x02`, BraveHelmet `0x04`, RoninHelmet `0x08`, YinYangSuit `0x10`, RoninArmor `0x20`, WildSuit `0x40`, BraveArmor `0x80`); `*-before-buy` / `*-after-buy` 2026-12-29 |
| 0x0004B38E | Legendary weapons | `quests/legendary-weapons/` — Eternally 0x01, Invincible 0x02, Muramasa 0x04, Super Nova 0x08, Punishment 0x10 |
| 0x0004B3B6 – 0x0004B3FF | Main quest steps | `quests/main-quest-addresses.json` |
| 0x0004B3DF bit `0x20` | Genji tutorial digimon battle done (suspected) | genji-before/after-first; MQ step 44 uses same byte `0x10` |
| 0x0004B370 (value) | Story counter — increments on chapter beats (`0x14`→`0x15` staff pass, `0x16` Datamon gate, `0x17` entering A.o.A HQ) | MQ 62–88 snapshots; not a flag byte in this arc |
| 0x0004B392 – 0x0004B395 | Admin Center tamer battle win bits (sticky) | MQ 62–88 snapshots — MQ steps 67–78; optional tamers `0x4B395` `0x01`, `0x4B394` `0x01`, `0x4B393` `0x20` |
| 0x0004B3BA – 0x0004B3BB | Master Room letter puzzle (M-O-N-S-T-E-R) | MQ 62–88 snapshots — steps 80–86; parallel sequence `0x4B3B9` `0x80` → `0x4B3BA` `0x10` also lights per letter |
| 0x0004B3E7 | A.o.A arc story flags (`0x04` tamer 13, `0x08`+`0x10` Vennmon, `0x20` before Master Room, `0x40` 1st security, `0x80` Game Master) | MQ 62–88 snapshots |
| 0x0004B3C0 / 0x0004B3C2 / 0x0004B3C3 / 0x0004B3C8 | Door / map visited flags (suspected) — flip on entering areas, not quest steps | MQ 62–88 snapshots |
| 0x00048F3x – 0x00048F4x | Side quest flags | `quests/side-quests/*.json` |
| 0x0004B370 (value) | Story counter continues in Amaterasu arc (`0x18`→`0x1F` over current MQ 89–98); exact values `0x19` / `0x1A` used as bitmasks for MQ 89 (prison) / 90 (Patamon) | Amaterasu arc snapshots (old numbering 89–100) — counter, not a flag |
| 0x0004B3E8 | Amaterasu arc battle flags (`0x02` Bulbmon, `0x04` Zhu Que Leader) | Amaterasu arc snapshots — current MQ steps 92, 96 |
| 0x0004B3F2 / 0x0004B3F3 | Story flags (`0x4B3F2` `0x08`+`0x80` Qing Long Leader; `0x4B3F3` `0x01` Phoenix Bay soldier, alternative) | MQ 89–99 snapshots |
| 0x0004B3E6 | North Sector story byte — sequential bits: `0x01` Fire Knight win, `0x02` Dark Knight battle start, `0x04` Dark Knight win, `0x08` entering `02DB`, `0x10` Robot/Mech Soldier battle start (optional), `0x20` set while exploring `02DB` after Robot (not the win) | North Sector snapshots 2026-11-05 — **integrated** as MQ steps 100 (`0x01`), 101 (`0x04`); `0x10` is optional NPC battle, not an MQ step |
| 0x0004B3EE | Amaterasu dungeon Masters — sequential bits: Ice Master start `0x04` / win `0x08`, Fire Master start `0x10` / win `0x20`, Dark Master start `0x40` / win `0x80` | Amaterasu Masters snaps 2026-12-05 — **integrated** as `iceMaster` / `fireMaster` / `darkMaster` win bits in `npc-addresses.json` |
| 0x00042B2C | Rockmon wild encounter `groupId` **71** (memoryId 108) on Circuit Board `02E9` | `rockmon.bin` 2026-12-05 — **integrated** on enemy `108` + `map.json` `02E9` |
| 0x0004B3DB | Map visited flags (suspected) — `0x04` `02DA`, `0x08` `02DB`; chapter 8 adds `0x20` `02DD`, `0x40` `02DE`, `0x80` `02DF` | North Sector snapshots 2026-11-05; MQ 123/125/135 snapshots 2026-12-28 |
| 0x0004B380 / 0x0004B381 | Chest-like flags (suspected) — gain bits alongside item-like `0x48E7B` / `0x48E90` `0→1` on `02DB` | North Sector snapshots 2026-11-05 |
| 0x0004B3D1 – 0x0004B3D5, 0x0004B3DC | Map visited flags (suspected) — gain bits on entering Amaterasu maps, between quest snapshots | MQ 89–99 snapshots |
| 0x00048DC1 / 0x00048DC6 / 0x00048DC7 / 0x00048F3C | Important-item-like possession `0→1` (Digi-Egg; Qing Long Leader; Zhu Que Leader; Kenny) | MQ 89–99 snapshots — not in `important-items-addresses.json` |
| 0x00048DBC | Genbu Leader battle won `0→1` (suspected) — next to leader flags `0x48DB9` Seiryu / `0x48DBA` Suzaku / `0x48DBB` Byakko (`npc-addresses.json`) | MQ 100 snapshots — only save-RAM change; no `0x4B3xx` bit. **Integrated** as main quest step 98 (was 100 before 2026-11-05 renumbering); not yet in `npc-addresses.json` |
| 0x00049528 / 0x0004952A | Kotemon block `+0x8C` / `+0x8E` (`0→0x1B`, `0→1`) after Genbu Leader battle — digimon field, not quest | MQ 100 snapshots — discard for quests |
| 0x0004AFC0 (Int16) | `1206→1` after Genbu Leader battle — unknown counter, not a flag | MQ 100 snapshots — discard |
| 0x0004B3E9 | Chapter 7 story byte — `0x01`+`0x02` Lisa/Master Room (MQ 103), `0x04` Bai Hu start, `0x08` Xuan Wu start, `0x10` Amaterasu Bridge (MQ 108), `0x40` Royal Guard start | MQ 103–115 snapshots 2026-12-22 — **integrated** |
| 0x0004B3EA | MAGAMI President battle start `0x80` (`0x64`→`0xE4`); stays set after win, no extra win bit | `after-magami-president.bin` 2026-12-22 — **integrated** as MQ 116 |
| 0x0004B396 – 0x0004B398 | MAGAMI soldier / Royal Guard bits (set on battle start): `0x4B396` `0x08` lobby (MQ 109) / `0x80` 1F (MQ 110) / `0x20` optional; `0x4B397` `0x10` / `0x08` 2F soldiers (MQ 111–112); `0x4B398` `0x01` 2F attacker (MQ 113) / `0x08` Knightmon (MQ 115) | MQ chapter 7 snapshots 2026-12-22 — **integrated** |
| 0x0004B396 – 0x0004B399 | Amaterasu Admin optional NPC win bits (set on battle start): `0x4B396` `0x40` 1F soldier, `0x20` second 1F soldier (confirmed 2026-12-28); `0x4B397` `0x01`/`0x02`/`0x04` stairs soldiers, `0x20`/`0x40` 2F soldiers; `0x4B398` `0x40`/`0x20`/`0x10` B1F soldiers, `0x02` 2F terrorist; `0x4B399` `0x01`/`0x02` B1F terrorists | `*-optional-*.bin` 2026-12-23 — **integrated** in `npc-addresses.json`; see `amaterasu-admin-optional-npcs-investigation.md` |
| 0x00048DC6 – 0x00048DC9 | ID Pass possession `0→1`: Qing Long `C6`, Zhu Que `C7` (already 1 at step 103), Bai Hu `C8` (MQ 106), Xuan Wu `C9` (MQ 107) | MQ chapter 7 snapshots 2026-12-22 — **integrated** as steps 106–107 |
| 0x0004B370 (value) | Story counter continues `0x21`→`0x25` over MQ 103–108 | Chapter 7 snapshots — `0x22` **integrated** as step 105; `0x25` is city entry after the bridge, not a step |
| 0x0004B3CE / 0x0004B3CF / 0x0004B3F7 | Map-like bits on entering Amaterasu Bridge / City (`0x4B3CE` later fills to `0xEF` while walking) | MQ 108–110 snapshots — discard as quest steps |
| 0x0004B3D0 bit `0x80` | Sticky flag on entering Amaterasu Master Room `0287` (`0x48`→`0xC8`); stays set in HQ `0288` | `before/after-enter-master-room.bin` 2026-12-22 — **integrated** as MQ 114; same byte also holds MAGAMI map-like bits |
| 0x0004B3D1 bit `0x01` | Set by HQ arrival `0288` (`after-115`, `B4`→`B5`); not set on Master Room enter | Chapter 7 snapshots 2026-12-22 — map-like, not a story bit |
| 0x0004B3EB | Chapter 8 story byte — `0x02` Asuka Master Room (MQ 119), `0x04` Amaterasu Bridge (MQ 120–121), `0x10` HQ talk (MQ 122), `0x20` after VenomMyotismon (MQ 124), `0x40` MetalSeadramon(Black) (MQ 127–128), `0x80` Gunslinger 1F event (MQ 131–132). Bits `0x01` and `0x08` unused in this path | MQ 117–138 snapshots 2026-12-28 — **integrated**; see `main-quest-chapter-8-investigation.md` |
| 0x0004B3EC | Chapter 8 battle / follow-up byte — `0x01`/`0x02` metal soldiers (set on battle start; MQ 126 and 129–130), `0x04` cutscene before Armageddemon, `0x08` Armageddemon start (MQ 133–134), `0x10` Lord MegaDeath start (MQ 136), `0x20` after Lord MegaDeath (MQ 137) | MQ 126–137 snapshots 2026-12-28 — **integrated** |
| 0x0004B3EC bits `0x40` / `0x80` | BK WarGreymon (group 31, `028B`) battle start `0x40` / win `0x80` (`00→40→C0`); unused by chapter 8 (`0x3F` after credits) | `before/after-bk-war-greymon.bin` 2026-12-30 — not integrated |
| 0x0004B38F | BK boss bits, set on battle start: `0x02` Imperialdramon, `0x04` Seraphimon, `0x08` WarGrowlmon, `0x10` KingNumemon, `0x20` WarGreymon (suspected `0x01` MegaGargomon) | `bk-*.bin` 2026-12-30 — not integrated |
| 0x00048DDA | Important-item-like possession `0→1` after BK WarGreymon win (user: Platinum ID) | `after-bk-war-greymon.bin` 2026-12-30 — not integrated |
| 0x0004B3AC bit `0x02` / 0x0004B3AD bit `0x04` | Chapter 8 tower flags; bytes already hold MQ 37/46 and MQ 29. `0x4B3AC` `0x02` is MQ 117; `0x4B3AD` `0x04` is MQ 118 | MQ 117–118 snapshots 2026-12-28 — **integrated** |
| 0x0004B3BC bits `0x04`/`0x08`/`0x10` | Parallel to `0x4B3EB` `0x20`/`0x40`/`0x80` on steps 124/128/132. Byte already holds Sun Trophy step 4 `0x80` | MQ 124–132 snapshots 2026-12-28 — not used; journal reads `0x4B3EB` |
| 0x0004B3DB bits `0x20`/`0x40`/`0x80` | Map-visited Gunslinger 1F `02DD` / 2F `02DE` / Command Room `02DF`; sticky, no return. Journal flags for MQ 123 / 125 / 135 | MQ 123/125/135 snapshots 2026-12-28 — **integrated** |
| 0x0004B370 (value) | Chapter 8 counter `0x26`→`0x2D`. Galacticmon start sets `0x2B`; MQ 138 uses value `0x2D` (`0x01`+`0x04`+`0x08`+`0x20`) after credits | MQ 138 snapshots 2026-12-28 — **integrated** |
| 0x0004B40C | Toggles on map / battle transitions in chapter 8 snaps; not a quest flag | MQ 117–138 snapshots 2026-12-28 — discard |
| 0x000C965C | Enemy definition table (stride `0x46`); attrs match live combatants for memoryIds 236/245/251/382/432/439–442/466/467 | chapter 8 battle snaps 2026-12-28 — investigation only. `0x0B02BC` was a false positive |

## DRI agents

Definitions: `App/src/data/memory-addresses/quests/dri-agents/`

| Address | Purpose | Source |
|---------|---------|--------|
| 0x0004B38C | Step 1 — talk to agent (per-agent bit) | Agumon `0x01`, Guilmon `0x02`, Patamon `0x04`, Renamon `0x08`, Kotemon `0x10`, Kumamon `0x20`, Monmon `0x40`, Veemon `0x80` |
| 0x0004B3B7 | Step 2 — defeat target | Agumon `0x04`, Guilmon `0x08`, Patamon `0x10`, Renamon `0x20`, Kotemon `0x40`, Monmon `0x80` |
| 0x0004B3B8 | Step 2 — defeat target | Kumamon `0x01`, Veemon `0x02` |
| 0x00048DD2 | Guilmon DNA — important item possession | Guilmon step 2 (persists after delivery) |
| 0x00048DB6 | Agumon DNA — important item possession | Agumon step 2 (persists after delivery) |
| 0x00048DC3 | Kotemon DNA — important item possession | Kotemon step 2 |
| 0x00048DD3 | Veemon DNA — important item possession | Veemon step 2 |
| 0x00048DD6 | Renamon DNA — important item possession | Renamon step 2 |
| 0x00048DD7 | Patamon DNA — important item possession | Patamon step 2 |
| 0x00048F3B | Kumamon DNA — important item possession | Kumamon step 2 |
| 0x00048F18 | Monmon DNA — important item possession | Monmon step 2 |
| 0x0004A7E0 | Guilmon step 3 — deliver DNA | Guilmon `0x08` |
| 0x0004A028 | Agumon step 3 — deliver DNA | Agumon `0x06` |
| 0x0004A404 | Veemon step 3 — deliver DNA | Veemon `0x07` |
| 0x00049494 | Kotemon step 3 — deliver DNA | Kotemon `0x03` |
| 0x00049870 | Kumamon step 3 — deliver DNA | Kumamon `0x04` |
| 0x00049C4C | Monmon step 3 — deliver DNA | Monmon `0x05` |
| 0x0004ABBC | Renamon step 3 — deliver DNA | Renamon `0x09` |
| 0x0004AF98 | Patamon step 3 — deliver DNA | Patamon `0x0A` |

| Agent | Status | Notes |
|-------|--------|-------|
| Agumon | Mapped | `dri-agent-agumon-addresses.json` |
| Guilmon | Mapped | `dri-agent-guilmon-addresses.json` |
| Veemon | Mapped | `dri-agent-veemon-addresses.json` |
| Kumamon | Mapped | `dri-agent-kumamon-addresses.json` |
| Monmon | Mapped | `dri-agent-monmon-addresses.json` |
| Kotemon | Mapped | `dri-agent-kotemon-addresses.json` |
| Renamon | Mapped | `dri-agent-renamon-addresses.json` |
| Patamon | Mapped | `dri-agent-patamon-addresses.json` |

Snapshots: `Tools/MemoryScanner/Snapshots/investigation_agumon/`,
`investigation_guilmon/`, `kumamon_*.bin`, `monmon_*.bin`, `kotemon_*.bin`,
`renamon_*.bin`, `patamon_*.bin`.

## Inventory / items

| Address | Purpose | Source |
|---------|---------|--------|
| 0x0004858F – 0x000486FF | Consumable/equipment **quantity** table (1 byte per item ID) | GameFAQs item guide; TNT Ball compare investigation |
| 0x000485BE | TNT Ball quantity (item Val. `0x005A`) | GameFAQs `dmw3.i05`; snapshots `99-tnt-ball` / `98-tnt-ball` |
| 0x00048EC9 | Divine Barrier — current possession | Divine Barrier investigation (clears on sell) |
| 0x00048EA3 / 0x00048EB1 / 0x00048EBD / 0x00048EB2 / 0x00048EBF | Auction equipment possession `0→1` (Ronin Helmet / Yin Yang Suit / Ronin Armor / Wild Suit / Brave Armor) | `*-before-buy` / `*-after-buy` 2026-12-29 — possession, not the consumed-instance flag (`0x4B38B`) |
| 0x00048DD2 | Guilmon DNA — important item (permanent after obtain) | DriAgents/Guilmon investigation |
| 0x00048DB6 | Agumon DNA — important item (permanent after obtain) | DriAgents/Agumon investigation |
| 0x00048DC3 | Kotemon DNA — important item (permanent after obtain) | DriAgents/Kotemon investigation |
| 0x00048DD3 | Veemon DNA — important item (permanent after obtain) | DriAgents/Veemon |
| 0x00048DD6 | Renamon DNA — important item (permanent after obtain) | DriAgents/Renamon investigation |
| 0x00048F3B | Kumamon DNA — important item (permanent after obtain) | DriAgents/Kumamon investigation |
| 0x00048F18 | Monmon DNA — important item (permanent after obtain) | DriAgents/Monmon investigation |
| 0x00048DD7 | Patamon DNA — important item (permanent after obtain) | DriAgents/Patamon investigation |
| 0x00048DB4 / 0x00048DB5 | Tree Boots / Fishing Pole — important items | **integrated** — `important-items-addresses.json` |
| 0x00048DC2 / 0x00048DC4 | Asuka Trophy / Sun Trophy — important items | **integrated** — `important-items-addresses.json`; Asuka Trophy also Duel Island requisite/step |

Common items: possession may **clear on sell** — not the same as permanent
progress flags. Important items (DRI DNA) may persist after quest hand-in.

## Digimon runtime stats

| Range | Purpose | Notes |
|-------|---------|-------|
| ~0x000494xxx | Digimon stat blocks (persistent / post-battle) | HP Current syncs **after** combat only — see digimon-status-addresses.json |
| `0x00042B74` + `2 × rookieId` | Blast gauge (Int16, 0–1000, per Digimon) | Confirmed — see [patterns-battle.md](patterns/patterns-battle.md) (Blast); updates in combat |
| `0x00042B28` – `0x00042B3E` | Enemy battle strip (near Blast) | `0x42B28` counter; **`0x42B2C` GroupId** (Int16, wired in `enemy-addresses.json` → `enemy.groupId`); `0x42B34+` token/level/max HP+MP — does **not** track current HP damage. Tamer fight: stays on the **first** enemy (Crabmon 197, lv17, HP 528) after it is KO'd and replaced |
| `0x00042B6C` | Enemy **drop item Val** (Int16, live) | **Confirmed** — see [patterns-battle-slots.md](patterns/patterns-battle-slots.md) “Enemy drops (variable)”. Same Digimon can show different Vals by map or roll; static single `dropId` is incomplete. |
| `0x000A4470` + `n × 0x20` | Battle HP/MP slot table | **Confirmed** live HP/MP + Condition @ +0x1C; attr buff deltas STR/DEF/SPD @ +0x10/+0x12/+0x14 — allies in `parties/in-battle-addresses.json`; enemy slots start `0xA44D0` (also `0xA44F0`, `0xA4510` for NPC multi-enemy parties — each has own memoryId+HP) in `enemy-addresses.json` |
| `0x000A4468` | Active ally slot index | 0/1/2 — switches with front Digimon (`in-combat-kotemon/patamon/renamon`) |
| `0x000A446C` | Active enemy slot index | 0/1/2 — Gordon tamer snaps; wired in `enemy-addresses.json` as `activeEnemySlotIndex` (primary active-enemy source) |
| `0x000A4558` | Camera focus unit id | Target during attack animation, ally at action choice / after switches, stale during switch animations. **Not integrated** (removed from `enemy-addresses.json` 2026-09-27) |
| `0x000A4580` / `0x000A45C0` | Combatant attr/resist blocks (stride `0x40`) | **Confirmed** layout: Level, STR/DEF/SPI/WIS/SPD, 7 elemental resists, status-resist tail, **species @ +0x24**. Ally↔enemy **swap** which base holds whom — identify by matching enemy.json / slot id `0xA44D0`. No Charisma. Not per party slot (engaged pair only). Field skills do **not** rewrite these resists. Species code table: [patterns-battle-combatants.md](patterns/patterns-battle-combatants.md) |
| `0x000A4530` | Active battle **field** id (byte) | **Confirmed** + **integrated** in `battles/digimon-battle-addresses.json` as `field` on `DigimonBattle` — `0` neutral; `2` Fire … `8` Dark. Item fields write the matching id; **all Field-type skills write `6` (Thunder)** regardless of claimed element (game bug) |
| `0x000A4532` | Field **potency** | **Confirmed**: strengthen multiplier = `1 + value / 128`. `0` none; `64` item (+50%); `127` Field-type skill (~+99%). Not integrated |
| `0x000A4414`…`0xA442A` | Field support cluster | Lights when field active; **not** per-element SSOT — prefer `0xA4530` |
| Enemy catalog (variable) | Enemy base attrs copy | `enemyId` then attrs at **+0x0E** (e.g. Mammothmon `0xB97A2`→`0xB97B0`); address moves per fight — audit helper, not a fixed absolute |
| `0x000E1408` / `0x000E141C` | HUD HP mirrors | Track current HP; discard for authoritative state |
| Offsets | See digimon-status-addresses.json | Relative to each digimon base (persistent; mid-combat attrs differ from `0xA4580` pair) |
| Computed attrs out of battle | **Not in RAM** | Menu STR 644 (base+equips) has no stable Int16 copy; 644 hits `0x56156`/`0x56BC4`/`0x5888C`/`0x59BC6`/`0x4C03E`/`0x18CBA` are static curve tables — discard (`dinohumon-644-on-*`). Re-confirmed with Agumon 340 (`agumon-on-*`). `0xA4580`/`0xA45C0` keep **stale** last-fight data out of battle |

Diffs here are expected after battles; usually not quest flags.

### Stored (unlocked) digievolutions — per Digimon

Offsets in `digimon-status-addresses.json` → `digievolutions` (`unlockedDigievolutionsStart`, `unlockedDigievolutionEntryStride`, `maxUnlockedDigievolutions`), relative to each digimon base.

- **Stack by unlock order:** the first unlocked digievolution takes the first entry; order differs between Digimons (not a fixed list per digievolution id).
- Entry stride **20 bytes**, max **60** entries.

| Entry offset | Size | Field |
|--------------|------|-------|
| `+0x00` | Int16 | Digievolution **Id** |
| `+0x02` | Int16 | **Level** |
| `+0x04` | Int32 | **DVEXP** — cumulative, never resets; cost per level depends on the digievolution tier: 10 DVEXP per level up to the tier cutoff level, 50 after it (cutoffs and totals in `digivice-business.mdc`) |
| `+0x08`…`+0x13` | 12 bytes | Unmapped (stable in Kotemon lv 14→15 test) |

- Empty entries: zeroed or garbage pattern like `7F 96 98 00` — no valid Id/Level/DVEXP.

---

## Noise — discard unless specifically investigating

| Range | Purpose | Source |
|-------|---------|--------|
| 0x0004B824 – 0x0004BB00 | Encounter cache (session pointers) | Program.cs analyze-pair |
| 0x0004BBAC – 0x0004BBAD | Running timer (changes every snapshot) | MQ 89–92 snapshots 2026-11-05 |
| 0x0007FF40 – 0x000802FF | Map actor/NPC table (stride `0x60`), per-NPC script state (e.g. `0x8024D`/`0x802AD` `01→02` after old man talk) — volatile, not save data | MQ 89–92 snapshots 2026-11-05 |
| 0x00044xxx | Coordinates / animations | MemoryScanner compare filter |
| 0x00048D6C – 0x00048D84 | Player spawn / facing on map transition | seabed-routing investigation |
| 0x0004B618 – 0x0004B653 | Entity pointer table (map load) | seabed-routing investigation |
| 0x00048DA0 | Player bits — money/spend | Divine Barrier investigation (`player-addresses.json` `bits`) |
| ASCII runs (0x20, 0x73…) | Dialog/text buffers | Muramasa investigation |
| 0x000895FD (and `~0x89xxx` overlay area) | MIPS **overlay code** byte, not a flag. RetroAchievements "01 = battle, 25 = card duel" matches (`on-map` 0x00, wild/tamer battle 0x01, card 0x25) only because a different overlay is loaded; value is part of an instruction. Prefer `MapId` `0x4B3F8` (`0600` battle / `0700` card). Wild vs tamer identical. **False positive confirmed:** Piximon/Kadomatsu screen (MapId `0D00`) = `0x01` (different instruction `8E620110`); NPC menu (`0F00`) = `0x80`; inn save (`0C01`) = `0x00` | `on-*` snaps 2026-09-27 |

---

## Domain → expected region

| Domain | Typical region | Diff character |
|--------|---------------|----------------|
| Quest step | 0x4B3xx | Single or multi bit flip |
| Legendary weapon | 0x4B38E | Sequential power-of-two bit |
| DRI agent | 0x4B38C, 0x4B3B7, 0x4A7xx | Per-agent bit on shared bytes |
| Map change | 0x4B3F8 (MapId) | Byte value change |
| Map / seabed routing | 0x4B3F8, 0x4B400, 0x48D78, 0x48D7A | MapId + PreviousMapId + SeabedRoute / MapVariant on dive; see seabed-routing-investigation.md |
| Map / Mobius Desert | 0x4B3F8, 0x48D7A (0x48D78=0x01) | MapId 0258/0259 + cell-pair 1–8 at D7A; see mobius-desert-investigation.md |
| Map subzones / encounters | 0x0E2E0, 0x4DE30, 0x48D82 + Makisha grids | Same MapId, different encounter pools; see map-subzones-investigation.md |
| Digimon stats | ~0x494xxx | Multi-byte numeric deltas |
| Common item possession | ~0x48ECx | Often 0x00 ↔ 0x01 |
| Auction | 0x4B370, 0x4B38A, 0x4B38B | Bit flags, story window |
| NPC digimon battle | `0x4B3DF` (`#0`), `0x4B39A+` (`#1+`) | **integrated** — [`npc-addresses.json`](../../../App/src/data/memory-addresses/npc-addresses.json); BattledTamer bitfield — see [patterns-card-battle.md](patterns/patterns-card-battle.md) |
| NPC card battle | `0x48E0B`, `0x48F19` (shared counters) | Not per-NPC flags — win counters across tamer groups; see [patterns-card-battle.md](patterns/patterns-card-battle.md); discard transient `0x48ABC` |
| Duel Island gauntlet (round progress) | `0x4B3B2` bit `0x80`, `0x4B3B3` bits `0x01`–`0x08` | NPC gates for current run; reset after final — duel-island snaps 2026-08-30 |
| Duel Island booster rewards | `0x48F1C`–`0x48F1F`, `0x48F36`, `0x48F37` | Booster qty `0→1` on win (RA: 05a–08a, R-01, R-02) — **not** quest steps |
| A.o.A Attacker battle (suspected) | `0x4B3E5` bit `0x08` | before/after-aoa-attacker — only sticky single-bit add near MQ tail; `0x4B3CA` unchanged (MQ step 61, not battle) |
| Digimon battle session RAM | `0x4B610`–`0x4B660` | before/after-aoa-attacker — large churn during fight; discard |
