# Tandem 8/1 · A year of speaking practice

**Author**  EGM synthesis team  
**Date**  2026-12-17  
**Stage**  Brainstorm review of the annual course integration

## Overview

Eight dorm neighbours meet three times a week for 52 weeks. One needs help starting a conversation in English. Others want to progress from A2 Russian into B1 and B2 practice. The weekly theme connects pair work, a changed situation and an unscripted Sunday discussion. Each learner keeps a private record and chooses when to copy a group recap.

The main integration risk is visible when a meeting moves. A check on a date should mean someone recorded practice that day. A completed meeting should continue to count toward the course wherever it appears on the revised schedule.

## Analysis

All seven independent reviewers identified the double checkmark. The review found no blockers, five major issues and two smaller usability issues. References describe the implementation at review time.

| Priority | Finding and evidence | Recommended change and cost |
| --- | --- | --- |
| 🟡 Major | **One session appears on two dates.** The grid combines that date’s journal with completion anywhere in the year. The moved date can have a check above an empty journal. See `Calendar.jsx` lines 49–68 and `plan.js` lines 23–25. | Separate the two views. Read day checks only from `log[date]?.done`. Count distinct completed meeting IDs with `historyOf(log)`. Build a small date lookup for “Completed on …” in the meeting list. If repeated, show the latest completed date and retain every real day mark. |
| 🟡 Major | **A private retry enters the recap.** The prompt asks about a personal mistake and the copy action includes the whole note. See `Calendar.jsx` lines 17–28. | Extract a separate group outcome and preview exactly what will be copied. Include only meeting details and the group outcome in both clipboard and manual fallback. Keep old notes and retries private. This adds a field and migration tests. |
| 🟡 Major | **IDs and old data depend on today’s layout.** The journal looks up a meeting by array position. The reader requires a string `note`. See `plan.js` lines 13–17 and 26–31, and `Calendar.jsx` lines 11–17 and 65. | Keep numeric IDs 1–156, week and slot links, and review key meanings stable. Resolve records by ID. Map task codes to these IDs. Preserve date, `note`, `done` and `meeting`, adding optional fields. Verify both old and new records on reload. |
| 🟡 Major | **Save problems can look like a fresh start.** The reader silently filters records or returns defaults. The journal always describes autosave and sends the full log on each edit. See `plan.js` lines 26–32 and `Calendar.jsx` lines 14 and 25–28. | Distinguish empty, unreadable and partially recovered storage. Protect unreadable data from replacement. Display save failures locally and offer manual recovery. Check write behavior before deciding to batch edits. The persistence writer was outside this review. |
| 🟡 Major | **The closing day is ambiguous.** The concept specifies Sunday. Settings allow any three ordered days. See `year-hypothesis.md` line 4, `plan.js` lines 1–17 and `Calendar.jsx` lines 37–41. | Keep the unscripted format attached to slot three. Recommend Sunday for new plans, preserving existing custom schedules. Decide whether future edits must keep Sunday. This choice affects groups that meet on weekdays only. |
| 🟢 Nit | **An edit can disable export without explanation.** See `Calendar.jsx` lines 36–42. | Point to the invalid field or tell users to apply valid changes before exporting. |
| 🟢 Nit | **Export can fail silently.** See `Calendar.jsx` lines 6–9 and 41–42, and `plan.js` lines 44–50. | Check for 156 unique events and show local generation errors. Label Yakutsk time and explain that importing the file creates a snapshot. A browser can report download initiation only. |

The intended result is a static site where changing the plan leaves the diary intact and copying a recap requires no redaction. These two changes use the existing journal and schedule, with separate displays for attendance and course progress.

## Goals vs. Non-Goals

- **Speaking practice.** Alternate language order and share turns equally. Start with 90 seconds of unaided recall. The partner asks an unexpected question, offers one reformulation and hears a second attempt. Swap roles.
- **Weekly material.** Include eight bilingual items with example sentences and recall in both directions. Give each language two form choices and an oral transformation with a possible solution. Require the chosen form in the spoken decision.
- **Continuity.** Preserve previous lessons, links and review memory, plus a local-time calendar export. Keep the diary on the learner’s device and sharing manual.
- **Exclusions.** No diary uploads, automatic group publishing or certification claims. The export does not synchronize later edits.

## Alternatives Weighed

- Rebuilding diary dates from the current plan would rewrite attendance. Keep the schedule editable and derive progress from recorded practice.
- Reusing a single diary field would leave learners responsible for removing private text before each copy. A dedicated group outcome reduces that risk.
- A locked Sunday guarantees the intended cadence. A movable third meeting preserves flexibility. Reviewers disagreed on which should govern new edits. Neither requires a fourth event.

## Key Decisions & Staging for Next Steps

1. **Verify history first.** Complete one meeting, move it to an empty date and reload. Expect a single check on the original date, an unchecked new journal and one completed course meeting. Repeat practice on the new date and expect two real day checks with the total still at one.
2. **Verify privacy and compatibility.** Load an old note containing a distinctive phrase. Add a group outcome and private retry. Check the preview, clipboard, manual fallback and calendar file for accidental disclosure. Reopen an old lesson link and a saved review card. Simulate invalid or unavailable storage.
3. **Verify the course and export.** Inspect the first and last week, all three meeting types and the Sunday rule once chosen. Check 52 themes, 156 events, 416 weekly vocabulary slots and both recall directions. Confirm a 19:30 Yakutsk meeting exports at 10:30 UTC, including across a year boundary.

### Review coverage

Completed in fresh contexts with all assigned readings confirmed by each reviewer — `design_critic`, `codebase_details`, `zoom_out`, `comprehension`, `implementation_readiness`, `structural` and `inventive_catalyst`. Each read its persona, `year-hypothesis.md`, `src/plan.js` and `src/Calendar.jsx`. This was a source review. The checks above remain proposed acceptance tests. Curriculum content, legacy routing and persistence outside those files were not verified.
