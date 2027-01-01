/**
 * Minimal, self-contained stand-in for the make.fun game kit types.
 *
 * NOTE: this file was written without access to the exact kit interface.
 * It declares only the small surface this entry actually uses, so the
 * project type-checks standalone. When submitting, replace/adjust this
 * file with the real `vendor/makefun-game.ts` from the bounty kit and
 * adapt `main.ts` if the kit's entry signature differs.
 */

export interface GameMeta {
  /** Display title of the game. */
  title: string;
  /** One-line description shown on the bounty page. */
  description: string;
  /** Entry HTML file, relative to the repository root. */
  entry: string;
  /** Screenshot paths, relative to the repository root. */
  screenshots: string[];
  /** SPDX license identifier (must be OSI-approved). */
  license: string;
}

export interface GameContext {
  /** Mount element provided by the host page, if any. */
  root?: HTMLElement | null;
  /** True when the host wants a deterministic demo scene. */
  demo?: string | null;
}

export type GameEntry = (ctx: GameContext) => void;

/** Identity helper so `main.ts` gets type-checking on the metadata. */
export function defineGame(meta: GameMeta): GameMeta {
  return meta;
}
