const fs = require("fs")
const FILENAME = './2025/01/input.txt'
let index = 50;
let count = 0;

const readFileLines = filename =>
    fs
        .readFileSync(filename)
        .toString('UTF8')
        .split('\n');

const arr = readFileLines(FILENAME);

for (const a of arr) {
    const first = a.substring(0, 1);
    const nr = Number(a.slice(1));
    const step = first === 'L' ? -1 : 1;
    index = (index + step * nr + 100) % 100;
    if (index === 0) count++;
}
console.log(count);
