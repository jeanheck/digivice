# Integration Status

Maintained by the journal-quest-integration skill. Append entries; do not remove without reason.
Definitions paths are relative to `App/src/data/memory-addresses/`.

## Categories on Journal

| Category | Assembler | Accent | Reference quest |
|----------|-----------|--------|-----------------|
| Main quest | `MainQuestAssembler` | Yellow (hardcoded) | mainQuest |
| Side quests | `QuestAssembler` | `emerald` | folderBag |
| Legendary weapons | `QuestAssembler` | `teal` | eternally |
| DRI agents (8/8 rookies) | `QuestAssembler` | `cyan` | driAgentGuilmon |
| Duel Island | `DuelIslandAssembler` | `sky` | asukaTrophy |

## Quests integrated

### Side quests

- `folderBag` — `quests/side-quests/folder-bag-addresses.json`
- `fishingPole` — `quests/side-quests/fishing-pole-addresses.json` (quest-level requisite `folderBag`)
- `treeBoots` — `quests/side-quests/tree-boots-addresses.json` (quest-level requisite `folderBag`)

### Legendary weapons (2026-06-06)

- `eternally` — `quests/legendary-weapons/eternally-addresses.json` (`0x4B38E` `0x01`)
- `invincible` — `quests/legendary-weapons/invincible-addresses.json` (`0x4B38E` `0x02`; quest-level requisite `seiryuLeader`)
- `muramasa` — `quests/legendary-weapons/muramasa-addresses.json` (`0x4B38E` `0x04`; quest-level requisite `smellHerb`)

### Legendary weapons (2026-07-14)

- `superNova` — `quests/legendary-weapons/super-nova-addresses.json` (`0x4B38E` `0x08`; quest-level requisite `submarimon`); provisional coords (`021C` / 50,50)
- `punishment` — `quests/legendary-weapons/punishment-addresses.json` (`0x4B38E` `0x10`; quest-level requisite `numemon`); provisional coords (`0252` / 50,50)

### DRI agents (2026-06-06)

- `driAgentGuilmon` — `quests/dri-agents/dri-agent-guilmon-addresses.json` (3 steps + `guilmonDDNA` requisite; quest-level requisite `seiryuLeader`)
- `driAgentAgumon` — `quests/dri-agents/dri-agent-agumon-addresses.json` (3 steps + `agumonDDNA` requisite; quest-level requisite `seiryuLeader`)
- `driAgentVeemon` — `quests/dri-agents/dri-agent-veemon-addresses.json` (3 steps + `veemonDDNA` requisite; quest-level requisite `byakkoLeader`)

### DRI agents (2026-07-12)

- `driAgentKumamon` — `quests/dri-agents/dri-agent-kumamon-addresses.json` (3 steps + `kumamonDDNA` requisite; quest-level requisite `submarimon`)
- `driAgentMonmon` — `quests/dri-agents/dri-agent-monmon-addresses.json` (3 steps + `monmonDDNA` requisite; quest-level requisite `submarimon`)

### DRI agents (2026-07-13)

- `driAgentKotemon` — `quests/dri-agents/dri-agent-kotemon-addresses.json` (3 steps + `kotemonDDNA` requisite; quest-level requisite `submarimon`)
- `driAgentRenamon` — `quests/dri-agents/dri-agent-renamon-addresses.json` (3 steps + `renamonDDNA` requisite; quest-level requisite `submarimon`)

### DRI agents (2026-07-14)

- `driAgentPatamon` — `quests/dri-agents/dri-agent-patamon-addresses.json` (3 steps + `patamonDDNA` requisite; quest-level requisite `submarimon`); provisional coords (`021D` / `0247` / 50,50)

### Duel Island (2026-08-30)

- `asukaTrophy` — `quests/duel-island/asuka-trophy-addresses.json`; provisional coords (`0228` / 50,50)

### Duel Island (2026-08-31)

- `asukaRematch` — `quests/duel-island/asuka-rematch-addresses.json` (quest-level requisite `asukaTrophy`; step 6 provisional = step 5 bit `0x4B3B3` / `0x08`); provisional coords (`0228` / 50,50)

### Duel Island (2026-12-05)

- `sunTrophy` — `quests/duel-island/sun-trophy-addresses.json` (quest-level requisite `digiEggOfKnowledge` @ `0x48DC1` = MQ step 97); 8 steps (5 island masters + 2 Black Agumon + trophy); Black Agumon coords provisional (`02EA` / 50,50); island masters reuse Asuka Divermon quest coords on `0297`; folder ids placeholder until card lists arrive; Duel King card id `75` inferred (`77 − 2`)

### Duel Island (2026-12-06)

- `sunRematch` — `quests/duel-island/sun-rematch-addresses.json` (quest-level requisite `sunTrophy` @ `0x48DC4`; steps 1–7 = sunTrophy rounds; step 8 provisional = step 7 bit `0x4B3B4` / `0x01`, same pattern as asukaRematch); coords copied from `sunTrophy`

### Main quest (2026-11-03)

- Chapter 5 "Um novo servidor: Amaterasu!" — steps 89–99 in `quests/main-quest-addresses.json`; steps 89–92 provisional (reuse step 93 bit `0x4B3DF` `0x08`, no own flag found); provisional coords (50,50) on all chapter 5 steps
- Step 100 (2026-11-04) — Genbu Leader at Battle Gate (`026E`), `0x48DBC` / `0x01`; chapter 5 now ends at 100; provisional coords (50,50)
- 2026-11-05 — removed old steps 89 (Byakko Leader) and 91 (old man): walkthrough hints, not required by the game. Chapter 5 = steps 89–98; prison (89) and Patamon (90) use the `0x4B370` counter value as bitmasks (`0x19` = `0x01`+`0x08`+`0x10`, `0x1A` = `0x02`+`0x08`+`0x10`), relying on the main quest cascade; old 93–100 renumbered to 91–98
- 2026-11-05 — chapter 5 renamed "O Digi-ovo do Conhecimento" (steps 89–97); new chapter 6 "O Setor Norte!" starts at step 98 (Genbu Leader); next chapter 6 steps pending snapshots
- 2026-11-05 — chapter 6 completed with steps 99–102 (Ice Witch `0x4B3E1`/`0x02`, Fire Knight `0x4B3E6`/`0x01`, Dark Knight `0x4B3E6`/`0x04`, Operator `0x4B3B5`/`0x04`); Robot/Mech Soldier (`0x4B3E6`/`0x10` battle-start) is optional, not an MQ step; NPC names drafted (Bruxa do Gelo, Cavaleiro de Fogo, Cavaleiro das Trevas, Operador, Soldado Mech)
- 2026-12-05 — removed former MQ step 103 (Robot); chapter 6 ends at 102; `mechSoldier` availability is `starts: 102` only
- 2026-12-22 — chapter 7 "Os ID Passes e a MAGAMI" steps 103–115: Lisa `0x4B3E9` `0x01`+`0x02`, Resistance `0x4B3B2` `0x10`, report Lisa `0x4B370` `0x02`+`0x20`, Bai Hu `0x48DC8`, Xuan Wu `0x48DC9`, Bridge `0x4B3E9` `0x10`, lobby `0x4B396` `0x08`, Admin 1F `0x4B396` `0x80`, Admin 2F soldiers `0x4B397` `0x10`/`0x08`, Admin 2F attacker `0x4B398` `0x01`, Royal Guards `0x4B398` `0x08`, MAGAMI President `0x4B3EA` `0x80` (battle-start bit; lost fight has no after). Original 108/109 merged into the bridge step; original Master Room auto-scene omitted (no story flag). Provisional coords (50,50) on chapter 7 steps and MAGAMI NPC pins. Wiki: map `0286`, NPCs, enemy variants 709–725 including Raidenmon
- 2026-12-22 — inserted MQ step 114 Enter Master Room (`0287`, `0x4B3D0` `0x80`); former 114–115 became 115–116; chapter 7 now ends at 116. Provisional coords (50,50) on step 114
- 2026-12-22 — `after-magami-president.bin` confirms MQ 116 start=after on `0x4B3EA` `0x80` (no extra win bit); rewards EXP 1224 / DVEXP base 57 / bits 2515 already in `npc.json`
- 2026-12-23 — 12 optional Amaterasu Admin NPCs integrated (`adminFloor1OptionalSoldier1`, stairs/B1F/2F soldiers and terrorists). Win bits `0x4B396`–`0x4B399`. Group 199 enemies `726`/`727`. Provisional availability `starts` 109/110 and map coords 50,50
- 2026-12-29 — chapter 8 "Salvando o mundo!" steps 117–138. Former steps 117 (Amaterasu City) and 120 (Login Room) removed: no sticky flag. Steps without their own flag reuse the next flagged step (`120`/`121` `0x4B3EB` `0x04`, `127`/`128` `0x4B3EB` `0x40`, `129`/`130` `0x4B3EC` `0x02`, `131`/`132` `0x4B3EB` `0x80`, `133`/`134` `0x4B3EC` `0x08`). Step 138 uses `0x4B370` value `0x2D`. Wiki: Gunslinger / Command Room, wilds `177`/`172`, bosses and story NPCs; enemies `728`–`733`. Map hop coords provisional `50,50`. `Gunslinger 2F.webp` still missing. Step texts are drafts from snapshot maps.

## Palette notes

- `emerald` — side quests
- `teal` — legendary weapons
- `cyan` — DRI agents
- `sky` — Duel Island
