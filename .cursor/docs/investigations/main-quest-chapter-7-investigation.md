# Main quest 103–115 — chapter 7 (ID Passes / MAGAMI)

Domain: quest
Item/Event: main quest steps 103–115
Location: Asuka Master Room → Amaterasu Mirage Tower → Bai Hu / Xuan Wu → Amaterasu Admin Center → A.o.A HQ

## Gameplay context

- Snapshots taken 2026-12-22 under `Tools/MemoryScanner/Snapshots/`.
- Chapter 6 ends at step 102 (Operator). Chapter 7 is steps `103`–`115`.
- `before-103-a` and `before-103-b`: same quest flags; MapId differs (`0217` vs `0218`).
- Original investigation numbered 103–117. Product numbering: merge bridge 108/109 into one step; omit the Master Room auto-scene (no story flag); President is step 115.
- President fight was lost, so there is no `after`. Mid-battle snaps of the President's party exist. Start bit `0x4B3EA` `0x80` is the journal flag (loss = game over).
- Walkthrough: Lisa → Resistance → Bai Hu / Xuan Wu ID Passes → Bridge → MAGAMI soldiers → Royal Guards → President.

## Confirmed addresses

Integrated in `quests/main-quest-addresses.json`.

### Story / talk steps

| Step | Address | Mask / value | Evidence |
|------|---------|--------------|----------|
| 103 | `0x4B3E9` | `0x01`+`0x02` | `0x00`→`0x03` on both 103 befores |
| 104 | `0x4B3B2` | `0x10` | `0x6F`→`0x7F`; only quest-region flag |
| 105 | `0x4B370` | value `0x22` (`0x02`+`0x20`) | `0x21`→`0x22`; no `0x4B3xx`. Cascade covers `0x02` clearing at `0x24` |
| 108 | `0x4B3E9` | `0x10` | `0x0F`→`0x1F`. Old 109 counter `0x4B370` `0x25` is the same cutscene |

### Boss / soldier wins

| Step | Win / progress | Start bit | Group |
|------|----------------|-----------|-------|
| 106 Bai Hu Chief | `0x48DC8` `0→1` | `0x4B3E9` `0x04` | 25 |
| 107 Xuan Wu Chief | `0x48DC9` `0→1` | `0x4B3E9` `0x08` | 26 |
| 109 Lobby | `0x4B396` `0x08` (already set mid-battle) | same; win-only `0x4B3D0` `0x08` | 195 |
| 110 1F | `0x4B396` `0x80` | same | 197 |
| 111 2F soldier | `0x4B397` `0x10` | same | 196 |
| 112 2F soldier | `0x4B397` `0x08` | same | 196 |
| 113 2F attacker | `0x4B398` `0x01` | same | 197 |
| 114 Royal Guards | `0x4B398` `0x08` | + `0x4B3E9` `0x40` | 198 |
| 115 President | start `0x4B3EA` `0x80` | same | 32 |

## Integrated JSON

```json
{ "number": 103, "address": "0x0004B3E9", "bitMasks": ["0x01", "0x02"] }
{ "number": 104, "address": "0x0004B3B2", "bitMasks": ["0x10"] }
{ "number": 105, "address": "0x0004B370", "bitMasks": ["0x02", "0x20"] }
{ "number": 106, "address": "0x00048DC8", "bitMasks": [] }
{ "number": 107, "address": "0x00048DC9", "bitMasks": [] }
{ "number": 108, "address": "0x0004B3E9", "bitMasks": ["0x10"] }
{ "number": 109, "address": "0x0004B396", "bitMasks": ["0x08"] }
{ "number": 110, "address": "0x0004B396", "bitMasks": ["0x80"] }
{ "number": 111, "address": "0x0004B397", "bitMasks": ["0x10"] }
{ "number": 112, "address": "0x0004B397", "bitMasks": ["0x08"] }
{ "number": 113, "address": "0x0004B398", "bitMasks": ["0x01"] }
{ "number": 114, "address": "0x0004B398", "bitMasks": ["0x08"] }
{ "number": 115, "address": "0x0004B3EA", "bitMasks": ["0x80"] }
```

## Discarded / secondary

| Address | Reason |
|---------|--------|
| `0x4B3C2` `0x40` | door / map visited pattern |
| `0x4B3CE` / `0x4B3CF` | fill while walking Amaterasu City after the bridge |
| `0x4B3D8`–`0x4B3DA` | map visited on travel between steps |
| `0x48DDC` | decrements after several fights (not a flag) |
| `0x4B618+` | entity pointer table |
| `0x4B3E9` start bits `0x04`/`0x08`/`0x40` | battle start; win is the ID Pass / soldier bit |
| `0x4B370` `0x25` | city entry after the bridge cutscene; not its own step |
| `0x4B396` `0x20` | optional fight between Admin 1F and 2F |
| Master Room → HQ auto-scene | no story flag |

## Related (same region)

- `0x48DC6` / `0x48DC7` — earlier ID Passes (Qing Long / Zhu Que), already `1` at step 103
- `0x4B3B2` already holds MQ 26 `0x04` and MQ 95 `0x20`
- Enemy `memoryId` 438 (Raidenmon) integrated as `enemy.json` `725`

## Status

- [x] Confirmed manually
- [x] Integrated in Definitions JSON
- [x] Retrofed to memory-regions.md / patterns/*.md
