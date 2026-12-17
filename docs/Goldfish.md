# Tandem · Dorm 8/1 — Concept brief

The first test is whether two neighbours can open the same mission, speak in both languages and agree on a decision. Try one complete lesson and a later recall exercise before applying the pattern across the course. These are design proposals based on hypothesis.md, without implementation or classroom testing.

## 🔴 Blockers

### Make the first speaking turn unambiguous

*Hypothesis lines 8, 11, 13 and 16 · Comprehension, Zoom-out, Inventive catalyst*

Name the two practice languages in the course. Show the current practice language, who starts and what the listener must decide. Alternate the opening language by lesson. Pair complementary speakers when available. For every mission, give the listener a model and one observable success criterion so someone with limited fluency can still help.

**Prepare for absences.** With eight attendees, pair seats 1–2, 3–4, 5–6 and 7–8. Renumber seven attendees into two pairs and one trio. For the trio, rotate speaker, listener and coach every five minutes within each 15-minute language block. Each speaker tries again before rotating. Pairs can combine listening and coaching and swap halfway. Test that each task fits the shorter turn.

### Make the same mission available on both phones

*Hypothesis lines 8, 16 and 18 · Design, Codebase details, Implementation readiness, Structural, Inventive catalyst*

**Separate shared content from local choices.** Build GitHub Pages and the standalone HTML file from one curriculum. A stable fragment such as `#lesson=07` identifies the same mission and language order. Interface language, role, reading support and history remain independent. Display a lesson code and revision, provide a manual picker and flag unknown links. Use a spoken swap cue. No live synchronization is implied.

Bundle React, content and required assets inside the offline file. Test a direct link and refresh under a Pages project path. On each target phone, open the downloaded file from cold in airplane mode, verify zero network dependencies and compare mission codes. Leave a readable startup fallback outside React with version and launch mode.

## 🟡 Major improvements

- **Move from reading to speaking** (lines 13–18). Model a short exchange and offer optional pronunciation help. Give partners different constraints, such as a free evening and a closing time. Agree on a meeting time. The listener checks the agreed time, models one correction if needed and asks for a retry with prompts hidden. Allow help on demand.
- **Plan recall in advance** (lines 11–18). Reuse stable phrase and task IDs in later oral recall, quick practice and integrated lessons 6, 12, 18 and 24. Validate references, paired translations and timings for all 24 lessons. A fresh device should offer useful recall even after an absence. Local history can supplement this plan.
- **Keep progress optional** (lines 11 and 18). Check writes and indicate session-only use if saving fails. Explain that hosted and downloaded copies can have separate histories. Key saved records by stable IDs and version the format. Preserve unfamiliar newer records. Avoid collecting names, recordings or chat.

## Review coverage

All seven independent reviewers confirmed reading their assigned persona and hypothesis.

| Lens | Status |
| --- | --- |
| egm-design | completed |
| egm-codebase-details | completed |
| egm-zoom-out | completed |
| egm-comprehension | completed |
| egm-implementation-readiness | completed |
| egm-structural | completed |
| egm-inventive-catalyst | completed |

## Release decisions

The first half of the numbers belongs to English learners and the second to Russian learners. Consequently the software pairs 1 with 8, 2 with 7, 3 with 6, 4 with 5 in round one, then rotates across lines. With uneven language groups, participants may swap numbers and use the audio model. Trios rotate every five minutes.

Both deliveries have the same versioned content, lesson selector and stable lesson links. Each device sets its interface independently. Only the local browser stores completions, bookmarks and recall intervals. Marking a lesson complete schedules six prompts for the next local day. The next warm-ups also draw on earlier lessons without requiring a saved history.

The release includes beginner support, a retry without hints, a coaching cue, a self-check and a separate spoken recall mode. A real meeting with learners and tests on physical phones are still needed to evaluate speaking outcomes and device voices.
