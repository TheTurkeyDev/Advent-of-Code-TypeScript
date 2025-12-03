import { input } from './inputs/day-2';

const ranges = input.split(',').map(r => {
    const [start, end] = r.split('-');
    return {
        start: parseInt(start),
        end: parseInt(end)
    };
});

const part1 = ranges.reduce((sum, range) => {
    // This uses let's and a while loop. Probably would need to be recursive if rewritten
    let newSum = sum;
    let number = range.start;
    while (number <= range.end) {
        const numStr = number.toString();
        if (numStr.length % 2 === 1) {
            number = parseInt(`1${'0'.repeat(numStr.length)}`);
            continue;
        }

        const firstHalf = numStr.substring(0, numStr.length / 2);
        const secondHalf = numStr.substring(numStr.length / 2);
        if (firstHalf === secondHalf) {
            newSum += number;
            const newNumber = `${parseInt(secondHalf) + 1}`;
            number = parseInt(newNumber + newNumber);
        }
        else {
            const firstHalfNum = parseInt(firstHalf);
            if (parseInt(secondHalf) > firstHalfNum)
                number = parseInt(`${(firstHalfNum + 1)}${firstHalfNum + 1}`);
            else
                number = parseInt(firstHalf + firstHalf);
        }
    }
    return newSum;
}, 0);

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