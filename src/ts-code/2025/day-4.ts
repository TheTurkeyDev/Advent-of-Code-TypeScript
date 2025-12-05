import { input } from './inputs/day-4';

const getNumAdj = (rolls: readonly (readonly boolean[])[], row: number, col: number) => {
    return Array.from({ length: 3 }, (_, i) => i - 1).reduce((adj, rowOff) => {
        return Array.from({ length: 3 }, (_, i) => i - 1).reduce((adj2, colOff) => {
            if (rowOff === 0 && colOff === 0)
                return adj2;
            const newRow = rowOff + row;
            const newCol = colOff + col;

            if (newRow < 0 || newCol < 0 || newRow >= rolls.length || newCol >= rolls[newRow].length)
                return adj2;

            return adj2 + (rolls[newRow][newCol] ? 1 : 0);
        }, adj);
    }, 0);
};

const rolls = input.split('\n').map(line => line.split('').map(c => c === '@'));

const part1 = rolls
    .flatMap((line, row) => line.map((cell, col) => ({ row, col, cell })))
    .filter(({ row, col, cell }) => cell && getNumAdj(rolls, row, col) < 4)
    .length;

console.log(`Part 1: ${part1}`);

const part2Solve = (grid: readonly (readonly boolean[])[]): readonly [readonly (readonly boolean[])[], number] => {
    const updates = grid
        .flatMap((line, row) => line.map((cell, col) => ({ row, col, cell })))
        .filter(({ row, col, cell }) => cell && getNumAdj(grid, row, col) < 4);

    if (updates.length === 0)
        return [grid, 0];

    const newGrid = grid.map((line, row) =>
        line.map((cell, col) => updates.some(u => u.row === row && u.col === col) ? false : cell)
    );

    const [finalGrid, laterCount] = part2Solve(newGrid);
    return [finalGrid, updates.length + laterCount];
};

const [_, part2] = part2Solve(rolls);
console.log(`Part 2: ${part2}`);