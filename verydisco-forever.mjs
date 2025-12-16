import { writeFile } from 'fs/promises';
let input = process.argv[2];
let words = input.split(' ');
let output = '';
for (let index = 0; index < words.length; index++) {
    let word = words[index];
    let cut = Math.ceil(word.length / 2);
    let start = word.slice(0, cut);
    let end = word.slice(cut);
    output += end + start;
    if (index < words.length - 1) {
        output += ' ';
    }
}
writeFile('verydisco-forever.txt', output);