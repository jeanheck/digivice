# Circuit Board routing — memory investigation

Domain: map / location  
Status: **partial** — memory model confirmed; UI/data **v1** ships official route `02` only (`01`/`08` still to remap); logical tile = `(D78, MapId, D7A)`  
Related: [seabed-routing-investigation.md](seabed-routing-investigation.md), [mobius-desert-investigation.md](mobius-desert-investigation.md), [patterns-map.md](../../skills/memory-compare/patterns/patterns-map.md)

---

## Gameplay context

Circuit Board is a multi-map maze. **Every Circuit route is a graph:** multiple
surface entries and multiple surface exits (not Seabed-style fixed A↔B dock
pairs). The same route can even connect an entry on **Asuka** to an exit on
**Amaterasu** (and vice versa) — cross-server topology noted for later study;
not snapped yet.

Like Seabed and Mobius Desert, several MapIds are reused / shared (`02E8`–`02EE`
range; `map.json` already labels `02E9` / `02EA` / `02EC` / `02ED` as
`theme: circuitBoard`).

Hypothesis (user): a **route** concept exists, and `seabedRoute` (`0x48D78`)
may carry it.

Server snapped so far: **Asuka**.

| `D78` | Entries / exits observed |
|-------|--------------------------|
| **`0x01`** | Wind Prairie (`0229`) → Ether Jungle (`023C`) — Asuka |
| **`0x02`** | Plug Cape ↔ Boot Mountain / Kicking Forest — Asuka (third entry still unsnapped) |
| **`0x08`** | North Badland W Asuka (`024A`) → Noise Desert Amaterasu (`02B2`) — **cross-server** |

Cross-server edges use the same `D78`/`D7A` mechanism (confirmed on route `0x08`).

### Snapshots

All under `Tools/MemoryScanner/Snapshots/`:

| File | Role |
|------|------|
| `plug-cape-antes-de-entrar-no-circuit-board.bin` | Surface Plug Cape before enter |
| `circuit-board-entrando-a-partir-de-plug-cape.bin` | First circuit tile after Plug Cape |
| `boot-mountain-antes-de-entrar-no-circuit-board.bin` | Surface Boot Mountain before enter |
| `circuit-board-entrando-a-partir-de-boot-mountain.bin` | First circuit tile after Boot Mountain |
| `circuit-board-1-…` … `circuit-board-5-…` | Walk Plug → Boot |
| `plug-cape-antes-de-entrar-circuit-board-rota-2.bin` | Surface before Plug → Kicking Forest |
| `circuit-board-rota-2-{1..5}.bin` | Walk Plug → Kicking Forest branch |
| `kicking-forest-depois-de-sair-circuit-board-rota-2.bin` | Surface Kicking Forest after emerge |
| `wind-prairie-antes-entrar-circuit-board-rota-nova.bin` | Surface Wind Prairie before enter (route `01`) |
| `circuit-board-nova-rota-{1..4}.bin` | Walk Wind Prairie → Ether Jungle |
| `ether-jungle-depois-sair-circuit-board-rota-nova.bin` | Surface Ether Jungle after emerge |
| `north-badland-w-antes-entrar-circuit-board-outra-rota.bin` | North Badland W Asuka before enter (route `08`) |
| `circuit-board-outra-rota-{1..3}.bin` | Walk Badland W → Noise Desert Amaterasu |
| `noise-desert-s-depois-sair-circuit-board-outra-rota.bin` | After emerge — RAM MapId `02B2` = Noise Desert Amaterasu |

---

## Method

1. Dump known Seabed/Mobius player fields on walk snaps and enter pairs.
2. `compare` consecutive walk pairs; `compare` surface→circuit at both ends.
3. Quest-region scan: bytes that go `0 → non-zero` on **both** enters.
4. Same-MapId pairs with different `D7A` on the Kicking Forest branch.
5. Compare Boot vs Kicking paths after the shared prefix.

No code / Definitions changes — investigation only.

---

## Snapshot matrices (known addresses)

### Branch A — Plug Cape → Boot Mountain

| Snap | MapId | Prev | `D78` | `D7A` | Notes |
|------|-------|------|-------|-------|-------|
| 1 | `02E9` | `0220` | **`02`** | `02` | Entry from Plug Cape |
| 2 | `02ED` | `02E9` | **`02`** | `02` | |
| 3 | `02EE` | `02ED` | **`02`** | `01` | `D7A` flips 2→1 |
| 4 | `02EC` | `02EE` | **`02`** | `01` | |
| 5 | `02E8` | `02EC` | **`02`** | `01` | Pre-exit toward Boot Mountain |

```
0220 → 02E9(+2) → 02ED(+2) → 02EE(+1) → 02EC(+1) → 02E8(+1) → 0261
```

### Branch B — Plug Cape → Kicking Forest (`circuit-board-rota-2-*`)

| Snap | MapId | Prev | `D78` | `D7A` | Notes |
|------|-------|------|-------|-------|-------|
| before | `0220` | `02E9` | `00` | `00` | Surface |
| 1 | `02E9` | `0220` | **`02`** | `02` | Same entry cell as Boot branch |
| 2 | `02ED` | `02E9` | **`02`** | `02` | |
| 3 | `02EE` | `02ED` | **`02`** | `01` | Shared fork tile with Boot path |
| 4 | `02ED` | `02EE` | **`02`** | `01` | **Same MapId as snap2, `D7A` 2→1** |
| 5 | `02E9` | `02ED` | **`02`** | `01` | **Same MapId as snap1, `D7A` 2→1** |
| after | `022A` | `0600` | `00` | `00` | Kicking Forest; Prev=`0600` = battle before snap |

```
0220 → 02E9(+2) → 02ED(+2) → 02EE(+1) → 02ED(+1) → 02E9(+1) → 022A
```

Shared prefix through `02EE(+1)`; then Boot takes `02EC`/`02E8`, Kicking
revisits `02ED`/`02E9` with **`D7A=1`**. At the fork tile, Boot `circuit-board-3`
and Kicking `rota-2-3` share MapId/`D78`/`D7A` — only coords differ; exit is
chosen by walking, not by a second route byte.

`map.json` missing Circuit labels for RAM MapIds `02E8` / `02EE`.

### Route `0x01` — Wind Prairie → Ether Jungle (`circuit-board-nova-rota-*`)

| Snap | MapId | Prev | `D78` | `D7A` | Notes |
|------|-------|------|-------|-------|-------|
| before | `0229` | `1400` | `00` | `00` | Wind Prairie surface |
| 1 | `02E9` | `0229` | **`01`** | `01` | Enter — same MapId as route `02` Plug entry, **different** `D78`/`D7A` |
| 2 | `02ED` | `02E9` | **`01`** | `02` | |
| 3 | `02EE` | `02ED` | **`01`** | `01` | |
| 4 | `02E9` | `02EE` | **`01`** | `02` | Reused `02E9` with `D7A=02` (vs enter `D7A=01`) |
| after | `023C` | `02E9` | `00` | `00` | Ether Jungle; clear on emerge |

```
0229 → 02E9(+1) → 02ED(+2) → 02EE(+1) → 02E9(+2) → 023C
```

**`D78 = 0x01` constant inside; ≠ route `0x02`.** Confirms `0x48D78` is the
Circuit route discriminator across graphs. Shared MapIds (`02E9`/`02ED`/`02EE`)
appear on both routes — identity needs **`(D78, MapId, D7A)`**, not MapId alone
and not `(MapId, D7A)` alone across routes.

### Route `0x08` — North Badland W (Asuka) → Noise Desert (Amaterasu)

| Snap | MapId | Prev | `D78` | `D7A` | Notes |
|------|-------|------|-------|-------|-------|
| before | `024A` | `1000` | `00` | `00` | North Badland W Asuka |
| 1 | `02E9` | `024A` | **`08`** | `01` | Enter |
| 2 | `02ED` | `02E9` | **`08`** | `01` | |
| 3 | `02E8` | `02ED` | **`08`** | `01` | Pre-exit |
| after | `02B2` | `02E8` | `00` | `00` | Noise Desert Amaterasu (`map.json`); filename says `noise-desert-s` |

```
024A (Asuka) → 02E9(+1) → 02ED(+1) → 02E8(+1) → 02B2 (Amaterasu)
```

- **`D78 = 0x08`** entire session — third Circuit route id.
- **Cross-server confirmed:** surface entry Asuka, emerge Amaterasu; `D78`/`D7A`
  clear on emerge the same way as same-server routes.
- `D7A` stayed `01` on all three Circuit tiles in this short path.
- Numeric overlap: Seabed Asuka Divermon's↔Duel Island is also route `0x08` —
  gate by `circuitBoard` theme.

---

## Enter / emerge pairs (confirmed)

| Snap | MapId | Prev | `D78` | `D7A` |
|------|-------|------|-------|-------|
| Plug Cape **before** | `0220` | `0600` | **`00`** | **`00`** |
| Plug Cape **after** enter | `02E9` | `0220` | **`02`** | **`02`** |
| Boot Mountain **before** | `0261` | `02E8` | **`00`** | **`00`** |
| Boot Mountain **after** enter | `02E8` | `0261` | **`02`** | **`01`** |

Quest-region scan of bytes that go `0 → non-zero` on **both** enters:
only **`0x48D78`** and **`0x48D7A`**.

- **Set on enter:** `D78`/`D7A` leave `0` when stepping onto Circuit.
- **Clear on surface:** `0` on Plug Cape, Boot Mountain, and Kicking Forest
  outside the maze. `boot-BEFORE` still has `Prev=02E8` with `D78`/`D7A`
  already cleared → clear happens on emerge.
- Enter from Plug **or** Boot writes **`D78 = 0x02`**; Kicking emerge also
  clears to `0`.
- **`D7A` depends on which side of the graph:** `0x02` near Plug entry tiles,
  `0x01` toward Boot/Kicking exit tiles.

New Plug enter snap matches old `circuit-board-1` on MapId / Prev / `D78` /
`D7A` (only noisy `0x48D7D` differs).

---

## Findings vs Seabed / Mobius addresses

### `0x48D78` (`seabedRoute`) — **Circuit route / maze-graph id (confirmed)**

| Route | `D78` | Evidence |
|-------|-------|----------|
| Wind Prairie → Ether Jungle | **`0x01`** | `nova-rota` series; clear on emerge to `023C` |
| Plug Cape ↔ Boot / Kicking | **`0x02`** | earlier series; clear on surface |
| North Badland W → Noise Desert Amaterasu | **`0x08`** | `outra-rota` series; Asuka→Amaterasu; clear on emerge to `02B2` |

- Set on enter (`0 → route`); **`0` on surface**.
- **Discriminates graphs** (`01` ≠ `02`) — primary Circuit route id.
- One `D78` = one branching graph (many entries/exits); exit not in `D78` alone.
- Asuka↔Amaterasu cross-server edges **confirmed** on route `0x08` (same
  addresses; no extra flag observed on enter/exit).
- **Numeric overlap with Seabed** route ids in `seabed-route.json` — gate by
  `circuitBoard` MapId/theme before interpreting `D78`.

### `0x48D7A` (`mapVariant`) — **tile-variant; key with route + MapId**

- Surface `0`; non-zero inside Circuit.
- Within one route, `(MapId, D7A)` distinguishes reused tiles (route `02`
  Kicking branch: `02E9`/`02ED` × `01`/`02`; route `01`: enter `02E9+1` vs
  pre-exit `02E9+2`).
- **Across routes**, same `(MapId, D7A)` can mean different logical cells —
  e.g. route `02` Plug entry is `02E9+2`, route `01` Wind entry is `02E9+1`.
  Full key: **`(D78, MapId, D7A)`**.
- **Unlike Seabed:** underwater `D7A` stays `0x01` for the whole dive.

### `0x4B3F8` / `0x4B400` / `0x4B410` / `0x48D68` — **normal map transition**

- MapId walks the circuit segment list above.
- PreviousMapId rolls (first Prev = surface entry; later = previous circuit).
- `0x4B410` mirrors field MapId; `0x48D68` mirrors Prev.

Useful for path reconstruction; **not** enough alone on shared Circuit MapIds.

### Secondary / noise near the block

| Address | Observation | Verdict |
|---------|-------------|---------|
| `0x48D74` | Varies on surface and inside | Not route |
| `0x48D7D` / `0x48D82` / coords `0x48D6C+` | Change every transition | Position / room noise |
| `0x0E2E0` | Facing | Not route |
| `0x4DE30` | Zone ptr changes | Subzone resource noise |

---

## Comparison table (three mazes)

| Area | Stable “which corridor / instance” | Segment / cell asset | Session flag |
|------|------------------------------------|----------------------|--------------|
| Seabed | `0x48D78` route (fixed dock pair + exit) | MapId `02E0`–`02E7` + `D7A=1` submerged | `D7A` 0/1 |
| Mobius | `0x48D7A` pair 1–8 | MapId `0258`/`0259` (Asuka) | `D78` stuck `01` |
| Circuit | `0x48D78` route (`01`, `02`, `08`, …) = graph | **`(D78, MapId, D7A)`** logical tile | `D78`/`D7A` 0 on surface; set on enter |

---

## Discarded (for route identity on this series)

| Address | Reason |
|---------|--------|
| MapId alone | Reused; need `D7A` (see `02E9`/`02ED` pairs) |
| PreviousMapId alone | Rolling history |
| `D78` alone as exit id | Same `02` for Boot Mountain and Kicking Forest exits |
| `(MapId, D7A)` alone across routes | Shared tiles; need `D78` too (`02E9+1` on route `01` ≠ route `02`) |
| Any other quest-region byte on enter | Only `D78`/`D7A` go 0→nonzero on both enters |
| `0x48D74`, coords, `0x48D82`, `0x0E2E0`, `0x4DE30` | Change within the same route |

---

## Suggested JSON

**None yet** — existing `player-addresses.json` already exposes `seabedRoute` /
`mapVariant`. Product tables for Circuit should key logical cells by
`(route/D78, MapId, D7A)` and model exits as graph edges — not assume Seabed
style one-exit-per-route. Known `D78` values `01` / `02` / `08` fit the same
schema; more routes can extend it.

---

## Validation (manual) — next snaps

- [x] Reverse enter: Boot Mountain → Circuit — `D78` stays `0x02`
- [x] Surface outside Circuit — `D78`/`D7A` are `0` (incl. after emerge)
- [x] Same route, different exit (Kicking Forest) — `D78` still `0x02`
- [x] Same MapId with different `D7A` — confirmed (`02E9`, `02ED`)
- [x] **Different Circuit routes** — `D78` `0x01`, `0x02`, `0x08`
- [x] **Cross-server** — Asuka North Badland W → Amaterasu Noise Desert (`D78=0x08`)
- [ ] **Same route `02`, third surface entry** — expect `D78=0x02`; first-tile MapId/`D7A`
- [ ] Full reverse walks / Amaterasu→Asuka reverse of route `08`
- [x] Catalogue MapIds `02E8`, `02EE` in `map.json` (images still provisional)
- [ ] More Circuit `D78` values beyond `01`/`02`/`08`
- [ ] Remap route `01` (Wind Prairie / Ether) from scratch into official JSON
- [ ] Remap / add route `08` (Badland ↔ Noise Amaterasu) into official JSON
- [ ] Real surface pin coordinates (placeholders in v1)

---

## Status

- [x] Confirmed: Seabed/Mobius player anchors are **populated** on Circuit Board
- [x] Confirmed: `0x48D78` discriminates routes (`0x01`, `0x02`, `0x08`)
- [x] Confirmed: set on enter / clear on surface (`D78` + `D7A`)
- [x] Confirmed: logical tile key is **`(D78, MapId, D7A)`**
- [x] Confirmed: one `D78` ≠ one surface dock pair (branching graphs)
- [x] Confirmed: Asuka entry ↔ Amaterasu exit on same Circuit route
- [x] Integrated in UI/data **v1** — official `circuit-board-routes.json` with **route `02` only**
- [x] Retrofed to `patterns-map.md` / `memory-regions.md`
