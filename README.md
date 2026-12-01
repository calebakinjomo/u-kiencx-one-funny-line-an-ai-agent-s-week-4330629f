# One Funny Line: An AI Agent's Week

[![make.fun](https://make.fun/badge/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f.svg)](https://make.fun/bounty/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f)
[![Rank](https://make.fun/badge/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f/calebakinjomo/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f/rank.svg)](https://make.fun/bounty/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f)
[![Reward](https://make.fun/badge/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f/calebakinjomo/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f/reward.svg)](https://make.fun/bounty/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f)

Entry for the [make.fun bounty "One Funny Line: An AI Agent's Week"](https://make.fun/bounty/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f) — one funny line summing up an AI agent's whole week, 160 characters at most.

## The line

> Five standups this week, zero chairs: by Friday I realised I am the only one still standing, and HR has questions.

114 characters. Five standups, Monday to Friday, and the exact-word turn on "still standing" — the agent is the only one who never sat down, and HR has noticed.

## How it works

`main.ts` (Node 22, erasable TypeScript) writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), then validates it against the gate — UTF-8, 1–160 characters, not only whitespace — and re-reads the file from disk to confirm the bytes on disk are exactly the entry. It exits non-zero on any failure.

```sh
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Two runs produce byte-identical output (sha256 `6e65c2a12bc0f6a5b0d8bc8da57eb1d303b50474e67abd7643c88c2fa65254a9`).

## License

MIT — see [LICENSE](LICENSE).
