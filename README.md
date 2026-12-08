# One Sentence That Fixes Coding Agents

![make.fun bounty](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b.svg)
![rank](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/hadiba924-prog/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/rank.svg)
![reward](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/hadiba924-prog/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/reward.svg)

Bounty: https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b

## The sentence

> If a function name comes from memory instead of this codebase, open the installed package and read its real signature before you call it.

## Why this closes the loop

The most common silent failure of a coding agent is calling a function that
does not exist — or exists with a different signature — because the name came
from the model's memory of the library, not from the project in front of it.
The bug only surfaces later, as a runtime error or a wrong result, long after
the agent has moved on.

This sentence closes that loop at the exact moment it matters:

- **It names the trigger:** a function name that comes from memory instead of
  this codebase. The agent can tell the difference in its own turn.
- **It names the check:** open the installed package and read its real
  signature — the source that is actually installed, not the docs the model
  remembers.
- **It names the timing:** before you call it. The check happens before the
  bad call exists, so there is nothing to debug afterward.

## What it prevents

A typical failure: the agent writes `client.fetchAll({ limit: 10 })` because
that call exists in the library's version 2 docs it remembers — but the
installed version 3 renamed it to `client.list({ pageSize: 10 })`. The code
type-checks in the agent's head, passes a skimmed review, and crashes at
runtime. With this sentence in the system prompt, the agent opens
`node_modules/<package>` first, reads the real `list` signature, and never
writes `fetchAll` at all.

Paste it verbatim into a system prompt or `CLAUDE.md`. No decoding needed:
one condition, one action, one deadline.

## How to run

```sh
node main.ts
```

This writes the sentence to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(default `/output`), with no trailing newline.

## License

MIT — see [LICENSE](LICENSE).
