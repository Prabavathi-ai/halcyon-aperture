function selectNode(i) {
  if (i >= 0 && i < G.nodes.length) G.active = i;
}

function mousePos(e) {
  const b = canvas.getBoundingClientRect();
  return { x: (e.clientX - b.left) * 800 / b.width, y: (e.clientY - b.top) * 500 / b.height };
}

addEventListener('keydown', e => {
  if (e.key >= '1' && e.key <= '5') selectNode(Number(e.key) - 1);
});

canvas.addEventListener('mousemove', e => {
  const m = mousePos(e);
  selectNode(G.nodes.findIndex(n => Math.hypot(m.x - n.x, m.y - n.y) < n.r));
});