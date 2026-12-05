const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const G = { state: 'title', time: 0, updates: [], draws: [], resets: [], overlay: () => {} };

function text(msg, x, y, size = 18, color = '#cfe9e6', align = 'center') {
  ctx.fillStyle = color;
  ctx.font = size + 'px monospace';
  ctx.textAlign = align;
  ctx.fillText(msg, x, y);
}