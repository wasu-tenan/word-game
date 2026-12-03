// main.js — Letterfall's wiring: keyboard + mouse input, screens, sound,
// and the ?shot= staging used to photograph real game states.
import { LetterfallGame, GAME_SECONDS } from "./game.js";
import { buildBoard, renderAll } from "./render.js";
import { isWord } from "./words.js";

const $ = (id) => document.getElementById(id);

const ui = {
  board: $("board"),
  tray: $("tray"),
  trayWord: $("tray-word"),
  message: $("message"),
  floatPoints: $("float-points"),
  banner: $("banner"),
  bannerTitle: $("banner-title"),
  bannerSub: $("banner-sub"),
  score: $("score"),
  timer: $("timer"),
  combo: $("combo"),
  comboSub: $("combo-sub"),
  best: $("best"),
  level: $("level"),
  wordsCount: $("words-count"),
  found: $("found-list"),
  submitBtn: $("submit-btn"),
  clearBtn: $("clear-btn"),
  pauseBtn: $("pause-btn"),
  soundBtn: $("sound-btn"),
  helpBtn: $("help-btn"),
  startBtn: $("start-btn"),
  againBtn: $("again-btn"),
  resumeBtn: $("resume-btn"),
  quitBtn: $("quit-btn"),
  screenStart: $("screen-start"),
  screenPause: $("screen-pause"),
  screenOver: $("screen-over"),
  finalScore: $("final-score"),
  finalReason: $("final-reason"),
  finalWords: $("final-words"),
  finalBest: $("final-best"),
  finalLongest: $("final-longest"),
  finalCombo: $("final-combo"),
  finalList: $("final-list"),
  onTileClick: (id) => { game.toggleTile(id); blip("pick"); },
  onTrayClick: (id) => { game.toggleTile(id); },
};

// Tiny WebAudio blips — no sound files, everything synthesized in-page.
let audioCtx = null;
let soundOn = true;
function blip(kind) {
  if (!soundOn) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") void audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const freq = kind === "good" ? 660 : kind === "bad" ? 160 : kind === "level" ? 520 : 440;
    osc.frequency.value = freq;
    osc.type = kind === "bad" ? "sawtooth" : "sine";
    gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.12);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.13);
  } catch (_err) {
    // Sound is garnish: a missing AudioContext must never break the game.
  }
}

const game = new LetterfallGame(() => renderAll(game, ui));

function startGame(seed, durationSec) {
  game.start(seed, durationSec);
  blip("level");
}

ui.startBtn.addEventListener("click", () => startGame());
ui.againBtn.addEventListener("click", () => startGame());
ui.resumeBtn.addEventListener("click", () => { game.resume(); });
ui.quitBtn.addEventListener("click", () => { game.reset(); renderAll(game, ui); });
ui.pauseBtn.addEventListener("click", () => {
  if (game.phase === "playing") game.pause();
  else if (game.phase === "paused") game.resume();
});
ui.soundBtn.addEventListener("click", () => {
  soundOn = !soundOn;
  ui.soundBtn.textContent = soundOn ? "🔊 Sound on" : "🔇 Muted";
  ui.soundBtn.setAttribute("aria-pressed", String(soundOn));
});
ui.helpBtn.addEventListener("click", () => {
  if (game.phase === "playing") game.pause();
  else { game.reset(); renderAll(game, ui); }
});
ui.submitBtn.addEventListener("click", () => submitCurrentWord());
ui.clearBtn.addEventListener("click", () => game.clearTray());

function submitCurrentWord() {
  const result = game.submitWord();
  if (!result) return;
  blip(result.ok ? "good" : "bad");
}

// Keyboard-first play: type letters to grab them, Enter submits,
// Backspace drops the last letter, Esc clears, Space pauses, R restarts.
document.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    if (game.phase === "title") startGame();
    else if (game.phase === "over") startGame();
    else if (game.phase === "playing") submitCurrentWord();
    return;
  }
  if (game.phase === "playing") {
    if (event.key === "Backspace") { game.removeLastTray(); event.preventDefault(); }
    else if (event.key === "Escape") game.clearTray();
    else if (event.key === " ") { game.pause(); event.preventDefault(); }
    else if (/^[a-zA-Z]$/.test(event.key)) {
      const letter = event.key.toUpperCase();
      // Grab the lowest free tile of that letter (closest to the pile's base).
      const tiles = [];
      for (const col of game.grid) for (const t of col) if (!t.selected) tiles.push(t);
      const match = tiles.filter((t) => t.letter === letter).sort((a, b) => a.id - b.id)[0];
      if (match) { game.toggleTile(match.id); blip("pick"); }
    }
  } else if (game.phase === "paused" && event.key === " ") {
    game.resume();
    event.preventDefault();
  } else if (game.phase === "over" && (event.key === "r" || event.key === "R")) {
    startGame();
  }
});

// ---- Screenshot staging (?shot=) -------------------------------------------
// The staging drives the real game into a photogenic state through the same
// functions a player uses — no fake DOM, no composited images.
function stagePlay() {
  startGame(11, GAME_SECONDS);
  game.spawnMany(26);
  // Score one real word first so the HUD shows points and a word found.
  const first = game.findWordOnBoard(4);
  if (first) {
    for (const tile of first.tiles) game.toggleTile(tile.id);
    game.submitWord();
  }
  // Then build a second word into the tray, unsubmitted, for the cover.
  const second = game.findWordOnBoard(3);
  if (second) {
    for (const tile of second.tiles) game.toggleTile(tile.id);
  }
  game.freeze(); // hold the board still for the camera
  renderAll(game, ui);
}

function stageCombo() {
  startGame(23, GAME_SECONDS);
  game.spawnMany(30);
  // Build a streak first so the combo multiplier is visibly hot.
  for (let round = 0; round < 3 && game.phase === "playing"; round++) {
    const found = game.findWordOnBoard(3);
    if (!found) break;
    for (const tile of found.tiles) game.toggleTile(tile.id);
    game.submitWord();
    game.spawnMany(6);
  }
  // Now the big one: the longest word the board can spell.
  const big = game.findWordOnBoard(5);
  if (big && game.phase === "playing") {
    for (const tile of big.tiles) game.toggleTile(tile.id);
    game.submitWord();
  }
  game.freeze();
  renderAll(game, ui);
}

function stageResults() {
  startGame(42, GAME_SECONDS);
  game.spawnMany(16);
  // Score several real words, topping the pile up a little after each one,
  // then end on the clock so the results screen shows a real, won round.
  for (let round = 0; round < 8 && game.phase === "playing"; round++) {
    const found = game.findWordOnBoard(3);
    if (!found) { game.spawnMany(6); continue; }
    for (const tile of found.tiles) game.toggleTile(tile.id);
    game.submitWord();
    game.spawnMany(5);
  }
  if (game.phase === "playing") game.endGame("time");
  renderAll(game, ui);
}

buildBoard(ui.board);
renderAll(game, ui);

// Test + staging handle: the play-test drives the same public methods.
window.__letterfall = {
  game,
  isWord,
  startGame,
  stagePlay,
  stageCombo,
  stageResults,
  blip,
};

const params = new URLSearchParams(location.search);
const shot = params.get("shot");
if (shot === "play") stagePlay();
else if (shot === "combo") stageCombo();
else if (shot === "results") stageResults();
else if (params.get("seed")) startGame(Number(params.get("seed")), Number(params.get("time")) || GAME_SECONDS);
