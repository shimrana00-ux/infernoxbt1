# The Wealth Playbook Toolkit

Automation tools behind The Wealth Playbook YouTube channel, by Shimran Alam.

## Creator tools

- **dedupe.py** — checks a new video topic against the existing topic history.
- **captions.py** — turns scripts and voiceovers into word-timed captions for vertical Shorts.
- **topics_used.txt** — the running list of covered topics.

Built with Python 3. No frameworks or paid APIs.

## Browser apps catalog

The original app list used Gemini share links. Those links are being retired in favor of independent browser-native builds. A project is only marked **browser build in review** when its source and hosting workflow have actually been added to its repository. Draft builds are not yet public live websites.

| App | Current status | Source / review |
|---|---|---|
| Receipt & Warranty Vault | Not yet migrated | Standalone build pending |
| Encrypted Clipboard Vault | Not yet migrated | Standalone build pending |
| Subscription Auditor | Browser build in review | [Draft PR #2](https://github.com/shimrana00-ux/subscription-auditor/pull/2) |
| Visual Workflow Builder | Not yet migrated | Standalone build pending |
| Workspace Session Manager | Not yet migrated | Standalone build pending |
| Spaced Repetition Flashcards | Not yet migrated | Standalone build pending |
| Minimalist Habit Ledger | Not yet migrated | Standalone build pending |
| Smart File Sorter | Not yet migrated | Standalone build pending |
| Markdown Journal | Not yet migrated | Standalone build pending |
| Media Timestamp Note-Taker | Not yet migrated | Standalone build pending |
| TokenGate | Browser simulator in review; backend remains a local prototype | [Draft PR #2](https://github.com/shimrana00-ux/tokengate/pull/2) |
| Particle Manipulation Studio | Experiment source in review | [Graphics & Physics Lab PR #2](https://github.com/shimrana00-ux/graphics-physics-lab/pull/2) |
| APEX STACK Command Center | Not yet migrated | Standalone build pending |

## Other standalone browser projects

- [APEX STACK](https://github.com/shimrana00-ux/apex-stack) — existing tower-stacking game; browser-hosting polish in [draft PR #2](https://github.com/shimrana00-ux/apex-stack/pull/2).
- [Graphics & Physics Lab](https://github.com/shimrana00-ux/graphics-physics-lab) — interactive visual experiments; [draft PR #2](https://github.com/shimrana00-ux/graphics-physics-lab/pull/2).
- [Independent 2048 game collection](https://github.com/shimrana00-ux/games-2048-collection) — arcade hub work in [draft PR #2](https://github.com/shimrana00-ux/games-2048-collection/pull/2).

## Important

Draft pull requests are not merged or deployed. No app should be described as publicly live until its deployment has been verified. The aim is to make every project open directly in a normal browser, without requiring Google Canvas.
