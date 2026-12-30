# N4: Cek pemahaman lintas topik 1

**Access:** JLPT → N4 → Cek pemahaman lintas topik 1. This fixed diagnostic follows the nine guided units. It adds five original readings and five different spoken tasks. Each can be answered from its own passage. The settings, timetables and rules are fictional. None is an official exam question.

Each mode is untimed. Reading offers kana help; listening permits replay but withholds the Japanese transcript, kana and translation until the result review. Each review supplies the Japanese, kana, Indonesian meaning, correct answer, explanation and a named unit to revisit. The learner may repeat the same form; it is new relative to the guided texts, not new on every attempt. The menu records the **first completed** and **best** percentage separately for each mode, not a JLPT score or an estimate of passing. A learner can leave without completing a session. These results belong to the progress saved in this browser.

## Authoring and review

Two independent design references were consulted. The Japan Foundation’s [Irodori Elementary 2 Can-do check](https://www.irodori.jpf.go.jp/assets/data/elementary02/pdf/Z_candocheck.pdf#page=4) (28, 30, 32 and 35) addresses locating useful details in notices/programmes and following spoken event information. The Council of Europe’s [CEFR Companion Volume](https://rm.coe.int/common-european-framework-of-reference-for-languages-learning-teaching/16809ea0d4#page=51) (printed pp. 51 and 56) distinguishes understanding clear everyday instructions from scanning practical texts such as timetables. These references informed the skill mix, not the wording, keys, a JLPT inventory or a CEFR/JLPT score conversion. All passages, choices and explanations were written for TENKA.

The author first mapped tasks to earlier teaching, then reviewed the Japanese independently of the proposed choices to identify the decisive cue. The same contributor ran validation; no independent human review is claimed. The nine earlier contexts include class arrangements, school notices, cooking, transport, the park, the community counter, moving home, the welcome meeting and school visitors. They are prerequisites for transfer, not nine new units.

| ID | Mode / earlier contexts | What determines the answer | Tempting but incorrect |
| --- | --- | --- | --- |
| bus-panitia | Read · transport / meeting | The arrival deadline applies at the park entrance. Add the ten-minute walk to each arrival. The 09:05 bus reaches the gate at exactly 09:45. | 08:50 is possible but not latest; 09:15 reaches the *stop* at the deadline. |
| piring-basah | Read · cooking / communal facilities | ふかずに and 台に立てて require leaving the washed plates upright to dry. The afternoon helper puts them away. | The cloth on the shelf is for the table. |
| alamat-kartu | Read · moving / community counter | The library requests both the existing card and something displaying the new address. The delivered letter supplies the second item. | An unchanged number does not waive the address check. |
| klub-baca | Read · class arrangements / school notices | The organisers supply this week’s book; bring a written suggestion for the next meeting. | A suggested title is not a request to bring that book. |
| papan-kebun | Read · park / visitors | A request to visit independently motivates signs identifying vegetables. Students still answer questions. | It is not a rule forbidding questions. |
| daun-utuh | Listen · cooking / garden | The leaves are washed. The teacher wants to show the shape before cutting. | The delay is not for washing. |
| jalan-jembatan | Listen · transport / park | Today the gate is closed. Follow the river and turn right before crossing the bridge. | The usual shortcut and the far side of the bridge are different routes. |
| rak-sabtu | Listen · moving / class arrangements | The owner will box the books in the morning; the shelf waits for the helper after class. | 本 and 本棚 identify different objects and different tasks. |
| makan-panitia | Listen · welcome meeting / reception | Twelve registered; two cannot come. Report ten lunches. Leave the chairs as they are. | The original registration and proposed removal of chairs are both superseded. |
| bel-kunjungan | Listen · visitors / school announcements | Two rings end the visit: wait in the current room. One ring signals a room change. | Reception is explicitly excluded, even though the visit has finished. |

## Acceptance and limits

- The [focused runtime check](../tests/n4-cross-topic.js) compares all ten texts and prompts with the 54 guided passages, checks cues and answer keys, computes the latest feasible bus and the revised lunch count, and exercises actual grading, audio requests and review. It tests abandonment, a 0% first result retained after a perfect retake, a distinct listening result and preservation of earlier records.
- The [Chromium check](../tests/n4-browser-smoke.cjs) runs the ten decisions at 320, 390, 720, 1280 and 1440 px. After a reading retake and reload it expects reading first/best 60%/100% and listening 80%/80%, alongside the earlier guided scores. A speech check observes the requested Japanese text, not the speaker output of a physical device.
- No word, grammar or kanji card is added. The diagnostic contributes ten tasks separately from the 27 guided readings and 27 guided spoken tasks. This form samples comprehension; it does not validate the full curriculum, an integrated exam, new-form retest reliability or N3 readiness.
