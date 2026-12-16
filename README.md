# Wealth Playbook Toolkit

Small Python utilities for The Wealth Playbook content workflow.

## Source included here

- `dedupe.py` — compares a candidate topic against `topics_used.txt`.
- `captions.py` — creates estimated word-timed ASS captions from a script and supplied duration/audio.
- `topics_used.txt` — the local topic history used by the dedupe tool.
- `tokengate/` — a nested TokenGate prototype (the standalone repository is the canonical home for ongoing API work).
- `apex/` — two TypeScript experiments; these are not a complete APEX Command Center application.

## External app demos

The links below are externally hosted demos, not application source code stored in this repository. They may have different capabilities and limitations from production software. No production integrations, authentication, payment processing, or service-level guarantees are implied.

| Demo | Concept |
|---|---|
| Receipt & Warranty Vault | Track purchases and warranty dates |
| Encrypted Clipboard Vault | Save text snippets in a vault |
| Subscription Auditor | Track subscriptions and renewals |
| Visual Workflow Builder | Text pipelines |
| Workspace Session Manager | Save grouped workspace links |
| Spaced Repetition Flashcards | Flashcard review |
| Minimalist Habit Ledger | Weekly habit tracking |
| Smart File Sorter | File renaming and sorting |
| Markdown Journal | Markdown journaling |
| Media Timestamp Note-Taker | Timestamped media notes |
| TokenGate | LLM routing / guardrail prototype |
| Particle Manipulation Studio | Particle simulation |
| APEX STACK Command Center | Developer-tool concept |

See the [demos directory](demos/) for lightweight SVG previews. Those previews are not runnable applications.

## Requirements

Python 3.10+ for the included utilities. The caption generator can use `ffprobe` when an audio file is supplied.

## Run

```bash
python3 dedupe.py "candidate topic"
python3 captions.py script.txt --duration 26.4 -o captions.ass
```

Review generated captions against the actual audio; timing is estimated, not forced-aligned.

MIT License. See [LICENSE](LICENSE).
