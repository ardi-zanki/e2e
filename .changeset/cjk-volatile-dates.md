---
'@e2e-dev/core': patch
---

A recorded step that showed a CJK date or clock time (`2026年11月15日`, `11月15日`, `12時30分`, `12时30分`, `12点30分`) now replays the next day, including a date whose year changed. The value was read as fixed text and kept as an end anchor, while English dates and `17:42` were already skipped.

Recordings made before this change still carry a stale CJK date anchor and keep failing under `--strict-cache` until re-recorded. A non-alert date is dropped only when the delta holds a stable anchor of its own; with nothing else to check, it stays and the step hands off to the model.
