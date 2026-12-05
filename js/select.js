addEventListener('keydown', e => {
  const i = Number(e.key) - 1;
  if (G.state === 'title' && LEVELS[i]) startLevel(i);
});

const baseOverlay = G.overlay;
G.overlay = () => {
  baseOverlay();
  if (G.state === 'title') text('Or press 1-5 to choose a level', 400, 360, 14, '#ffd27a');
};