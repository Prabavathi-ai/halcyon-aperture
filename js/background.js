G.draws.push(() => {
  ctx.fillStyle = '#06161d';
  ctx.fillRect(0, 0, 800, 500);
  ctx.strokeStyle = 'rgba(90,170,180,0.15)';
  for (let y = 60; y < 500; y += 40) {
    ctx.beginPath();
    for (let x = 0; x <= 800; x += 20) ctx.lineTo(x, y + Math.sin(x / 60 + G.time + y) * 6);
    ctx.stroke();
  }
});