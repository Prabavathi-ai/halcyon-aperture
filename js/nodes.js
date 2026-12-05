G.active = 0;
G.focus = 0.5;
G.resets.push(() => { G.active = 0; G.focus = 0.5; });

G.draws.push(() => {
  G.nodes.forEach((n, i) => {
    ctx.beginPath();
    ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
    ctx.fillStyle = '#0d2b33';
    ctx.fill();
    ctx.lineWidth = i === G.active ? 4 : 1;
    ctx.strokeStyle = i === G.active ? '#9ff5e6' : '#3c6f78';
    ctx.stroke();
    ctx.lineWidth = 1;
    text(i + 1, n.x, n.y + n.r + 22, 16);
  });
});