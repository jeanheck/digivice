# Amaterasu Admin Center optional NPCs — memory investigation

Domain: NPC digimon battles
Item/Event: 12 optional MAGAMI opponents around Amaterasu Admin Center
Location: Admin 1F `0283`, Basement Stairs `0284`, Admin B1F `0289`, Admin 2F `0286`

## Gameplay context

- Snapshots 2026-12-23 under `Tools/MemoryScanner/Snapshots/` (`*-optional-*-{before,after,enemy}.bin`).
- All 12 are story NPCs (`type: "npc"`), not tamers. Each is fought once.
- Story counter `0x4B370` stayed `0x25`. No main-quest bit changed.
- Each win bit is already set on the first mid-battle snap (start = after), same pattern as chapter 7 MAGAMI soldiers.
- Solo Kotemon. Party `[0, 7, 6]`. After snaps are back on the field map, previous Reward Screen `1400`.

## Confirmed addresses

Each before→after compare added exactly one unmapped bit in `0x4B396`–`0x4B399`. Bits accumulate across fights.

| Proposed `npcId` | Map | Snap prefix | Address | Mask | Group | Party (`memoryId`) | EXP / Bits |
|------------------|-----|-------------|---------|------|-------|--------------------|------------|
| `adminFloor1OptionalSoldier1` | `0283` | `admin-floor-1-optional-soldier-1` | `0x4B396` | `0x40` | 196 | 411 Maildramon(Black), 412 Guardromon(White) | 503 / 1000 |
| `basementStairsOptionalSoldier1` | `0284` | `basement-stairs-optional-soldier-1` | `0x4B397` | `0x01` | 196 | same | 503 / 1000 |
| `basementStairsOptionalSoldier2` | `0284` | `basement-stairs-optional-soldier-2` | `0x4B397` | `0x02` | 196 | same | 503 / 1000 |
| `basementStairsOptionalTerrorist` | `0284` | `basement-stairs-optional-terrorist-1` | `0x4B397` | `0x04` | 196 | same (filename says terrorist; RAM is soldier party) | 503 / 1000 |
| `adminB1FOptionalSoldier1` | `0289` | `admin-center-b1f-optional-soldier-1` | `0x4B398` | `0x40` | 195 | 427 MegaSeadramon(Gold), 411 Maildramon(Black) | 493 / 990 |
| `adminB1FOptionalSoldier2` | `0289` | `admin-center-b1f-optional-soldier-2` | `0x4B398` | `0x20` | 195 | same (`megaseadramon` snap is still Gold `427`) | 493 / 990 |
| `adminB1FOptionalSoldier3` | `0289` | `admin-center-b1f-optional-soldier-3` | `0x4B398` | `0x10` | 195 | same | 493 / 990 |
| `adminB1FOptionalTerrorist1` | `0289` | `admin-center-b1f-optional-terrorist-1` | `0x4B399` | `0x01` | 199 | 231 Puppetmon, 228 Piedmon | 508 / 990 |
| `adminB1FOptionalTerrorist2` | `0289` | `admin-center-b1f-optional-terrorist-2` | `0x4B399` | `0x02` | 199 | same | 508 / 990 |
| `adminFloor2OptionalSoldier1` | `0286` | `admin-center-2f-optional-soldier-1` | `0x4B397` | `0x20` | 196 | 411, 412 | 503 / 1000 |
| `adminFloor2OptionalTerrorist` | `0286` | `admin-center-2f-optional-terrorist-1` | `0x4B398` | `0x02` | 197 | 231 Puppetmon, 228 Piedmon, 247 Creepymon | 770 / 1500 |
| `adminFloor2OptionalSoldier2` | `0286` | `admin-center-2f-optional-soldier-2` | `0x4B397` | `0x40` | 196 | 411, 412 | 503 / 1000 |

Suggested read: `(byte & mask) != 0`. Battle id `first`.

DVEXP gained: `+10` while Kyukimon was below 95; `+13` on the 2F fights at Kyukimon 95 (tier 2 cut). Fits second-enemy level as `dvexp` base: 50 for groups 195/196, 51 for groups 197/199.

## Live stats

| Enemy | Group | Live | Existing `enemy.json` |
|-------|-------|------|------------------------|
| MegaSeadramon(Gold) lv48 HP 1272 | 195 | STR 442 DEF 442 SPI 749 WIS 650 SPD 416 | `715` match |
| Maildramon(Black) lv50 HP 1320 | 195 / 196 | STR 563 DEF 703 SPI 677 WIS 563 SPD 450 | `716` / `720` match |
| Puppetmon lv50 HP 1320 | 197 / 199 | STR 829 DEF 470 SPI 667 WIS 691 SPD 442 | `717` match; group 199 has no catalog row yet |
| Piedmon lv51 HP 1344 | 197 / 199 | STR 571 DEF 571 SPI 470 WIS 714 SPD 686 | `718` match; group 199 has no catalog row yet |
| Guardromon(White) HP 1320 | 196 | combatant pair stayed on Maildramon | `721` not revalidated here |
| Creepymon HP 1368 | 197 | combatant pair stayed on Piedmon | `719` not revalidated here |

## Suggested JSON

`npc-addresses.json` — one `first` battle per proposed id, address/mask from the table.

`npc.json` — `type: "npc"`, party by existing `memoryId`+`groupId` where the row exists. Group 199 needs new `enemy.json` ids (stats match `717`/`718`).

Availability windows are not proven: these snaps only show the fights themselves.

## Discarded / secondary

| Address | Reason |
|---------|--------|
| `0x4B370` | stayed `0x25` |
| MQ bits on `0x4B396` `0x08`/`0x80`, `0x4B397` `0x10`/`0x08`, `0x4B398` `0x01` | already set before the matching optional fight; unchanged |
| `0x4B396` `0x20` | still unset after all 12 optional wins — **resolved 2026-12-28**: 13th optional fight, see below |
| MapId / PreviousMapId / Reward Screen | map transition noise |
| Encounter cache `0x4B824+` | session noise |

## 13th optional fight — second 1F soldier (confirmed 2026-12-28)

Snaps `second-optional-soldier-{before,maildramon-black,guardromon-white,after}.bin`, map `0283`, solo Kotemon lv36.

- Win bit `0x4B396` `0x20` (`0xC8`→`0xE8`), set on battle start; only progress-like change in `0x4B300`–`0x4B5FF`. Story counter stayed `0x25`.
- Group 196, party 411 Maildramon(Black) + 412 Guardromon(White), HP 1320 each. EXP +503, Bits +1000, DVEXP +10.
- Guardromon(White) combatant pair captured in the after snap: 677/812/520/541/368, resists 112/60/385/112/60/385/112 — `enemy.json` `721` **validated**.
- **Integrated** as `adminFloor1OptionalSoldier2` (`starts: 110`, marker 43,27 estimated from the player tile after the fight).

## Status

- [x] Confirmed from snapshots
- [x] Integrated in Definitions JSON (2026-12-23): `npc.json`, `npc-addresses.json`, `enemy.json` 726–727, map markers, i18n. Availability windows provisional (`starts` 109/110, no `ends`). Map coords provisional 50,50.
- [x] Retrofed to memory-regions.md / patterns-card-battle.md
