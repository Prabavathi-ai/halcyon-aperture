G.draws.push(() => {
  text(G.level.name, 16, 28, 16, '#cfe9e6', 'left');
  text('Captures ' + G.captures + '/' + G.level.goal, 784, 28, 16, '#cfe9e6', 'right');
  text('Score ' + G.score, 784, 50, 16, '#cfe9e6', 'right');
  text(G.message, 400, 450, 18, '#ffd27a');
  ctx.fillStyle = '#12343c';
  ctx.fillRect(250, 470, 300, 12);
  ctx.fillStyle = '#9ff5e6';
  ctx.fillRect(250, 470, 300 * G.focus, 12);
  text('FOCUS', 240, 481, 14, '#cfe9e6', 'right');
});