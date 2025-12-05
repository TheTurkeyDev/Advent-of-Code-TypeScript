import { input } from './inputs/day-2';

const ranges = input.split(',').map(r => {
    const [start, end] = r.split('-');
    return {
        start: parseInt(start),
        end: parseInt(end)
    };
});

const getNextNumber = (number: number): readonly [number, boolean] => {
    const numStr = number.toString();
    if (numStr.length % 2 === 1)
        return [parseInt(`1${'0'.repeat(numStr.length)}`), false];

    const firstHalf = numStr.substring(0, numStr.length / 2);
    const secondHalf = numStr.substring(numStr.length / 2);
    if (firstHalf === secondHalf) {
        const newNumber = `${parseInt(secondHalf) + 1}`;
        return [parseInt(newNumber + newNumber), true];
    }

    const firstHalfNum = parseInt(firstHalf);
    if (parseInt(secondHalf) > firstHalfNum)
        return [parseInt(`${(firstHalfNum + 1)}${firstHalfNum + 1}`), false];
    else
        return [parseInt(firstHalf + firstHalf), false];
};

const solvePart1 = (number: number, end: number): number => {
    if (number > end)
        return 0;
    const [nextNumber, equal] = getNextNumber(number);
    return solvePart1(nextNumber, end) + (equal ? number : 0);
};

const part1 = ranges.reduce((sum, range) => sum + solvePart1(range.start, range.end), 0);
console.log(`Part 1: ${part1}`);

const part2 = ranges.reduce((sum, range) => {
    return Array.from({ length: (range.end - range.start) + 1 }, (_, i) => range.start + i)
        .reduce((newSum, number) => {
            const numStr = number.toString();
            const isRepeating = Array.from(
                { length: Math.floor(numStr.length / 2) },
                (_, i) => i + 1
            ).some(i => {
                const pattern = numStr.substring(0, i);

                if (numStr.length % pattern.length !== 0)
                    return false;

                return !Array.from({ length: (numStr.length - i) / pattern.length })
                    .map((_, index) => {
                        const j = i + index * pattern.length;
                        return numStr.substring(j, j + pattern.length);
                    })
                    .find(check => check !== pattern);
            });
            return newSum + (isRepeating ? number : 0);
        }, sum);
}, 0);
console.log(`Part 2: ${part2}`);