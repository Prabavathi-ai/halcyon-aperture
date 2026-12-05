let last = 0;
function loop(now) {
  const dt = Math.min((now - last) / 1000, 0.05);
  last = now;
  G.time += dt;
  G.updates.forEach(fn => fn(dt));
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  G.draws.forEach(fn => fn());
  G.overlay();
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);