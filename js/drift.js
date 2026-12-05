G.resets.push(() => { G.nodes.forEach(n => { n.baseY = n.y; }); });

G.updates.push(() => {
  if (G.state !== 'playing' || !G.level.drift) return;
  G.nodes.forEach((n, i) => { n.y = n.baseY + Math.sin(G.time * 1.5 + i) * 25; });
});