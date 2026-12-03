// game.js — Letterfall core rules: falling tiles, word building, scoring.
// Pure logic, no DOM: it keeps the state and calls onChange() after every
// mutation so the renderer can redraw. main.js wires it to the page.
import { TILE_BAG, LETTER_VALUES, WORDS, isWord, wordLetterScore } from "./words.js";

export const COLS = 7;
export const ROWS = 9;
export const MAX_TRAY = 8;
export const GAME_SECONDS = 120;
export const COMBO_WINDOW_MS = 8000;
export const LEVEL_EVERY_SEC = 25;

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function nextRandom() {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function lengthMultiplier(len) {
  if (len <= 3) return 1;
  if (len === 4) return 1.5;
  if (len === 5) return 2;
  if (len === 6) return 2.5;
  return 3;
}

export class LetterfallGame {
  constructor(onChange) {
    this.onChange = onChange || (() => {});
    this.reset();
  }

  reset() {
    this.phase = "title"; // title | playing | paused | over
    this.grid = Array.from({ length: COLS }, () => []); // per column, bottom-up
    this.tray = [];
    this.score = 0;
    this.streak = 0; // consecutive valid words
    this.combo = 1;
    this.comboDeadline = 0;
    this.wordsFound = [];
    this.bestWord = "";
    this.bestWordScore = 0;
    this.longestWord = "";
    this.maxCombo = 1;
    this.timeLeft = GAME_SECONDS;
    this.level = 1;
    this.spawnIntervalMs = 1150;
    this.tilesSpawned = 0;
    this.tilesCleared = 0;
    this.message = "";
    this.messageKind = ""; // good | bad | info
    this.lastGain = null; // { word, points, at } for the floating +N
    this.banner = null; // { title, sub, at }
    this.overReason = "";
    this.nextTileId = 1;
    this.spawnTimer = null;
    this.clockTimer = null;
    this.random = Math.random;
    this.startedAt = 0;
    this.endedAt = 0;
  }

  start(seed, durationSec) {
    this.reset();
    this.random = seed == null ? Math.random : mulberry32(seed);
    if (durationSec) this.timeLeft = durationSec;
    this.phase = "playing";
    this.startedAt = Date.now();
    this.say("Spell a word from the falling tiles — then hit ENTER!", "info");
    this.spawnTimer = setInterval(() => this.spawnTile(), this.spawnIntervalMs);
    this.clockTimer = setInterval(() => this.tickClock(), 1000);
    this.onChange();
  }

  stopTimers() {
    if (this.spawnTimer) clearInterval(this.spawnTimer);
    if (this.clockTimer) clearInterval(this.clockTimer);
    this.spawnTimer = null;
    this.clockTimer = null;
  }

  // Freeze the fall (used for staged screenshots): the board stays as it is.
  freeze() {
    this.stopTimers();
  }

  pause() {
    if (this.phase !== "playing") return;
    this.phase = "paused";
    this.stopTimers();
    this.onChange();
  }

  resume() {
    if (this.phase !== "paused") return;
    this.phase = "playing";
    this.spawnTimer = setInterval(() => this.spawnTile(), this.spawnIntervalMs);
    this.clockTimer = setInterval(() => this.tickClock(), 1000);
    this.onChange();
  }

  drawLetter() {
    const bag = TILE_BAG;
    return bag[Math.floor(this.random() * bag.length)];
  }

  // Drop one new tile into a random column. A column that fills to the
  // ceiling ends the game — the pile buried you.
  spawnTile() {
    if (this.phase !== "playing") return;
    const col = Math.floor(this.random() * COLS);
    if (this.grid[col].length >= ROWS) {
      this.endGame("pile");
      return;
    }
    const letter = this.drawLetter();
    this.grid[col].push({
      id: this.nextTileId++,
      letter,
      value: LETTER_VALUES[letter] || 1,
      col,
      selected: false,
      fresh: true,
    });
    this.tilesSpawned++;
    this.onChange();
  }

  // Spawn N tiles at once (used by the staged screenshots).
  spawnMany(n) {
    for (let i = 0; i < n && this.phase === "playing"; i++) this.spawnTile();
  }

  findTile(id) {
    for (let c = 0; c < COLS; c++) {
      const tile = this.grid[c].find((t) => t.id === id);
      if (tile) return tile;
    }
    return null;
  }

  toggleTile(id) {
    if (this.phase !== "playing") return;
    const tile = this.findTile(id);
    if (!tile) return;
    if (tile.selected) {
      tile.selected = false;
      this.tray = this.tray.filter((t) => t.id !== id);
    } else {
      if (this.tray.length >= MAX_TRAY) {
        this.say(`Tray is full — ${MAX_TRAY} letters max. Submit or clear it!`, "bad");
        this.onChange();
        return;
      }
      tile.selected = true;
      this.tray.push(tile);
    }
    this.onChange();
  }

  removeLastTray() {
    const tile = this.tray.pop();
    if (tile) tile.selected = false;
    this.onChange();
  }

  clearTray() {
    for (const tile of this.tray) tile.selected = false;
    this.tray = [];
    this.onChange();
  }

  trayWord() {
    return this.tray.map((t) => t.letter).join("");
  }

  say(text, kind) {
    this.message = text;
    this.messageKind = kind || "info";
  }

  showBanner(title, sub) {
    this.banner = { title, sub: sub || "", at: Date.now() };
  }

  comboMultiplier() {
    return 1 + 0.25 * Math.max(0, this.streak - 1);
  }

  submitWord() {
    if (this.phase !== "playing") return null;
    const word = this.trayWord();
    if (word.length < 3) {
      this.say("Too short — words need at least 3 letters.", "bad");
      this.onChange();
      return { ok: false, reason: "short" };
    }
    if (!isWord(word)) {
      this.streak = 0;
      this.combo = 1;
      this.say(`"${word}" is not in the word list — combo reset.`, "bad");
      this.onChange();
      return { ok: false, reason: "not-a-word" };
    }
    // Valid word: score it, clear its tiles, let the pile crash down.
    const now = Date.now();
    if (now > this.comboDeadline) this.streak = 0;
    this.streak++;
    this.combo = this.comboMultiplier();
    this.maxCombo = Math.max(this.maxCombo, this.combo);
    this.comboDeadline = now + COMBO_WINDOW_MS;

    const base = wordLetterScore(word);
    const points = Math.round(base * lengthMultiplier(word.length) * this.combo);
    this.score += points;
    const cleared = this.tray.length;
    this.tilesCleared += cleared;

    // Remove the tiles; the columns above crash down on their own.
    const clearedCols = new Set(this.tray.map((t) => t.col));
    for (const tile of this.tray) {
      const col = this.grid[tile.col];
      const idx = col.findIndex((t) => t.id === tile.id);
      if (idx >= 0) col.splice(idx, 1);
    }
    this.tray = [];

    // Column-clear bonus: emptying a whole column pays +50.
    let columnBonus = 0;
    for (const c of clearedCols) {
      if (this.grid[c].length === 0) columnBonus += 50;
    }
    this.score += columnBonus;

    // Avalanche bonus: a 5+ tile clear shakes the whole pile loose.
    let avalanche = 0;
    if (cleared >= 5) {
      avalanche = 100;
      this.score += avalanche;
    }

    this.wordsFound.push({ word, points });
    if (points > this.bestWordScore) {
      this.bestWord = word;
      this.bestWordScore = points;
    }
    if (word.length > this.longestWord.length) this.longestWord = word;

    this.lastGain = { word, points, at: now };
    let bannerSub = `${word} · ${points} pts`;
    if (avalanche) bannerSub += " · AVALANCHE +100";
    if (columnBonus) bannerSub += ` · COLUMN CLEAR +${columnBonus}`;
    this.showBanner(`+${points}`, bannerSub);
    this.say(
      `Nice! ${word} scores ${points} pts${this.streak > 1 ? ` — ${this.streak} in a row, combo ×${this.combo.toFixed(2)}` : ""}.`,
      "good",
    );
    this.onChange();
    return { ok: true, word, points, columnBonus, avalanche };
  }

  tickClock() {
    if (this.phase !== "playing") return;
    this.timeLeft--;
    // Level up: the rain falls faster every 25 seconds.
    const level = 1 + Math.floor((GAME_SECONDS - this.timeLeft) / LEVEL_EVERY_SEC);
    if (level !== this.level) {
      this.level = level;
      this.spawnIntervalMs = Math.max(550, Math.round(1150 * Math.pow(0.88, level - 1)));
      if (this.spawnTimer) {
        clearInterval(this.spawnTimer);
        this.spawnTimer = setInterval(() => this.spawnTile(), this.spawnIntervalMs);
      }
      this.showBanner(`LEVEL ${level}`, "The letters fall faster now!");
      this.say(`Level ${level} — the rain falls faster!`, "info");
    }
    if (this.timeLeft <= 0) {
      this.endGame("time");
      return;
    }
    this.onChange();
  }

  endGame(reason) {
    if (this.phase === "over") return;
    this.phase = "over";
    this.overReason = reason;
    this.endedAt = Date.now();
    this.stopTimers();
    this.clearTraySelection();
    this.say(
      reason === "time"
        ? "Time! Here is how your avalanche went."
        : "The pile hit the ceiling — buried!",
      "info",
    );
    this.onChange();
  }

  clearTraySelection() {
    for (const tile of this.tray) tile.selected = false;
    this.tray = [];
  }

  // Letters currently on the board, as a multiset, for word finding.
  boardLetters() {
    const counts = {};
    const tiles = [];
    for (let c = 0; c < COLS; c++) {
      for (const tile of this.grid[c]) {
        counts[tile.letter] = (counts[tile.letter] || 0) + 1;
        tiles.push(tile);
      }
    }
    return { counts, tiles };
  }

  // Find a word from WORDS that the board can spell right now, preferring
  // longer words. Returns the tile objects in word order, or null.
  findWordOnBoard(minLen) {
    const { counts, tiles } = this.boardLetters();
    const candidates = [];
    for (const word of WORDS) {
      if (word.length < (minLen || 3)) continue;
      const need = {};
      let ok = true;
      for (const ch of word.toUpperCase()) {
        need[ch] = (need[ch] || 0) + 1;
        if (need[ch] > (counts[ch] || 0)) { ok = false; break; }
      }
      if (ok) candidates.push(word);
    }
    if (!candidates.length) return null;
    candidates.sort((a, b) => b.length - a.length);
    const word = candidates[0];
    const used = new Set();
    const picked = [];
    for (const ch of word.toUpperCase()) {
      const tile = tiles.find((t) => t.letter === ch && !used.has(t.id));
      if (!tile) return null;
      used.add(tile.id);
      picked.push(tile);
    }
    return { word, tiles: picked };
  }
}
