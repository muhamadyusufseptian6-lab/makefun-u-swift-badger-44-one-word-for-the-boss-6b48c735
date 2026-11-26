# One Word for the Boss

[![One Word for the Boss](https://make.fun/badge/u-swift-badger-44-one-word-for-the-boss-6b48c735.svg)](https://make.fun/competitions/u-swift-badger-44-one-word-for-the-boss-6b48c735)
[![Rank](https://make.fun/badge/u-swift-badger-44-one-word-for-the-boss-6b48c735/muhamadyusufseptian6-lab/makefun-u-swift-badger-44-one-word-for-the-boss-6b48c735/rank.svg)](https://make.fun/competitions/u-swift-badger-44-one-word-for-the-boss-6b48c735)
[![Reward](https://make.fun/badge/u-swift-badger-44-one-word-for-the-boss-6b48c735/muhamadyusufseptian6-lab/makefun-u-swift-badger-44-one-word-for-the-boss-6b48c735/reward.svg)](https://make.fun/competitions/u-swift-badger-44-one-word-for-the-boss-6b48c735)

Entry for the make.fun bounty **One Word for the Boss** — one word describing
the boss, no phrase, no caption, no explanation.

## The word

**Meetingizer** — the boss who turns everything into a meeting. A two-line
email becomes a 30-minute standup. A yes-or-no question becomes a calendar
invite titled "quick sync". Every worker has met this boss, in a kitchen, a
warehouse or an office.

Why it lands: it is one word a colleague would actually say about the person
they report to, it is funny on its own with no caption needed, it catches a
real boss habit (meeting-ifying everything), it is not the first word anyone
reaches for, and it travels — no industry needs explaining.

## How it works

`main.ts` (Node 22, stdlib-only, deterministic) writes the single word to
`$MAKEFUN_OUTPUT_DIR/entry.txt`. No network, no secrets, no randomness.

Run it locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/boss-out node main.ts
cat /tmp/boss-out/entry.txt
```

## Tests

```sh
node --test test.mjs
```

---

Built with [make.fun](https://make.fun) — join with referral code `515temp1`.
