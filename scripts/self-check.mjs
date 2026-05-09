import assert from 'node:assert/strict';
import { createGame, renderGameToText } from '../src/game-core.js';

const game = createGame();
game.start();
const snapshot = game.getState();

assert.equal(snapshot.mode, 'running');
assert.equal(typeof renderGameToText(snapshot), 'string');

console.log(renderGameToText(snapshot));
console.log('self-check ok');
