G.light = G.level.light;
G.resets.push(() => { G.light = G.level.light; });
G.onMiss.push(() => { G.light -= 3; });

G.updates.push(dt => {
  if (G.state !== 'playing') return;
  G.light = Math.max(0, G.light - dt);
});

G.draws.push(() => {
  text('Light ' + Math.ceil(Math.max(0, G.light)) + 's', 400, 28, 20, G.light < 10 ? '#ff6b6b' : '#ffd27a');
});