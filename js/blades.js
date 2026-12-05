G.draws.push(() => {
  const n = G.nodes[G.active];
  const hole = 8 + G.focus * 40;
  ctx.fillStyle = '#1f4a52';
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 3 + G.focus * 2;
    ctx.beginPath();
    ctx.arc(n.x, n.y, n.r - 4, a, a + Math.PI / 3);
    ctx.arc(n.x, n.y, hole, a + Math.PI / 3 + 0.5, a + 0.5, true);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
});