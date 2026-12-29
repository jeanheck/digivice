# Known Patterns — Quests

Quest-like progress flags: main quest, side quests, legendary weapons, DRI agents, Duel Island.

Maintained by the memory-compare skill (retrofeed). Mark `(confirmed)` or `(suspected)`. Append; do not delete without evidence.

---

## Sequential bits on one address (confirmed)

Legendary weapons share **0x0004B38E** with power-of-two masks:
`0x01` (Eternally) → `0x02` (Invincible) → `0x04` (Muramasa) → `0x08` (Super Nova) → `0x10` (Punishment).

When prior bits are set: expect `0x03 → 0x07 (+0x04)`, `0x02 → 0x0A (+0x08)`, `0x0A → 0x1A (+0x10)`.

JSON: `quests/legendary-weapons/*-addresses.json` — `bitMasks` array per step.

---

## Shared byte, different steps (confirmed)

Main quest reuses bytes with different masks (e.g. **0x4B3E0**: `0x02`, `0x04`,
`0x40`). A compare may show multi-bit changes — identify which **added** bit
matches the event.

JSON: `quests/main-quest-addresses.json` — `bitMasks` array.

---

## Main quest 62–88 — A.o.A arc (suspected, 2026-09-29)

Snapshots: `Tools/MemoryScanner/Snapshots/{antes,depois}-*-{1..59}.bin`
(number suffix = reading order; `opcional` = not required). All chosen bits are
sticky through the last snapshot.

| Step | Event | Address | BitMask | Alternative lit in same compare |
|------|-------|---------|---------|---------------------------------|
| 62 | Talk to Datamon | `0x4B3B8` | `0x08` | — |
| 63 | Enter/leave Secret Room | `0x4B3B8` | `0x10` | `0x4B3E5` `0x04` |
| 64 | Nicky & Keith at Suzaku UG Lake | `0x4B3DE` | `0x08` | — |
| 65 | Find Staff Pass | `0x4B3CA` | `0x40` | item `0x48F41` `0→1`; `0x4B3E5` `0x20` |
| 66 | Datamon opens the gate | `0x4B3B8` | `0x20` | `0x4B3DE` `0x20` |
| 67–69 | Admin Center B1F tamers 1, 2, 4 | `0x4B394` | `0x10`, `0x20`, `0x80` | — |
| 70–72 | Basement Stairs tamers 5, 6, 7 | `0x4B393` | `0x01`, `0x04`, `0x02` | — |
| 73–74 | Admin Center tamers 8, 9 | `0x4B392` | `0x20`, `0x80` | — |
| 75–77 | Admin Center 2F tamers 10, 11, 12 | `0x4B393` | `0x08`, `0x40`, `0x80` | — |
| 78 | Admin Center 2F tamer 13 | `0x4B394` | `0x02` | `0x4B3E7` `0x04` |
| 79 | Vennmon | `0x4B3E7` | `0x08` + `0x10` | — |
| 80–81 | Letters M, O | `0x4B3BA` | `0x40`, `0x80` | `0x4B3B9` `0x80`, `0x4B3BA` `0x01` |
| 82–85 | Letters N, S, T, E | `0x4B3BB` | `0x01`, `0x02`, `0x04`, `0x08` | `0x4B3BA` `0x02`, `0x04`, `0x08`, `0x10` |
| 86 | Letter R (puzzle done) | `0x4B3BB` | `0x80` | — |
| 87 | 1st security at A.o.A HQ | `0x4B3E7` | `0x40` | `0x4B394` `0x08` |
| 88 | Game Master | `0x4B3E7` | `0x80` | — |

Optional tamers (not steps): tamer 3 `0x4B395` `0x01`, tamer 14 `0x4B394`
`0x01`, tamer 15 `0x4B393` `0x20`.

Not steps: entering A.o.A HQ (`0x4B3C3` `0x02`, door/map flag); `0x4B370`
behaves as story counter in this arc. `0x4B392`–`0x4B395` differ from Duel
Island round bytes `0x4B3B2`/`0x4B3B3` (those reset after the final).

---

## Main quest 89–98 — Amaterasu arc (suspected, 2026-11-03; renumbered 2026-11-05)

Snapshots: `Tools/MemoryScanner/Snapshots/{before,after}-*-{89..92}.bin`
(2026-11-05; earlier 2026-11-03 set used the old numbering 89–100).
Chosen bits are sticky (clear in every earlier snapshot, set in every later one,
checked over the full 2 MiB). Step numbers below are the **current** ones.

| Step | Event | MapId | Address | BitMask | Alternative lit in same compare |
|------|-------|-------|---------|---------|---------------------------------|
| 89 | A.o.A prison | `0260` | `0x4B370` | `0x01` + `0x08` + `0x10` (value `0x19`) | counter `0x18`→`0x19`; no `0x4B3xx` bit |
| 90 | Patamon / Leader room | `0240` | `0x4B370` | `0x02` + `0x08` + `0x10` (value `0x1A`) | counter `0x19`→`0x1A`; no `0x4B3xx` bit |
| 91 | Suzaku Leader (battle) | `0244` | `0x4B3DF` | `0x08` | `0x48DE0` `0x01`→`0x02` |
| 92 | Bulbmon (battle) | `0246` | `0x4B3E8` | `0x02` | — |
| 93 | Kenny | `0293` | `0x4B3E1` | `0x20` | item-like `0x48F3C` `0→1` |
| 94 | Qing Long Leader (battle) | `029C` | `0x4B3F2` | `0x08` + `0x80` | item-like `0x48DC6` `0→1`; `0x4B370` `0x1B`→`0x1C` |
| 95 | Soldier at Phoenix Bay | `02A8` | `0x4B3B2` | `0x20` | `0x4B3F3` `0x01` (also sticky) |
| 96 | Zhu Que Leader (battle) | `02AD` | `0x4B3E8` | `0x04` | item-like `0x48DC7` `0→1`; `0x4B370` `0x1C`→`0x1D` |
| 97 | Digi-Egg | `02AE` | `0x48DC1` | raw `!= 0` | `0x4B370` `0x1D`→`0x1E` |
| 98 | Genbu Leader (battle) | `026E` | `0x48DBC` | `0x01` | `0x4B370` `0x1E`→`0x1F`; no `0x4B3xx` bit (2026-11-04, integrated) |

**Removed steps (2026-11-05):** talking to the Byakko Leader (`025E`) and the
old man at the swamp (`0233`) came from a walkthrough; the game does not
require them (user-tested: prison and Patamon reachable directly). Neither
writes anything persistent (full RAM: only stack/pointers and actor table
`0x8024D`/`0x802AD` `01→02`).

**Counter value as bitmasks (confirmed approach):** `0x4B370` increments by
one, so a value's bits toggle afterwards. Encoding the exact value
(`0x19`, `0x1A`) as "all masks set" never fires early (smallest matching value
is the target, counter is monotonic so far); later toggles are covered by the
main quest cascade (step 90 holds 89 at `0x1A`; step 91 bit holds both from
`0x1B` on). Same mechanism already used by MQ steps 6 (`0x02`) and 21
(`0x01`+`0x08`).

`0x4B370` keeps counting in this arc (`0x18`→`0x1F`, also `0x1A`→`0x1B`
between Bulbmon and Kenny). Between snapshots, `0x4B3D1`–`0x4B3D5` and
`0x4B3DC` gain bits on entering Amaterasu maps (map visited flags, suspected).

---

## Main quest 99–102 — North Sector (suspected, 2026-11-05)

Snapshots: 28 files in chronological order (`before/after-*-{99..103}.bin`
plus mid-battle `ice-witch-*`, `fire-knight-*`, `dark-knight-*`, `robot-*` and
wild encounters). Sticky = clear in every earlier snapshot, set in every later one.
(File names still use `103` for the optional Robot battle; that fight is **not** a main quest step.)

Tamer bosses set **two** bits: one on **battle start** (visible in the first
mid-battle snapshot) and one on **win** (visible in `after-*`). Win bits for
dark knight onward are sequential in **`0x4B3E6`** (chapter story byte).

| Step | Event | MapId | Win bit | Battle-start bit | Other in same compare |
|------|-------|-------|---------|------------------|-----------------------|
| 99 | Ice Witch (battle, group 19) | `026A` | `0x4B3E1` `0x02` | `0x4B3DF` `0x40` | item-like `0x48E8D` `0→1` |
| 100 | Fire Knight (battle, group 20) | `026B` | `0x4B3E6` `0x01` | `0x4B3E5` `0x80` | item-like `0x48E38` `0→1` |
| 101 | Dark Knight (battle, group 21) | `026C` | `0x4B3E6` `0x04` | `0x4B3E6` `0x02` | item-like `0x48E53` `0→1` |
| 102 | Operator (`026D` → `02DA`) | `026D` | `0x4B3B5` `0x04` | — | `0x4B370` `0x1F`→`0x20`; `0x4B3DB` `0x04` (map visited `02DA`) |
| — | Robot / Mech Soldier (optional, group 193) | `02DB` | — (no win bit in `after-robot-103`) | `0x4B3E6` `0x10` | `0x4B3E6` `0x20` came later while exploring/opening chests (user), **not** the win |

**Integrated (2026-11-05 / revised):** steps 99–102 use the win bits (MQ ends at Operator). Robot battle-start bit `0x4B3E6` `0x10` is **not** a main quest step — optional `mechSoldier` NPC with `starts: 102` only.

Between `after-operator-102` and `whamon` (entering `02DB`): `0x4B3E6` `0x08`
and `0x4B3DB` `0x08` (map visited). Between `after-robot-103` and
`metal-seadramon`: `0x4B3E6` `0x20` together with `0x4B380` `0x80`+`0x20`,
`0x4B381` `0x01`, `0x48E7B` / `0x48E90` `0→1` (chest-like pairs, suspected).
Group ids < 200 → not in the BattledTamer bitfield `0x4B39A+`.

---

## Main quest 103–116 — ID Passes / MAGAMI (confirmed, 2026-12-22)

Snapshots: `Tools/MemoryScanner/Snapshots/{before,after}-*-{103..116}.bin`
(`before-103-a` / `before-103-b`), mid-battle leader/soldier/president dumps,
`before-117.bin` (no after — battle lost). Integrated as chapter 7 steps 103–116.
Full log: [main-quest-chapter-7-investigation.md](../../docs/investigations/main-quest-chapter-7-investigation.md).

`before-103-a` (Admin Center 2F `0217`) and `before-103-b` (Master Room `0218`)
are identical on quest flags; either before is valid.

Tamer bosses in this arc set the **`0x4B3E9` story bit on battle start**.
Win-only writes are the ID Pass bytes (`0x48DC8` / `0x48DC9`) and the story
counter. MAGAMI soldier / Royal Guard bits on `0x4B396`–`0x4B398` also set
**on battle start**; start bits are the journal flags because a loss is game over.

| Step | Event | MapId | Address | BitMask | Alternative / notes |
|------|-------|-------|---------|---------|---------------------|
| 103 | Report to Lisa (Master Room; auto Game Master scene) | `0218` | `0x4B3E9` | `0x01` + `0x02` | also `0x4B3E8` `0x80`, `0x4B3BC` `0x02`; `0x4B3C2` `0x40` looks like door/map |
| 104 | Resistance leader (Mirage Room) | `02C5` | `0x4B3B2` | `0x10` | only save-RAM flag in the compare |
| 105 | Report back to Lisa | `0218` | `0x4B370` | `0x02` + `0x20` (value `0x22`) | counter `0x21`→`0x22`; no `0x4B3xx` bit. `0x02` clears at `0x24` — cascade from later steps |
| 106 | Bai Hu Chief (battle, group 25) | `02C7` | `0x48DC8` | raw `!= 0` | start `0x4B3E9` `0x04`; counter `0x22`→`0x23` |
| 107 | Xuan Wu Chief (battle, group 26) | `02D5` | `0x48DC9` | raw `!= 0` | start `0x4B3E9` `0x08`; counter `0x23`→`0x24` |
| 108 | Go to Amaterasu Bridge | `0272` | `0x4B3E9` | `0x10` | merges old 108/109; `after-108` == `before-109` on quest flags. Counter `0x25` (`0x4B370`) is the city-entry follow-up, not a separate step |
| 109 | Main Lobby attackers (group 195) | `0273` | `0x4B396` | `0x08` | start also `0x4B3F2` `0x10`; win-only `0x4B3D0` `0x08` |
| 110 | Admin Center 1F attackers (group 197) | `0283` | `0x4B396` | `0x80` | start=after; `0x4B396` `0x20` later between 110 and 111 (optional fight, not a step) |
| 111 | Admin Center 2F soldier (group 196) | `0286` | `0x4B397` | `0x10` | start=after |
| 112 | Admin Center 2F soldier 2 (group 196) | `0286` | `0x4B397` | `0x08` | start=after |
| 113 | Admin Center 2F attacker (group 197) | `0286` | `0x4B398` | `0x01` | start=after |
| 114 | Enter Amaterasu Master Room | `0287` | `0x4B3D0` | `0x80` | `before/after-enter-master-room.bin`; sticky in later HQ snaps. Same byte also holds MAGAMI map-like bits `0x05`/`0x08`/`0x40` |
| 115 | Royal Guards / Knightmon (group 198) | `0288` | `0x4B398` | `0x08` | start also `0x4B3E9` `0x40`; start=after |
| 116 | MAGAMI President (group 32) | `0288` | `0x4B3EA` | `0x80` | start=after (`after-magami-president.bin`); no extra win bit. Solo Kotemon: EXP +1224, bits +2515, DVEXP +10 (base 57) |

Omitted as its own step: Master Room auto-scene into A.o.A HQ — `0x4B3D1` `0x01` sets on HQ arrival (`after-115` in the original numbering), not on Master Room enter.

ID Pass bytes continue the chapter-5 pair: `0x48DC6` Qing Long / `0x48DC7` Zhu
Que already `1` at `before-103`; `0x48DC8` Bai Hu; `0x48DC9` Xuan Wu.

`0x4B370` in this arc: `0x21` (103–104) → `0x22` (105) → `0x23` (106) → `0x24`
(107–108) → `0x25` (109–116). Same “exact value as bitmasks” approach as steps
89–90.

---

## Main quest 117–140 — Salvando o mundo! (suspected, 2026-12-28)

Snapshots: `Tools/MemoryScanner/Snapshots/{before,after}-*-{117..140}.bin`,
`after-124-a/b/c`, `after-140-a/b/c/d`, plus battle dumps. **Integrated** 2026-12-29 as chapter 8 steps 117–140. Steps without their own flag reuse the next flagged step.
Full log: [main-quest-chapter-8-investigation.md](../../docs/investigations/main-quest-chapter-8-investigation.md).

Story bytes: `0x4B3EB` (talk / field events) and `0x4B3EC` (Gunslinger battles, set on battle start). `0x4B3DB` `0x20`/`0x40`/`0x80` are Gunslinger / Command Room visit bits.

| Step | Address | BitMask | Notes |
|------|---------|---------|-------|
| 117 | `0x4B3AC` | `0x02` | reuses step 118; own event only had transient `0x48ABC` |
| 118 | `0x4B3AC` | `0x02` | byte already MQ 37 `0x04` / 46 `0x08` |
| 119 | `0x4B3AD` | `0x04` | byte already MQ 29 `0x10` |
| 120 | `0x4B3EB` | `0x02` | reuses step 121; own event only had transient `0x48ABC` |
| 121 | `0x4B3EB` | `0x02` | enter Asuka Master Room |
| 122 | `0x4B3EB` | `0x04` | reuses step 123; HQ map change only |
| 123 | `0x4B3EB` | `0x04` | Amaterasu Bridge |
| 124 | `0x4B3EB` | `0x10` | only `after-124-c`; a/b are map enters |
| 125 | `0x4B3DB` | `0x20` | enter Gunslinger 1F; map-visited, sticky |
| 126 | `0x4B3EB` | `0x20` | after VenomMyotismon rewards; also `0x4B3BC` `0x04` |
| 127 | `0x4B3DB` | `0x40` | enter Gunslinger 2F |
| 128 | `0x4B3EC` | `0x01` | metal soldier 1, start=after |
| 129 | `0x4B3EB` | `0x40` | reuses step 130; floor change, no new flag |
| 130 | `0x4B3EB` | `0x40` | MetalSeadramon(Black), start=after; also `0x4B3BC` `0x08` |
| 131 | `0x4B3EC` | `0x02` | reuses step 132; floor change, no new flag |
| 132 | `0x4B3EC` | `0x02` | metal soldier 2, start=after |
| 133 | `0x4B3EB` | `0x80` | reuses step 134; floor change, no new flag |
| 134 | `0x4B3EB` | `0x80` | also `0x4B3BC` `0x10` |
| 135 | `0x4B3EC` | `0x08` | reuses step 136; floor change, no new flag |
| 136 | `0x4B3EC` | `0x08` | Armageddemon, start=after. `0x04` set in the `0E09` gap before this step |
| 137 | `0x4B3DB` | `0x80` | enter Command Room |
| 138 | `0x4B3EC` | `0x10` | Lord MegaDeath, start=after |
| 139 | `0x4B3EC` | `0x20` | already set in `before-139` |
| 140 | `0x4B370` | value `0x2D` | no win bit. `0x2B` at battle start / credits / Corner Street; `0x2D` from Login Room onward |

`0x4B3EB` never sets `0x01` or `0x08` on this path. Steps 117, 120, 122, 129, 131, 133 and 135 have no sticky save flag of their own.

---

## Raw byte step (confirmed)

Empty `bitMasks: []` → step complete when `byte != 0`.

Example: side quests in `quests/side-quests/*.json`.

---

## DRI agents

Three steps per agent. Definitions: `App/src/data/memory-addresses/quests/dri-agents/`.

### DRI step 1 — shared byte (confirmed)

Byte **0x4B38C** — one bit per agent, sequential OR:

| Agent | BitMask | Evidence |
|-------|---------|----------|
| Agumon | `0x01` | `0x02 → 0x03` after talk (Guilmon bit already set) |
| Guilmon | `0x02` | `0x00 → 0x02` after talk |
| Patamon | `0x04` | `0x00 → 0x04` after talk |
| Renamon | `0x08` | `0x00 → 0x08` after talk |
| Kotemon | `0x10` | `0x08 → 0x18` after talk (Renamon bit already set) |
| Kumamon | `0x20` | `0x03 → 0x23` after talk |
| Monmon | `0x40` | `0x23 → 0x63` after talk |
| Veemon | `0x80` | confirmed in Definitions |

### DRI step 2 — shared bytes (confirmed)

Byte **0x4B3B7** — one bit per agent (main quest also uses `0x01`, `0x02` on same byte):

| Agent | BitMask | Evidence |
|-------|---------|----------|
| Agumon | `0x04` | `0x0B → 0x0F` after defeat |
| Guilmon | `0x08` | `0x03 → 0x0B` after Wargrowlmon |
| Patamon | `0x10` | `0x03 → 0x13` after MagnaAngemon |
| Renamon | `0x20` | `0x03 → 0x23` after Taomon |
| Kotemon | `0x40` | `0x23 → 0x63` after Kyukimon |
| Monmon | `0x80` | `0x0F → 0x8F` after Armormon |

Byte **0x4B3B8** (adjacent):

| Agent | BitMask | Evidence |
|-------|---------|----------|
| Kumamon | `0x01` | `0x40 → 0x41` after GrapLeomon |
| Veemon | `0x02` | confirmed in Definitions |

### Guilmon (`DriAgentGuilmon`)

| Step | Event (gameplay) | Address | BitMask | Status |
|------|------------------|---------|---------|--------|
| 1 | Talk to DRI agent | `0x4B38C` | `0x02` | confirmed |
| 2 | Defeat Wargrowlmon + DNA | `0x4B3B7` | `0x08` | confirmed |
| 2 | DNA possession (requisite) | `0x48DD2` | raw `!= 0` | confirmed |
| 3 | Deliver DNA to agent | `0x4A7E0` | `0x08` | confirmed |

Snapshots: `Tools/MemoryScanner/Snapshots/investigation_guilmon/`

### DRI step 3 — per-agent byte (confirmed)

| Agent | Address | BitMask | Evidence |
|-------|---------|---------|----------|
| Guilmon | `0x4A7E0` | `0x08` | `0x00 → 0x08` after delivery |
| Agumon | `0x4A028` | `0x06` | `0x00 → 0x06` after delivery (`0x02 \| 0x04`) |
| Veemon | `0x4A404` | `0x07` | confirmed in Definitions |
| Kumamon | `0x49870` | `0x04` | `0x00 → 0x04` after delivery |
| Monmon | `0x49C4C` | `0x05` | `0x00 → 0x05` after delivery |
| Kotemon | `0x49494` | `0x03` | `0x00 → 0x03` after delivery |
| Renamon | `0x4ABBC` | `0x09` | `0x00 → 0x09` after delivery |
| Patamon | `0x4AF98` | `0x0A` | `0x00 → 0x0A` after delivery |

### Agumon (`DriAgentAgumon`)

| Step | Event (gameplay) | Address | BitMask | Status |
|------|------------------|---------|---------|--------|
| 1 | Talk to DRI agent | `0x4B38C` | `0x01` | confirmed |
| 2 | Defeat MetalGreymon + DNA | `0x4B3B7` | `0x04` | confirmed |
| 2 | DNA possession (requisite) | `0x48DB6` | raw `!= 0` | confirmed |
| 3 | Deliver DNA to agent | `0x4A028` | `0x06` | confirmed |

Snapshots: `Tools/MemoryScanner/Snapshots/investigation_agumon/`

### Veemon (`DriAgentVeemon`)

| Step | Event (gameplay) | Address | BitMask | Status |
|------|------------------|---------|---------|--------|
| 1 | Talk to DRI agent | `0x4B38C` | `0x80` | confirmed |
| 2 | Defeat Paildramon + DNA | `0x4B3B8` | `0x02` | confirmed |
| 2 | DNA possession (requisite) | `0x48DD3` | raw `!= 0` | confirmed |
| 3 | Deliver DNA to agent | `0x4A404` | `0x07` | confirmed |

### Kumamon (`DriAgentKumamon`)

| Step | Event (gameplay) | Address | BitMask | Status |
|------|------------------|---------|---------|--------|
| 1 | Talk to DRI agent | `0x4B38C` | `0x20` | confirmed |
| 2 | Defeat GrapLeomon + DNA | `0x4B3B8` | `0x01` | confirmed |
| 2 | DNA possession (requisite) | `0x48F3B` | raw `!= 0` | confirmed |
| 3 | Deliver DNA to agent | `0x49870` | `0x04` | confirmed |

Snapshots: `Tools/MemoryScanner/Snapshots/kumamon_*.bin`

### Monmon (`DriAgentMonmon`)

| Step | Event (gameplay) | Address | BitMask | Status |
|------|------------------|---------|---------|--------|
| 1 | Talk to DRI agent | `0x4B38C` | `0x40` | confirmed |
| 2 | Defeat Armormon + DNA | `0x4B3B7` | `0x80` | confirmed |
| 2 | DNA possession (requisite) | `0x48F18` | raw `!= 0` | confirmed |
| 3 | Deliver DNA to agent | `0x49C4C` | `0x05` | confirmed |

Snapshots: `Tools/MemoryScanner/Snapshots/monmon_*.bin`

### Kotemon (`DriAgentKotemon`)

| Step | Event (gameplay) | Address | BitMask | Status |
|------|------------------|---------|---------|--------|
| 1 | Talk to DRI agent | `0x4B38C` | `0x10` | confirmed |
| 2 | Defeat Kyukimon + DNA | `0x4B3B7` | `0x40` | confirmed |
| 2 | DNA possession (requisite) | `0x48DC3` | raw `!= 0` | confirmed |
| 3 | Deliver DNA to agent | `0x49494` | `0x03` | confirmed |

Snapshots: `Tools/MemoryScanner/Snapshots/kotemon_*.bin`

### Renamon (`DriAgentRenamon`)

| Step | Event (gameplay) | Address | BitMask | Status |
|------|------------------|---------|---------|--------|
| 1 | Talk to DRI agent | `0x4B38C` | `0x08` | confirmed |
| 2 | Defeat Taomon + DNA | `0x4B3B7` | `0x20` | confirmed |
| 2 | DNA possession (requisite) | `0x48DD6` | raw `!= 0` | confirmed |
| 3 | Deliver DNA to agent | `0x4ABBC` | `0x09` | confirmed |

Snapshots: `Tools/MemoryScanner/Snapshots/renamon_*.bin`

### Patamon (`DriAgentPatamon`)

| Step | Event (gameplay) | Address | BitMask | Status |
|------|------------------|---------|---------|--------|
| 1 | Talk to DRI agent | `0x4B38C` | `0x04` | confirmed |
| 2 | Defeat MagnaAngemon + DNA | `0x4B3B7` | `0x10` | confirmed |
| 2 | DNA possession (requisite) | `0x48DD7` | raw `!= 0` | confirmed |
| 3 | Deliver DNA to agent | `0x4AF98` | `0x0A` | confirmed |

Snapshots: `Tools/MemoryScanner/Snapshots/patamon_*.bin`

---

## Duel Island card gauntlet (confirmed 2026-08-30)

Snapshots: `before/after-duel-island-opponent-{1..5,final}.bin`.

Unlike overworld card tamers (no per-NPC sticky flag), the Duel Island
gauntlet **does** persist round progress. Booster qty bytes in the same
compares are **rewards**, not steps (same trap as `0x48F19` / Natsumi).

### Booster rewards on win (not quest progress)

RA addresses — qty `0→1` on win:

| Opponent | Booster | Address |
|----------|---------|---------|
| 1 | 05a | `0x48F1C` |
| 2 | 06a | `0x48F1D` |
| 3 | 07a | `0x48F1E` |
| 4 | 08a | `0x48F1F` |
| 5 | R-01 | `0x48F36` |
| Final | R-02 | `0x48F37` |

Opp2 snap also shows `0x48F1C` `1→0` while `0x48F1D` `0→1` — booster band,
not gate progress.

### Round state (NPC path blocking; resets after final)

| Opponent | Address | BitMask | Evidence |
|----------|---------|---------|----------|
| 1 | `0x4B3B2` | `0x80` | `0x4F→0xCF` after opp1; clears `0xCF→0x4F` after final |
| 2 | `0x4B3B3` | `0x01` | `0x00→0x01` |
| 3 | `0x4B3B3` | `0x02` | `0x01→0x03` |
| 4 | `0x4B3B3` | `0x04` | `0x03→0x07` |
| 5 | `0x4B3B3` | `0x08` | `0x07→0x0F` |
| Final | — | — | `0x4B3B3` `0x0F→0x00` + `0x4B3B2` loses `0x80` (new round) |

Survives map leave mid-run (user-tested). `0x4B3B2` shares byte with MQ step 26
(`0x04`) — different bits.

First-run trophy: `0x48DC2` (Asuka Trophy, important item — not a booster).
Sun Trophy: `0x48DC4` (important item — RetroAchievements; pending manual validation).
Not used as a quest step (the rematch below does not award it).

**Asuka rematch (confirmed 2026-08-31):** snapshots
`sun-trophy-before/after-divermon-{1..3}.bin` — post-Asuka second round reuses
**identical** round-state bytes (`0x4B3B2`/`0x4B3B3`) and booster band
(`0x48F1C`–`0x48F1E` qty `0→1` per win). `0x48DC2` stays `1` throughout;
KingDivermon (final) address still needs `before/after-final` snap.

**Integrated (2026-08-30):** `quests/duel-island/asuka-trophy-addresses.json`
— `id` `asukaTrophy`, 6 steps (round flags + trophy), normalize in
`DuelIslandAssembler`.

**Integrated (2026-08-31, renamed 2026-09-30):**
`quests/duel-island/asuka-rematch-addresses.json` — `id` `asukaRematch`, requisite
`asukaTrophy` @ `0x48DC2`, same round flags; step 6 (KingDivermon) is
**provisional** = step 5 bit (`0x4B3B3` / `0x08`) until the final snap.

Discard: encounter cache `0x4B824+`, entity table `0x4B618+`, spawn block
`0x48D6C–0x48D84`.

---

## Duel Island Amaterasu / Sun Trophy (confirmed 2026-12-05)

Snapshots: `duel-island-amaterasu-card-battle-{1..8}-*.bin` (+ Black Agumon
snaps on Circuit Board, `etemon-says-black-agumon`). Map `0297`; Black Agumon
fights leave to `02EA` (Circuit Board tile — not yet in `map.json`).

Unlike Asuka (all rounds on `0x4B3B2`/`0x4B3B3`), Amaterasu splits progress:

| Step | Event | Address | BitMask | Notes |
|------|-------|---------|---------|-------|
| 1 | White Master win | `0x4B3B3` | `0x10` | sticky until final |
| 2 | Black Master win | `0x4B3B3` | `0x20` | |
| 3 | Green Master win | `0x4B3B3` | `0x40` | |
| 4 | First Black Agumon | `0x4B3BC` | `0x80` | Circuit Board; **not** cleared on trophy |
| 5 | King Black Agumon | `0x4B3BD` | `0x01` | sticky; byte already noisy |
| 6 | Red Master win | `0x4B3BE` | `0x04` | sticky; byte already noisy |
| 7 | Blue Master win | `0x4B3B4` | `0x01` | **win** bit; `0x4B3B3` `0x80` sets earlier (between after-6 and before-7 — start/approach, do not use as win) |
| 8 | Duel King / Sun Trophy | `0x48DC4` | raw `!= 0` | already in `important-items-addresses.json` |

Final win clears `0x4B3B3`/`0x4B3B4` (same idea as Asuka round reset) and sets
`0x4B3BF` `+0x10` (unknown; keep as discard until rematch snaps). Black Agumon
+ red bits (`0x4B3BC`–`BE`) stay set after trophy.

### Boosters on win (not quest steps)

| Opp | Booster (user) | Qty address |
|-----|----------------|-------------|
| 1 | 10a | `0x48F21` |
| 2 | 12a | `0x48F23` |
| 3 | 13a | `0x48F24` |
| 4 | R-02 | `0x48F37` |
| 5 | R-03 | `0x48F38` `0→1` |
| 6 | 14a | `0x48F25` |
| 7 | R-03 | `0x48F38` `1→2` |
| 8 | R-04 | `0x48F39` |

### Card battle ids (`0x4B404`)

85, 83, 81, 139, 141, 79, 77; **final id missing** (`card-battle-8.bin` was
already back on `0297` with id `-1`).

**Integrated (2026-12-05):** `quests/duel-island/sun-trophy-addresses.json`
(`id` `sunTrophy`, requisite `digiEggOfKnowledge`); static quest +
`duel-island.json` NPCs + maps `02EA`/`02EC`; Duel King card id **75**
(inferred). Folder card lists still placeholder ids only.

