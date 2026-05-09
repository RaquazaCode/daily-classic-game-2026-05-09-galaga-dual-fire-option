import './style.css';
import { WORLD_WIDTH, WORLD_HEIGHT, createGame, renderGameToText } from './game-core.js';

const game = createGame();
const app = document.querySelector('#app');

app.innerHTML = `
  <main class="page-shell">
    <section class="panel">
      <p class="eyebrow">Daily Classic Game · 2026-05-09</p>
      <h1>Galaga: Dual Fire Option</h1>
      <p class="lede">Scaffold committed. Full implementation lands on the feature branch.</p>
      <canvas id="game-canvas" width="${WORLD_WIDTH}" height="${WORLD_HEIGHT}"></canvas>
      <div class="button-row">
        <button type="button" data-action="start">Start</button>
        <button type="button" data-action="toggle">Toggle Weapon</button>
        <button type="button" data-action="pause">Pause</button>
        <button type="button" data-action="reset">Reset</button>
      </div>
      <pre id="proof-output"></pre>
    </section>
  </main>
`;

const proofOutput = document.querySelector('#proof-output');
const canvas = document.querySelector('#game-canvas');
const ctx = canvas.getContext('2d');

function render() {
  const snapshot = game.getState();
  ctx.fillStyle = '#050816';
  ctx.fillRect(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
  ctx.fillStyle = '#f4d35e';
  ctx.font = '28px monospace';
  ctx.fillText('Feature branch implementation pending', 130, 360);
  proofOutput.textContent = renderGameToText(snapshot);
}

document.querySelectorAll('[data-action]').forEach((button) => {
  button.addEventListener('click', () => {
    const action = button.getAttribute('data-action');
    if (action === 'start') game.start();
    if (action === 'toggle') game.toggleWeapon();
    if (action === 'pause') game.togglePause();
    if (action === 'reset') game.reset();
    render();
  });
});

window.advanceTime = (ms) => {
  game.advance(ms);
  render();
  return game.getState();
};

window.render_game_to_text = () => renderGameToText(game.getState());

render();
