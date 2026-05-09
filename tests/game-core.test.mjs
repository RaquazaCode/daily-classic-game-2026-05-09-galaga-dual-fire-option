import assert from 'node:assert/strict';
import test from 'node:test';
import { createGame, renderGameToText } from '../src/game-core.js';

test('scaffold exposes deterministic proof hooks', () => {
  const game = createGame();
  assert.equal(game.getState().mode, 'title');
  assert.equal(typeof renderGameToText(game.getState()), 'string');
});
