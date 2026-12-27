---
"grok-bot-cli": minor
---

Add `gbot usage`, a read-only check of whether the active account can still send and when its usage resets. Skip a cached gateway descriptor that was saved for another signed-in account, which the app leaves behind after an account switch and which answered 401.
