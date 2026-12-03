[![make.fun](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/wasu-tenan/word-game/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/wasu-tenan/word-game/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

# Letterfall — Anagram Avalanche

A word game with a falling problem: letters rain down in 7 columns and stack
up. Spell words from the pile — click tiles or just type the letters — and
submit them before the pile crosses the red line and buries you.

**The twist:** a word you clear makes the pile above it crash down. Longer
words pay more, rare letters pay most, words chained within 8 seconds grow a
combo multiplier, emptying a whole column pays +50, and clearing 5+ tiles at
once triggers an **AVALANCHE +100**. Survive 2 minutes; the rain falls faster
every 25 seconds.

## Play

Serve `game/` with any static server and open `index.html` — no install, no
network, keyboard + mouse.

- Click tiles (or type letters) to build a word of 3+ letters, **Enter** to submit
- **Backspace** drops the last letter · **Esc** clears the tray · **P** pauses
- 1,555 words embedded in the game; nothing is fetched

## Files

- `game/index.html` — page shell, HUD, how-to-play and results screens
- `game/style.css` — all styling
- `game/src/words.js` — embedded word list, letter values, tile bag
- `game/src/game.js` — rules: falling tiles, scoring, combos, levels
- `game/src/render.js` — board, tray, HUD and screen rendering
- `game/src/main.js` — input wiring, sound, screenshot staging
- `main.ts` — entrypoint: publishes `game/` + `screenshots/` and writes `dossier.json`
- `vendor/makefun-game.ts` — make.fun dossier library (unchanged, from the kit)

## Entry

Built for the make.fun bounty
[Build a Word Game People Want to Play](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01).
MIT licensed.
