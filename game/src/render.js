// render.js — Letterfall's screen: draws the board, tray, HUD and overlays
// from the game state. It never changes the rules; game.js owns those.
import { COLS, ROWS } from "./game.js";

const VOWELS = new Set(["A", "E", "I", "O", "U"]);

function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

function el(tag, cls, text) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text != null) node.textContent = text;
  return node;
}

export function buildBoard(boardEl) {
  boardEl.innerHTML = "";
  for (let c = 0; c < COLS; c++) {
    const col = el("div", "column");
    col.dataset.col = String(c);
    boardEl.appendChild(col);
  }
  // The danger line sits above the top row: a tile crossing it ends the game.
  const danger = el("div", "danger-line");
  danger.innerHTML = "<span>PILE LINE — do not cross it</span>";
  boardEl.appendChild(danger);
}

export function renderAll(game, ui) {
  renderHud(game, ui);
  renderBoard(game, ui);
  renderTray(game, ui);
  renderFound(game, ui);
  renderMessage(game, ui);
  renderScreens(game, ui);
}

function renderHud(game, ui) {
  ui.score.textContent = String(game.score);
  ui.timer.textContent = formatTime(Math.max(0, game.timeLeft));
  ui.timer.classList.toggle("urgent", game.phase === "playing" && game.timeLeft <= 20);
  ui.combo.textContent = `×${game.combo.toFixed(2)}`;
  ui.combo.classList.toggle("hot", game.streak >= 2);
  ui.comboSub.textContent = game.streak >= 2 ? `${game.streak} in a row` : "build a streak";
  ui.best.textContent = game.bestWord ? `${game.bestWord.toUpperCase()} · ${game.bestWordScore}` : "—";
  ui.level.textContent = `Lv ${game.level}`;
  ui.wordsCount.textContent = String(game.wordsFound.length);
}

function renderBoard(game, ui) {
  const columns = ui.board.querySelectorAll(".column");
  for (let c = 0; c < COLS; c++) {
    const colEl = columns[c];
    const tiles = game.grid[c];
    // Rebuild the column only when its tile ids changed (cheap enough at 7×9).
    const ids = tiles.map((t) => t.id + (t.selected ? "s" : "")).join(",");
    if (colEl.dataset.sig === ids) continue;
    colEl.dataset.sig = ids;
    colEl.innerHTML = "";
    // Bottom-up stack: the first tile in the array sits at the bottom.
    for (const tile of tiles) {
      const node = el("button", "tile" + (VOWELS.has(tile.letter) ? " vowel" : "") + (tile.selected ? " selected" : ""));
      node.dataset.id = String(tile.id);
      node.setAttribute("aria-label", `letter ${tile.letter}, ${tile.value} points`);
      const letter = el("span", "tile-letter", tile.letter);
      const value = el("span", "tile-value", String(tile.value));
      node.appendChild(letter);
      node.appendChild(value);
      if (tile.fresh) {
        node.classList.add("fresh");
        tile.fresh = false;
      }
      node.addEventListener("click", () => ui.onTileClick(tile.id));
      colEl.appendChild(node);
    }
    // Pad the column to the full height so the pile line stays put.
    const pad = ROWS - tiles.length;
    for (let i = 0; i < pad; i++) colEl.appendChild(el("div", "cell-empty"));
  }
  const fullest = Math.max(0, ...game.grid.map((col) => col.length));
  ui.board.classList.toggle("danger", fullest >= ROWS - 2);
}

function renderTray(game, ui) {
  ui.tray.innerHTML = "";
  for (let i = 0; i < game.tray.length; i++) {
    const tile = game.tray[i];
    const node = el("span", "tray-letter" + (VOWELS.has(tile.letter) ? " vowel" : ""), tile.letter);
    node.title = "Click to remove";
    node.addEventListener("click", () => ui.onTrayClick(tile.id));
    ui.tray.appendChild(node);
  }
  if (game.tray.length === 0) {
    ui.tray.appendChild(el("span", "tray-hint", "click tiles to spell a word…"));
  }
  ui.submitBtn.disabled = game.phase !== "playing" || game.tray.length < 3;
  ui.clearBtn.disabled = game.phase !== "playing" || game.tray.length === 0;
  ui.trayWord.textContent = game.trayWord().toUpperCase();
}

function renderFound(game, ui) {
  ui.found.innerHTML = "";
  const recent = game.wordsFound.slice(-8).reverse();
  if (recent.length === 0) {
    ui.found.appendChild(el("li", "found-empty", "No words yet — your first word sets the pace."));
    return;
  }
  for (const entry of recent) {
    const li = el("li", "found-item");
    li.appendChild(el("b", "", entry.word.toUpperCase()));
    li.appendChild(el("span", "", `+${entry.points}`));
    ui.found.appendChild(li);
  }
}

function renderMessage(game, ui) {
  ui.message.textContent = game.message;
  ui.message.className = "message " + (game.messageKind || "info");
  if (game.lastGain && Date.now() - game.lastGain.at < 1200) {
    ui.floatPoints.textContent = `+${game.lastGain.points}`;
    ui.floatPoints.classList.remove("pop");
    void ui.floatPoints.offsetWidth; // restart the pop animation
    ui.floatPoints.classList.add("pop");
  }
  if (game.banner && Date.now() - game.banner.at < 1800) {
    ui.bannerTitle.textContent = game.banner.title;
    ui.bannerSub.textContent = game.banner.sub;
    ui.banner.classList.remove("show");
    void ui.banner.offsetWidth;
    ui.banner.classList.add("show");
  } else {
    ui.banner.classList.remove("show");
  }
}

function renderScreens(game, ui) {
  ui.screenStart.classList.toggle("hidden", game.phase !== "title");
  ui.screenPause.classList.toggle("hidden", game.phase !== "paused");
  ui.screenOver.classList.toggle("hidden", game.phase !== "over");
  if (game.phase === "over") {
    ui.finalScore.textContent = String(game.score);
    ui.finalReason.textContent =
      game.overReason === "time"
        ? "Time ran out — the rain stops here."
        : "The pile hit the ceiling — buried!";
    ui.finalWords.textContent = String(game.wordsFound.length);
    ui.finalBest.textContent = game.bestWord ? `${game.bestWord.toUpperCase()} · ${game.bestWordScore} pts` : "—";
    ui.finalLongest.textContent = game.longestWord ? game.longestWord.toUpperCase() : "—";
    ui.finalCombo.textContent = `×${game.maxCombo.toFixed(2)}`;
    ui.finalList.innerHTML = "";
    const sorted = [...game.wordsFound].sort((a, b) => b.points - a.points).slice(0, 10);
    if (sorted.length === 0) {
      ui.finalList.appendChild(el("li", "found-empty", "No words this round — the letters win this time."));
    }
    for (const entry of sorted) {
      const li = el("li", "found-item");
      li.appendChild(el("b", "", entry.word.toUpperCase()));
      li.appendChild(el("span", "", `+${entry.points}`));
      ui.finalList.appendChild(li);
    }
  }
}
