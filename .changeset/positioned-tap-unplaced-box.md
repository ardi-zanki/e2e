---
'e2e': patch
'@e2e-dev/core': patch
---

Fix `tap({ position })` and `click({ position })` landing on the wrong control when the iOS window origin is unknown.

They now fail with `UNSUPPORTED_CAPABILITY` and send nothing. `screen.tapAt()` still taps the screen point you give it.
