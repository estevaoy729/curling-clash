/**
 * Curling Clash — make.fun bounty entry point.
 *
 * The game itself is a single self-contained static file at
 * `game/index.html` (no build step, no network, runs offline in a
 * desktop browser). This module only publishes the entry metadata in
 * the shape the bounty repository layout asks for.
 *
 * NOTE: written without the exact kit interface; if the kit expects a
 * different export shape, adjust this file (and `vendor/makefun-game.ts`)
 * at submission time — the game file does not need changes.
 */
import { defineGame, type GameContext } from "./vendor/makefun-game.ts";

export const game = defineGame({
  title: "Curling Clash",
  description:
    "A tiny ice duel: aim, throw, curl and sweep your stones into the house against Frost AI. " +
    "Real friction, curl that grows as the stone slows, elastic takeouts, guards, hog-line rule, " +
    "3 ends × 6 stones, mouse + keyboard, synthesized sound, zero external assets.",
  entry: "game/index.html",
  screenshots: [
    "screenshots/01-aim.png",
    "screenshots/02-throw.png",
    "screenshots/03-sweep.png",
    "screenshots/04-score.png",
  ],
  license: "MIT",
});

/**
 * Optional host integration: if a host page provides a mount element,
 * embed the static game in an iframe pointing at the entry file.
 * Standalone play just opens `game/index.html` directly.
 */
export default function mount(ctx: GameContext): void {
  if (!ctx.root || typeof document === "undefined") return;
  const frame = document.createElement("iframe");
  frame.src = game.entry + (ctx.demo ? `?demo=${encodeURIComponent(ctx.demo)}` : "");
  frame.title = game.title;
  frame.style.width = "100%";
  frame.style.aspectRatio = "3 / 2";
  frame.style.border = "0";
  ctx.root.replaceChildren(frame);
}
