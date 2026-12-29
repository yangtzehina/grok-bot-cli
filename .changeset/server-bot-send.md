---
"grok-bot-cli": patch
---

Send to server-hosted bots. When the box gateway answers `409 This Bot runs on the server`, the message was not delivered, so `gbot send` sends it once through the backend `GrokBotService/SendGrokBotUserMessage` with the same clientNonce and the active Grok Bot account. Box-hosted bots keep the gateway path. (ScriptedAlchemy/grok-bot-cli#180)
