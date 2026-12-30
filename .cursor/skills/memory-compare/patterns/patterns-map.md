# Known Patterns — Map

Seabed routing, Mobius Desert cells, map subzones / encounter regions.

Maintained by the memory-compare skill (retrofeed). Mark `(confirmed)` or `(suspected)`. Append; do not delete without evidence.

---

## Seabed underwater routing (confirmed)

Seabed maps (`02Ex`) are **shared** across surface routes. `MapId` alone cannot
identify which route or exit applies.

Full method and evidence: [seabed-routing-investigation.md](../../../docs/investigations/seabed-routing-investigation.md).

### Rolling PreviousMapId — `0x4B400` (confirmed, in `player-addresses.json`)

Wired as `player.previousMapId` in the TS memory layer — same type as `mapId`
(`readInt16` → string `X4` in `PlayerAssembler`).

On every map transition, `0x4B400` receives the map the player **just left**:

- First dive: surface entry map (`0x3E` Suzaku, `0x27` Divermon's Lake).
- Later seabed segments: previous seabed map (`0xE2` after leaving first segment).
- Emerge: last seabed segment (`0xE0`).

Useful as route hint **only on the first underwater segment**. On shared later
segments, `0x4B400` is identical across routes.

`0x48D68` mirrors `0x4B400` in the player block (not in JSON). `0x4B410`
mirrors current `MapId` (`0x4B3F8`).

**Correction (2026-11-04, 56 snaps):** `0x4B410` is the current **field** MapId
(Int16): equal to `MapId` on field, but keeps the field map during digimon battle
(`MapId 0600`, also card battle — see `patterns-card-battle.md`). `0x48D68` does
not always mirror `0x4B400`: right after loading a save (`central-park-*`,
`0x4B400 = 1000`) it held the current map.

### SeabedRoute — `0x48D78` (confirmed, in `player-addresses.json`)

Wired as `player.seabedRoute` in the TS memory layer (`PlayerReader` / `PlayerAssembler`).

- Set once on dive (`0x00` → route value).
- **Unchanged** while walking between seabed maps on the same session.
- Cleared on surface emerge (`→ 0x00`).
- Identifies the **corridor** (dock pair), not the entry dock — same value
  when diving from either end of the link.
- Primary discriminator when two players share the same `MapId` on seabed.

| `0x48D78` | Dock pair (bidirectional) |
|-----------|---------------------------|
| `0x07` | Suzaku City (`023E`) ↔ Suzaku UG Lake (`0241`) |
| `0x08` | Divermon's Lake (`0227`) ↔ Duel Island (`0228`) *(both directions)* |
| `0x12` | Divermon's Lake Amaterasu (`0296`) ↔ Duel Island Amaterasu (`0297`) *(dive→Duel Island confirmed; reverse suspected)* |
| `0x0B` | Central Park Amaterasu (`028C`) / Kicking Forest Amaterasu (`0299`) / Bulk Bridge Amaterasu (`02A2`) — mirror of Asuka route `0x01` *(on `02E5` after battle confirmed)* |
| `0x0C` | Amaterasu Bridge (`0272`) ↔ Amaterasu Sewers (`028A`) — mirror of Asuka route `0x02` *(on `02E1` after battle + Whamon(Blue) confirmed, `last-route-seabed-amaterasu.bin`)* |
| `0x0D` | Plug Cape Amaterasu (`028F`) ↔ North Badland E Amaterasu (`02B5`) — mirror of Asuka route `0x03` *(dive from `028F` confirmed)* |
| `0x0E` | Shell Beach Amaterasu (`028E`) / Phoenix Bay Amaterasu (`02A8`) / Ether Jungle Amaterasu (`02A9`) — mirror of Asuka route `0x04` *(dive from `028E` confirmed)* |
| `0x0F` | Lake of Ice Amaterasu (`02CE`) ↔ Pelche Oasis Amaterasu (`02B3`) — mirror of Asuka route `0x05` *(route id + Whamon(Blue) confirmed)* |
| `0x10` | Lake of Ice Amaterasu (`02CE`) dead-end — mirror of Asuka route `0x06` *(user: lake-of-ice-2 ends in dead-end)* |
| `0x11` | Zhu Que City (`02AB`) ↔ Zhu Que UG Lake (`02AE`) — mirror of Asuka Suzaku route `0x07` *(dive from `02AB` confirmed)* |
| `0x13` | South Cape Amaterasu (`02AA`) ↔ South Badland Amaterasu (`02B1`) — mirror of Asuka route `0x09` *(dive from `02AA` confirmed)* |

Table incomplete — more dive points not yet mapped.

**Asuka vs Amaterasu same corridor (confirmed, 2026-05-07 snaps):** shared seabed
segment path `02E2` → `02E0`, same `MapVariant` `0x01`, same addresses. Only
`seabedRoute` and first-segment `PreviousMapId` differ (`0x08`/`0227` vs
`0x12`/`0296`). Snaps: `seabed-1`/`seabed-2` (Amaterasu) +
`seabed-1-asuka`/`seabed-2-asuka`.

### IsSubmerged / MapVariant — `0x48D7A` (confirmed, in `player-addresses.json`)

Wired as `player.mapVariant` in the TS memory layer (`PlayerReader` / `PlayerAssembler`).

**Seabed:** `0x01` for the entire underwater session; `0x00` on surface.
Indicates submerged state, not which route. (Investigation notes formerly
called this `IsSubmerged`.)

**Mobius Desert (confirmed):** same byte holds cell-pair index **`0x01`–`0x08`**.
Each value is shared by exactly two cells (`0258` + `0259`). Combined with
`MapId` uniquely identifies all 16 maze cells. See
[mobius-desert-investigation.md](../../../docs/investigations/mobius-desert-investigation.md).

Do not treat `MapVariant == 1` as “underwater only” — Mobius uses `1` as
a valid pair id when `MapId` is `0258`/`0259`.

### How it was found

Paired `compare` across: (1) dive entry, (2) seabed segment walk, (3) two
different surface entries through the same seabed corridor, (4) surface emerge,
(5) reverse direction on the same dock pair. Cross-route diff on step 3
isolated `0x48D78`; step 5 showed `D78` is corridor identity (still `0x08`
for Duel Island → Divermon's Lake).

### Mobius Desert cell-pair — `0x48D7A` (confirmed)

Same address as `MapVariant`. Sixteen snapshots
(`Snapshots/{A–D}{1–4}.bin`): `MapId` only `0258`/`0259`; `0x48D78` stuck at
`0x01`; `0x48D7A` alone matches the 8 horizontal MapId-twin pairs. Exhaustive
RAM scan found no other byte with that topology.

Identity: `(MapId, 0x48D7A)` with `D7A ∈ 1..8`.

**Amaterasu (confirmed A1–A3):** same addresses and same `D7A` / `D78`
semantics. MapId pair is `02C1`/`02C2` (not `0258`/`0259`). A1 =
`02C1`+`2`, A2 = `02C2`+`2`, A3 = `02C1`+`1` (prev `02C0`). Snaps:
`mobius-desert-amaterasu-a{1,2,3}.bin`.

### Circuit Board — route `0x48D78` + tile `(D78, MapId, D7A)` (partial)

Full evidence:
[circuit-board-routing-investigation.md](../../../docs/investigations/circuit-board-routing-investigation.md).

**Domain (user):** every Circuit route is a graph (many entries/exits). A route
may link Asuka ↔ Amaterasu — **confirmed** on route `0x08`.

| `D78` | Path (`MapId`+`D7A`) |
|-------|----------------------|
| **`0x01`** | Wind Prairie `0229` → `02E9+1 → 02ED+2 → 02EE+1 → 02E9+2` → Ether Jungle `023C` |
| **`0x02`** | Plug → Boot: `02E9+2 → 02ED+2 → 02EE+1 → 02EC+1 → 02E8+1 → 0261` |
| **`0x02`** | Plug → Kicking: `02E9+2 → 02ED+2 → 02EE+1 → 02ED+1 → 02E9+1 → 022A` |
| **`0x08`** | North Badland W `024A` (Asuka) → `02E9+1 → 02ED+1 → 02E8+1` → Noise Desert `02B2` (Amaterasu) |

| Address | Behavior |
|---------|----------|
| `0x48D78` | Surface `0`; Circuit **route id** (`01` / `02` / `08`) |
| `0x48D7A` | With **route + MapId**, labels logical tile |

Full cell key: **`(D78, MapId, D7A)`**. Exit not in `D78` alone. Gate by
`circuitBoard` MapId/theme (Seabed reuses numeric route ids, e.g. `08`).

`map.json` missing Circuit labels for RAM MapIds `02E8` / `02EE`.

---

## Server Asuka vs Amaterasu — no global flag (2026-11-04)

Amaterasu maps are a separate MapId range (`028C`–`02D6`; e.g. Central Park
`021D` Asuka ↔ `028C` Amaterasu, Forest Inn BF `0224` ↔ `0293`). Snaps
`central-park-asuka` / `central-park-amaterasu` + 49 classified snaps (30 Asuka,
19 Amaterasu, field and battle): **no byte and no bit** in the 2 MiB is constant
per server except `0x4B410` bit `0x80` (just the low byte of the field MapId —
Amaterasu ids ≥ `0x80`) and heap noise `0x145C5A`. Pair-only candidates
`0x48D7D`, `0x4B420`, `0x48D82`, `0x48D84` vary inside each server.

Resolve the server from the MapId range, using `0x4B410` (field MapId) in
battle. Shared maps (seabed `02E0`–`02E7`, Circuit `02E9`/`02ED`) remain
ambiguous by MapId alone; on seabed use `seabedRoute` (`0x48D78`) — e.g.
Divermon's↔Duel Island is `0x08` Asuka vs `0x12` Amaterasu (confirmed).

---

## Map subzones / encounter regions (suspected)

Same `MapId` can host multiple disconnected encounter pools (Plug Cape,
Asuka Sewers safe vs danger, Jungle Grave, Shell Beach, Protocol Forest).

**Not** a main-quest “hostile bit” on MapId — Asuka safe/danger had identical
`0x4B370`–`0x4B3F0` and same MapId `0x021B`.

Static model (Makisha / dmw3-util): per-stage `grids` +
`stage_encounter_areas` (≤5 areas × 8 teams) → `enemy_parties` → global
`encounters`. Folder `WSTAG345.PRO` = PRO index; Plug Cape `stage_id` =
**544 (`0x0220`)**.

| Address | Status | Notes |
|---------|--------|-------|
| `0x0000E2E0` | suspected area index (0–3) | Changes on Plug/Jungle/Shell/Protocol; **not** Asuka safe↔danger (both 1) |
| `0x0004DE30` | suspected zone resource ptr | Changes with sub-area; `0x4DE34`/`38` globally fixed |
| `0x00048D82` | suspected room/sub-id | Changes every pair; **also** within same named Plug Cape area at boundary points — not a stable enum |

Full evidence, snapshot matrix, Makisha notes, next steps:
[map-subzones-investigation.md](../../../docs/investigations/map-subzones-investigation.md).

---

## Gunslinger / Command Room visit bits (suspected, 2026-12-28)

`0x4B3DB` gains a sticky bit on first entry and the player cannot return to the previous world:

| Bit | Map |
|-----|-----|
| `0x20` | Gunslinger 1F `02DD` (MQ 123) |
| `0x40` | Gunslinger 2F `02DE` (MQ 125) |
| `0x80` | Command Room `02DF` (MQ 135) |

Same byte already uses `0x04` `02DA` and `0x08` `02DB`. Later floor walks between `02DD` and `02DE` do not set new bits. Evidence: MQ 123–135 snapshots. **Integrated** 2026-12-29 as MQ 123 / 125 / 135. [main-quest-chapter-8-investigation.md](../../../docs/investigations/main-quest-chapter-8-investigation.md).

---

