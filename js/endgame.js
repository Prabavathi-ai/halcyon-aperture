G.updates.push(() => {
  if (G.state !== 'playing') return;
  if (G.captures >= G.level.goal) G.state = 'won';
  else if (G.light <= 0) G.state = 'lost';
});

addEventListener('keydown', e => {
  const k = e.key.toLowerCase();
  if (k === 'r' && G.state !== 'title') startLevel(G.levelIndex);
  if (k === 'n' && G.state === 'won') startLevel((G.levelIndex + 1) % LEVELS.length);
});

const titleOverlay = G.overlay;
G.overlay = () => {
  titleOverlay();
  if (G.state === 'won') {
    const final = G.levelIndex === LEVELS.length - 1;
    panel(final ? 'YOU ESCAPED THE TIDE' : 'SILHOUETTES CAPTURED',
      'Score ' + G.score + (final ? '   N: play again' : '   N: next level') + '   R: retry', '#9ff5e6');
  }
  if (G.state === 'lost') panel('THE LIGHT IS GONE', 'Press R to restart', '#ff6b6b');
};