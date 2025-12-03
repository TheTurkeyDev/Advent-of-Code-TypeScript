import { input } from './inputs/day-3';

const zeroCode = '0'.codePointAt(0) ?? 0;

const getJoltage = (line: string, numBatteries: number): number => {
    if (line.length === numBatteries)
        return parseInt(line);

    const numBatOneLess = numBatteries - 1;
    const [largestIndex, largest] = line.split('')
        .slice(0, line.length - numBatOneLess)
        .reduce((prev, curr, i) => {
            const c = curr.charCodeAt(0);
            return prev[1] < c ? [i, c] : prev;
        }, [0, zeroCode] as readonly number[]);

    const lineRemain = line.substring(largestIndex + 1);
    const joltage = largest - zeroCode;
    if (numBatteries > 1)
        return (joltage * Math.pow(10, numBatOneLess)) + getJoltage(lineRemain, numBatOneLess);
    return joltage;
};

const parsed = input
    .split('\n')
    .reduce((prev, curr) => (
        [prev[0] + getJoltage(curr, 2), prev[1] + getJoltage(curr, 12)]
    ), [0, 0] as readonly number[]);

console.log(`Part 1: ${parsed[0]}`);
console.log(`Part 2: ${parsed[1]}`);