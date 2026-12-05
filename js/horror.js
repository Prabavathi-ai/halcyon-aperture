G.draws.push(() => {
  if (G.state !== 'playing') return;
  const dread = 1 - Math.min(G.light / 30, 1);
  const n = G.nodes[G.active];
  const g = ctx.createRadialGradient(n.x, n.y, 90, n.x, n.y, 520 - dread * 250);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, 'rgba(0,0,0,' + (0.5 + dread * 0.4) + ')');
  ctx.fillStyle = g;
  ctx.fillRect(0, 60, 800, 370);
  if (dread > 0.4 && Math.sin(G.time * 1.7) > 0.6) {
    ctx.fillStyle = '#ff4d4d';
    [[60, 400], [735, 100]].forEach(([x, y]) => {
      ctx.fillRect(x, y, 6, 3);
      ctx.fillRect(x + 16, y, 6, 3);
    });
  }
});