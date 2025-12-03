import { input } from './inputs/day-1';

const parsed = input
    .split('\n')
    .map(l => ({
        dir: l.substring(0, 1),
        amount: parseInt(l.substring(1))
    }))
    .reduce((prev, curr) => {
        const p2 = prev[2] + Math.floor(curr.amount / 100);

        if (curr.dir === 'R') {
            const dial = prev[0] + (curr.amount % 100);
            const less = dial > 99 ? 100 : 0;
            return [
                dial - less, // Dial Number
                prev[1] + (+(dial - less === 0)), // Part 1
                p2 + (+(less > 0)) // Part 2
            ];
        }
        else {
            const dial = prev[0] - (curr.amount % 100);
            const more = dial < 0 ? 100 : 0;
            return [
                dial + more, // Dial Number
                prev[1] + (+(dial + more === 0)), // Part 1
                p2 + (dial < 0 ? +(prev[0] !== 0) : +(dial === 0)) // Part 2
            ];
        }
    }, [50, 0, 0] as readonly number[]);

console.log(`Part 1: ${parsed[1]}`);
console.log(`Part 2: ${parsed[2]}`);