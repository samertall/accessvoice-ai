# AccessVoice AI

**One Call. Zero Barriers.**

Technical prototype of an accessible bilingual service-request experience, prepared for review and further development. This is not a functioning telephone agent yet. AI-assisted technical implementation; review, refine, and validate the entrant's original contribution before competition submission.

## Run locally
Serve this directory over HTTP, e.g. `python -m http.server 8000`, then open http://localhost:8000. No dependencies or keys are required for the browser prototype.

## Features
English and Arabic scripted conversation flow; explicit confirmation or cancellation; demo appointment, service and human-assistance requests; in-memory dashboard; optional browser speech recognition and synthesis with adjustable speed; text fallback. Speech support depends on browser and device. Do not enter real personal information. No real transactions, appointments, or human transfer occur.

## Verification
The application displays a seven-assertion workflow self-check covering appointment entry, detail collection, confirmation, cancellation, Arabic intent, human assistance, and confirmation without a pending request. Browser audio and accessibility need manual device testing.

## Remaining Twilio work
Configure a Twilio account and phone number. Implement a separately hosted persistent WebSocket service compatible with ConversationRelay, configure the inbound Voice webhook to return the appropriate TwiML, connect the conversation engine and secure any AI provider credentials on the server. Validate webhook signatures and access controls, test real calls and interruptions, and verify language/voice availability. Do not put secrets in the repository. See https://www.twilio.com/docs/voice/conversationrelay . The Vercel browser demo is not a substitute for the required live telephone integration.

## Scope
No backend persistence, LLM or live Twilio integration is currently present. Metrics shown in earlier concept artwork are illustrative, not measured results.
