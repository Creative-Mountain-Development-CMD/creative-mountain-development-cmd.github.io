---
title: What Rubtan keeps
updated: 2026-12-28
---

Rubtan is still a prototype in testing and isn't open to the public. This page describes how the prototype handles call data today. Before a public release, the app will have its own, more detailed privacy policy.

## Call data

- **Callers are told first.** Nong Rub's first sentence says she's an automated assistant answering for the owner of the number, and that the call is transcribed for screening.
- **No recordings.** Call audio is streamed to speech recognition while the call is live. It isn't saved as an audio file.
- **The transcript** goes to an AI model to decide what to say and to score the scam risk.
- **Nong Rub knows nothing personal about the owner:** no name, address or account numbers, only where riders should leave parcels.
- **The call log** keeps each call's transcript and verdict for the owner for 30 days, then deletes it automatically. The log isn't sent back to the AI.
- **Who can see it:** only someone with the owner's access key.

## Services the prototype uses

- Twilio: phone numbers and call audio
- Microsoft Azure Speech: Thai speech-to-text and voice
- Anthropic Claude: replies and verdicts
- Render and Neon in Singapore: the server and the call log

All of them are outside Thailand.

## Contact

[creativemountaindevelopment@gmail.com](mailto:creativemountaindevelopment@gmail.com)
