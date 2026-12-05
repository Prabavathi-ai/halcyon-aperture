function startLevel(i) {
  loadLevel(i);
  G.state = 'playing';
}

addEventListener('keydown', e => {
  if (G.state === 'title' && e.key === 'Enter') startLevel(0);
});

function panel(title, line, color) {
  ctx.fillStyle = 'rgba(0,0,0,0.82)';
  ctx.fillRect(0, 0, 800, 500);
  text(title, 400, 220, 36, color);
  text(line, 400, 275, 18);
}

G.overlay = () => {
  if (G.state === 'title') {
    panel('HALCYON APERTURE', 'Press ENTER to begin', '#9ff5e6');
    text('1-5 / mouse: node   W-S / wheel: focus   SPACE / click: capture', 400, 320, 14);
  }
};