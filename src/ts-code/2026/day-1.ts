import { input } from './inputs/day-1';

type KV = {readonly [key:string]: number}

const counts = input.split('\n')
    .reduce((counts, i) => {
        return {...counts, [i]: Object.keys(counts).includes(i) ? counts[i] + 1 : 1};
    }, {} as KV);

const part1 = Object.entries(counts)
    .sort((a,b) => b[1] - a[1])
    .slice(0, 3)
    .reduce((ans, e) => ans * parseInt(e[0]), 1);

const part2 = Object.entries(counts)
    .sort((a,b) => a[1] - b[1])
    .slice(0, 3)
    .reduce((ans, e) => ans * parseInt(e[0]), 1);

console.log(`Part 1: ${part1}`);
console.log(`Part 2: ${part2}`);