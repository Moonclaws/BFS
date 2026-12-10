function bfs(maze, start, goal) {
    const rows = maze.length, cols = maze[0].length;
    const key = (r, c) => '${r}, ${c}';
    const queue = [start];
    const visitedOrder = [start];
    const cameFrom = new Map();
    const seen = new Set([key(start.row, start.col)]);

    const dirs = [[-1,0],[1,0],[0,-1],[0,1]]; //up,down,left,right keys

    while (queue.length > 0){
        const current = queue.shift(); //FIFO - this is what makes this BFS

        if (current.row === goal.row && current.col === goal.col){
            //rebuild path by walking parents baackward
            const path = [current];
            let k = key(current.row, current.col);
            while (cameFrom.has(k)){
                const prev = cameFrom.get(k);
                path.unshift(prev);
                k = key(prev.row, prev.col);

            }
            return {path, visited: visitedOrder};

        }

        for (const [dr,dc] of dirs){
            const nr = current.row + dr, nc = current.col + dc;
            if (nr < 0 || nr >= rows || nc >= cols) continue;
            if (maze[nr][nc] === 1) continue;
            const k = key(nr, nc);
            if (seen.has(k)) continue;

            seen.add(k);
            cameFrom.set(k, current);
            const neighbor = {row: nr, col: nc};
            visitedOrder.push(neighbor);
            queue.push(neighbor);
        }
    }
}