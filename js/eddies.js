G.eddy = null;
let eddyWait = 3;
G.resets.push(() => { G.eddy = null; eddyWait = 3; });

G.updates.push(dt => {
  if (G.state !== 'playing' || !G.level.eddies) return;
  if (!G.eddy) {
    eddyWait -= dt;
    if (eddyWait <= 0) {
      // half the time the eddy goes for the rig you need
      const i = Math.random() < 0.5 ? G.wanted : Math.floor(Math.random() * G.nodes.length);
      G.eddy = { i, age: 0 };
    }
    return;
  }
  G.eddy.age += dt;
  const n = G.nodes[G.eddy.i];
  n.blocked = G.eddy.age > 1.2 && G.eddy.age < 4;   // 1.2s warning first
  if (n.blocked && G.wanted === G.eddy.i) {
    G.wanted = (G.wanted + 1) % G.nodes.length;
    G.message = 'The eddy took the route. Move!';
  }
  if (G.eddy.age >= 4) { n.blocked = false; G.eddy = null; eddyWait = 2; }
});

G.draws.push(() => {
  if (!G.eddy) return;
  const n = G.nodes[G.eddy.i];
  ctx.strokeStyle = n.blocked ? '#b06bff' : 'rgba(176,107,255,0.4)';
  ctx.lineWidth = 3;
  for (let k = 0; k < 3; k++) {
    ctx.beginPath();
    const a = G.time * 4 + k * 2;
    ctx.arc(n.x, n.y, 20 + k * 16, a, a + 4);
    ctx.stroke();
  }
  ctx.lineWidth = 1;
});