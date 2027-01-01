# N4 staged completion

Status: **OPEN**. N4 is the next language-development priority before N3. N2/N1 are deferred. PR #16 remains draft; no merge, auto-merge or production deployment is authorized.

## Baseline — 2026-11-04

At `5f2f2c1`, N4 has one grammar sample (`n4-g-01`), two vocabulary cards and one Kanji card. It has no reconciled N4 coverage ledger. The experience pattern already has an N5 prerequisite lesson; preserve the N4 legacy ID and classify that overlap explicitly instead of counting it as a new objective.

Next work: establish original rich grammar lessons and contextual practice, then vocabulary and verified Kanji/Bushu batches, followed by objective coverage and reading/listening/session audits. Counts are implementation snapshots, not official JLPT inventories.

References: official ability/policy descriptions at https://www.jlpt.jp/about/levelsummary.html and https://www.jlpt.jp/e/faq/; cross-reference grammar inventories at https://bunpro.jp/grammar_points and https://jlptsensei.com/jlpt-n4-grammar-list/. Indonesian guidance, examples and questions are authored for TENKA.

## Stage 10A-1 — Action, aspect and benefactive foundations

- Add eight original rich lessons: てみる, ておく, てしまう (completion/regret taught together), てあげる, てくれる, てもらう, ながら and てある. Upgrade the legacy experience lesson with the missing guidance, second translated kana example and contextual question while preserving all its original fields/ID.
- Each of the nine installed grammar lessons has meaning/pattern/explanation, function, when-to-use guidance, warning/common mistake, two Japanese/kana/Indonesian examples, contrast and one reviewed contextual question. Benefactive direction, actor roles and register cautions are explicit; simultaneous actions share an actor; prepared result states distinguish transitive てある from intransitive ている and preparatory ておく.
- The [initial grammar ledger](n4-bunpou-coverage.json) marks the N5 experience prerequisite as review and maps the new objectives. Seven new topics are listed at N4 by both publishers. For てある, Bunpro lists N4 while JLPT Sensei labels N5; retain N4 placement following the already documented N5 deferral and record that disagreement. The full ledger remains OPEN and is not a claim of full N4 coverage.
- The real boot manifest loads the pack without changing N5/N3/N2/N1, Kaigo, N4 vocabulary/Kanji, grading, speech, storage or navigation. Reload is idempotent. Tests check content integrity, all-target reachability, level isolation, wrong/timeout/correct answers, one feedback, finite results, save-once scoring and old progress.
- Local syntax/full regressions and all three browser audits pass. The new N4 audit checks all nine rich grammar cards at 320/390/720/1280/1440 px and real timeout/wrong/correct result review, finite exit and N5/N4 mastery persistence. Existing N5 and Kaigo browser flows remain green against the new manifest. Exact final-head CI is recorded in draft PR #16. N4 and N3 remain OPEN; N2/N1 development stays deferred.


Stage 10A-1 checkpoint: `cb6c5af65778d26f8ab5021aea27e00770f42853`; CI [41783265465](https://github.com/Xyron22/tenka-nihongo/actions/runs/41783265465) passed on that exact head. Production-related steps and deployment were skipped.

## Stage 10A-2 — Action phases, completion and recency

- Add eight original rich lessons: dictionary-form ところ (about to), ているところ (in progress), たところ (immediately after), たばかり (subjective recency), stem＋始める, 続ける, 終わる and 出す (sudden inception). All seventeen installed N4 grammar lessons have the complete guidance/example/contrast fields and an original contextual question. The N5 experience bridge remains explicitly a prerequisite review.
- Teach subjective recency without a fixed minutes/days limit, preserve the distinction between immediate post-completion and a month-old event that still feels new, and explain that broad ている can also express habits/result states. The compound-verb lessons give stem formation, compatible meanings and common errors; 出す is not generalized to every compound containing that Kanji.
- Extend the staged cross-reference ledger with both publisher topic mappings for the eight new objectives. Source topic counts remain non-official and full N4 reference reconciliation remains pending.
- Strengthen the runtime regression so every installed N4 target is exercised through wrong, real controlled-clock timeout and correct answer/result/save/reload sessions. Each grammar pack is independently checked for idempotence, preserved earlier fields and no changes to other levels, Kaigo or N4 vocabulary/Kanji.
- Syntax/full regressions and the N4/N5/Kaigo browser audits must all pass for this checkpoint. Browser QA covers all seventeen N4 cards at 320/390/720/1280/1440 px, the result/exit/progress flow, and existing N5/Kaigo behavior against the new manifest. The exact final-head CI is recorded in draft PR #16. N4/N3 remain OPEN; vocabulary, Kanji/Bushu, reading/listening and full objective audits still need their own batches.


Stage 10A-2 checkpoint: `c6384b4c1cf18a8d194659a68426a5e681c54278`; CI [41784679214](https://github.com/Xyron22/tenka-nihongo/actions/runs/41784679214) passed on that exact head. Production-related steps and deployment were skipped.

## Stage 10A-3 — Ability, volition, plans and development

- Add eight original rich lessons: potential-form formation, plain volitional formation, volitional＋と思う, 予定だ, ようになる, ようにする, ていく and てくる. All twenty-five installed grammar lessons include the complete guidance, two translated kana examples, contrast and contextual question. The legacy experience bridge is preserved as prerequisite review.
- Potential formation covers godan/ichidan/する/来る, godan verbs ending in る, standard versus conversational variants, and ability versus permission. Volitional formation distinguishes invitation/intention from ability and commands. Plans are not represented as guaranteed outcomes; third-person intentions require actual evidence.
- Change in ability/habit is distinguished from intentional effort to maintain a habit. The directional lessons teach both physical movement relative to a reference point and development relative to an anchor time; てくる is not falsely limited to round trips.
- Extend both publisher mappings for these N4 objectives. Full reference reconciliation remains pending; purpose ために and other unreviewed objectives are not added merely to inflate this batch.
- Before accepting the checkpoint, run local syntax/full regressions, all-target wrong/timeout/correct grammar sessions and all three five-width browser audits. N4/N5/Kaigo reports must match the current manifest. Final-head CI is recorded in draft PR #16. N4/N3 remain OPEN; N2/N1 development stays deferred.


Stage 10A-3 checkpoint: `c5692e75f8842d4dd83ca576037e7d2f950498f2`; CI [41785460447](https://github.com/Xyron22/tenka-nihongo/actions/runs/41785460447) passed on that exact head. Production-related steps and deployment were skipped.

## Stage 10A-4 — Conditions, concessions and scenarios

- Add six original rich lessons: たら, ば, なら, conditional と, ても／でも and 場合は. All thirty-one installed lessons retain the complete guidance/example/contrast fields and original contextual practice; the N5 experience bridge remains prerequisite review.
- Explain conditional formation for verb groups, adjectives and nouns, the non-past uses of たら, automatic/habitual と, premise-based なら including advice before the premise event, and concessions rather than permission. Avoid falsely banning every volitional consequent after ば or claiming that other correctly conjugated conditionals can never overlap.
- Question prompts specify a scenario and retain the actual conjugation boundary. Distractor explanations distinguish a wrong attachment from a differently conjugated pattern that may be valid in another context. 場合は practices everyday workplace instructions without adding medical/legal directives.
- Both publisher inventories support these six N4 objectives. Explanations/examples are original; comparisons were additionally checked against Bunpro's own conditional topic/formation references. The full N4 ledger remains OPEN.
- Accept only after syntax/full regressions, all-target wrong/timeout/correct sessions, five-width N4/N5/Kaigo browser audits and final-head CI pass. N5 and existing Kaigo content, old grammar fields, progress identities and core runtime remain unchanged. Draft PR #16 records the final-head CI; no merge or production deployment is authorized.


Stage 10A-4 checkpoint: `a15fe4779e568c38389f1e4e5bb2cfc991ee5b0d`; CI [41786266864](https://github.com/Xyron22/tenka-nihongo/actions/runs/41786266864) passed on that exact head. Production-related steps and deployment were skipped.

## Stage 10A-5 — Possibility, inference, appearance and characteristic likeness

- Add eight original rich lessons: かもしれない, はずだ／はずがない, appearance/impending-event そう, ようだ with modifier forms, conversational みたい with modifier forms, inference/hearsay らしい, characteristic Nらしい and visual に／く見える. All thirty-nine installed lessons have the complete required fields and contextual practice; conjugated/modifier variants stay within their parent lesson rather than inflating counts.
- Explain possibility versus evidence-based expectation versus obligation, the appearance/hearsay attachment difference in そう, proper noun/na-adjective attachment, and visibility versus visual impression. No fixed confidence percentages are asserted. Inferences and received information do not become verified facts through grammar alone.
- The two らしい lessons teach genuinely different constructions: inferred status from information versus characteristic likeness with adjective behavior. The ledger does not falsely claim that JLPT Sensei's hearsay-only parent gloss independently verifies the characteristic sense; that N4 placement is verified directly against Bunpro's dedicated characteristic lesson.
- Review distractors for more than one plausible answer. The characteristic-らしい question asks meaning in a stated context; it avoids a slot where both adjective and adverbial variants could form valid sentences. Hearsay そう is explained only as a contrast and is not counted as taught coverage in this appearance batch.
- Accept only after syntax/full regressions, all-target wrong/timeout/correct runtime sessions, N4/N5/Kaigo browser audits at all five widths with current hashes, and final-head CI pass. N4/N3 remain OPEN; old identities, other levels, Kaigo and core runtime remain unchanged. Draft PR #16 records final-head CI; no merge/production deployment is authorized.


Stage 10A-5 checkpoint: `06d1112368bcd9f7c0f6bff1c45100d4213a5af1`; CI [41787405263](https://github.com/Xyron22/tenka-nihongo/actions/runs/41787405263) passed on that exact head. Production-related steps and deployment were skipped.

## Stage 10A-6 — Thoughts, information, embedded questions and requests

- Add eight original rich lessons: と思う, と聞いた, かどうか, wh-question＋か, こと nominalization, proposition＋ということ, てほしい and ように言う. All forty-seven installed lessons have complete guidance, two translated kana examples, contrast and contextual practice. Earlier fields/IDs and the N5 experience prerequisite bridge stay preserved.
- Distinguish own thoughts, received information and verified facts. Embedded questions preserve wh-information versus polar yes/no uncertainty, and distinguish 誰が～か from the N5 indefinite 誰か. Nominalization is not misrepresented as full coverage of every experience, decision or hearsay pattern containing こと.
- Teach desired action versus a communicated request, identify who speaks and who is expected to act, and avoid treating a reported instruction as proof of consent or completed action. The reported-request question tests actor comprehension, not only suffix recognition.
- Record direct N4 publisher support for every new objective. Dedicated wh-embedding and ように言う sources are verified at Bunpro; related JLPT Sensei parent entries are not invented as exact matches. Full N4 reference reconciliation remains pending.
- Accept only after syntax/full regressions, all-target wrong/timeout/correct sessions, N4/N5/Kaigo browser audits at all five widths with matching current hashes and final-head CI pass. N4/N3 remain OPEN; N2/N1 stay deferred. Draft PR #16 records the exact final-head CI, with no merge or production deployment.


Stage 10A-6 checkpoint: `407326827d9f1375e5fe2f7a304b3314db2b86dd`; CI [41788294606](https://github.com/Xyron22/tenka-nihongo/actions/runs/41788294606) passed on that exact head. Production-related steps and deployment were skipped; main remained `8139e1eb74fb3d8a51489632c5771eb9f6b06c71`.

## Stage 10A-7 — Time spans, deadlines, past aspect and clause relations

- Add eight original rich lessons: たあとで／Nのあとで, までに, 間／間に, ごろ／Nのころ, ごとに, past ongoing/result-state ていた, reason-listing し and concessive のに. All fifty-five installed lessons retain the complete fields and contextual practice; old identities/fields stay preserved.
- Distinguish sequence from tense, deadline from duration, approximate time point from interval repetition, span-wide continuation from an event inside a span, and a past transition from a state already in effect. 間に is not falsely limited to exactly one event; neither identical actors nor lack of speaker control is made a universal requirement.
- Reason-listing し is not required to occur twice. Concessive のに is separated from its purpose use, while ても is not falsely limited to hypothetical conditions. Meaning questions cover deadlines, interval events and contrary-to-expectation results, alongside attachment/application questions.
- Record publisher scope precisely: Bunpro's N4 ている間に supports ongoing-action intervals, while its broader の間に entry is N3; the basic-duration lesson also follows JLPT Sensei's N4 間／間に grouping and does not claim full broader-entry coverage. ごとに has direct Bunpro N4 support; a related おきに entry is not invented as an exact second-publisher match.
- Accept only after syntax/full regressions, all-target wrong/timeout/correct sessions, N4/N5/Kaigo five-width browser audits with matching current-manifest hashes and final-head CI pass. N4/N3 remain OPEN; N2/N1 remain deferred. Draft PR #16 records exact final-head CI; no merge or production deployment is authorized.


Stage 10A-7 checkpoint: `f2364bca69aaca7205b9b9f967b0e883c65f312e`; CI [41789234955](https://github.com/Xyron22/tenka-nihongo/actions/runs/41789234955) passed on that exact head. Production-related steps and deployment were skipped.

## Stage 10A-8 — Difficulty, methods, manner, change and passive roles

- Add eight original rich lessons: やすい／にくい, づらい, 方（かた）, 直す, adjective adverbs く／に, deliberate state change くする／にする, 他動詞／自動詞 and passive formation/roles. All sixty-three installed lessons have full guidance, two translated kana examples, contrast and contextual questions. Opposite ease/difficulty and predictable form variants stay grouped rather than inflating counts.
- Avoid absolute claims about subjective versus objective difficulty, intentional transitives, agentless intransitives, universal を classification, or passive always conveying distress. Teach the う→われる exception, overlapping potential/passive forms, a positive passive and a neutral publication passive. Actor comprehension is tested explicitly.
- The method lesson fulfills an existing N5 deferral: Bunpro lists N4 while JLPT Sensei lists N5. Keep the closed N5 content unchanged. Basic 直す follows Bunpro N4 while recording JLPT Sensei N3; subsequent N3 work should treat it as a prerequisite, not duplicate new coverage. Adjective-adverb formation has explicit Bunpro N4 support; no nonexistent exact second-publisher row is claimed.
- Separate method 方 from advice ほう, adjective manner from noun modification, and adjective state change from the preserved N5 noun-choice にする. Object/actor role questions supplement conjugation questions.
- Accept only after syntax/full regressions, all-target wrong/timeout/correct sessions, all three browser audits at 320/390/720/1280/1440 px with matching current hashes, and final-head CI pass. N4/N3 remain OPEN; N2/N1 development stays deferred. Draft PR #16 records exact final-head CI; no merge or production deployment is authorized.


Stage 10A-8 checkpoint: `f74e92c24da7c6618c93d923f11ee835660df1f1`; CI [41790334809](https://github.com/Xyron22/tenka-nihongo/actions/runs/41790334809) passed on that exact head. Production-related steps and deployment were skipped.

## Stage 10A-9 — Causation, permission, commands, advice, regret and purpose

- Add eight original rich lessons: causative, causative-passive, causative permission＋ください, imperative formation, なさい, たらどう, ばよかった and purpose ように. All seventy-one installed lessons retain full guidance, two translated kana examples, contrast and contextual practice.
- Teach separate cause-giver/action-actor roles, the limits of に／を heuristics, full and common contracted causative-passive forms, and a permission request rather than an already granted permission. Actor-comprehension questions exercise the causative, causative-passive and permission viewpoints.
- Original exercise instructions teach 選べ／選びなさい and one-answer scope. No actual exam/book question is copied. Register guidance explains why understanding a command does not make it a universal polite request. Regret questions distinguish wishing one had not bought from wishing one had bought.
- Purpose ように is distinct from analogy, habit/effort, changed ability and reported instructions. Source mappings retain exact-versus-parent scope; related publisher rows are not asserted as direct verification. Causative particle choices were also checked against Wasabi's own construction lesson, which is not treated as a level inventory.
- Accept only after syntax/full regressions, all-target wrong/timeout/correct sessions, all three five-width browser audits with current hashes and final-head CI pass. N4/N3 remain OPEN; full reference reconciliation, remaining grammar, vocabulary/Kanji and reading/listening audits are still pending. N2/N1 stay deferred; PR #16 remains draft with no merge/production deployment.


Stage 10A-9 checkpoint: `ca03964947c802d1d47565122af2542f20135265`; CI [41791953148](https://github.com/Xyron22/tenka-nihongo/actions/runs/41791953148) passed on that exact head. Production-related steps and deployment were skipped.

## Stage 10A-9.1 — Reproducible browser audits in CI

- Run the existing N4/N5/Kaigo browser audits automatically before the content/runtime gates, at all five phone-to-laptop widths. Add a mobile capture of the latest N4 lesson; the existing flow/assertion coverage remains in place.
- Use Node 24, pinned Playwright 1.64.1 and Noto Sans JP 5.3.1. Install test dependencies and write screenshots/reports in the runner temporary directory, outside the static-site checkout. No application runtime, curriculum, storage identity or production condition changes.
- Emit complete JSON reports and the latest N4 mobile screenshot in numbered, length-checked log chunks. A reviewer can recover actual runner-produced evidence rather than copying hashes onto an older report. Later content checkpoints must retain current evidence and pass the browser gates as well as syntax/full regressions.
- Accept only when exact-head CI including all three browser audits passes. N4/N3 remain OPEN, PR #16 stays draft and main/deployment remain approval-gated.


Stage 10A-9.1 checkpoint: `088ae9cef1445ac0d8cc5ed21bb9154dc5f1d9dd`; CI [41794147113](https://github.com/Xyron22/tenka-nihongo/actions/runs/41794147113) passed with Node 24, the full syntax/regression suite and all three automatic browser audits. Recovered JSON evidence was identical to committed reports (51/51/64 current source hashes); the actual mobile screenshot was inspected. Production-related steps and deployment were skipped.

## Stage 10A-10 — Honorific, humble and formal-request foundations

- Add eight original rich lessons: お～になる, お／ご～ください, いらっしゃる, なさる, ございます／でございます, お／ご～する, いたす and ていただけませんか. All seventy-nine installed lessons have complete guidance, two Japanese/kana/Indonesian examples, contrast and contextual practice; old fields/IDs remain preserved.
- Distinguish honoring the actor, honoring the party related to an own-side action, and speaking formally to the listener. A respected actor can be a third party; honorifics are not falsely limited to the listener. Context/inside-outside relations matter. Formal ある/copula is not a general replacement for living-person existence.
- Explain conventional お／ご and eligible verbs rather than a universal prefix rule. Teach special polite いらっしゃいます／なさいます, correct する-noun formation, and polite receiving-side requests without treating them as proof of agreement or completion. Actor/recipient questions supplement form recognition.
- Cross-check level placement against publisher inventories and the keigo role/prefix principles against the Agency for Cultural Affairs. The official language guidance is not treated as a JLPT inventory. Dedicated special-verb vocabulary and complete coverage reconciliation are still required before full N4 closure.
- Validate syntax, full regressions and all-target wrong/timeout/correct flows in CI. Run all three browser audits on the actual new manifest at five widths, recover the runner-produced reports/screenshot and persist matching evidence before final acceptance. N4/N3 remain OPEN, N2/N1 stay deferred, PR #16 remains draft, and no merge/production deployment is authorized.


Stage 10A-10 content checkpoint: `76a0fe0afbc0e84ef31d7daaa93dd7bd304216ad`; CI [41795905029](https://github.com/Xyron22/tenka-nihongo/actions/runs/41795905029) passed syntax/full regressions and all three automatic browser audits. The actual runner-produced reports verify 79 N4 cards at all five widths, with 52/52/65 current N4/N5/Kaigo source hashes and 6/7/39 passing flows. The latest mobile keigo card was visually inspected. This evidence-only follow-up persists those generated reports without changing runtime inputs; final-head CI remains required and is recorded in draft PR #16. Production-related steps and deployment were skipped.


Stage 10A-10 final evidence checkpoint: `59386091844226bc90a291a133f98602c4a222f2`; CI [41796853160](https://github.com/Xyron22/tenka-nihongo/actions/runs/41796853160) passed all syntax, regression and browser gates. Recovered reports matched the committed evidence exactly; production steps/deployment were skipped.

## Stage 10A-11 — Full publisher-reference snapshot and honest gap tracking

- Capture every observed N4 row from Bunpro (185) and all four JLPT Sensei pages (132) in [the reference audit](n4-grammar-reference-audit.json). These are overlapping publisher snapshot rows, not unique objectives, required lesson counts or an official JLPT inventory.
- Map each row to current rich N4 teaching, a verified N5 prerequisite, an explicit partial scope, or pending grammar/meaning-specific vocabulary. Keep hearsay/appearance, concession/purpose, quotation/naming and scalar/additive uses distinct. Record publisher level differences without moving harder content into closed N5.
- Preserve every row, stable snapshot identity and actual lesson reference with integrity assertions. Pending/partial rows block any claim of full reference reconciliation. The existing 79 lessons remain intact; N4/N3 stay OPEN.
- Export a read-only compiled curriculum snapshot from Node CI for follow-up prerequisite/lexical reconciliation. This uses the real manifest and does not modify the app, user data, progress, or deployed files.
- Validate syntax/full regressions and all three browser audits in CI; runtime input hashes are unchanged, so compare runner-produced reports to the accepted evidence. PR #16 remains draft; no merge or production deployment.


Stage 10A-11 checkpoint: `11019bd4e7161dbac6969cc181cbe52dcee56dc9`; CI [41801333736](https://github.com/Xyron22/tenka-nihongo/actions/runs/41801333736) passed syntax/full regressions and all three browser audits. Recovered reports exactly matched committed evidence; the real-manifest snapshot confirmed N5 97/820/105 and N4 79/2/1 (grammar/vocabulary/Kanji). Production steps/deployment were skipped.

## Stage 10A-12 — Decisions, reported information and linking functions

- Add eleven original rich lessons: personal decisions/standing habits, arranged decisions, hearsay そうだ, naming/content という and casual っていう, general と言われている, negative なくて connection/reason, causal て／で, means/manner て／で, parallel/contrasting て, relief てよかった／なくてよかった, and apology てすみません／なくてすみません. All 90 installed lessons retain complete guidance, two Japanese/kana/Indonesian examples, contrast and contextual practice.
- Keep decision time separate from action time; distinguish voluntary choice, arrangement and coercion. Hearsay retains full clauses including noun/na-adjective だ; appearance uses a different attachment. Reported claims are not proof of universal agreement or truth.
- Explain each te-form relation by context. Negative requests/without-doing are not blindly replaced with なくて; causal results differ from explicit commands; parallel clauses may have different actors. Relief over actual outcomes differs from regret in both polarities.
- Update the full reference audit only for actual authored scope. Record Sensei N4/Bunpro N3 differences for decisions, hearsay and naming; the N5 closed curriculum remains unchanged. Fix the read-only audit export to include the existing term field for vocabulary reconciliation.
- Require CI syntax/full regressions, all-target wrong/timeout/correct sessions and three current five-width browser audits. Recover and persist actual runner reports before final acceptance. N4/N3 remain OPEN, N2/N1 deferred; PR #16 draft, no merge/deployment.


Stage 10A-12 validation repair: CI [41802439164](https://github.com/Xyron22/tenka-nihongo/actions/runs/41802439164) passed syntax/content checks and all three browser audits, then failed the separate fixed-60-session reachability probe (89 of 90 targets). Each full wrong/timeout/correct mode had already passed its all-target assertion. Replace fixed sample caps with a bounded curriculum-sized budget (at least 80 sessions, otherwise twice the current installed target count), stop as soon as all targets are seen, keep exact all-target assertions and print missing IDs on failure. No application/question/progress behavior changes.

Persist the actual runner-produced 90-card browser reports (53/53/66 source hashes; 6/7/39 flows) and visually inspect the latest mobile apology card. This evidence does not waive the failed regression: the repair must pass the complete CI before the next content stage. Production steps/deployment remain skipped.


Stage 10A-12 final repair/evidence checkpoint: `bf250101ea24d48c2c83b8a1fab90be27a20be52`; CI [41803364174](https://github.com/Xyron22/tenka-nihongo/actions/runs/41803364174) passed all syntax, regressions and browser audits. Recovered reports were identical to persisted 53/53/66-hash evidence; all-target quiz reachability and wrong/timeout/correct progress flows passed. Production steps/deployment skipped.

## Stage 10A-13 — Requests, gratitude, questions and wishes

- Add eleven original rich lessons: bare て／ないで requests, てくれてありがとう, negative-question benefactive requests, recognition of てやる, instructions-seeking たらいいですか, internal questions かな／かしら／のだろうか, familiar かい, qualified judgement と言ってもいい, explanatory consultation んだけど／んですが, wishes といい／ように祈る, and confirming/discovering じゃないか／ではないか.
- Keep request direction, real negation, gratitude, apology and permission distinct. Explain relationship/register; てやる can demean a human recipient and is not modeled as appropriate language toward patients or seniors. Internal-question style tendencies are not grammatical gender prohibitions.
- Treat consultation using N5 んです plus けど／が as a prerequisite application, not a newly discovered base objective. Preserve exact publisher scopes and the narrower N4 instructions question rather than claiming all N3 たらいい uses.
- All 101 installed lessons have full guidance, two Japanese/kana/Indonesian examples, contrasts and contextual questions. Update only the source rows actually taught; all unresolved grammar/lexical/depth work remains OPEN.
- Accept after CI syntax/full regressions, all-target wrong/timeout/correct sessions and all three browser audits at five widths, with actual generated evidence persisted. N5 CLOSED preserved, N4/N3 OPEN, N2/N1 deferred, PR #16 draft and no merge/production deploy.


Stage 10A-13 content checkpoint: `ae14c52bae61d40453997b36cbd1ac0e50a5b7f9`; CI [41803983405](https://github.com/Xyron22/tenka-nihongo/actions/runs/41803983405) passed syntax/full regressions, all-target quiz/progress flows and all three browser audits. Actual runner reports verify 101 N4 cards at five widths, 54/54/67 current source hashes and 6/7/39 flows. The latest mobile confirmation card was visually inspected. This follow-up persists those generated reports without changing runtime inputs; final-head CI is still required. Production steps/deployment were skipped.


Stage 10A-13 final evidence checkpoint: `6b5b28633c09ef04030017184bb79e9f629b7a1b`; CI [41804467876](https://github.com/Xyron22/tenka-nihongo/actions/runs/41804467876) passed syntax/full regressions, all-target quiz/progress and all three browser audits. Recovered reports exactly matched persisted evidence; production steps/deployment skipped.

## Stage 10A-14 — Restriction, quantity and comparison

- Add thirteen original rich lessons: しか～ない, noun-based ばかり, sufficient-condition だけで, additive だけでなく, open examples など／とか, scalar quantity も, lower-bound amount は, numeric 以上／以下／より, 以外, indefinite 何＋counter＋か, membership の一つ, explicit two-way comparison questions, and unexpected additive まで.
- Distinguish one yen only from not even one yen; minimum estimates from maximum limits; inclusive boundary numbers from exclusive comparisons; actual group membership from uniqueness or superlatives. Every lesson has full guidance, two Japanese/kana/Indonesian examples and contextual practice.
- Mark だけで and comparison questions as applications of existing prerequisites rather than inflating base-objective counts. Restrictive ばかり follows the directly verified narrow Sensei N4 noun scope and records Bunpro N3 placement; wider てばかりいる and advanced variants remain separate.
- Resolve only actual source scopes, retaining N5 comparison evidence on the broader Sensei より row. Add the previously missed Sensei かい row to its existing authored lesson. Expand read-only CI export to include full N4 guidance for the remaining depth review; no app or user-storage changes.
- All 114 installed N4 lessons remain part of an OPEN curriculum. Accept after CI syntax/full regressions, all-target wrong/timeout/correct sessions and all three browser audits at five widths, then persist actual current evidence. N5 CLOSED retained; N2/N1 deferred, PR #16 draft and no merge/deployment.


Stage 10A-14 content checkpoint: `ed831e83425136d8cfed6adc054288d14bb4fb90`; CI [41805178901](https://github.com/Xyron22/tenka-nihongo/actions/runs/41805178901) passed all syntax/regressions, all-target quiz/progress and three browser audits. Actual reports verify 114 N4 cards at all five widths, 55/55/68 current source hashes and 6/7/39 flows. The latest mobile scalar まで card was visually inspected. Persist these runner-produced reports without changing runtime inputs; final evidence-head CI remains required. Production steps/deployment were skipped.


Stage 10A-14 final evidence checkpoint: `ac9cec809b0e90c792b589c77e17fa19994b5275`; CI [41805906572](https://github.com/Xyron22/tenka-nihongo/actions/runs/41805906572) passed syntax/full regressions, all-target quiz/progress and all three browser audits. Actual reports exactly matched persisted evidence; production steps/deployment skipped.

## Stage 10A-15 — Observable feelings, descriptions, word formation and unchanged states

- Add eleven original rich lessons: がる／がっている, たがる, tendency nouns がり, sensory がする, feature/accessory をしている, adjective nominalization さ, group suffix ら for personal/demonstrative pronouns, frequent 毎～のように, adjective contrast くは, materials でできている／から作る, and unchanged-state まま.
- Separate observed behavior from a direct quotation and from certainty about another person's private feelings. Desire to act is distinct from the speaker wanting another person to act. Tendency descriptions are not diagnoses; conventional derivatives and clothing verbs are not universal formulas.
- Teach both polarities of くは, inclusive groups without invented exact membership counts, high frequency without invented day counts, and materials without an absolute visibility test. Maintain state and mere action sequence stay distinct.
- Record Sensei N4/Bunpro N3 placement for basic まま. Every one of the 125 installed lessons has complete guidance, two Japanese/kana/Indonesian examples, contrast and contextual practice. Only directly taught source rows are resolved; vocabulary and remaining depth/grammar remain OPEN.
- Accept after CI syntax/full regressions, all-target wrong/timeout/correct sessions and all three phone-to-laptop browser audits, then persist actual runner evidence. N5 CLOSED preserved, N4/N3 OPEN, N2/N1 deferred; draft PR #16, no merge/deployment.

Stage 10A-15 content checkpoint: `c7fad383f88ca629e2d66d97178e6ef265d57aed`; CI [41806635524](https://github.com/Xyron22/tenka-nihongo/actions/runs/41806635524) passed syntax/full regressions, all-target quiz/progress and all three browser audits. Actual runner reports verify 125 cards at five widths, 56/56/69 source hashes and 6/7/39 passing flows. The latest mobile unchanged-state card was visually inspected. Persist these generated reports without changing runtime inputs; final evidence-head CI remains required. Production steps/deployment were skipped.


Stage 10A-15 final evidence checkpoint: `7fc90dbb12713dbd4e175b5b2628a78a147cd383`; CI [41807561821](https://github.com/Xyron22/tenka-nihongo/actions/runs/41807561821) passed syntax/full regressions, all-target quiz/progress and all three browser audits. Recovered reports exactly matched persisted evidence; production steps/deployment skipped.

## Stage 10A-16 — Occurrence, function, intervals, selection and prerequisite depth

- Add thirteen original rich lessons: occasional ことがある, function/resources-time のに, intervals おきに, awareness に気がつく, per-period frequency に, ranking の次に, proposal でも, universal/either selection でも, type modifiers こういう／そういう, focus/reason のは～だ, obligation variants, affected-party passive application, and relative-time とき application.
- Distinguish occurrence from N5 experience, function from concession, per-period counts from exact intervals, proposals from universal selection and negative predicates, and awareness from successful correction. A minute interval is not mechanically converted by the day-gap rule; 一日おき is illustrated with actual weekday sequence.
- Resolve remaining passive/とき/obligation depth rows only after new contextual teaching/practice. Keep canonical prerequisite IDs and mark applications/extensions to avoid duplicate base-objective counts. Retain publisher N4/N3 differences for occasional ことがある, purpose のに and intervals おきに.
- Fix one existing N5 vocabulary display defect found during prerequisite review: the compound-する noun-note generator also ran on standalone する, yielding empty full-width parentheses. Exclude standalone する from that generator, retain the compound notes, and add an output-level empty-note regression guard. Curriculum entries/IDs and user progress identities are preserved.
- All 138 installed N4 lessons have complete guidance, two Japanese/kana/Indonesian examples and contextual questions. Remaining grammar/lexical work stays OPEN. Accept after full CI and all-target wrong/timeout/correct flows, three five-width browser audits and persisted current runner evidence. N5 CLOSED preserved; N2/N1 deferred, PR #16 draft, no merge/deployment.

Stage 10A-16 content checkpoint: `afa5b810123fe5ce7b6e12e3ddd8d84f306ff93b`; CI [41808837359](https://github.com/Xyron22/tenka-nihongo/actions/runs/41808837359) passed syntax/full regressions, all-target quiz/progress and all three browser audits. Actual reports verify 138 cards, five widths, 57/57/70 current source hashes and 6/7/39 flows; latest mobile relative-time card visually inspected. Compare the exported N5 runtime before/after: only the erroneous empty noun note on n5-v-22-gaps-024 (standalone する) was removed; all other exported N5 grammar/vocabulary/Kanji fields and 97/820/105 counts were identical. Persist actual reports here; final evidence-head CI remains required. Production steps/deployment skipped.


Stage 10A-16 final evidence checkpoint: `2407cbb452fd6e91180ef01342544ec67cc3e530`; CI [41809214798](https://github.com/Xyron22/tenka-nihongo/actions/runs/41809214798) passed syntax/full regressions, all-target quiz/progress and all three browser audits. Reports exactly matched persisted evidence. The isolated N5 standalone-する note fix passed its new output regression; production steps/deployment skipped.

## Stage 10A-17 — Remaining construction mappings and connected-text reading

- Add nine original rich lessons: excluding every negative counterexample, combined ように～てほしい, hypothesis もし, casual って感じ, inferential とみえる, observable/opportunity が見られる, reported evaluation と考えられている／とされている, connected-text それに／それで／それでも／だが, and negative なかなか～ない.
- Keep observations, inferences, impressions and reported views distinct. Formal recognition examples do not claim certainty or universal agreement. Match exact reported-view forms rather than importing all advanced と考えられる uses. Explicitly record Bunpro N4/Sensei N3 とみえる and Sensei N4/Bunpro N3 negative なかなか differences.
- Mark combined/application/extension objectives and retain canonical prerequisites rather than inflating base counts. Actual connected-text examples cover addition, result, concession and written sentence-initial だが; ですが keeps its N5 prerequisite evidence.
- Every pending construction row in the captured inventories is now mapped to authored teaching, except lexical coordination または, which is honestly reclassified for the vocabulary phase. This does NOT close N4 or full reference reconciliation: 40 overlapping lexical rows and the outward-compound sense of 出す still need meaning-specific content/practice and prerequisite reconciliation.
- All 147 installed lessons retain full guidance, two Japanese/kana/Indonesian examples and contextual questions. Continue lexical reconciliation and mature practice audits before closure. Require full CI plus all-target wrong/timeout/correct flows, three five-width browser audits and persisted actual evidence. N5 CLOSED retained; N4/N3 OPEN, N2/N1 deferred, PR #16 draft, no merge/deployment.

Stage 10A-17 content checkpoint: `5e1de1f18e6ada48097b76e63b35678c4f688ed1`; CI [41810012059](https://github.com/Xyron22/tenka-nihongo/actions/runs/41810012059) passed syntax/full regressions, every installed target's wrong/timeout/correct progress flows and all three browser audits. Actual reports verify 147 N4 cards, all five widths, 58/58/71 current source hashes and 6/7/39 passing flows. Latest mobile negative なかなか card visually inspected. Persist these runner-produced reports without changing runtime inputs; final-head CI remains required. Full publisher reconciliation stays OPEN for 40 lexical rows and the outward-compound sense of 出す. Production steps/deployment skipped.


Stage 10A-17 final evidence checkpoint: `de0ffd925cb541781f72ebf4f7c71e9696f6966d`; CI [41810902959](https://github.com/Xyron22/tenka-nihongo/actions/runs/41810902959) passed syntax/full regressions, all-target grammar quiz/progress and all three browser audits. Actual reports exactly matched persisted evidence; production steps/deployment skipped.

## Stage 10A-18 — Necessity/cost structure, verified lexical prerequisites and quiz wording

- Lexical review identified two frame families that benefit from full Bunpou treatment: Nが必要 versus Vる必要がある, and activity-cost かかる versus item-price する. Add two original rich lessons, each with full guidance, two Japanese/kana/Indonesian examples, contrast and contextual questions. Keep the existing N5 time-use かかる as its explicit prerequisite.
- Reconcile actual closed-N5 lexical prerequisites for gradual だんだん, negative 全然 and negative あまり using compiled meanings and kana examples. Do not duplicate them as new N4 objectives. Keep numeric approximate だいたい as an explicit partial application gap rather than inventing coverage from a mostly example.
- Allow reference evidence to point to real grammar OR vocabulary IDs, still with level-specific identity checks, full snapshot retention and OPEN guards. This reflects the lexical content of the publisher grammar libraries without asserting word-string matches alone prove coverage.
- Clarify the written quiz kicker: authored cloze prompts retain the existing fill-in instruction, while comprehension questions say answer according to context. Preserve the N5 cloze behavior; exercise the new N4 comprehension wording through the real answer/result/progress test.
- All 149 installed N4 lessons have complete guidance and contextual practice. Thirty overlapping lexical/partial publisher rows remain unresolved; full N4 vocabulary/Kanji and mature practice audits are still required. Accept after syntax/full CI, all-target wrong/timeout/correct sessions, all three five-width browser audits and persisted actual evidence. N5 CLOSED retained, N4/N3 OPEN, N2/N1 deferred, PR #16 draft, no merge/deployment.

Stage 10A-18 content checkpoint: `485002e86aedb4884c55b0c08365d40869fcaf87`; CI [41811801503](https://github.com/Xyron22/tenka-nihongo/actions/runs/41811801503) passed on that exact head. This is the verified starting head for Stage 10A-19; production-related steps and deployment were skipped.

## Stage 10A-19 — First lexical batch and contextual card/listening practice

- Add twelve original sense/application cards: どんどん, まず, とうとう, なるべく, やっと, きっと, 急に, さっき, ぜひ, numeric だいたい, additive また and outward 取り出す. Enrich the two legacy cards with missing kana examples and usage notes while preserving all existing fields/IDs. N4 now has 149 grammar lessons, 14 vocabulary cards and the original single Kanji sample; the level remains OPEN.
- Treat numeric だいたい and additive また as extensions of actual closed-N5 prerequisites, not new headwords. Teach both positive/negative eventual outcomes, the barely-able use of やっと, recent past without a fixed minute threshold, and strong expectations versus strong wishes. Exclude overlapping とうとう/やっと answers rather than asserting only one can be correct in every sentence.
- Use 取り出す only as a representative application of the already pending N4 outward 出す construction. Record Bunpro's N2 standalone lexical placement separately from Sensei's N4 parent-construction scope. No N2 curriculum expansion or invented Bunpro N4 headword claim follows from this choice.
- The [first vocabulary ledger](n4-kotoba-coverage.json) retains publisher scopes, explicit applications and prerequisite IDs. Resolve twelve previously pending/partial rows in the captured grammar-library inventories; eighteen remain. This does not reconcile the full N4 vocabulary inventory or close grammar/practice depth by card count.
- N4 flashcards use authored kana speech and actually display second examples. Their height adapts to the content on phone/laptop screens. Written/listening questions use contextual examples, conservative competing-answer exclusions and translated result review. Keep level/progress identities and the N5/Kaigo policies intact.
- Require the full syntax/content/runtime suite, all-target wrong/timeout/correct N4 grammar and card/listening flows, and actual N4/N5/Kaigo browser audits at 320/390/720/1280/1440 px. The N4 browser audit additionally checks every vocabulary card, second-example visibility, actual speech/replay, hidden listening targets, SRS, result review, finite exit and progress after reload. Persist generated current reports and record final-head CI in draft PR #16 before accepting this checkpoint. N4/N3 OPEN, N2/N1 deferred; no merge/production deployment.

Stage 10A-19 local acceptance: 97 syntax checks, all 29 content/runtime regression gates, 149-target grammar wrong/timeout/correct flows and 14-card written/listening practice passed. Actual browser reports verify 149 grammar and 14 vocabulary cards at five widths, 60/60/73 current source hashes and 13/7/39 passing flows. Every persisted source hash matches the tested checkout. The latest mobile vocabulary card and retained necessity/cost grammar card were visually inspected. Reports are generated evidence; final-head GitHub Actions validation is recorded in draft PR #16. No production deployment is authorized.

## Stage 10A-20 — Perception, alternatives, examples and degree

Five original cards (n4-v-15 through n4-v-19) distinguish natural perception, written alternatives, exemplification and degree. Each supplies two Japanese/kana/Indonesian contexts and a usage contrast. Six previously pending source rows now have playable evidence; twelve remain. The local regression script now includes the same lexical quiz gate as CI. N5 CLOSED; N4 and N3 OPEN.

## Stage 10A-21 — Age ranges, quantity and continuous time

- Add six original cards: ～代, ほとんど, 各, continuous-time ずっと, 少しも～ない and 少なくない. Each has two Japanese/kana/Indonesian contexts and explicit contrast. Preserve chronological-decade versus age-decade scope, positive versus negative ほとんど, per-member 各, and the boundary between continuous-time and comparison ずっと.
- Mark 少しも～ない and 少なくない as opposite quantity expressions so they never compete as interchangeable quiz answers. Keep their distinct negative morphology and meaning visible in both examples and notes.
- Resolve six captured publisher rows with actual card/practice evidence; six remain. This closes neither full N4 vocabulary reconciliation nor N4. Require local syntax/full regressions, every-card wrong/timeout/correct flows, five-width N4/N5/Kaigo browser audits, persisted current reports and final-head CI. N5 CLOSED; N4/N3 OPEN; PR #16 draft; no production deployment.

Stage 10A-21 content checkpoint: `7499bdb0132249d40d0a217805902796111167ef`; CI [45925505232](https://github.com/Xyron22/tenka-nihongo/actions/runs/45925505232) passed syntax/full regressions, every installed N4 grammar and vocabulary target's wrong/timeout/correct flows, and N4/N5/Kaigo browser audits at 320/390/720/1280/1440 px. Runner reports verify 149 N4 grammar lessons and 25 vocabulary cards with 60/60/73 current source hashes. Production configuration, upload and deployment were skipped. Persist runner-produced reports in a final evidence checkpoint without changing runtime inputs; require final-head CI before accepting Stage 10A-21.


## Stage 10A-22 — Demonstrative kinds, fixed prefixes, alternatives, transformation, style and expectation

- Add six original cards: こんな・そんな・あんな・どんな, fixed 真（ま・まっ・まん）～ compounds, ほかに（も）・ほかには, ～化する, ～風 and さすが. Each card has two Japanese/kana/Indonesian contexts, usage boundaries and contrast. Preserve the N5 ほか prerequisite without recounting its headword.
- Retain publisher disagreement for さすが: JLPT Sensei places it at N4 while Bunpro places its dedicated item at N2. TENKA teaches only the introductory expectation/reputation and さすがのNも scope; this does not expand the N2 curriculum.
- Every one of the 317 rows in the captured Bunpro/JLPT Sensei grammar inventories now has a reviewed disposition backed by actual teaching or prerequisite evidence. Call this reconciled only within the captured scope. It is not an official JLPT inventory, full vocabulary coverage or N4 closure. Independent vocabulary/Kanji inventory capture, reading/listening and mature exam audits remain OPEN.
- Require syntax/full regressions, all-target wrong/timeout/correct lexical flows, five-width N4/N5/Kaigo browser audits, current persisted reports and final-head CI. N5 CLOSED; N4/N3 OPEN; PR #16 draft; no merge or production deployment.

Stage 10A-22 acceptance: [CI 45927499914](https://github.com/Xyron22/tenka-nihongo/actions/runs/45927499914) passed on content commit `8f87f8f8394e151188b82d0769c8cc664644ad51`. All 31 vocabulary cards were reached across 60 written/listening sessions. Browser reports for N4, N5 and Kaigo passed at five widths (320–1440 px); all 73 distinct source hashes matched this commit. Deployment was skipped. Next: independent N4 vocabulary inventories and sense-by-sense comparison with existing lessons.

## Stage 10A-23 — Preparing a lesson versus reviewing it

Two independent vocabulary references (JLPT Sensei and JapaneseTest4You, linked per sense in the Kotoba ledger) list 予習 and 復習 at N4. Neither was an installed N5 or N4 headword. New IDs n4-v-32/33 teach the distinction with two original contexts each: studying before class can still be 復習 when the material was already taught. Both enter flashcards and written/listening practice. No progress IDs were reassigned. This is a two-sense comparison; full inventory reconciliation remains open.

Validation: [content CI 45966253469](https://github.com/Xyron22/tenka-nihongo/actions/runs/45966253469) passed at `bb729e0`. Local syntax and full regressions passed; all 33 vocabulary cards were exercised in 87 written/listening sessions. N4/N5/Kaigo browser reports at 320/390/720/1280/1440 px matched the checked-out sources. Deployment skipped.

## Stage 10A-24 — Starting school and graduating

New cards n4-v-34/35 contrast 学校に入学する (enrollment, not entering a building) with 学校を卒業する (graduating, not passing an individual exam). Two original Japanese/kana/Indonesian examples per card feed the existing flashcard and contextual practice flows. Both headwords were absent from installed N5/N4 vocabulary before this batch. The ledger links both publisher mappings for each sense. These scoped comparisons do not close the independent inventory review or N4.

[Content CI 45977014338](https://github.com/Xyron22/tenka-nihongo/actions/runs/45977014338) passed at `1bdcde4`. Local syntax and regressions passed; all 35 vocabulary cards were reached in 81 written/listening sessions across correct, wrong and timeout paths. Runner browser reports verified N4/N5/Kaigo at 320/390/720/1280/1440 px with zero errors; source hashes matched. Deployment skipped.

## Stage 10A-25 — Changing transport and naming vehicles

New cards n4-v-36/37 teach transferring from A to B versus simply boarding, and a vehicle versus its boarding point. Two original contexts each enter the existing written/listening practice and flashcards. JapaneseTest4You lists the headwords consecutively; Japanese Compass independently lists both in its N4 travel section. The vocabulary ledger records both references per sense. Neither headword nor reading duplicated an installed N5/N4 card. N5 remains CLOSED; independent N4 vocabulary reconciliation remains OPEN.

[Content CI 46006172869](https://github.com/Xyron22/tenka-nihongo/actions/runs/46006172869) passed on `5ee4385`. Syntax and full regressions passed; 108 written/listening sessions reached all 37 vocabulary cards across correct, wrong and timeout paths. N4/N5/Kaigo reports at 320/390/720/1280/1440 px had no errors and matched source hashes. Deployment skipped.

## Stage 10A-26 — Announcing a decision versus making one

Cards n4-v-38/39 contrast 日が決まる and 日を決める using the same trip date from two perspectives. The second contexts cover an unresolved meeting place and a group choosing a room. Each example has authored kana and Indonesian meaning. JLPT Sensei rows 216–217 and the E-Japanese N4 vocabulary reference independently list both verbs; links are recorded per sense. Neither headword/reading duplicated an installed N5 or N4 vocabulary card. Full inventory reconciliation remains open; progress IDs retained.

[Content CI 46008063686](https://github.com/Xyron22/tenka-nihongo/actions/runs/46008063686) passed on `3fc6cba`. Local syntax and full regressions passed. All 39 vocabulary cards were exercised in 102 written/listening sessions across correct, wrong and timeout paths. The N4/N5/Kaigo browser reports passed at 320/390/720/1280/1440 px and matched the tested sources. Deployment skipped.

## Stage 10A-27 — Gathering versus gathering others

Cards n4-v-40/41 teach the same station scene from two perspectives: 学生が集まる versus 先生が学生を集める. A second context contrasts photos accumulating with collecting photos for a class newspaper. Each example has kana and an Indonesian translation. JLPT Sensei lists the pair in rows 21–22; JapaneseTest4You spells the first entry 集る and explicitly reads it atsumaru. We reconciled that spelling by reading and sense rather than adding another card. Neither reading duplicated installed N5/N4 vocabulary. Independent inventory reconciliation remains open.

[Content CI 46023601147](https://github.com/Xyron22/tenka-nihongo/actions/runs/46023601147) passed on `9889183`. All 41 vocabulary cards were reached across 78 written/listening sessions covering correct, wrong and timeout paths. The N4/N5/Kaigo browser audits passed at 320/390/720/1280/1440 px, and their recorded source hashes matched this commit. Deployment skipped.

## Stage 10A-28 — Hearing なおる in context

Cards n4-v-42/43 contrast a broken object returning to service (直る) with illness or injury healing (治る). Four original contexts include authored kana and Indonesian. Both publishers list the two senses separately; neither headword or reading was present in the installed N5/N4 vocabulary. The two cards share a distractor exclusion group so an isolated homophone is never the competing answer, while the listening prompts retain the distinguishing sentence. Both remain individual progress targets. Full independent inventory reconciliation remains open.

[Content CI 46050018721](https://github.com/Xyron22/tenka-nihongo/actions/runs/46050018721) passed on `6093c42`. All 43 vocabulary cards were reached across 105 written/listening sessions, including correct, wrong and timeout paths. N4/N5/Kaigo browser reports passed at 320/390/720/1280/1440 px and matched source hashes. Deployment skipped.

## Stage 10A-29 — Something falls versus someone drops it

Cards n4-v-44/45 compare the same key falling from a bag (鍵が落ちる) with a person dropping the key (鍵を落とす). Further contexts show the landing place and a request not to drop a heavy box. The transitive form does not imply intent. Each card has two original Japanese/kana/Indonesian contexts. Both meanings were checked against JLPT Sensei and JapaneseTest4You; neither headword nor reading duplicated an installed N5 or N4 card. This batch covers the physical senses only. Full vocabulary reconciliation remains open.

[Content CI 46086273243](https://github.com/Xyron22/tenka-nihongo/actions/runs/46086273243) passed on `e4112a0`. All 45 vocabulary cards were reached across 90 written/listening sessions, including correct, wrong and timeout paths. N4/N5/Kaigo browser reports passed at 320/390/720/1280/1440 px and matched source hashes. Deployment skipped.

## Stage 10A-30 — Guiding a visitor, reassurance and safety

JLPT Sensei rows 14–16 and the corresponding consecutive JapaneseTest4You entries match three missing headwords/readings: 案内, 安心 and 安全. Cards n4-v-46 through n4-v-48 distinguish guiding someone from giving directions and feeling reassured from an objectively safe situation. Six original JP/kana/Indonesian contexts reach the existing flashcard, written and listening flows. The shared reference entry 上がる (rise) already has N5 prerequisite n5-v-22-gaps-018; no new card or progress ID was assigned for that sense. These decisions cover only the checked rows; full inventory reconciliation stays open.

[Content CI 46112042789](https://github.com/Xyron22/tenka-nihongo/actions/runs/46112042789) passed on `c6ba46f`. All 48 vocabulary cards were reached across 111 written/listening sessions, including correct, wrong and timeout paths. N4/N5/Kaigo browser reports passed at 320/390/720/1280/1440 px and matched source hashes. Deployment skipped.

## Stage 10A-31 — Describing physical depth

New stable cards n4-v-49/50 introduce 浅い and 深い, the first two entries in the JLPT Sensei N4 i-adjective inventory. JapaneseTest4You independently lists both. A pair of soup-dish examples contrasts usable depth, followed by a river and a box; notes distinguish depth from width and exterior height. Both cards have two JP/kana/Indonesian contexts for written/listening practice. Neither term nor reading duplicated an installed N5/N4 card. Only physical depth is mapped; figurative uses and full vocabulary reconciliation remain outside this checkpoint.

[Content CI 46138310054](https://github.com/Xyron22/tenka-nihongo/actions/runs/46138310054) passed on `5eafa23`. Syntax and regressions passed. All 50 vocabulary cards were reached in 141 written/listening sessions across correct, wrong and timeout paths. The N4 browser audit checked all 50 cards at each of 320/390/720/1280/1440 px; N4/N5/Kaigo reports had no errors and their source hashes matched. Deployment skipped.

## Stage 10A-32 — Embarrassment and sadness

Cards n4-v-51/52 teach 恥ずかしい after a public mistake or when showing a personal letter, and 悲しい at a separation or a sad ending. Four original JP/kana/Indonesian examples enter flashcards and written/listening practice. JLPT Sensei i-adjective rows 3 and 5 and JapaneseTest4You independently include these senses. Neither headword nor reading duplicated an installed N5/N4 card. Row 18, 嬉しい, matches N5 うれしい by reading and sense (n5-v-22-gaps-027); that progress target is retained without a duplicate. Full vocabulary reconciliation remains open.

[Content CI 46817861190](https://github.com/Xyron22/tenka-nihongo/actions/runs/46817861190) passed on `baa50a1`. All 52 vocabulary cards were exercised in 159 written/listening sessions with correct, wrong and timeout paths; previously saved progress remained readable. Browser audits passed for N4, N5 and Kaigo at 320/390/720/1280/1440 px. The N4 audit checked all 52 vocabulary cards at every width. Recorded source hashes matched the tested commit; deployment was skipped.

## Stage 10A-33 — Describing texture

Cards n4-v-53/54 contrast 硬い and 柔らかい using bread, a chair seat and simmered carrots. Four original contexts include authored kana and Indonesian. Two publisher lists independently include both headwords: JLPT Sensei i-adjectives (rows 6 and 21) and JapaneseTest4You N4 vocabulary; links are in the vocabulary ledger. No matching headword or reading was present among installed N5/N4 vocabulary cards. The scope is physical texture; existing progress targets are preserved and N4 remains OPEN.

[Content CI 46867381715](https://github.com/Xyron22/tenka-nihongo/actions/runs/46867381715) passed on `745e672`. Syntax and regressions passed; all 54 cards were reached in 132 written/listening sessions across correct, wrong and timeout paths. Browser reports verified all 54 N4 cards at each of 320/390/720/1280/1440 px. N4/N5/Kaigo reports had no errors and matched source hashes. Deployment skipped.

## Stage 10A-34 — Sleepiness and bitter taste

Cards n4-v-55/56 distinguish feeling sleepy from going to sleep and tasting bitterness from disliking a drink. Four authored JP/kana/Indonesian contexts enter flashcards and written/listening practice. JLPT Sensei i-adjective rows 11–12 and JapaneseTest4You independently list both senses; links are recorded per card. No existing N5/N4 vocabulary card matched either headword or reading. N4 remains OPEN.

[Content CI 46873067792](https://github.com/Xyron22/tenka-nihongo/actions/runs/46873067792) passed on `bd5f956`. Syntax and regressions passed. All 56 cards were reached in 153 written/listening sessions across correct, wrong and timeout paths; saved progress remained readable. The N4 browser audit checked every vocabulary card at 320/390/720/1280/1440 px. The N4, N5 and Kaigo browser reports had no errors and matched source hashes. Deployment skipped.

## Stage 10A-35 — Strict expectations and hurtful treatment

Cards n4-v-57/58 distinguish 厳しい rules or expectations from calling hurtful words or behaviour ひどい (酷い). Each has two original JP/kana/Indonesian contexts for written and listening practice. Both headwords occur in JLPT Sensei rows 7/4 and JapaneseTest4You. For 酷い the former gives a broad negative evaluation while the latter highlights cruelty; these cards teach the interpersonal use only. Neither headword nor reading duplicated an installed N5/N4 vocabulary card. N4 remains OPEN.

[Content CI 46936253234](https://github.com/Xyron22/tenka-nihongo/actions/runs/46936253234) passed on `f592054`. Syntax and regressions passed. All 58 vocabulary cards were reached in 165 written/listening sessions across correct, wrong and timeout paths with existing progress preserved. Browser audits passed for N4, N5 and Kaigo at 320/390/720/1280/1440 px; every N4 vocabulary card was checked at every width. Recorded source hashes matched and deployment was skipped.

## Stage 10A-36 — Rare sights versus something amiss

Cards n4-v-59/60 contrast 珍しい (April snow or an uncommon bird) with おかしい (a stopped clock or a receipt total that needs checking). Each has two original JP/kana/Indonesian contexts. JLPT Sensei and JapaneseTest4You independently list both words; the reference spelling 可笑しい maps to the single kana headword おかしい. The humorous sense is noted but not counted as another objective. No matching headword or reading was present in the installed N5/N4 vocabulary. Independent inventory reconciliation remains open.

[Content CI 46993125816](https://github.com/Xyron22/tenka-nihongo/actions/runs/46993125816) passed on `0d511c7`. Syntax and regressions passed. All 60 vocabulary cards were reached in 138 written/listening sessions across correct, wrong and timeout paths; existing progress was preserved. The browser audit checked all 60 N4 vocabulary cards at each of 320/390/720/1280/1440 px. The N4, N5 and Kaigo reports had no errors and matched source hashes. Deployment skipped.

## Stage 10A-37 — Fear and loneliness

Cards n4-v-61/62 contrast being alone on a dark road (怖い) with missing company at dinner after a move (寂しい). Additional contexts cover thunder and the moment friends leave. Four original JP/kana/Indonesian examples enter flashcards and written/listening practice. The ledger maps each headword to JLPT Sensei and JapaneseTest4You. Neither headword nor reading duplicated an installed N5/N4 vocabulary card. These cards cover feelings, not a full inventory of adjectives. N4 remains OPEN.

[Content CI 47035467242](https://github.com/Xyron22/tenka-nihongo/actions/runs/47035467242) passed on `5228e4e`. Syntax and regressions passed. All 62 vocabulary cards were reached in 144 written/listening sessions across correct, wrong and timeout paths, with existing progress preserved. All 62 N4 vocabulary cards were checked at each of 320/390/720/1280/1440 px. N4/N5/Kaigo browser reports had no errors and matched source hashes. Deployment skipped.

## Stage 10A-38 — Fine grains and visual beauty

Cards n4-v-63/64 teach 細かい through sand grains and finely cut onion, and 美しい through a sunset and a snowy garden. Notes contrast particle size with the size of a whole object and beauty with cleanliness. Four original JP/kana/Indonesian examples enter flashcards and written/listening practice. Each entry maps to JLPT Sensei and JapaneseTest4You. Neither headword nor reading duplicated installed N5/N4 vocabulary; wider senses are outside this batch. N4 remains OPEN.

[Content CI 47065736405](https://github.com/Xyron22/tenka-nihongo/actions/runs/47065736405) passed on `9f1ebb5`. Syntax and regressions passed; all 64 vocabulary cards were reached in 222 written/listening sessions across correct, wrong and timeout paths, with existing progress preserved. The browser audit checked all 64 N4 cards at each of 320/390/720/1280/1440 px. N4/N5/Kaigo reports had no errors and matched source hashes. Deployment skipped.

## Stage 10A-39 — Praise and intensity

Cards n4-v-65/66 teach praise for a performance or idea (素晴らしい) and a strong impression from heavy rain or a handmade boat (すごい). Four original JP/kana/Indonesian contexts enter flashcards and written/listening practice. Both publishers in the ledger list 凄い; its kana spelling maps to one card. Neither word duplicated an installed N5/N4 headword or reading. Their positive senses overlap, so the two cards cannot compete as quiz options. Full independent lexical reconciliation remains open.

[Content CI 47124768757](https://github.com/Xyron22/tenka-nihongo/actions/runs/47124768757) passed on `40d78f1`. Syntax and regression checks passed; written and listening quizzes reached all 66 cards across 267 sessions covering correct answers, wrong answers and timeouts. Saved progress survived reload. Browser checks covered all 66 N4 vocabulary cards at each of 320/390/720/1280/1440 px. N4, N5 and Kaigo reports matched tested source hashes and recorded no browser errors. Deployment skipped.

## Stage 10A-40 — Polite words and careful handling

Card n4-v-67 introduces 丁寧 (ていねい). Two original JP/kana/Indonesian contexts contrast 丁寧な言葉 at reception with 丁寧に包む when wrapping photos. Both publisher mappings are recorded in the vocabulary ledger; no installed N5/N4 headword or reading duplicated this card. The existing all-target written/listening and flashcard regressions exercise the new stable ID. N4 remains OPEN. Browser reports committed at the prior checkpoint cover 66 cards; the Actions browser audit for this content commit is the evidence for card 67.

[Stage 10A-40 CI](https://github.com/Xyron22/tenka-nihongo/actions/runs/47194158525) passed on `0342980`.

## Stage 10A-41 — Inconvenient or infeasible?

Cards n4-v-68/69 contrast 不便 (inconvenient transport and shopping) with 無理 (beyond one person’s strength or the available time). Each adds two original JP/kana/Indonesian contexts. The first builds on N5 便利 without duplicating its progress ID. Independent publisher matches are recorded per card; neither new term nor reading duplicated an installed N4/N5 card. The existing all-target regressions exercise both IDs in writing, listening, flashcards and saved progress. The browser audit in the Actions run for this commit covers the updated deck. N4 remains OPEN.

[Stage 10A-41 CI](https://github.com/Xyron22/tenka-nihongo/actions/runs/47198656282) passed on `3bcac29`.

## Stage 10A-42 — Describing complexity and danger

Cards n4-v-70/71 teach 複雑 through a station layout and game rules, and 危険 through a crossing and a map. Four original JP/kana/Indonesian contexts enter flashcards and written/listening practice. The notes distinguish complexity from difficulty and contrast 危険な場所 with the N5 prerequisite 危ない (n5-v-19-feelings-014). Both publishers list both headwords; the vocabulary ledger records the matches. Existing progress IDs are unchanged. N4 remains OPEN; browser evidence is in the Actions job for this commit.

[Stage 10A-42 CI](https://github.com/Xyron22/tenka-nihongo/actions/runs/47247622065) passed on `7b6f97e`.

## Stage 10A-43 — Choosing freely and opposing a proposal

Cards n4-v-72/73 teach 自由 when choosing a presentation topic or a color, and 反対 when objecting to a date change or a plan. Four original JP/kana/Indonesian contexts enter written and listening practice. The notes distinguish free choice from free of charge and opposition to a proposal from an opposite direction. Neither term nor reading was already installed in the N5/N4 vocabulary deck. Both publishers are mapped per headword in the ledger. Progress IDs are preserved. N4 remains OPEN; the Actions job for this commit records the browser audit.

[Stage 10A-43 CI](https://github.com/Xyron22/tenka-nihongo/actions/runs/47287168537) passed on `37cc664`.

## Stage 10A-44 — Importance and sudden changes

Cards n4-v-74/75 teach 大事 through an important match and a cherished watch, and 急 through a schedule change and sudden rain. Four original JP/kana/Indonesian contexts feed written and listening practice. The 大事 card explicitly acknowledges the overlap with N5 大切 (n5-v-19-feelings-030); that existing progress target stays intact. Both new headwords and readings were absent from installed N4/N5 vocabulary and have independent publisher mappings in the ledger. The Actions browser audit for this content commit checks the expanded deck. N4 remains OPEN.

[Stage 10A-44 CI](https://github.com/Xyron22/tenka-nihongo/actions/runs/47292262639) passed on `8303b88`.

## Stage 10A-45 — Widespread activity and individual effort

Cards n4-v-76/77 teach 盛ん through local tennis and tea production, and 一生懸命 through swimming and an unsuccessful search for keys. Each includes two original JP/kana/Indonesian contexts for flashcards, written and listening practice. Notes distinguish local activity from individual proficiency and effort from a successful result. Neither headword nor reading duplicated an installed N5/N4 vocabulary card. Both publisher mappings are recorded per card in the ledger. Progress IDs are preserved. N4 remains OPEN; the Actions job for this commit records browser coverage.

[Stage 10A-45 CI](https://github.com/Xyron22/tenka-nihongo/actions/runs/47333221049) passed on `3190954`.

## Stage 10A-46 — Enough time and a long absence

Cards n4-v-78/79 teach sufficiency through chairs and time, and 久しぶり through a shared activity and a reunion greeting. Four original JP/kana/Indonesian contexts enter flashcards and written/listening practice. The N5 counter 十分 (じゅっぷん, ten minutes) keeps its progress ID; a targeted regression guards the two readings and excludes the shared spelling from competing quiz options. Both N4 senses have independent publisher mappings. Full lexical reconciliation remains open; browser evidence is in the Actions job for this commit.

## Stage 10A-47 — Helpful treatment and looking forward to a meeting

Cards n4-v-80/81 teach 親切 through helpful treatment by a shop employee and directions from a local person, and 楽しみ through an upcoming trip and looking forward to meeting again. Four original Japanese/kana/Indonesian examples enter flashcards and written/listening practice. JLPT Sensei rows 18 and 20 and JapaneseTest4You independently map both headwords; the latter lists the wider enjoyment sense for 楽しみ, while TENKA teaches anticipation here. Neither headword nor reading duplicated an installed N5/N4 card. N5 優しい and 楽しい remain distinct prerequisites with unchanged IDs. N4 remains OPEN. Full lexical reconciliation is still pending.

Local syntax and workflow regression commands passed, including all 81 N4 vocabulary cards in 189 written/listening sessions and the existing N5 and Kaigo closure gates. Local Chromium executable was absent and browser installation was blocked; the existing PR Actions workflow must supply the N4/N5/Kaigo viewport audit and full CI confirmation on this exact content HEAD before the next checkpoint.

[Stage 10A-47 CI and viewport audits](https://github.com/Xyron22/tenka-nihongo/actions/runs/48524414183) passed on `4e004ee`.

## Stage 10A-48 — Catching the bus or arriving late

One new card, n4-v-82 遅れる, distinguishes arriving five minutes late for class (授業に) from a train delayed by snow (雪で). The original n4-v-01 間に合う gains a second example about missing the nine o’clock bus; its original fields and review identity are preserved. All three new contexts have authored kana and Indonesian translations. JLPT Sensei and JapaneseTest4You map both verbs to N4; links for each verb are in the vocabulary ledger. The regression checks that rating 遅れる preserves the existing review for 間に合う across reload. N4 remains OPEN; the Actions run for this commit records the browser audits.

[Stage 10A-48 CI and viewport audits](https://github.com/Xyron22/tenka-nihongo/actions/runs/48578763485) passed on `75c5a3b`. The runner checked all 82 vocabulary cards at five widths and the three browser reports matched the tested source files.

## Stage 10A-49 — Put it away or throw it away?

Cards n4-v-83/84 distinguish tidying a desk or putting a book away (片付ける) from discarding a torn envelope or asking someone to keep a note (捨てる in the negative). Four original contexts have authored kana and Indonesian translations. JLPT Sensei verb rows 57/163 and individual JapaneseTest4You entries independently map the two verbs; the ledger limits coverage to physical items. Neither headword nor reading duplicated an installed N4/N5 target. The flashcard regression now checks that the second Japanese example itself is rendered alongside its reading and translation. All-target written/listening tests and the Actions browser audit cover the expanded deck. N4 remains OPEN.

[Stage 10A-49 CI and browser audits](https://github.com/Xyron22/tenka-nihongo/actions/runs/48649865035) passed on `e7ad32c`.

## Stage 10A-50 — A key was found, or someone found it

New cards n4-v-85/86 teach 見つかる and 見つける through four original JP/kana/Indonesian contexts: a returned key, a still-missing ticket, a station employee finding a key and a bookshop discovered on the way home. The notes distinguish the object of searching from a successful discovery and show how the same key takes が or を depending on the verb. Existing progress IDs are untouched.

The vocabulary ledger now reconciles JLPT Sensei verb rows 86–92 against JapaneseTest4You and the installed N4/N5 decks. Four headwords map to teaching cards and three remain open for review. The regression checks each mapping and flags a stale gap when a corresponding headword is added. This is a bounded comparison, not a full or official inventory. N4 remains OPEN.

[Stage 10A-50 CI and viewport audits](https://github.com/Xyron22/tenka-nihongo/actions/runs/48704801598) passed on `e1e3f19`.

## Stage 10A-51 — Going around, eating respectfully and returning

Cards n4-v-87 through n4-v-89 add six original Japanese/kana/Indonesian examples. 回る contrasts a fan blade spinning with a tour of three temples. 召し上がる uses a teacher’s breakfast and a guest’s tea to show whose action receives respect. 戻る covers returning to a station and a river returning to its earlier level; its note distinguishes 戻す. The cards enter the existing flashcard, written and kana listening practice without changing previous review IDs.

All seven headwords in JLPT Sensei verb rows 86–92 now map to installed cards and appear independently in JapaneseTest4You. The per-card ledger and the reference-window regression share those stable IDs. This closes just that comparison window; the wider vocabulary, Kanji/Bushu and comprehension audits remain open. The Actions run for this commit records the phone and laptop viewport checks.

[Stage 10A-51 CI and viewport audits](https://github.com/Xyron22/tenka-nihongo/actions/runs/48753082806) passed on `f2864a0`.

## Stage 10A-52 — A formal introduction, a welcome and a destination

Four new cards (n4-v-90 through n4-v-93) enter flashcards, written practice and kana listening with eight original Japanese/kana/Indonesian examples. 申し上げる directs thanks or an opinion to a respected recipient; 申す introduces the speaker or refers to what they said earlier. The distinction follows the [Agency for Cultural Affairs guidance on humble speech](https://www.bunka.go.jp/seisaku/kokugo_nihongo/kokugo_shisaku/keigo/chapter6/detail.html); this is usage evidence, not a level assignment. The quiz excludes these overlapping answers in both directions. 迎える contrasts picking someone up with welcoming someone, while 向かう marks a destination without implying arrival.

The [vocabulary ledger](n4-kotoba-coverage.json) reconciles JLPT Sensei rows 93–100 against JapaneseTest4You and the installed N4/N5 decks. 無理 retains its existing N4 card and 泣く retains its N5 review identity. 投げる and 無くなる remain gaps in this window. The rest of the vocabulary inventory and the wider N4 curriculum remain OPEN. The Actions run for this commit records the browser audits.

[Stage 10A-52 CI and viewport audits](https://github.com/Xyron22/tenka-nihongo/actions/runs/48812120754) passed on `7588208`.

## Stage 10A-53 — Throwing an object, losing an item and running out

Cards n4-v-94/95 add four original Japanese/kana/Indonesian examples. 投げる covers throwing a ball to a younger brother and a ring towards a peg; the note contrasts throwing with discarding (捨てる). 無くなる covers a missing pen and a depleted supply of rice. Its note contrasts ペンが無くなった with ペンを無くした and distinguishes the homophone 亡くなる. The N5 無くす card keeps its original ID and review history. [Nihongo de Care-navi](https://eng.nihongodecarenavi.jp/sp/jpn/entry_5583.html) supports the two senses of 無くなる; the level mappings come separately from the two publishers in the [ledger](n4-kotoba-coverage.json).

All eight headwords in JLPT Sensei rows 93–100 now map to installed vocabulary: seven N4 cards and the existing N5 card for 泣く. This completes that comparison window only. Both additions enter flashcards and all-target written/listening tests; the Actions run for this commit records the phone and laptop viewport audits. N4 remains OPEN.

[Stage 10A-53 CI and viewport audits](https://github.com/Xyron22/tenka-nihongo/actions/runs/48929818805) passed on `d282c7a`.

## Stage 10A-54 — Hearing a loss, adjusting to change and a ringing bell

Cards n4-v-96 through n4-v-98 teach 亡くなる, 慣れる and 鳴る with six original examples, kana readings and Indonesian translations. Two family/school contexts show how 亡くなる refers to a person; a new job and an early start show what takes に with 慣れる; a phone and a bell illustrate the sound source marked by が. The N4 quiz excludes competing answers with identical primary readings. A regression checks that 無くなる and 亡くなる keep distinct spoken examples and cannot compete in either direction.

The [ledger](n4-kotoba-coverage.json) maps JLPT Sensei rows 101–105 against JapaneseTest4You. 直る and 治る retain their existing cards and review IDs; N5 なる (to become) is distinct from 鳴る (to ring). This completes these five rows only. N4 remains OPEN. The Actions run for this commit records the phone and laptop audits.

[Stage 10A-54 CI and viewport audits](https://github.com/Xyron22/tenka-nihongo/actions/runs/48962190254) passed on `6470894`.

## Stage 10A-55 — Oversleeping, sleeping, escaping and resembling

Cards n4-v-99 through n4-v-102 add eight original Japanese/kana/Indonesian examples. A missed bus and two alarms distinguish oversleeping (寝坊する) from arriving late. A sleeping baby and a noisy night illustrate 眠る, alongside the existing N4 adjective 眠い and N5 verb 寝る. 逃げる marks what an animal escapes from with から and its direction with へ. 似ている describes a family resemblance or the similar colours of two differently sized bags.

All four headwords in JLPT Sensei rows 106–109 also appear in JapaneseTest4You and now map to distinct N4 review IDs in the [ledger](n4-kotoba-coverage.json). The existing cards and their progress IDs are unchanged. The all-target written/listening regressions and Actions viewport audits cover the expanded deck. Wider N4 reconciliation remains OPEN.

[Stage 10A-55 CI and viewport audits](https://github.com/Xyron22/tenka-nihongo/actions/runs/48967845535) passed on `325cbae`: 102 cards at five widths, with 327 written/listening regression sessions.

## Stage 10A-56 — What remains, what gets wet and what is stolen

Cards n4-v-103 through n4-v-105 teach 残る, 濡れる and 盗む through six original Japanese/kana/Indonesian examples. Leftover food and students staying behind illustrate 残る. Rain-soaked shoes and a still-wet chair distinguish a change from its resulting state. A stolen bicycle and a wallet found under a desk distinguish theft from an item simply going missing.

In the [vocabulary ledger](n4-kotoba-coverage.json), JLPT Sensei rows 110–114 were checked against JapaneseTest4You. 乗り換える already has an N4 card, and 塗る retains its N5 card; neither was duplicated. All five rows now have a mapping. Wider vocabulary reconciliation and the N4 curriculum remain OPEN. The Actions run for this commit records the phone and laptop viewport audits.

[Stage 10A-56 CI and viewport audits](https://github.com/Xyron22/tenka-nihongo/actions/runs/48996760763) passed on `82e01ec`: all 105 cards fit at five widths, and written/listening regressions covered all targets in 234 sessions.

## Stage 10A-57 — Hospital stays, surprise and dancing

Cards `n4-v-106` through `n4-v-108` add six original Japanese examples with kana and Indonesian translations. 入院 contrasts packing for a hospital stay with going home after outpatient visits. 驚く shows a reaction to a sudden bark and to the price of strawberries. 踊る describes dancing in a circle and keeping time with a song; the note distinguishes おどる from おどろく.

All five headwords in JLPT Sensei rows 115–119 were also found in JapaneseTest4You. The [ledger](n4-kotoba-coverage.json) reuses the existing N4 cards for 入学 (`n4-v-34`) and 落ちる (`n4-v-44`) without changing their review IDs. Continue at row 120. N4 remains OPEN; the full-deck quiz regressions and browser audits run against the updated cards.

[Stage 10A-57 CI and browser reports](https://github.com/Xyron22/tenka-nihongo/actions/runs/49033650514) passed on `837f1df`: 108 vocabulary cards at five widths and 273 written/listening sessions.

## Stage 10A-58 — Respectful visits, celebrations and organized events

Cards `n4-v-109` through `n4-v-111` teach お出でになる, お祝い and 行う with two original Japanese/kana/Indonesian examples each. A teacher’s time in the library contrasts with a guest coming from Kyoto. A family celebration contrasts with a pen given to mark the start of school. A ceremony and a survey show 行う in context, including how to read 行った as おこなった rather than いった.

The [ledger](n4-kotoba-coverage.json) records separate comparisons: JLPT Sensei row 120 uses [Bunpro’s N4 entry](https://bunpro.jp/ja/vocabs/%E3%81%8A%E5%87%BA%E3%81%A7%E3%81%AB%E3%81%AA%E3%82%8B) because the expression was not found in the checked JapaneseTest4You list. Rows 121–122 match JapaneseTest4You. These additions use new progress IDs and enter the same all-target written/listening tests and browser layout audits as the earlier cards. Continue at row 123; N4 remains OPEN.

[Stage 10A-58 CI](https://github.com/Xyron22/tenka-nihongo/actions/runs/49065997410) passed on `b4cbefe`, with all 111 vocabulary cards covered in 327 written/listening sessions and checked at five viewport widths.

## Stage 10A-59 — Getting angry, waking someone and recalling a memory

Cards `n4-v-112` through `n4-v-114` add six original Japanese/kana/Indonesian examples. 怒る contrasts becoming angry with still being angry. 起こす marks the person being woken with を, contrasting with N5 起きる. 思い出す shows both a memory triggered by a song and a name someone cannot recall even though they remember the face.

JLPT Sensei rows 123–127 were checked against JapaneseTest4You. The [vocabulary ledger](n4-kotoba-coverage.json) maps 遅れる to its existing N4 card and 送る to its existing N5 card for sending; neither review ID was duplicated. The new cards enter the full-deck written/listening and browser checks. Continue at row 128; N4 remains OPEN.

[Stage 10A-59 CI](https://github.com/Xyron22/tenka-nihongo/actions/runs/49097525062) passed on `7e50c9b`.

## Stage 10A-60 — A branch breaks; someone folds or breaks an object

New cards `n4-v-115` (折れる) and `n4-v-116` (折る) use four original Japanese/kana/Indonesian examples. A branch snapping and an already broken pencil lead illustrate が and the resulting state. Folding paper for an envelope and snapping a chocolate bar illustrate を and the two senses of 折る. Learners can compare 枝が折れた with 枝を折った and see おれて versus おって in the examples.

The [vocabulary ledger](n4-kotoba-coverage.json) reconciles JLPT Sensei rows 128–130 against JapaneseTest4You. Row 129 prints 下りる for getting off a vehicle. The [independent N5 entry](https://japanesetest4you.com/flashcard/learn-jlpt-n5-vocabulary-%E9%99%8D%E3%82%8A%E3%82%8B-oriru/) gives both spellings; the [usage guide, entry 038](https://www.bunka.go.jp/seisaku/bunkashingikai/kokugo/hokoku/pdf/93927001_12.pdf#page=14) uses 降りる for leaving a vehicle. That sense stays on `n5-v-33`. The regression checks the mapping against its real card ID, spelling, reading and meaning. No N5 study history is reset. The new cards enter the existing full-deck written/listening and browser audits. Continue at row 131; N4 remains OPEN.

[Stage 10A-60 CI and browser audits](https://github.com/Xyron22/tenka-nihongo/actions/runs/49940185071) passed on `465f8a2`.

## Stage 10A-61 — Respectful speech, cooling a room and getting in touch

Cards `n4-v-117` through `n4-v-119` add six original Japanese examples with kana and Indonesian translations. 仰る is used for a teacher’s words and when asking someone what they said; compare the polite form おっしゃいます with 申します for one’s own formal introduction. [Digital Daijisen](https://kotobank.jp/word/%E4%BB%B0%E3%82%8B-453078) documents the honorific use. The quiz now excludes 仰る, 申す and 申し上げる as competing translations in both directions, without changing any review IDs. 冷房 contrasts effective cooling on a bus with selecting a mode on a remote. 連絡 distinguishes contacting a friend by phone from receiving a school notice.

The [vocabulary ledger](n4-kotoba-coverage.json) maps JLPT Sensei rows 131–134. JapaneseTest4You independently lists 仰る, 落とす and 連絡; [Bunpro](https://bunpro.jp/vocabs/%E5%86%B7%E6%88%BF) corroborates 冷房. 落とす keeps `n4-v-45`. The full-deck written/listening regressions and phone/laptop browser audits include the new cards. Continue at row 135; N4 remains OPEN.

[Stage 10A-61 CI and browser audits](https://github.com/Xyron22/tenka-nihongo/actions/runs/49990969858) passed on `88735a3`.

## Stage 10A-62 — Using a service and being away from home

Cards `n4-v-120` and `n4-v-121` add four original Japanese examples with kana and Indonesian translations. Taking a bus and needing a library card show を利用する and の利用. The existing N5 card for 使う keeps its ID. A missed visit and a neighbour watering flowers show 留守でした and 留守の間, with a contrast between being away and staying behind to look after a home (留守番).

The [vocabulary ledger](n4-kotoba-coverage.json) reconciles JLPT Sensei rows 135–136 with JapaneseTest4You. Both cards enter the written/listening quiz regressions and the phone/laptop browser audits. Continue at row 137; N4 remains OPEN.

[Stage 10A-62 CI and browser audits](https://github.com/Xyron22/tenka-nihongo/actions/runs/50051198622) passed on `6f187be`.

## Stage 10A-63 — Prices going down, lowering a volume and looking for something

Cards `n4-v-122` through `n4-v-124` add six original Japanese examples with kana and Indonesian translations. A falling temperature and a cheaper bag show what changes with が. A seller lowering a bread price and a listener asking for quieter TV audio show what is changed with を. 探す distinguishes the place searched (a bag) from the thing sought (a room), and searching from finding.

The [vocabulary ledger](n4-kotoba-coverage.json) reconciles JLPT Sensei rows 137–139 against JapaneseTest4You. All three cards enter the full-deck written/listening quizzes and phone/laptop browser audits. Existing cards keep their review IDs. Continue at row 140; N4 remains OPEN.

[Stage 10A-63 CI and browser reports](https://github.com/Xyron22/tenka-nihongo/actions/runs/50124451020) passed on `285bb32`: all 124 vocabulary cards at five widths and 402 written/listening sessions.

## Stage 10A-64 — Giving respectfully, making noise and touching an object

Cards `n4-v-125` through `n4-v-127` add six original Japanese/kana/Indonesian examples. 差し上げる marks the respected recipient with に and contrasts with くださる when the direction reverses. 騒ぐ describes people making noise, including a request for quiet; 触る describes touching a painting or feeling cloth. Their notes distinguish the spoken forms さわいで and さわって.

The [vocabulary ledger](n4-kotoba-coverage.json) reconciles JLPT Sensei rows 140–142 with JapaneseTest4You. Existing N5 giving and receiving cards retain their review IDs. The new N4 cards enter the existing all-target written/listening regressions and browser layout audits. Continue at row 143; N4 remains OPEN.

[Stage 10A-64 CI and browser reports](https://github.com/Xyron22/tenka-nihongo/actions/runs/50264866526) passed on `0abb349`: all 127 vocabulary cards at five widths and 417 written/listening sessions.

## Stage 10A-65 — Everyday life, production and war in a history context

Cards `n4-v-128` through `n4-v-130` introduce 生活, 生産 and 戦争 with two original examples each, kana readings and Indonesian translations. Learners compare living in a place with describing daily life there, connect 野菜の生産 with 野菜を生産する, and distinguish a war from a quarrel between friends.

The [vocabulary ledger](n4-kotoba-coverage.json) links rows 143–145 of JLPT Sensei to JapaneseTest4You and to the cards used for written and listening practice. No existing progress IDs change. Continue at row 146 (説明); N4 remains OPEN.

[Stage 10A-65 CI and browser reports](https://github.com/Xyron22/tenka-nihongo/actions/runs/50325105175) passed on `7455299`: 130 cards at five widths and 363 written/listening sessions.

## Stage 10A-66 — Explaining, competing and correcting someone

Cards `n4-v-131` through `n4-v-133` add six original examples with kana and Indonesian translations. 説明 distinguishes explaining a camera to someone from listening to an explanation. 試合 names a baseball match and uses と to introduce an opponent. 叱る contrasts a teacher scolding a pupil with a child being scolded by a parent.

The [vocabulary ledger](n4-kotoba-coverage.json) reconciles JLPT Sensei rows 146–148 with JapaneseTest4You. All three cards enter written and listening practice; earlier review IDs are unchanged. Continue at row 149 (試験). N4 remains OPEN.

[Stage 10A-66 CI and browser reports](https://github.com/Xyron22/tenka-nihongo/actions/runs/50400308384) passed on `ab3552b`: 133 cards at five widths and 450 written/listening sessions.

## Stage 10A-67 — Taking an exam, learning from failure and looking things up

Cards `n4-v-134` through `n4-v-136` add six original examples with kana and Indonesian translations. 試験 contrasts taking an exam with passing it. 失敗 describes learning from a baking attempt that went wrong. 調べる distinguishes looking for a dictionary from using one to look up a word.

The [vocabulary ledger](n4-kotoba-coverage.json) reconciles JLPT Sensei rows 149–151 with JapaneseTest4You. The new cards enter written and listening practice. The N5 テスト and N4 探す cards retain their original review IDs. Continue at row 152 (知らせる); N4 remains OPEN.

[Stage 10A-67 CI and browser audits](https://github.com/Xyron22/tenka-nihongo/actions/runs/50469684300) passed on `a020898`: 136 cards at five widths, 423 written/listening sessions.

## Stage 10A-68 — Adaptive vocabulary sub-unit: communication, activities, quantities and travel

The first adaptive sub-unit covers rows 152–174 of the existing verb-reference sequence. Nineteen new cards (`n4-v-137`–`n4-v-155`) have 38 original Japanese/kana/Indonesian contexts. Two existing cards (卒業 and 捨てる) retain their IDs. The 21 mapped headwords match the two captured publisher lists; 空く teaches both easing crowding and hunger. 生じる (Bunpro N1) and 誕生 (Meshclass N2/JLearn N3) are not listed in the checked JapaneseTest4You N4 inventory; both remain explicit gaps rather than fabricated matches. The next row is 175 (止める); the broader lexical unit and N4 stay OPEN. The target of the new owner-approved workflow is complete units where feasible; this first sub-unit deliberately limits scope to a manageable batch while maintaining all gates. See [roadmap](PROJECT_ROADMAP.md) for the new process. Exact-head CI must confirm regression and browser checks before advancing.

[Stage 10A-68 passed on `1238f80`](https://github.com/Xyron22/tenka-nihongo/actions/runs/50472798625/job/155737486579), including phone/laptop browser audits and regression. Production deployment was skipped.

## Stage 10A-69 — Di dapur kelas memasak: instructions and results

**Path in the app:** JLPT → N4 → Di dapur kelas memasak. Follow the sixteen-card sequence, read a class note or listen to a different message. Twelve new cards (`n4-v-156`–`n4-v-167`) each have two original Japanese examples with kana and Indonesian plus a usage contrast. Four earlier cards for helping, having enough, adding and tidying up use the same SRS IDs. This is the kitchen part of a larger class scenario; enrollment, reservations and timetable changes are still OPEN.

| Decision practiced | How the learner demonstrates it |
| --- | --- |
| Equipment, supplies and cooking | Distinguish 漬ける from turning a light on, and お湯を沸かす／お湯が沸く and 魚を焼く／魚が焼ける (action/result). |
| Read to decide what to do | Three notices: what to bring, which working mixer to use and leave for the teacher, and what to do with an absent participant’s cookies. Optional kana, no translation until review. |
| Listen for timing, quantity and speaker roles | Three different messages: when and in what quantities to wrap bread, what to buy on the way, and which plates to set out. Repeat the kana speech without showing the transcript before answering. |

The two comprehension modes are untimed, with one keyed answer and three distractors each. Review shows the learner’s answer, Japanese, kana, Indonesian and why the key follows. Reading and listening have separate best scores/session counts. Word-level timed quizzes and review records keep their keys.

**Editorial check:** compared the [selected source rows](n4-kotoba-coverage.json) with the installed decks and a second publisher; chose only the cooking senses. For とめる, the JapaneseTest4You entry やめる is a different reading, so the second match is JLPTMatome. Bunpro verifies the food sense of 漬ける, distinct from the existing N5 つける. The author also reviewed the distractors against each notice/message; source comparison is not an independent human review.

**Validation and scope:** `node tests/n4-kitchen-unit.js` tests real app paths, answer evidence, full/replayed kana without answer leakage, no time limit, reload, and old progress. It runs inside the existing N4 lexical CI gate. `bash scripts/check-local.sh` is the full syntax/regression gate. The N4 Chromium browser audit exercises the actual controls on five widths (320–1440 px). Speech interception verifies the requested Japanese text, not sound on a physical device. The [PR checks](https://github.com/Xyron22/tenka-nihongo/pull/16/checks) must pass on this checkout’s commit before advancing.

**Adaptive batch:** the earlier combined class plan did not reach a testable checkpoint. This independently usable kitchen portion adds 12 words and six decisions; the booking portion is deferred, not marked done. Twelve specific rows in 175–212 are mapped; 26 await reconciliation, starting at 176 通る (some may already exist). Do not treat the end row or the counts as level completion.

[Stage 69 passed on `5b77ccf`](https://github.com/Xyron22/tenka-nihongo/actions/runs/50547192505/job/155967918074): all 167 cards, 522 written/listening sessions and five Chromium widths; deployment skipped.

## Stage 10A-70 — Mendaftar kelas dan mengikuti perubahan jadwal

**Path:** JLPT → N4 → Mendaftar kelas dan mengikuti perubahan jadwal. Learn nineteen words in sequence, then read a registration notice or listen to a separate message. The twelve new cards (`n4-v-168`–`n4-v-179`) have 24 original examples with kana, Indonesian translations and usage contrasts. Seven earlier cards retain their SRS keys; 続ける gains one extra example, paired with the new 続く.

| Skill | What the learner decides |
| --- | --- |
| Make arrangements | Choose between a plan (予定), an agreement with someone (約束) and a booking (予約); distinguish 受ける from passing an exam, and 伺う from the neutral asking and visiting verbs. |
| Read three notices | Identify a new room when the time stays the same, separate the registration deadline from the payment day, and follow the order of gate, reception and classroom. |
| Understand three different messages | Relay a request from a late participant, choose a session with enough places for two and identify the new meeting place at the original time. |

**Review:** fourteen rows in the [source ledger](n4-kotoba-coverage.json) now map to twelve new cards and two existing cards (続ける and 予習). Five other earlier cards support this study sequence. JLPT Sensei and JapaneseTest4You were compared by headword and reading; Bunpro provides the second N4 reference for 伺う. For 受ける, the lesson/test usage is explicit in JLPT Sensei; JapaneseTest4You's broader gloss is not independent evidence of that particular sense. Bunpro classifies the word as N5. No N5 card or level status changes. Source comparison and editorial review were performed by the same contributor.

**Validation:** `node tests/n4-class-plan.js` checks the keyed answers against Japanese clues, hidden transcripts, kana replay, old SRS records, and different scores after reload. The existing kitchen regression protects its original keys. `bash scripts/check-local.sh` runs the syntax and regression suite. The N4 Chromium audit opens each unit, exercises the twelve passages at five phone-to-laptop widths and reloads four distinct score records. Speech interception checks the requested utterance rather than audible output on a physical device. Accept the unit only after the [PR check for its exact commit](https://github.com/Xyron22/tenka-nihongo/pull/16/checks) passes.

**Next:** twelve rows within the 175–212 window remain, beginning at 180 捕まえる. Verify existing cards first; group remaining words by a real learning objective. The two older level disagreements, wider vocabulary/Kanji coverage, unseen passages and integrated assessment remain open. See [roadmap](PROJECT_ROADMAP.md) for throughput and scope.

[Stage 70 passed on `b3788a6`](https://github.com/Xyron22/tenka-nihongo/actions/runs/50649457696/job/156287487318): all 179 cards in 582 written/listening sessions; both units, four saved scores and five browser widths audited, deployment skipped.

## Stage 10A-71 — Sehari di taman kota

**Path:** JLPT → N4 → Sehari di taman kota. The learner follows a conditional garden announcement, checks whether a fishing permit is needed and when a field can be used, then listens to different messages about meeting after rain, accompanying children and sharing a photo. Reading offers optional kana. Listening allows replay without showing the Japanese transcript or translation before answering. Each result includes the Japanese, kana, Indonesian, the selected answer and the reason for the key.

**Creation and scope:** the 13-card study deck combines eleven new verbs/expressions with the existing 予定 and 用意. One more new word, 痩せる, belongs in general N4 vocabulary and timed practice; it describes a change of state and is not a park decision. All twelve new cards (`n4-v-180`–`n4-v-191`) have two original Japanese/kana/Indonesian examples. These counts describe installed material for one situation, not an official JLPT list.

**Editorial review:** the [vocabulary ledger](n4-kotoba-coverage.json) maps all 38 consecutive source rows 175–212 without recounting the 26 previously reconciled. For each of the twelve remaining rows, the JLPT Sensei and JapaneseTest4You headwords/readings agree and the installed N5/N4 decks had no earlier standalone card. Examples distinguish 連れる from carrying objects, 釣る from catching by any method, and 雨が止む from stopping a vehicle. Distractor exclusions prevent near alternatives such as 捕まえる／釣る in both directions. The comparison uses two publishers; the material and its editorial review are by the same contributor.

**Validation:** `node tests/n4-park-unit.js` checks all six keys against cues in their Japanese texts, canonical deck membership, the separate 痩せる card, row identities, symmetric exclusions, kana playback, answer review and saved scores. The N4 browser audit covers menus and passages at five widths and reloads all six unit/mode scores. Confirm the full regression and browser reports on the PR commit before accepting this unit. Audio assertions check speech requests, not physical speaker output.

**Next:** N4 remains OPEN. Separate earlier verb rows 1–85 from the now mapped window; confirm existing N5 prerequisites rather than adding duplicates. The next curriculum priority is a directions/transport unit combining independently mapped N4 Kanji, Bushu and words from real notices. Add explicitly labelled component-based memory aids and check IDs against N5 and the retained 働 sample. Broader lexical inventories, unseen reading/listening and integrated assessment remain open.

## Stage 10A-72 — Mencari jalan dan naik kendaraan

**Learning path:** JLPT → N4 → Mencari jalan dan naik kendaraan. Learners compare departure and arrival times, follow directions past a bank and transfer around a railway closure. Three different listening tasks test a terminating train, a walking decision and a bus that passes the station without stopping. Four existing vocabulary IDs join eight new canonical Kanji IDs; the retained 働 sample stays intact. The eight cards contain 16 JP/kana/Indonesian examples and 22 word examples, not 22 new vocabulary targets. See the [source map](N4_TRANSIT_SOURCES.md).

**Review:** For the timetable there is only one ride after reaching the stop at 08:10 that arrives before 08:45: 08:15 → 08:40. A right-hand landmark is not a right turn; passing a stop does not establish whether a bus stops. Kana speech distinguishes the examples of homophones; the cards identify their radical index and mark memory stories as mnemonics. No stroke paths were invented.

**Acceptance:** The local full syntax/regression suite exercises the runtime manifest, SRS identities, old saved scores, six answer keys, a separate timetable calculation, hidden listening transcripts, kana replay and result review. The N4 Chromium audit checks the four unit menus and passages at five widths, both examples on each new kanji at phone/laptop widths, and all eight new SRS ratings after reload. Local Chromium was unavailable; the browser result must come from this commit's [PR checks](https://github.com/Xyron22/tenka-nihongo/pull/16/checks). Speech assertions cover the utterance only.

**Next:** N4 remains OPEN. Reconcile verb rows 1–85 and N5 prerequisites, then select a public-service unit from the gaps. Broader kanji/lexical coverage, unseen reading/listening, the integrated exam and final progress/device audits remain open.

[Stage 72 passed on `7b64378`](https://github.com/Xyron22/tenka-nihongo/actions/runs/52023696556): exact-head regression and Chromium audits passed; deployment skipped.

## Stage 10A-73 — Di loket pusat kegiatan warga

**What a learner can do:** Open JLPT → N4 → **Di loket pusat kegiatan warga**. Read three notices to find a place to leave a large bag, distinguish a booking request from confirmation, and identify a found umbrella. Listen to three different exchanges to decide what to do with a damaged box, correct a room number without changing the time, and tell who supplies which materials. Each exercise explains the decisive Japanese phrase after answering. The new deck uses eight new vocabulary IDs and four existing IDs (届ける, 予約, 連絡, 見つかる). Each new card has two original Japanese examples with kana and Indonesian. No learner has to rate a copy of a card they already know.

**Creation and source comparison:** Before selecting the unit, compare rows 1–85 of the publisher's verb index against the installed N5 and N4 standalone cards; match the reading and sense as well as the printed form. This index also contains nouns used with する. The [row map](n4-early-verbs.json) accounts for all 85: four N5 prerequisites, ten existing N4 words, eight words taught here, and 63 open rows grouped for further work. An example inside a Kanji card is not a standalone word card. [JLPT Sensei](https://jlptsensei.com/jlpt-n4-verbs-vocabulary-list/) and [JapaneseTest4You](https://japanesetest4you.com/jlpt-n4-vocabulary-list/) corroborate the eight headwords and readings; this does not establish an official JLPT list or the level of every open row.

**Editorial review:** Do not count 開く（あく）as 開く（ひらく）, or 帰る as 変える. Separate 椅子が壊れる from 椅子を壊す without implying the latter must be intentional. Preparation terms 準備 and 用意 overlap and cannot serve as one another's distractors. The booking question turns on receiving the reply, not sending the request. The corrected room is 305 at two o'clock; the third floor does not change the meeting time. Creation, review and validation were separate passes by one contributor, not independent human review.

**Acceptance and recovery:** `node tests/n4-counter-unit.js` verifies every row disposition, deck IDs, both examples on each new card, both directions of distractor exclusions, all six keys against the Japanese clues, hidden transcripts, kana replay and separate saved scores after reload. The unit test also seeds old progress to check it survives. The full regression and the five-width browser audit run with these exercises in the actual app manifest. Local Chromium is unavailable here; accept this checkpoint only on a successful [exact-head PR check](https://github.com/Xyron22/tenka-nihongo/pull/16/checks). The browser check observes speech requests, not audio from a physical device.

**Next:** N4 remains OPEN. Start with moving home and comparing everyday services from the 63 open rows, rechecking synonyms and nonmatching readings before writing cards. Continue Kanji/Bushu in parallel strands of the curriculum, in sequential batches. Unseen reading/listening, the integrated exam and the final returning-learner/device audit are still outstanding. No N3 or certification content was added.

[Stage 73 passed on `275fbdf`](https://github.com/Xyron22/tenka-nihongo/actions/runs/52121423922), including 639 vocabulary quiz sessions and the five-width browser audit. Deployment was skipped.

## Stage 10A-74 — Pindah rumah dan memilih layanan

**Path:** JLPT → N4 → Pindah rumah dan memilih layanan. Read three original notices to choose a room that meets two requirements, compare moving fees including a surcharge, and distinguish key collection from the first permitted move-in day. Three different spoken exchanges test a changed pickup time, a regular commute and the order for unloading items. Eight new words have sixteen JP/kana/Indonesian examples. Four familiar cards keep their existing progress IDs.

**Creation and review:** Start from the 63 unresolved rows in the [early verb snapshot](n4-early-verbs.json), check live standalone cards and select a real decision to practice. [JLPT Sensei](https://jlptsensei.com/jlpt-n4-verbs-vocabulary-list/) and [JapaneseTest4You](https://japanesetest4you.com/jlpt-n4-vocabulary-list/) corroborate the headwords/readings for all eight additions. The [vocabulary ledger](n4-kotoba-coverage.json) records their row numbers, stable IDs and 55 remaining rows. A Kanji example (通う or 運ぶ) does not replace a standalone vocabulary exercise; 変える and the N5 homophone 帰る are different words. Transitive 変える and intransitive 変わる are taught in context and excluded as competing translations. Two publishers were consulted; there was no independent human reviewer.

**Validation:** The unit test independently filters the room options using heating and a maximum 15-minute walk. It compares 4,000 + 1,000 yen with 4,500 yen for the stairs scenario. Each key is checked against its Japanese clues. The regression also checks hidden listening transcripts, kana replay, answer review, separate saved scores, eight new ratings, and retained N5/homophone and Kanji progress. The real browser audit covers the menu, passages, review and reload at 320, 390, 720, 1280 and 1440 px. Accept the unit only when the [PR checks](https://github.com/Xyron22/tenka-nihongo/pull/16/checks) pass on the published commit. Speech tests verify utterances, not sound from a physical phone.

**Next:** N4 stays OPEN. Use planning, opinions and checking arrangements at a school or work meeting to select another unit. Keep broader word/kanji inventories, unseen passages, the integrated exam and the final progress/device audit open.

[Stage 74 passed on `8ec2ca8`](https://github.com/Xyron22/tenka-nihongo/actions/runs/52193963406): 576 written/listening test sessions covered 207 vocabulary cards; the five-width Chromium audit and saved-progress checks passed. No production deployment.

## Stage 10A-75 — Rapat penyambutan mahasiswa baru

**Learning path:** JLPT → N4 → **Rapat penyambutan mahasiswa baru**. Use a committee's notes to find the only 30-minute slot shared by students, a lecturer and their room; distinguish a suggestion from a decision; select a speaker who meets two qualifications. Three separate dialogues cover an assignment corrected by the second speaker, the order of a lecture and conversation practice, and why one suggestion fits the purpose of a route guide. Learners can replay the spoken passages before answering and read the Japanese, kana, Indonesian and rationale afterward.

**Creation:** The [coverage ledger](n4-kotoba-coverage.json) selects 10 of the previous 55 open rows: 会議, 意見, 計画, 経験, 研究, 講義, 関係, 会話, 翻訳 and 発音. Cross-checked the headwords, readings and senses with [JLPT Sensei](https://jlptsensei.com/jlpt-n4-verbs-vocabulary-list/) and [JapaneseTest4You](https://japanesetest4you.com/jlpt-n4-vocabulary-list/), and checked the installed N4/N5 cards for prior objectives. These are nouns, several of which combine with する; the source index title is not a part-of-speech rule. Each new card has two original JP/kana/Indonesian examples. Four familiar cards (決まる, 決める, 相談, 予定) retain their progress identities.

**Editorial review:** A student who arrives at 13:00 cannot make the lecturer available before 13:20, and an empty room after 13:50 cannot be assumed. The speaker must meet both conditions personally. The English guide is already written; agreeing to print it is different from agreeing to translate the Indonesian one. Keep 計画 and 予定 out of each other's quiz choices because both can mean “rencana”. Distinguish 講義 from a general 授業, research from a one-off lookup, and a conversation from seeking advice. Separate creation, editorial review and validation passes by one contributor; the two publishers corroborate vocabulary, not independent human review.

**Validation and recovery:** `node tests/n4-meeting-unit.js` checks the source-row partition, both examples on every card, six answers grounded in the Japanese, the time intersection and the speaker qualifications. It tests hidden listening transcripts, kana playback, explanations, distinct reading/listening scores and preservation of earlier vocabulary, Kanji and unit scores after reload. The N4 Chromium audit exercises the new unit in the real menu and quizzes at 320, 390, 720, 1280 and 1440 px. No local Chromium executable was available; verify the [PR checks](https://github.com/Xyron22/tenka-nihongo/pull/16/checks) on the published commit before accepting the unit. Speech assertions verify utterances, not a physical device's volume or voice.

**Next:** N4 remains OPEN. The early reference window now has 45 unresolved rows. Next, map a Kanji/Bushu unit for reading school notices, reusing known characters and verifying components/readings before adding cards; then return to the remaining vocabulary situations. Broader lexical and kanji coverage, unseen passages, the integrated exam and final device/progress audits remain open.

[Stage 75 passed on `22fe412`](https://github.com/Xyron22/tenka-nihongo/actions/runs/52356196243): all 217 vocabulary cards exercised in 762 written/listening sessions, plus the five-width Chromium audit. Deployment skipped.

## Stage 10A-76 — Membaca pengumuman sekolah

**Learning path:** JLPT → N4 → **Membaca pengumuman sekolah**. Use ten new kanji and four familiar words to find an exam room, fill in the correct sheet and follow classroom instructions. The [character and source table](N4_SCHOOL_NOTICES.md) maps all ten IDs, selected readings, radical indices and stroke counts. Each card adds three word examples and two original Japanese/kana/Indonesian sentences. The four vocabulary ratings stay attached to their existing IDs; compounds on a kanji card are not new Kotoba objectives.

**Creation and editorial review:** The two publisher inventories agree on these ten characters. The dictionary comparison distinguishes the radical used for indexing from other visible components, including 口 versus 門 in 問. The memory stories are original mnemonics. Three written notices distinguish the room at the 120/121 boundary, the front/back of the same answer sheet versus a different question sheet, and redoing incorrect chapter 5 problems versus previewing chapter 6 words. The three spoken exchanges ask learners to wait for a fresh sheet, copy only the title on the right and ask about homework in the classroom after the lesson. Where the teacher is now is a different question. One contributor drafted, reviewed and validated the material in separate passes.

**Validation and recovery:** `node tests/n4-school-notices.js` solves both sides of the room boundary from the printed Japanese and rejects 141 as outside the supplied ranges. It checks every other key against its decisive phrases, the real 14-card deck, hidden listening text, kana replay, explained results and separate 67%/100% scores after reload. The prior meeting scores and existing vocabulary and kanji reviews survive. The full local syntax/regression suite passed (217 vocabulary cards in 807 lexical quiz sessions). Local Chromium was unavailable. The [PR checks](https://github.com/Xyron22/tenka-nihongo/pull/16/checks) must pass on this commit before accepting the unit: exercise the menus and passages at 320, 390, 720, 1280 and 1440 px, flip/rate all ten kanji, check phone/laptop card layout, reload old and new progress, and check the requested kana speech. This is not a physical-speaker test.

**Next:** N4 remains OPEN. The eight guided situations provide 24 readings and 24 distinct listening tasks. These practised texts do not replace unseen passages or an integrated exam. Return to the 45 remaining rows of the early vocabulary window: select useful requests and polite replies for receiving a visitor, checking the reading and any existing N5/N4 card before assigning an ID. Broader lexical/kanji coverage and final progress/device audits are still open; see the [roadmap](PROJECT_ROADMAP.md).

[Stage 76 passed on `07489f4`](https://github.com/Xyron22/tenka-nihongo/actions/runs/52463468073/job/162297725613): ten new kanji, all six school-notice decisions, separate retained scores and five Chromium widths. The tested tree matched the branch HEAD; deployment skipped.

## Stage 10A-77 — Menerima tamu di sekolah

**Learning path:** JLPT → N4 → **Menerima tamu di sekolah**. Distinguish an invitation from a request to refrain, identify the giver and recipient, and follow a change in reception duties. Eleven new vocabulary cards (`n4-v-218`–`n4-v-228`) have 22 original Japanese sentences with kana and Indonesian translations. 案内, 予約, 返事 and 伺う retain their previous IDs. Three written notices and three different spoken exchanges have separate scores and explanations.

**Sources and editorial review:** The [lexical ledger](n4-kotoba-coverage.json) maps all eleven remaining requests/replies rows in the [early reference window](n4-early-verbs.json). [JLPT Sensei](https://jlptsensei.com/jlpt-n4-verbs-vocabulary-list/) supplies row order. [JapaneseTest4You](https://japanesetest4you.com/jlpt-n4-vocabulary-list/) corroborates 挨拶, 謝る, 遠慮, ご覧になる, 拝見, 構う and 参る. For チェック, 下さる, 頂く and 致す, see each word’s Bunpro link in the ledger. The Agency for Cultural Affairs explains [whose action is respected](https://www.bunka.go.jp/seisaku/kokugo_nihongo/kokugo_shisaku/keigo/chapter2/detail.html) and [what 参る conveys to the listener](https://www.bunka.go.jp/seisaku/kokugo_nihongo/kokugo_shisaku/keigo/chapter6/detail.html); it is a usage reference, not a JLPT inventory. One contributor drafted the unit, reviewed it against the sources and then validated it. Existing N5 set phrases (ください and いただきます) were not recounted as new N4 verbs.

**Review decisions:** Ten o’clock belongs to the main-entrance interval; the west entrance is strictly earlier. Permission to photograph a work does not include moving its name tag. The two red books are gifts; the blue one is on loan. In the seating dialogue the receptionist uses 拝見 to request sight of the invitation and ご覧ください to invite the guest to look at the seating chart. The guest requests a spelling correction, not a new seat. In the drinks exchange the guest declines tea, accepts a little water and specifies that it should not be cold.

**Verification:** `node tests/n4-visitor-unit.js` reads the entrance cutoff from the Japanese notice, applies it to the question’s two arrival times, checks the other five decisions against Japanese cues and exercises the loaded unit, kana replay, hidden transcripts and review. After reload it checks that the visitor reading and listening scores (100% and 33% in the test) remain separate from the previous school scores, and that the new and old SRS records survive. The full local syntax and regression suite (`bash scripts/check-local.sh`) passed, including 831 written/listening quiz sessions covering all 228 N4 vocabulary cards. Verify the [PR checks](https://github.com/Xyron22/tenka-nihongo/pull/16/checks) for the published commit before accepting this unit. Chromium is unavailable locally; the CI browser gate checks five widths, including 320 and 1440 px. Speech tests observe the requested Japanese text rather than a physical speaker.

**Remaining:** N4 stays OPEN. Nine guided situations yield 27 readings and 27 distinct spoken passages; 34 of the initial 85 publisher rows still need dispositions. Next, author an unseen cross-topic diagnostic using fresh material. The wider vocabulary and kanji inventories, integrated exam and final returning-learner/device audits remain open. See [roadmap](PROJECT_ROADMAP.md) for the limits of the throughput estimate.

[Stage 77 passed on `7053721`](https://github.com/Xyron22/tenka-nihongo/actions/runs/52661507720/job/162970715099): 228 vocabulary cards in 831 lexical quiz sessions; the visitor tasks and scores, earlier kanji reviews and five Chromium widths passed. The tested tree matched the branch tree. Deployment skipped.

## Stage 10A-78 — Cek pemahaman lintas topik 1

**Learning path:** JLPT → N4 → **Cek pemahaman lintas topik 1**. Five new written passages and five different spoken tasks mix the earlier situations. Learners choose the latest bus that meets a deadline at the park gate, work out why a cooking class keeps leaves whole, distinguish documents needed after moving, and follow changed plans at a meeting. The [item and source map](N4_CROSS_TOPIC_CHECK.md) records the key evidence and a plausible error for every decision. This fixed form is new on first exposure and is separate from the future integrated exam.

**Progress and verification:** Reading and listening have separate first-completed scores, best scores and session counts. Abandoning a session does not set a first score; even a first score of zero survives a better retake. Each answer review provides the Japanese passage, kana, Indonesian translation, explanation and an earlier study unit. The [focused check](../tests/n4-cross-topic.js) tests distinctness from all 54 guided passages, solves the timetable and changed head count from the Japanese, and exercises the actual menu, grading, replay and stored progress. The full local syntax and regression suite passed, including the ten new decisions and 831 written/listening sessions for the 228 existing vocabulary cards. The local Chromium launcher had no browser binary. Verify the [PR checks](https://github.com/Xyron22/tenka-nihongo/pull/16/checks) on the published revision before accepting it. CI also checks these controls at five widths from phone to laptop.

**Remaining:** N4 stays OPEN. The original nine guided units and their 27 + 27 tasks remain separate; this adds a 5 + 5 diagnostic, not new vocabulary or kanji. Next, return to the 34 open early lexical rows: examine the 12 movement/activity rows, group words that genuinely belong together and retain existing IDs where the taught sense already matches. See the [roadmap](PROJECT_ROADMAP.md) for remaining assessment, wider coverage and device acceptance.

**CI confirmed for Stage 78:** [validate-build on e186d5d](https://github.com/Xyron22/tenka-nihongo/actions/runs/52757948785/job/163291072858) passed on the same tree as the branch. At five Chromium widths (320–1440 px), reading retained first/best 60%/100% across two fixture attempts, while listening retained 80%/80% from one attempt. The production job was skipped.

## Stage 10A-79 — Hanami dari sore hingga senja

**Learning path:** JLPT → N4 → **Hanami dari sore hingga senja**. Follow a festival from afternoon into the evening: read where visitors can lay a mat, choose when the gate lights can be photographed, and find the right bus queue. Three *different* spoken messages cover a picnic interrupted by rain, collecting a lost bag, and packing only the paper flowers that have dried. Kana, Indonesian translations and answer explanations are available; the spoken passage is hidden until review.

**Coverage and review:** Eleven new vocabulary cards (22 original JP/kana/Indonesian examples) plus the existing IDs for 集まる, 間に合う and 濡れる. The [ledger](n4-kotoba-coverage.json) maps 11 of 12 outstanding movement/activity rows to cards; the early window now has 23 of 85 rows still open. [JLPT Sensei](https://jlptsensei.com/jlpt-n4-verbs-vocabulary-list/) supplies row order. [JapaneseTest4You](https://japanesetest4you.com/jlpt-n4-vocabulary-list/) or Bunpro corroborates each target. For [放送](https://bunpro.jp/vocabs/%E6%94%BE%E9%80%81?deck_id=2118) the publishers use different levels (N4 and N3); for 日が暮れる the second source corroborates the dusk sense only. Row 82 急行 stays open: a rail service and hurrying to a destination require different examples. The N5 giving verb くれる and N4 暮れる retain separate IDs and cannot be paired as distractors. These are publisher comparisons, not official JLPT counts or an independent human review.

**Validation:** The [focused check](../tests/n4-hanami.js) derives the only feasible photo time from the Japanese notice (dusk 17:30, lights 17:40, gate closes 18:00 → choose 17:50), exercises all six decisions, and checks kana replay, translated feedback, saved ratings and earlier diagnostic scores. Loading the parent curriculum and comparing the new compiled data with only the eleven appended records removed gave an exact match. Local checks passed: syntax for 124 JavaScript files and the shell script, 29 regression commands, and 1,107 quiz sessions covering 239 N4 vocabulary cards. The [Chromium audit](../tests/n4-browser-smoke.cjs) exercises five phone-to-laptop widths (320, 390, 720, 1280 and 1440 px), separate reading/listening results and old progress. The local Chromium launcher lacks its browser executable; verify the [checks on the published revision](https://github.com/Xyron22/tenka-nihongo/pull/16/checks) before accepting this unit. Physical speaker output is still outside that check.

**Remaining:** N4 stays OPEN: 149 grammar lessons, 239 vocabulary cards, 19 kanji, ten guided units with 30 + 30 tasks, and the separate 5 + 5 diagnostic. Build the sports-day vocabulary unit next, then interleave additional kanji and fresh assessment material. N3 is deferred until N4 Learning Ready. See the [roadmap](PROJECT_ROADMAP.md) for the limited estimate and remaining device and exam work.

[Stage 79 CI on `bb28dc4`](https://github.com/Xyron22/tenka-nihongo/actions/runs/53067952654/job/164328433967) passed, including the hanami tasks on five browser widths and separate scores after reload. The tested tree matched the branch; production deployment was skipped.

## Stage 10A-80 — Membaca hasil lomba sekolah

**Learning path:** JLPT → N4 → **Membaca hasil lomba sekolah**. Three original readings ask learners to award a team flag, calculate when the last group starts and distinguish a sibling’s wish from an actual result. Three separate listening passages ask where Yuki will go instead of running, why the teacher praised Ken and what two scorekeepers actually disagreed about. Each task has four choices, authored kana, an Indonesian translation and an explanation; spoken text is hidden before review.

**Creation and source review:** Eight new cards have sixteen original Japanese/kana/Indonesian examples: 競争, 勝つ, 負ける, 増える, 褒める, 祈る, 怪我 and 喧嘩. 試合, 比べる and 放送 reuse existing IDs. The [ledger](n4-kotoba-coverage.json) connects all eight to [JLPT Sensei’s numbered entries](https://jlptsensei.com/jlpt-n4-verbs-vocabulary-list/) and verifies each against [JapaneseTest4You](https://japanesetest4you.com/jlpt-n4-vocabulary-list/) or Bunpro ([祈る](https://bunpro.jp/vocabs/%E7%A5%88%E3%82%8B?deck_id=45), [怪我](https://bunpro.jp/vocabs/%E6%80%AA%E6%88%91?deck_id=383), [喧嘩](https://bunpro.jp/vocabs/%E5%96%A7%E5%98%A9?deck_id=4144)). The review distinguishes 競争 from a scheduled 試合, に identifying the opponent in 白組に負けた, 十人増えた from 十人に増えた, and praise from victory. These are publisher comparisons, not official JLPT counts or independent human review.

**Validation:** The [focused test](../tests/n4-sports-day.js) reconstructs the results from the Japanese evidence: red loses to white, so red keeps 12 and white rises from 10 to 13; 12 runners in groups of four, five minutes apart from 10:00, put the last start at 10:10. It checks the other four answer keys against the passages, tests kana replay and translated review, and reloads saved scores alongside earlier hanami and diagnostic records. Comparing the compiled data with the parent, after removing just the eight appended cards, produced an exact match. Local validation passed syntax checks for 126 JavaScript files and the shell script, plus all 29 workflow regression commands. Written and listening quiz checks reached all 247 N4 cards in 1,083 sessions, including wrong answers, timeouts and correct answers. The [browser test](../tests/n4-browser-smoke.cjs) exercises the new unit at 320, 390, 720, 1280 and 1440 pixels. The local Chromium launcher has no browser executable; use [CI on the published revision](https://github.com/Xyron22/tenka-nihongo/pull/16/checks) for browser acceptance. Physical speaker output is untested.

**Remaining:** N4 stays OPEN. This branch contains 247 vocabulary cards, 149 grammar lessons, 19 standalone kanji and eleven guided units with 33 readings and 33 separate listening tasks; the separate five-plus-five diagnostic is unchanged. Fifteen of the first 85 publisher entries still need review. Next: compare kanji for reading an event programme, then return to the remaining lexical groups. The [roadmap](PROJECT_ROADMAP.md) separates this bounded estimate from wider kanji, vocabulary, integrated exam and N3 work.
