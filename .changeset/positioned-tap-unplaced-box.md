---
'e2e': patch
'@e2e-dev/core': patch
'@e2e-dev/mobile': patch
---

Fix `tap({ position })` and `click({ position })` landing on the wrong control when the iOS window origin is unknown.

They now fail with `ACTION_FAILED` and send nothing. `screen.tapAt()` still taps the screen point you give it.
