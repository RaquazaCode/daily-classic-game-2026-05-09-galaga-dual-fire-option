export const WORLD_WIDTH = 920;
export const WORLD_HEIGHT = 720;
export const FIXED_STEP_MS = 50;

export function createGame() {
  let state = {
    mode: 'title',
    score: 0,
    waveNumber: 0,
    lives: 3,
    weaponMode: 'single',
    dualMeter: 100,
    recentEvents: ['Scaffold committed. Feature branch implementation pending.'],
    statusLine: 'Scaffold mode',
  };

  return {
    getState() {
      return structuredClone(state);
    },
    start() {
      state = { ...state, mode: 'running', statusLine: 'Scaffold mode running' };
    },
    reset() {
      state = { ...state, mode: 'title', score: 0, waveNumber: 0 };
    },
    togglePause() {
      state = { ...state, mode: state.mode === 'paused' ? 'running' : 'paused' };
    },
    toggleWeapon() {
      state = { ...state, weaponMode: state.weaponMode === 'single' ? 'dual' : 'single' };
    },
    input() {},
    fire() {},
    advance() {},
  };
}

export function renderGameToText(snapshot) {
  return JSON.stringify(snapshot, null, 2);
}
