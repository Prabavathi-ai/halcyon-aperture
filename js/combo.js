G.combo = 0;
G.resets.push(() => { G.combo = 0; });

G.onClean.push(() => {
  G.combo++;
  const bonus = Math.min(1 + G.combo, 5);
  G.light = Math.min(60, G.light + bonus);
  G.score += (G.combo - 1) * 50;
  G.message = 'Clean pass  x' + G.combo + '  +' + bonus + 's';
});
G.onMiss.push(() => { G.combo = 0; });

G.draws.push(() => {
  if (G.combo > 1) text('COMBO x' + G.combo, 16, 52, 18, '#ffd27a', 'left');
});