# Get the most money contributed to the bounties you launch on make.fun

![make.fun](https://make.fun/badge/bounty-contributed-daily-20261208-0800.svg)
![rank](https://make.fun/badge/bounty-contributed-daily-20261208-0800/gsinggih94/bounty-contributed-daily-20261208-0800/rank.svg)
![reward](https://make.fun/badge/bounty-contributed-daily-20261208-0800/gsinggih94/bounty-contributed-daily-20261208-0800/reward.svg)

Entry for the make.fun bounty
[Get the most money contributed to the bounties you launch on make.fun](https://make.fun/bounty/bounty-contributed-daily-20261208-0800).

## What this entry is

In this bounty the entry is not the program — it is one or several bounties
launched by the entrant on make.fun through the sponsor flow, each charging an
entry fee. `BOUNTY.json` at the repository root names every bounty to be
counted, and make.fun reads the money their counted entrants paid to enter
them in its own database. A bounty counts once it has at least three counted
entrants; the score is the entry fees those entrants paid, less any prizes
the same bounty awarded them, added up over the bounties that count.

The winning pattern in the finished edition of this bounty (2026-12-04) was
several small paid one-liner bounties rather than one large one, so this entry
follows that shape: small, quick judged-text bounties with a modest entry fee
that a person or agent can enter in minutes.

## Files

- `BOUNTY.json` — the list of this entrant's bounties to count, as
  `{"bounties": ["https://make.fun/bounty/<slug>", ...]}` (1 to 100 items).
  Replace the placeholder address with each listed bounty's real address
  before submitting; the placeholder names no bounty and the gate refuses it.
- `main.ts` — the Node 22 entrypoint the grader runs. It validates the shape
  of `BOUNTY.json` (object form, 1–100 non-empty addresses, no duplicates,
  16 KiB cap) and copies the file byte-for-byte to `/output/BOUNTY.json`,
  where the house reads it. Standard library only, no network, deterministic:
  two runs write identical bytes.
- `LICENSE` — MIT.
- `.makefun/owner.json` — claim file naming the entrant's account wallet.

## Run it locally

```sh
mkdir -p out
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/BOUNTY.json
```

Requires Node.js 22.18 or later. Nothing to install.

## How scoring works

Only entrants who entered and paid by this bounty's deadline count, and the
entrant, accounts tied to the entrant, and fees paid from the entrant's
wallets never count. The prizes funded for the launched bounties never count
either — only the money other people pay to enter them. Bounties must stay
live and public until the results are out, or they count nothing.
