# Active completion target through N3

Updated from the owner's instruction on 2026-11-04 (Asia/Tokyo). Work continues in adaptive curriculum-unit checkpoints on `stage-8a1-n5-kanji`; PR #16 stays draft. Merge, auto-merge and production deployment still require explicit owner approval.

## Priority and completion boundaries

1. Preserve **N5 CLOSED** and the **CLOSED** status of the selected **Kaigo basic workplace-language unit** with its objective ledgers and current practice gates.
2. Build and audit **N4**: grammar, vocabulary, Kanji/Bushu, contextual practice and level-appropriate reading/listening work. Reconcile references and level disagreements before claiming closure.
3. Build and audit **N3** with the same quality requirements. N4/N3 closure is a curriculum/practice status, not learner mastery or a guarantee of passing an examination.
4. Add a dedicated **介護福祉士国家試験** learning track, using the official subject/criteria framework and guided original practice. Book-companion research is recorded now in [KOKUSHI_TRACK.md](KOKUSHI_TRACK.md); unseen chapters remain unmapped.
5. **N2 and N1 are deferred** until this target is complete. Preserve their existing content and IDs.

## Baseline before N4/N3 expansion

At `5f2f2c1`, N4 contains one grammar sample, two vocabulary cards and one Kanji card; N3 contains one sample in each category. These are **OPEN**, not complete curricula. See [N4 checkpoints](N4_CHECKPOINTS.md) for subsequent batches. N5 remains closed; higher-level expansion must not rewrite its inventory.

The initial N4 experience lesson overlaps an audited N5 prerequisite. Retain its legacy ID and explicitly classify the bridge/review role in the N4 coverage ledger; it must not inflate the number of distinct covered objectives.

## Current implementation checkpoint — 2026-12-30

Stage 10A-78: 149 grammar lessons, 228 vocabulary cards and 19 kanji (one retained sample, eight for transport and ten for school notices). Nine guided N4 units cover cooking, class arrangements, the park, transport, a community-centre counter, moving home, a welcome-event meeting, school notices and receiving school visitors. Each has three readings and three different spoken messages. A separate fixed diagnostic adds five new readings and five distinct spoken tasks with first-completed and best scores. The 317 grammar reference rows have scoped teaching/prerequisite dispositions; that reconciles two snapshots, not the whole N4 curriculum.

The first contiguous N4 verb comparison (JLPT Sensei rows 86–92, checked against JapaneseTest4You) now maps all seven headwords to standalone cards. Rows 93–100 now map to seven N4 cards and one existing N5 prerequisite (泣く). Rows 101–105 map to five N4 cards, reusing the existing 直る and 治る cards. Rows 106–109 map to four new cards. Rows 110–114 map to four N4 cards and the existing N5 card for 塗る. Rows 115–119 map to five N4 cards, including the existing 入学 and 落ちる cards. Row 120 uses Bunpro as the independent match for お出でになる; rows 121–122 match JapaneseTest4You. Rows 123–127 reuse N4 遅れる and N5 送る and add three N4 cards. Rows 128–130 introduce 折れる and 折る; the vehicle sense of 下りる reuses N5 降りる. Rows 131–134 add respectful speech, room cooling and contacting someone, while reusing N4 落とす. Rows 135–136 add 利用 and 留守. Rows 137–139 cover 下がる, 探す and 下げる. Rows 140–142 cover 差し上げる, 騒ぐ and 触る. Rows 143–145 cover 生活, 生産 and 戦争. Rows 146–148 cover 説明, 試合 and 叱る. Rows 149–151 cover 試験, 失敗 and 調べる. Rows 152–174 map 21 headwords (19 new; existing 卒業 and 捨てる reused) and retain two explicit gaps, 生じる and 誕生, for level reconciliation. Stages 69–71 reconcile all 38 rows in 175–212, including the existing 続ける and 予習 cards. The exact order, independent references and stable IDs are recorded in two consecutive windows in the vocabulary ledger. The [early verb map](n4-early-verbs.json) now accounts for rows 1–85: four N5 prerequisites, ten previously installed N4 words, eight new words at the counter, and 63 open rows. Cross-checks against both publishers cover the newly taught words. Stage 74 adds eight of those 63 open rows as standalone vocabulary objectives, leaving 55. Stage 75 adds ten for a welcome-event meeting, leaving 45. Stage 77 teaches the 11 still-open requests/replies rows, leaving 34 across the early window. Earlier applied-unit records retain their historical figures. Wider reconciliation remains open.

| Strand | Available on the branch | Still needed for Learning Ready |
| --- | --- | --- |
| N4 Kotoba | 228 cards; the visitor deck combines eleven new words and four existing IDs | Select coherent situations from the 34 open early rows; resolve the two older publisher disagreements and reconcile wider noun, adjective and adverb inventories. |
| N4 Bunpou | 149 lessons with contextual practice | Validate sequence and contrast in unseen passages and a mixed exam. |
| N4 Kanji/Bushu | One retained sample, eight [transport](N4_TRANSIT_SOURCES.md) and ten [school-notice](N4_SCHOOL_NOTICES.md) kanji; both units teach bushu, components and mnemonics | Extend the reference map to further situations; distinguish standalone cards from familiar compounds and audit overall coverage. |
| N4 reading/listening | Nine guided situations (27 readings and 27 spoken messages); one separate [cross-topic check](N4_CROSS_TOPIC_CHECK.md) with five new readings and five distinct spoken tasks | Sample more topics and longer exchanges; include fresh tasks in the integrated exam. |
| N4 assessment/progress | Timed word/grammar drills, SRS, guided comprehension and separate first/best diagnostic scores | Build and validate the integrated exam; rerun returning-learner and phone/laptop acceptance with the completed curriculum. |
| N3 | One retained sample each for vocabulary, grammar and Kanji | Inventory and develop N3 units after N4 Learning Ready. No N3 completion estimate yet. |

N4 and N3 are OPEN; N5 and bounded Kaigo basic stay CLOSED. N2/N1 and the separate certification track remain deferred. [Stage 78 checkpoint](N4_CHECKPOINTS.md#stage-10a-78--cek-pemahaman-lintas-topik-1).

## Adaptive Development Workflow — owner approved 2026-12-19

Target: N4, then N3 Learning Ready by the end of February 2027 if feasible for the July exam. This is a planning goal, not a completion forecast or pass guarantee. Prioritize complete, accurate study material and reliable exercises over nonessential polish. Production Ready and deployment remain separate and approval-gated.

- Map coherent curriculum units and reference scope first. Aim at a complete unit, e.g. 30–50 vocabulary or 20–30 Kanji or 10–20 grammar targets where feasible; no forced minimum. Split into safe half/quarter units if complexity, time or test failures warrant; increase size based on measured success.
- During creation run lightweight format/schema/syntax/duplicate checks. Separately review each item's meaning, reading, examples, source disagreements, exercise ambiguity and relationship to the unit. Independent reference evidence is not an independent human reviewer.
- At each safe checkpoint run complete relevant regression and browser audits, verify exact-head CI and preserve earlier identities/progress. Partial units stay OPEN until their whole-unit review and CI pass. Do not claim test results before they exist.
- Resume from current verified HEAD and keep only one writer. Use expected-head fast-forward updates; stop on concurrent changes, permission or release-boundary issues. Track scope, unresolved rows, throughput, obstacles and next work. No new scheduled workers or auto-merge.
- Learning Ready requires audited curriculum and separately evidenced reading/listening, reliable practice, saved progress and usable study access. N5 and bounded Kaigo basic remain CLOSED. N2/N1 and certification work stay deferred until N3 Learning Ready.

Throughput: Stages 63–67 added 15 cards in five accepted batches. [Stage 68](https://github.com/Xyron22/tenka-nihongo/actions/runs/50472798625) added 19 cards. [Stage 69](https://github.com/Xyron22/tenka-nihongo/actions/runs/50547192505), [Stage 70](https://github.com/Xyron22/tenka-nihongo/actions/runs/50649457696) and [Stage 71](https://github.com/Xyron22/tenka-nihongo/actions/runs/50726855626) each passed with 12 words and six comprehension decisions. [Stage 72](https://github.com/Xyron22/tenka-nihongo/actions/runs/52023696556) passed with eight new kanji, four reused word cards and six travel decisions. [Stage 73](https://github.com/Xyron22/tenka-nihongo/actions/runs/52121423922) and [Stage 74](https://github.com/Xyron22/tenka-nihongo/actions/runs/52193963406) each passed with eight new words and six decisions. [Stage 75](https://github.com/Xyron22/tenka-nihongo/actions/runs/52356196243) passed with ten words and six decisions. [Stage 76](https://github.com/Xyron22/tenka-nihongo/actions/runs/52463468073) passed with ten school-notice kanji and six decisions. [Stage 77](https://github.com/Xyron22/tenka-nihongo/actions/runs/52661507720) passed with eleven new words, six decisions and four reused IDs. Stage 78 uses a full assessment-only batch of ten decisions rather than six, with no new flashcards. It reuses the passage engine and review UI; acceptance requires exact-revision CI.

At 8–12 new words per accepted vocabulary unit, the 34 outstanding early rows suggest three to five comparable units if all rows are suitable. This estimate excludes the broader lexical and kanji inventories, unseen passages, exam and N3. The cross-topic check samples transfer but does not replace the integrated exam. Next, inspect the 12 still-open movement/activity rows in the [early verb map](n4-early-verbs.json) and select a coherent unit. Reuse prior cards for an already-taught sense; split the group if a single situation would feel forced. Continue interleaving kanji where a learner needs them to read a real-world notice. Two bounded kanji batches do not establish a rate for the whole character inventory. There is no defensible N4+N3 completion date yet for the February target.

## Quality gates for each level

- Use multiple reference inventories and official JLPT ability descriptions. Individual vocabulary/Kanji/grammar lists are level-aligned references, not official JLPT completion thresholds.
- Each grammar lesson has meaning, pattern, explanation, function, when to use it, warnings/common mistakes, two Japanese/kana/Indonesian examples, contrast and an unambiguous contextual practice item.
- Vocabulary has kana, a natural Japanese/kana/Indonesian example and useful distinctions. Kanji has verified readings/Bushu, labelled visual components/memory aids and attributed stroke data when provided; memory aids are not asserted as etymology.
- Test level isolation, target reachability, ambiguity exclusions, wrong/correct/timeout behavior, finite exits and old progress. Reading/listening objectives need their own evidence rather than being inferred from card counts.
- Fetch the latest branch/file SHAs before each edit batch, use one writer per file, preserve progress IDs and run syntax/regression/CI before moving to the next checkpoint. Resolve failures before proceeding.
- Retain [phone/desktop acceptance](V1_ACCEPTANCE.md). Progress transfer and target-device checks remain open work; recording them does not implement synchronization.

Primary JLPT policy references checked for this roadmap: https://www.jlpt.jp/e/faq/ and https://www.jlpt.jp/about/levelsummary.html. Content inventories are cross-references only; examples and practice are authored for TENKA.
