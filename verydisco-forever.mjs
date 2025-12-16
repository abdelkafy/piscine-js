import { writeFile } from 'fs/promises';

let input = process.argv[2];
let words = input.split(' ');
let output = '';

for (let i = 0; i < words.length; i++) {
    let word = words[i];
    let mid = Math.ceil(word.length / 2);

    let part1 = word.slice(0, mid);
    let part2 = word.slice(mid);

    output = output + part2 + part1;

    if (i < words.length - 1) {
        output = output + ' ';
    }
}

writeFile('verydisco-forever.txt', output);