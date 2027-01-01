# Curling Clash 🥌

[![make.fun · best-curling-game-20261228-2125](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/estevaoy729/curling-clash/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/estevaoy729/curling-clash/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)

Entered in the make.fun bounty [Make the best curling game](https://make.fun/bounty/best-curling-game-20261228-2125).

A tiny ice duel for the browser: aim, throw, **curl** and **sweep** your
stones into the house against **Frost AI**, who draws, guards and throws
takeouts back at you.

![Aiming a shot](screenshots/01-aim.png)

## Play

Open `game/index.html` in any desktop browser. That's it — one static
file, no build step, no network, works fully offline. (Or serve the
folder: `python3 -m http.server` and visit `/game/`.)

## How it works

- **Match**: 3 ends, 6 stones per team per end, alternating throws.
  Closest stone to the button wins the end and scores one point for
  every stone closer than the opponent's best — real curling scoring.
- **Physics**: ice friction, elastic stone-on-stone collisions
  (takeouts and raises), and curl that *grows as the stone slows down*,
  just like the real thing. Pick your bend before every throw.
- **Sweeping**: hold the mouse or `Space` while your stone slides.
  Sweeping cuts friction (stone runs farther) and kills most of the
  curl (stone runs straighter) — with broom animation and ice spray.
- **Rules, simplified**: stones that don't cross the hog line are
  removed; stones past the back line or off the sheet are out.
  The gold ★ marks the stone currently counting.
- **Frost AI**: reads the house, chooses draws, guards and takeouts,
  compensates for curl, and throws with human-ish error.
- **Presentation**: hand-drawn pebbled ice, house rings, granite stones
  with rotating handles, motion trails, collision shake and particles,
  synthesized WebAudio clicks (mutable), live scoreboard with stones
  remaining and per-end scores.

## Controls

| Action | Mouse | Keyboard |
|---|---|---|
| Aim angle | drag on the ice | `↑` / `↓` |
| Throw | release the drag (drag length = power) | hold & release `Space` to charge |
| Curl direction | Curl button | `Z` (left/up) · `X` (right/down) |
| Sweep | hold mouse while sliding | hold `Space` while sliding |
| Next end | click | `Space` |
| Restart match | Restart button | `R` |

The dotted line previews the shot including curl; the dashed circle is
where the stone would come to rest. The white tick on the power meter
marks the weight that stops on the button.

## Screenshots

| | |
|---|---|
| ![Aiming](screenshots/01-aim.png) | ![Stone sliding](screenshots/02-throw.png) |
| ![Sweeping](screenshots/03-sweep.png) | ![End scored](screenshots/04-score.png) |

Screenshots are deterministic demo scenes built into the game
(`game/index.html?demo=aim|throw|sweep|score&freeze=1`), so anyone can
reproduce them exactly.

## Repository layout

```
main.ts                  bounty entry metadata (+ optional iframe mount)
vendor/makefun-game.ts   kit type surface (see note below)
game/index.html          the whole game: HTML + CSS + JS, zero dependencies
screenshots/             4 PNG screenshots (1280×960)
LICENSE                  MIT
```

> **Submission note:** `main.ts` / `vendor/makefun-game.ts` were written
> without access to the exact bounty-kit interface; they are a minimal
> self-contained implementation of the requested layout. At submission
> time, swap in the kit's real `vendor/makefun-game.ts` and adjust the
> export shape in `main.ts` if needed — `game/index.html` needs no changes.

## License

MIT — see [LICENSE](LICENSE). All artwork is drawn in code; no external
assets are used.
