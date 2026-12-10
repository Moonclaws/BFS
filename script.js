/*
  MAZE TEMPLATE — Intelligent Systems homework
  ---------------------------------------------
  This file only renders the maze and lets a human move through it
  with the arrow keys. It intentionally contains NO search algorithm.

  Your job: write BFS, DFS, and A* functions that operate on `maze`
  (see the data shape below) and find a path from `start` to `goal`.

  Data you get for free:
    maze   -> 2D array, maze[row][col] === 1 means wall, 0 means open
    start  -> {row, col}
    goal   -> {row, col}

  Suggested function signature to implement yourself:
    function bfs(maze, start, goal) { ... return { path, visited } }
    function dfs(maze, start, goal) { ... return { path, visited } }
    function aStar(maze, start, goal) { ... return { path, visited } }

  `path` should be an ordered list of {row, col} from start to goal.
  `visited` should be the list/order of cells your algorithm expanded,
  so you can report "nodes expanded" as required in the assignment.
*/

// 1 = wall, 0 = open floor
const maze = [
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,0,0,0,1,0,0,0,0,0,1,0,0,0,1],
[1,0,1,0,1,0,1,1,1,0,1,0,1,0,1],
[1,0,1,0,0,0,1,0,0,0,0,0,1,0,1],
[1,0,1,1,1,1,1,0,1,1,1,1,1,0,1],
[1,0,0,0,0,0,0,0,1,0,0,0,0,0,1],
[1,1,1,1,1,0,1,1,1,0,1,1,1,0,1],
[1,0,0,0,1,0,0,0,0,0,1,0,0,0,1],
[1,0,1,0,1,1,1,1,1,1,1,0,1,1,1],
[1,0,1,0,0,0,0,0,1,0,0,0,0,0,1],
[1,0,1,1,1,1,1,0,1,0,1,1,1,0,1],
[1,0,0,0,0,0,1,0,0,0,1,0,0,0,1],
[1,1,1,1,1,0,1,1,1,1,1,0,1,1,1],
[1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
];

let start = { row: 1, col: 1 };
let goal  = { row: 13, col: 13 };

// ---- rendering + manual controls (no pathfinding here) ----

const gridEl = document.getElementById('grid');
const msgEl = document.getElementById('msg');
const moveCountEl = document.getElementById('moveCount');
const visitCountEl = document.getElementById('visitCount');

const rows = maze.length;
const cols = maze[0].length;
gridEl.style.gridTemplateColumns = `repeat(${cols}, 28px)`;

let player = { ...start };
let moves = 0;
let visited = new Set([`${start.row},${start.col}`]);
let won = false;

function key(r, c) { return `${r},${c}`; }

function render() {
  gridEl.innerHTML = '';
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const div = document.createElement('div');
      div.className = 'cell';
      if (maze[r][c] === 1) div.classList.add('wall');
      if (visited.has(key(r, c))) div.classList.add('visited');
      if (r === start.row && c === start.col) div.classList.add('start');
      if (r === goal.row && c === goal.col) div.classList.add('goal');
      if (r === player.row && c === player.col) div.classList.add('player');
      gridEl.appendChild(div);
    }
  }
  moveCountEl.textContent = moves;
  visitCountEl.textContent = visited.size;
}

function tryMove(dr, dc) {
  if (won) return;
  const nr = player.row + dr;
  const nc = player.col + dc;
  if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) return;
  if (maze[nr][nc] === 1) return;
  player = { row: nr, col: nc };
  moves++;
  visited.add(key(nr, nc));
  if (player.row === goal.row && player.col === goal.col) {
    won = true;
    msgEl.textContent = `Reached the goal in ${moves} moves.`;
  }
  render();
}

const keyMap = {
  ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1],
  w: [-1, 0], s: [1, 0], a: [0, -1], d: [0, 1],
};

gridEl.addEventListener('keydown', (e) => {
  const dir = keyMap[e.key];
  if (dir) {
    e.preventDefault();
    tryMove(dir[0], dir[1]);
  }
});

document.getElementById('resetBtn').addEventListener('click', () => {
  player = { ...start };
  moves = 0;
  visited = new Set([`${start.row},${start.col}`]);
  won = false;
  msgEl.textContent = '';
  render();
  gridEl.focus();
});

render();
gridEl.focus();

//BFS
function bfs() {
  //path saved so that when BFS reaches the goal, it already knows how to get there.
  const queue = [{
    row: start.row,
    col: start.col,
    path: [{ ...start }]
  }];
  //prevents endless loops
  const explored = new Set([key(start.row, start.col)]);
  //direction
  const directions = [[-1,0],[1,0],[0,-1],[0,1]];

  //see the bfs visuals 
  function step() {
    if (!queue.length) return;
  //search the maze level by level.
    const { row, col, path } = queue.shift();
  //check is the goal was found
    if (row === goal.row && col === goal.col) {
    //shortest path
      animatePath(path);
      return;
    }
  
    //explore the maze
    for (const [dr, dc] of directions) {
      const nr = row + dr;
      const nc = col + dc;
      const k = key(nr, nc);
    
      //Ignore if it's outside the maze or it's a wall
      if (
        //outside the maze
        nr < 0 || nr >= rows ||
        nc < 0 || nc >= cols ||
        //it's a wall
        maze[nr][nc] === 1 ||
        //prevent from checking the same cell
        explored.has(k)
        //continue the search
      ) continue;

    //prevent from checking the same cell
      explored.add(k);
    //displaying the count of the cells visited
      visited.add(k);

    //adds newly discovered cell to the BFS queue.
      queue.push({
        row: nr,
        col: nc,
        path: [...path, { row: nr, col: nc }]
      });
    }
    
    //delay/slow the search
    render();
    setTimeout(step, 50);
  }

  //white ball moves to the goal
  function animatePath(path) {

    //path counter
    let i = 0;
    //color the ball path
    const pathCells = new Set();
    const interval = setInterval(() => {
      if (i >= path.length) {
        clearInterval(interval);
        won = true;
        msgEl.textContent =
          `Shortest path found: ${path.length - 1} steps, Explored: ${visited.size} cells`;
        return;
      }

    //moves the ball
      const pos = path[i];

      player = { ...pos };
      moves = i;

      // Save every cell the ball passes through
      pathCells.add(key(pos.row, pos.col));

      render();

      // Color the path
      pathCells.forEach(k => {
        const [r, c] = k.split(',');
        const cell = document.querySelector(
          `.cell:nth-child(${Number(r) * cols + Number(c) + 1})`
        );

        if (cell && !(Number(r) === start.row && Number(c) === start.col)) {
          cell.classList.add('path-found');
        }
      });

      i++;
    }, 80);
  }

  step();
}

// BFS button
document.getElementById('animateBtn').addEventListener('click', () => {
  player = { ...start };
  moves = 0;
  visited = new Set([key(start.row, start.col)]);
  won = false;
  msgEl.textContent = '';
  render();

  bfs();
});

//RANDOM START & GOAL
//Random Button
document.getElementById('randomBtn').addEventListener('click', () => {
  const openCells = [];

  // Find all open cells
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (maze[r][c] === 0) {
        openCells.push({ row: r, col: c });
      }
    }
  }

  // Choose random start
  start = {
    ...openCells[Math.floor(Math.random() * openCells.length)]
  };

  // Choose random goal
  do {
    goal = {
      ...openCells[Math.floor(Math.random() * openCells.length)]
    };
  } while (start.row === goal.row && start.col === goal.col);

  // Reset maze
  player = { ...start };
  moves = 0;
  visited = new Set([key(start.row, start.col)]);
  won = false;
  msgEl.textContent = '';

  render();
});