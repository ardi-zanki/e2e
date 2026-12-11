---
"e2e": patch
"@e2e-dev/core": patch
---

Fix a replay pressing the same-named control in another row when the control leads its row or every row shares the same glyph key.

A recorded place now applies only within one container. Across rows or cards the step hands off, or fails with `REPLAY_STALE` under `--strict-cache`, and recordings already stored with such a place hand off too.
