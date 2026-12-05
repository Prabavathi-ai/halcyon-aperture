G.captures = 0;
G.score = 0;
G.message = '';
G.wanted = 0;      // the rig with a silhouette to capture
G.onClean = [];
G.onMiss = [];
G.resets.push(() => { G.captures = 0; G.score = 0; G.message = ''; G.wanted = 0; });

function capture() {
  const n = G.nodes[G.active];
  if (G.state !== 'playing' || G.active !== G.wanted || n.blocked) return;
  if (sharpness() <= G.level.tolerance) {
    G.captures++;
    G.score += 100;
    G.message = 'Clean pass';
    n.target = 0.1 + Math.random() * 0.8;
    // move to a different rig, so the player must reposition
    G.wanted = (G.wanted + 1 + Math.floor(Math.random() * (G.nodes.length - 1))) % G.nodes.length;
    G.onClean.forEach(fn => fn());
  } else {
    G.message = 'It saw you';
    G.onMiss.forEach(fn => fn());
  }
}

addEventListener('keydown', e => {
  if (e.code === 'Space') { e.preventDefault(); if (!e.repeat) capture(); }
});
canvas.addEventListener('mousedown', e => {
  const m = mousePos(e);
  const n = G.nodes[G.active];
  if (Math.hypot(m.x - n.x, m.y - n.y) < n.r) capture();
});

G.draws.push(() => {
  const n = G.nodes[G.wanted];
  ctx.strokeStyle = '#ffd27a';
  ctx.beginPath();
  ctx.arc(n.x, n.y, n.r + 7 + Math.sin(G.time * 5) * 3, 0, Math.PI * 2);
  ctx.stroke();
});