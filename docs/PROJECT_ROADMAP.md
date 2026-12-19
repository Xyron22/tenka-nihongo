# Active completion target through N3

Updated from the owner's instruction on 2026-11-04 (Asia/Tokyo). Work continues in adaptive curriculum-unit checkpoints on `stage-8a1-n5-kanji`; PR #16 stays draft. Merge, auto-merge and production deployment still require explicit owner approval.

## Priority and completion boundaries

1. Preserve **N5 CLOSED** and close the selected **Kaigo basic workplace-language unit** with its objective ledgers and current practice gates.
2. Build and audit **N4**: grammar, vocabulary, Kanji/Bushu, contextual practice and level-appropriate reading/listening work. Reconcile references and level disagreements before claiming closure.
3. Build and audit **N3** with the same quality requirements. N4/N3 closure is a curriculum/practice status, not learner mastery or a guarantee of passing an examination.
4. Add a dedicated **介護福祉士国家試験** learning track, using the official subject/criteria framework and guided original practice. Book-companion research is recorded now in [KOKUSHI_TRACK.md](KOKUSHI_TRACK.md); unseen chapters remain unmapped.
5. **N2 and N1 are deferred** until this target is complete. Preserve their existing content and IDs.

## Baseline before N4/N3 expansion

At `5f2f2c1`, N4 contains one grammar sample, two vocabulary cards and one Kanji card; N3 contains one sample in each category. These are **OPEN**, not complete curricula. See [N4 checkpoints](N4_CHECKPOINTS.md) for subsequent batches. N5 remains closed; higher-level expansion must not rewrite its inventory.

The initial N4 experience lesson overlaps an audited N5 prerequisite. Retain its legacy ID and explicitly classify the bridge/review role in the N4 coverage ledger; it must not inflate the number of distinct covered objectives.

## Current implementation checkpoint — 2026-12-19

Stage 10A-68 (first adaptive sub-unit, pending exact-head CI): 149 grammar lessons, 155 vocabulary cards (19 new cards across communication, daily activities, travel, movement, quantities and hospital discharge) and one legacy Kanji sample. All 317 rows in the two captured publisher grammar inventories now have scoped dispositions and actual teaching/prerequisite evidence. This only reconciles those snapshots; full independent vocabulary and Kanji inventories still need capture and reconciliation.

The first contiguous N4 verb comparison (JLPT Sensei rows 86–92, checked against JapaneseTest4You) now maps all seven headwords to standalone cards. Rows 93–100 now map to seven N4 cards and one existing N5 prerequisite (泣く). Rows 101–105 map to five N4 cards, reusing the existing 直る and 治る cards. Rows 106–109 map to four new cards. Rows 110–114 map to four N4 cards and the existing N5 card for 塗る. Rows 115–119 map to five N4 cards, including the existing 入学 and 落ちる cards. Row 120 uses Bunpro as the independent match for お出でになる; rows 121–122 match JapaneseTest4You. Rows 123–127 reuse N4 遅れる and N5 送る and add three N4 cards. Rows 128–130 introduce 折れる and 折る; the vehicle sense of 下りる reuses N5 降りる. Rows 131–134 add respectful speech, room cooling and contacting someone, while reusing N4 落とす. Rows 135–136 add 利用 and 留守. Rows 137–139 cover 下がる, 探す and 下げる. Rows 140–142 cover 差し上げる, 騒ぐ and 触る. Rows 143–145 cover 生活, 生産 and 戦争. Rows 146–148 cover 説明, 試合 and 叱る. Rows 149–151 cover 試験, 失敗 and 調べる. Rows 152–174 map 21 headwords (19 new; existing 卒業 and 捨てる reused) and retain two explicit gaps, 生じる and 誕生, for level reconciliation. Continue at row 175 (止める). Wider reconciliation remains open.

Next: continue lexical reconciliation and capture full independent vocabulary inventories, then build reviewed vocabulary/Kanji/Bushu batches and mature reading/listening/contextual practice. N4 and N3 stay OPEN; N5 and the bounded Kaigo basic unit remain CLOSED. The dedicated certification track remains planned separately.

## Adaptive Development Workflow — owner approved 2026-12-19

Target: N4, then N3 Learning Ready by the end of February 2027 if feasible for the July exam. This is a planning goal, not a completion forecast or pass guarantee. Prioritize complete, accurate study material and reliable exercises over nonessential polish. Production Ready and deployment remain separate and approval-gated.

- Map coherent curriculum units and reference scope first. Aim at a complete unit, e.g. 30–50 vocabulary or 20–30 Kanji or 10–20 grammar targets where feasible; no forced minimum. Split into safe half/quarter units if complexity, time or test failures warrant; increase size based on measured success.
- During creation run lightweight format/schema/syntax/duplicate checks. Separately review each item's meaning, reading, examples, source disagreements, exercise ambiguity and relationship to the unit. Independent reference evidence is not an independent human reviewer.
- At each safe checkpoint run complete relevant regression and browser audits, verify exact-head CI and preserve earlier identities/progress. Partial units stay OPEN until their whole-unit review and CI pass. Do not claim test results before they exist.
- Resume from current verified HEAD and keep only one writer. Use expected-head fast-forward updates; stop on concurrent changes, permission or release-boundary issues. Track scope, unresolved rows, throughput, obstacles and next work. No new scheduled workers or auto-merge.
- Learning Ready requires audited curriculum and separately evidenced reading/listening, reliable practice, saved progress and usable study access. N5 and bounded Kaigo basic remain CLOSED. N2/N1 and certification work stay deferred until N3 Learning Ready.

Progress estimate: baseline 136 N4 cards, first adaptive sub-unit adds 19 (155 total); exact-head acceptance pending. Full vocabulary/Kanji inventory and N3 scope are not yet captured, so a defensible calendar forecast is not available. Record measured accepted throughput across subsequent checkpoints, including idle/failed runs, before revising target.

## Quality gates for each level

- Use multiple reference inventories and official JLPT ability descriptions. Individual vocabulary/Kanji/grammar lists are level-aligned references, not official JLPT completion thresholds.
- Each grammar lesson has meaning, pattern, explanation, function, when to use it, warnings/common mistakes, two Japanese/kana/Indonesian examples, contrast and an unambiguous contextual practice item.
- Vocabulary has kana, a natural Japanese/kana/Indonesian example and useful distinctions. Kanji has verified readings/Bushu, labelled visual components/memory aids and attributed stroke data when provided; memory aids are not asserted as etymology.
- Test level isolation, target reachability, ambiguity exclusions, wrong/correct/timeout behavior, finite exits and old progress. Reading/listening objectives need their own evidence rather than being inferred from card counts.
- Fetch the latest branch/file SHAs before each edit batch, use one writer per file, preserve progress IDs and run syntax/regression/CI before moving to the next checkpoint. Resolve failures before proceeding.
- Retain [phone/desktop acceptance](V1_ACCEPTANCE.md). Progress transfer and target-device checks remain open work; recording them does not implement synchronization.

Primary JLPT policy references checked for this roadmap: https://www.jlpt.jp/e/faq/ and https://www.jlpt.jp/about/levelsummary.html. Content inventories are cross-references only; examples and practice are authored for TENKA.
