import { input } from './inputs/day-5';

type Range = {
    readonly low: number,
    readonly high: number
}

const inputParts = input.split('\n\n');

const mergeRangeIntoRanges = (ranges: readonly Range[], r: Range): readonly Range[] => {
    const overlappedIdx = ranges.findIndex(r2 => ((r2.low <= r.low && r2.high >= r.low) || (r2.low <= r.high && r2.high >= r.high)) || ((r.low <= r2.low && r.high >= r2.low) || (r.low <= r2.high && r.high >= r2.high)));

    if (overlappedIdx === -1)
        return [...ranges, r];

    const overlapped = ranges[overlappedIdx];
    const newRanges = [...ranges.slice(0, overlappedIdx), { low: Math.min(overlapped.low, r.low), high: Math.max(overlapped.high, r.high) }];
    return ranges
        .slice(overlappedIdx + 1)
        .reduce((interRanges, rangeToAdd) => mergeRangeIntoRanges(interRanges, rangeToAdd), newRanges as readonly Range[]);
};

const ranges = inputParts[0].split('\n')
    .map(line => {
        const parts = line.split('-');
        return { low: parseInt(parts[0]), high: parseInt(parts[1]) };
    })
    .reduce((interRanges, rangeToAdd) => mergeRangeIntoRanges(interRanges, rangeToAdd), [] as readonly Range[]);
const ids = inputParts[1].split('\n').map(line => parseInt(line));

const part1 = ids.filter(id => ranges.some(r => r.low <= id && r.high >= id));
console.log(`Part 1: ${part1.length}`);

const part2 = ranges.reduce((sum, r) => sum + (r.high - r.low) + 1, 0);
console.log(`Part 2: ${part2}`);