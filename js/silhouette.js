function sharpness() {
  return Math.abs(G.focus - G.nodes[G.active].target);
}

G.draws.push(() => {
  const n = G.nodes[G.active];
  const blur = Math.min(sharpness() * 40, 14);
  const sway = Math.sin(G.time * 2) * 4;
  ctx.fillStyle = '#5f9a9c';   // moonlit water behind the creature
  ctx.beginPath();
  ctx.arc(n.x, n.y + 4, 28, 0, Math.PI * 2);
  ctx.fill();
  ctx.save();
  ctx.filter = 'blur(' + blur + 'px)';
  ctx.fillStyle = '#000';
  ctx.beginPath();
  ctx.ellipse(n.x + sway, n.y, 16, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  for (let i = -2; i <= 2; i++) ctx.fillRect(n.x + sway + i * 6, n.y, 2, 18);
  ctx.restore();
  const sharp = sharpness() <= G.level.tolerance;
  ctx.fillStyle = '#d7fff7';
  ctx.fillRect(n.x + sway - 7, n.y - 3, 3, 2);
  ctx.fillRect(n.x + sway + 4, n.y - 3, 3, 2);
  text(sharp ? 'SHARP' : 'blurred', n.x, n.y - n.r - 12, 16, sharp ? '#9ff5e6' : '#8a9a9c');
});