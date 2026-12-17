# Graph Report - src  (2026-12-17)

## Corpus Check
- 16 files · ~75,086 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 125 nodes · 366 edges · 7 communities
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 12 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6d55ce2e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- main.jsx
- Calendar.jsx
- App
- reading.js
- Labs.jsx
- Year.jsx
- Art.jsx

## God Nodes (most connected - your core abstractions)
1. `App()` - 26 edges
2. `pad()` - 15 edges
3. `Lesson()` - 14 edges
4. `Session()` - 14 edges
5. `yakut()` - 12 edges
6. `Home()` - 11 edges
7. `CalendarPage()` - 11 edges
8. `phrases()` - 10 edges
9. `Year()` - 10 edges
10. `plus()` - 8 edges

## Surprising Connections (you probably didn't know these)
- `rate()` --calls--> `grade()`  [EXTRACTED]
  src/Labs.jsx → src/tools.js
- `App()` --indirect_call--> `readYear()`  [INFERRED]
  src/main.jsx → src/plan.js
- `Choice()` --calls--> `shuffled()`  [EXTRACTED]
  src/Labs.jsx → src/tools.js
- `App()` --calls--> `Grammar()`  [EXTRACTED]
  src/main.jsx → src/Labs.jsx
- `Deck()` --calls--> `yakut()`  [EXTRACTED]
  src/Labs.jsx → src/plan.js

## Import Cycles
- None detected.

## Communities (7 total, 0 thin omitted)

### Community 0 - "main.jsx"
Cohesion: 0.17
Nodes (20): Audio(), Home(), IconBtn(), Label(), Lesson(), Line(), pages, Practice() (+12 more)

### Community 1 - "Calendar.jsx"
Cohesion: 0.21
Nodes (20): CalendarPage(), download(), Settings(), calendarFile(), completedDates(), dateKey(), dayIndex(), dayNames (+12 more)

### Community 2 - "App"
Cohesion: 0.26
Nodes (9): App(), toggle(), update(), Review(), rate(), grade(), readProgress(), reviewQueue() (+1 more)

### Community 3 - "reading.js"
Cohesion: 0.16
Nodes (16): lessons, stages, complete(), field, phrases(), route, Gap(), Round() (+8 more)

### Community 4 - "Labs.jsx"
Cohesion: 0.20
Nodes (11): additional, allCards, Cards(), Choice(), Deck(), rate(), Grammar(), levels (+3 more)

### Community 5 - "Year.jsx"
Cohesion: 0.33
Nodes (12): Journal(), dateLabel(), historyOf(), groups(), Listening(), meetLink(), milestones, Schedule() (+4 more)

### Community 6 - "Art.jsx"
Cohesion: 0.27
Nodes (10): Face(), Friends(), icons, Mark(), pastel, Shoe(), Star(), Sticker() (+2 more)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `App()` connect `App` to `main.jsx`, `Calendar.jsx`, `Labs.jsx`, `Year.jsx`, `Art.jsx`?**
  _High betweenness centrality (0.095) - this node is a cross-community bridge._
- **Are the 9 inferred relationships involving `App()` (e.g. with `notify()` and `route()`) actually correct?**
  _`App()` has 9 INFERRED edges - model-reasoned connections that need verification._
- **Why does `Session()` connect `Year.jsx` to `main.jsx`, `Calendar.jsx`, `App`?**
  _High betweenness centrality (0.032) - this node is a cross-community bridge._
- **Why does `CalendarPage()` connect `Calendar.jsx` to `main.jsx`, `App`, `Year.jsx`?**
  _High betweenness centrality (0.032) - this node is a cross-community bridge._