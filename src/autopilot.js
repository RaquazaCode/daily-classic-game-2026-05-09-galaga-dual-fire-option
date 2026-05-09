import { FIXED_STEP_MS } from './game-core.js';

export function advanceWithPilot(game, ms = FIXED_STEP_MS) {
  const state = game.getState();
  if (state.mode === 'title') {
    game.start();
  }
  game.advance(ms);
  return game.getState();
}
