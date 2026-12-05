const LEVELS = [
  { name: 'Level 1: Sheltered Cove', light: 45, goal: 5, tolerance: 0.09, eddies: false,
    nodes: [[260, 260], [540, 260]] },
  { name: 'Level 2: Moon-Tide', light: 40, goal: 10, tolerance: 0.07, eddies: true,
    nodes: [[150, 160], [400, 130], [650, 170], [260, 350], [540, 350]] },
  { name: 'Level 3: Deep Pools', light: 40, goal: 10, tolerance: 0.07, eddies: true,
    nodes: [[170, 150], [630, 150], [170, 340], [630, 340]] },
  { name: 'Level 4: Drifting Rigs', light: 45, goal: 10, tolerance: 0.07, eddies: true, drift: true,
    nodes: [[140, 220], [310, 260], [490, 220], [660, 260]] },
  { name: 'Level 5: The Last Light', light: 50, goal: 12, tolerance: 0.065, eddies: true, drift: true, shift: true,
    nodes: [[130, 170], [400, 150], [670, 170], [260, 320], [540, 320]] }
];

function loadLevel(i) {
  G.levelIndex = i;
  G.level = LEVELS[i];
  G.nodes = G.level.nodes.map(([x, y]) => ({ x, y, r: 55, target: 0.2 + Math.random() * 0.6 }));
  G.resets.forEach(fn => fn());
}
loadLevel(0);