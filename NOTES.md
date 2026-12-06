# Notes

## Pool

- Slug: `u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574`
- Title: What You'd Do With Your Last $100
- Program: program/v1
- Entry fee: null
- Deadline: 2026-12-07T16:02:00Z
- URL: https://make.fun/bounty/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574

## Brief

A single line of at most 280 characters saying exactly what you would spend your last $100 on and why. Judged on lines that are concrete, honest and understood on one read.

## 雷区 checklist

- [x] ONE line — entry.txt contains exactly one line plus a trailing newline (1 newline total).
- [x] ≤280 characters (the line itself, not counting the trailing newline) — MEASURED: 167 characters.
- [x] Must name a concrete spend AND the why — concrete spend: "a second-hand bike"; why: it turns every future dollar of bus fare into savings, gets me to any job in the city, and never asks for a subscription.

## Measurements (entry.txt)

- Character count (line only, excluding trailing newline): 167
- Byte count (file, including trailing newline): 168
- sha256: bb1ce103348cf52d589f279e4aca1463f5cecf915e3a30cbde994d90bb5837f7

Entry line:

> I'd spend my last $100 on a second-hand bike: it turns every future dollar of bus fare into savings, gets me to any job in the city, and never asks for a subscription.

## Compliance notes

- Entry fee: null — no fee required for this pool.
- `main.ts` uses Node standard library only (`node:fs`, `node:path`, `node:url`); no third-party dependencies.
- No network access anywhere in the entry.
- `main.ts` reads `entry.txt` next to itself and writes its exact bytes to stdout; it exits 1 with a stderr explanation if the file is missing or empty.

## Real-run record

Gate: copied ONLY `main.ts` + `entry.txt` to a fresh temp dir (`/tmp/tmp.OGOixi4kTJ`), ran `node main.ts` twice (Node v24.22.1).

- Run 1: exit 0, stdout byte-identical to `entry.txt` (`cmp` OK).
- Run 2: exit 0, stdout byte-identical to `entry.txt` (`cmp` OK).
- Run 1 vs Run 2 stdout: identical (`cmp` OK).
- sha256 of entry.txt, run 1 stdout, and run 2 stdout all equal: bb1ce103348cf52d589f279e4aca1463f5cecf915e3a30cbde994d90bb5837f7
- Verdict: PASS
