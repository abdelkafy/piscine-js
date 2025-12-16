let fileName = process.argv[2]
import { readFile } from 'node:fs/promises';
try {
    let input = await readFile(fileName, "utf8");
    let words = input.split(' ');
    let output = '';
    for (let index = 0; index < words.length; index++) {
        let word = words[index];
        let cut = Math.floor(word.length / 2);
        let start = word.slice(0, cut);
        let end = word.slice(cut);
        output += end + start;
        if (index < words.length - 1) {
            output += ' ';
        }
    }
    console.log(output);
    
} catch (err) {
    console.error(err);
} 