const keys = {};
addEventListener('keydown', e => { keys[e.key.toLowerCase()] = true; });
addEventListener('keyup', e => { keys[e.key.toLowerCase()] = false; });

function changeFocus(amount) {
  G.focus = Math.max(0, Math.min(1, G.focus + amount));
}

canvas.addEventListener('wheel', e => {
  e.preventDefault();
  if (G.state === 'playing') changeFocus(e.deltaY < 0 ? 0.03 : -0.03);
}, { passive: false });

G.updates.push(dt => {
  if (G.state !== 'playing') return;
  if (keys.w || keys.arrowup) changeFocus(0.5 * dt);
  if (keys.s || keys.arrowdown) changeFocus(-0.5 * dt);
});